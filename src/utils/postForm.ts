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
  // 브라우저는 폼을 보낼 때 여러 줄 칸의 줄바꿈을 \r\n으로 바꾸고, 화면의 칸은 \n으로 돌려준다. 어느 쪽에서 읽어도 \n이 되게 맞춘다.
  // 맞추지 않으면 DB에 \r\n이 저장되고, 저장한 글이 화면의 입력값과 달라 고친 것이 없어도 나가기 확인 창이 뜬다.
  const raw = (name: string) => String(form.get(name) ?? '').replace(/\r\n?/g, '\n')
  const text = (name: string) => raw(name).trim()
  const values: PostValues = {
    title: text('title'),
    slug: text('slug'),
    date: text('date'),
    category: text('category'),
    summary: text('summary'),
    body: raw('body'),
    pinned: form.has('pinned'),
    // "임시저장"으로 보내면 공개하기를 골라 두었어도 초안으로 저장한다.
    draft: form.get('intent') === 'draft' || !form.has('published'),
    thumbnail: text('thumbnail') || null,
  }
  const picked = form.get('thumbnailFile')
  const file = picked instanceof File && picked.size > 0 ? picked : null

  const errors: PostErrors = {}
  // 제목과 요약은 공개하는 글에만 꼭 있어야 한다. 초안은 비운 채 저장한다(DESIGN.md §7.7).
  if (!values.draft && !values.title) errors.title = MESSAGE.WRITE_ERROR_REQUIRED
  if (!values.draft && !values.summary) errors.summary = MESSAGE.WRITE_ERROR_REQUIRED
  // 주소는 비워도 된다. 비우면 저장할 때 글의 날짜로 채운다(pickDateSlug, DESIGN.md §7.7).
  if (values.slug && !SLUG.test(values.slug)) errors.slug = MESSAGE.WRITE_ERROR_SLUG
  if (!DATE.test(values.date)) errors.date = MESSAGE.WRITE_ERROR_REQUIRED
  if (!POST_CATEGORY_IDS.includes(values.category)) errors.category = MESSAGE.WRITE_ERROR_REQUIRED
  return { values, file, errors }
}

// 비워 둔 주소를 대신할 주소를 고른다. 글의 날짜를 쓰고, 이미 있는 주소면 뒤에 -2, -3을 차례로 붙인다.
export function pickDateSlug(date: string, taken: readonly string[]): string {
  if (!taken.includes(date)) return date
  let count = 2
  while (taken.includes(`${date}-${count}`)) count += 1
  return `${date}-${count}`
}
