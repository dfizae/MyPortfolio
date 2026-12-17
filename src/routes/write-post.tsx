import { data, redirect } from 'react-router'
import { toast } from 'sonner'
import type { Route } from './+types/write-post'
import { MESSAGE } from '../constants/Text'
import { parsePostForm, type PostErrors, type PostValues } from '../utils/postForm'
import { supabase } from '../utils/supabase.client'
import PostEditor from '../pages/write/PostEditor'

const NEW = 'new'
const NO_ERRORS: PostErrors = {}
const COLUMNS = 'title, slug, date, category, summary, body, pinned, draft'
// Postgres의 중복 값 오류. posts에서 겹칠 수 없는 값은 주소(slug)뿐이다.
const DUPLICATE = '23505'
// 이어서 저장해도 알림이 쌓이지 않고 하나만 바뀌게 한다.
const TOAST = { id: 'write-post' }

// 새 글의 처음 값. 날짜는 한국 시간의 오늘이다(sv-SE는 YYYY-MM-DD로 쓴다).
function emptyPost(): PostValues {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date())
  return { title: '', slug: '', date: today, category: 'study', summary: '', body: '', pinned: false, draft: true }
}

// 글 쓰기와 고치기(/write/new, /write/:id).
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  if (params.id === NEW) return { post: emptyPost() }
  const { data: post, error } = await supabase.from('posts').select(COLUMNS).eq('id', params.id).maybeSingle()
  if (error || !post) throw data(null, { status: 404 })
  return { post }
}

// 저장과 삭제. 권한이 없으면 바뀐 줄이 없어 single()이 오류를 돌려준다.
export async function clientAction({ params, request }: Route.ClientActionArgs): Promise<{ errors: PostErrors } | Response> {
  const form = await request.formData()

  if (form.get('intent') === 'delete') {
    const { error } = await supabase.from('posts').delete().eq('id', params.id).select('id').single()
    if (error) {
      console.error('글을 삭제하지 못했다', error)
      toast.error(MESSAGE.WRITE_DELETE_FAILED, TOAST)
      return { errors: {} }
    }
    toast.success(MESSAGE.WRITE_DELETED, TOAST)
    return redirect('/write')
  }

  const { values, errors } = parsePostForm(form)
  if (Object.keys(errors).length > 0) return { errors }

  const isNew = params.id === NEW
  const query = isNew ? supabase.from('posts').insert(values) : supabase.from('posts').update(values).eq('id', params.id)
  const { data: saved, error } = await query.select('id').single()
  if (error?.code === DUPLICATE) return { errors: { slug: MESSAGE.WRITE_ERROR_SLUG_TAKEN } }
  if (error) {
    console.error('글을 저장하지 못했다', error)
    toast.error(MESSAGE.WRITE_SAVE_FAILED, TOAST)
    return { errors: {} }
  }
  toast.success(values.draft ? MESSAGE.WRITE_SAVED_DRAFT : MESSAGE.WRITE_SAVED_PUBLIC, TOAST)
  return isNew ? redirect(`/write/${saved.id}`, { status: 303 }) : { errors: {} }
}

export default function WritePostRoute({ loaderData, actionData, params }: Route.ComponentProps) {
  // 다른 글로 옮기면 폼을 새로 그려 앞 글의 입력값이 남지 않게 한다.
  return <PostEditor key={params.id} post={loaderData.post} isNew={params.id === NEW} errors={actionData?.errors ?? NO_ERRORS} />
}
