import { POST_CATEGORY_IDS, POST_SLUG_PATTERN } from '../constants/Posts'
import { MESSAGE } from '../constants/Text'
import type { Database } from '../types/database'

export type PostValues = Required<Database['public']['Tables']['posts']['Insert']>
export type PostErrors = Partial<Record<'title' | 'slug' | 'date' | 'category' | 'summary' | 'thumbnailFile', string>>

const SLUG = new RegExp(`^(?:${POST_SLUG_PATTERN})$`)
const DATE = /^\d{4}-\d{2}-\d{2}$/

// 두 글의 내용이 같은지 본다. 저장하지 않은 내용이 있는지 확인할 때 쓴다.
export function isSamePost(a: PostValues, b: PostValues): boolean {
  return (Object.keys(a) as (keyof PostValues)[]).every((key) => a[key] === b[key])
}

// 글쓰기 폼의 입력을 DB에 넣을 값으로 바꾼다. 잘못된 칸이 있으면 칸마다 안내 문구를 돌려준다. 기준은 DB의 제약과 같다.
// file은 새로 고른 썸네일 그림이다(고르지 않았으면 null). 저장할 때 올리고 그 파일 이름이 values.thumbnail을 대신한다.
export function parsePostForm(form: FormData): { values: PostValues; file: File | null; errors: PostErrors } {
  const text = (name: string) => String(form.get(name) ?? '').trim()
  const values: PostValues = {
    title: text('title'),
    slug: text('slug'),
    date: text('date'),
    category: text('category'),
    summary: text('summary'),
    body: String(form.get('body') ?? ''),
    pinned: form.has('pinned'),
    draft: !form.has('published'),
    thumbnail: text('thumbnail') || null,
  }
  const picked = form.get('thumbnailFile')
  const file = picked instanceof File && picked.size > 0 ? picked : null

  const errors: PostErrors = {}
  if (!values.title) errors.title = MESSAGE.WRITE_ERROR_REQUIRED
  if (!values.summary) errors.summary = MESSAGE.WRITE_ERROR_REQUIRED
  if (!SLUG.test(values.slug)) errors.slug = MESSAGE.WRITE_ERROR_SLUG
  if (!DATE.test(values.date)) errors.date = MESSAGE.WRITE_ERROR_REQUIRED
  if (!POST_CATEGORY_IDS.includes(values.category)) errors.category = MESSAGE.WRITE_ERROR_REQUIRED
  return { values, file, errors }
}
