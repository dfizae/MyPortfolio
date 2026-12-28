import { data, redirect } from 'react-router'
import { toast } from 'sonner'
import type { Route } from './+types/write-post'
import { MESSAGE } from '../constants/Text'
import { parsePostForm, type PostErrors, type PostValues } from '../utils/postForm'
import { getToday } from '../utils/relativeDate'
import { supabase } from '../utils/supabase.client'
import { removeThumbnail, uploadThumbnail } from '../utils/thumbnail.client'
import PostEditor from '../pages/write/PostEditor'

const NEW = 'new'
const NO_ERRORS: PostErrors = {}
const COLUMNS = 'title, slug, date, category, summary, body, pinned, draft, thumbnail'
// Postgres의 중복 값 오류. posts에서 겹칠 수 없는 값은 주소(slug)뿐이다.
const DUPLICATE = '23505'
// 이어서 저장해도 알림이 쌓이지 않고 하나만 바뀌게 한다.
const TOAST = { id: 'write-post' }

// 새 글의 처음 값. 날짜는 한국 시간의 오늘이다.
function emptyPost(): PostValues {
  return { title: '', slug: '', date: getToday(), category: 'study', summary: '', body: '', pinned: false, draft: true, thumbnail: null }
}

// 글 쓰기와 고치기(/write/new, /write/:id).
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  if (params.id === NEW) return { post: emptyPost() }
  const { data: post, error } = await supabase.from('posts').select(COLUMNS).eq('id', params.id).maybeSingle()
  if (error || !post) throw data(null, { status: 404 })
  return { post }
}

// 저장과 삭제. 권한이 없으면 바뀐 줄이 없어 single()이 오류를 돌려준다.
// 썸네일 그림은 Storage에 쌓이므로 더 쓰지 않게 된 그림(지운 글의 그림, 바꾸기 전의 그림, 저장에 실패한 글의 그림)은 여기서 지운다.
export async function clientAction({ params, request }: Route.ClientActionArgs): Promise<{ errors: PostErrors } | Response> {
  const form = await request.formData()

  if (form.get('intent') === 'delete') {
    const { data: deleted, error } = await supabase.from('posts').delete().eq('id', params.id).select('thumbnail').single()
    if (error) {
      console.error('글을 삭제하지 못했다', error)
      toast.error(MESSAGE.WRITE_DELETE_FAILED, TOAST)
      return { errors: {} }
    }
    if (deleted.thumbnail) await removeThumbnail(deleted.thumbnail)
    toast.success(MESSAGE.WRITE_DELETED, TOAST)
    return redirect('/write')
  }

  const { values: typed, file, errors } = parsePostForm(form)
  if (Object.keys(errors).length > 0) return { errors }

  // 새로 고른 그림은 글보다 먼저 올린다. 올린 파일 이름이 글의 썸네일이 된다.
  let uploaded: string | null = null
  if (file) {
    try {
      uploaded = await uploadThumbnail(file)
    } catch (error) {
      console.error('썸네일을 올리지 못했다', error)
      return { errors: { thumbnailFile: MESSAGE.WRITE_ERROR_THUMBNAIL } }
    }
  }
  const values = uploaded ? { ...typed, thumbnail: uploaded } : typed

  const isNew = params.id === NEW
  const query = isNew ? supabase.from('posts').insert(values) : supabase.from('posts').update(values).eq('id', params.id)
  const { data: saved, error } = await query.select('id').single()
  if (error) {
    if (uploaded) await removeThumbnail(uploaded)
    if (error.code === DUPLICATE) return { errors: { slug: MESSAGE.WRITE_ERROR_SLUG_TAKEN } }
    console.error('글을 저장하지 못했다', error)
    toast.error(MESSAGE.WRITE_SAVE_FAILED, TOAST)
    return { errors: {} }
  }
  const previous = String(form.get('savedThumbnail') ?? '')
  if (previous && previous !== values.thumbnail) await removeThumbnail(previous)
  toast.success(values.draft ? MESSAGE.WRITE_SAVED_DRAFT : MESSAGE.WRITE_SAVED_PUBLIC, TOAST)
  return isNew ? redirect(`/write/${saved.id}`, { status: 303 }) : { errors: {} }
}

export default function WritePostRoute({ loaderData, actionData, params }: Route.ComponentProps) {
  // 다른 글로 옮기면 폼을 새로 그려 앞 글의 입력값이 남지 않게 한다.
  return <PostEditor key={params.id} post={loaderData.post} isNew={params.id === NEW} errors={actionData?.errors ?? NO_ERRORS} />
}
