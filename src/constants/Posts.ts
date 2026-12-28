import { SUPABASE } from './Supabase'
import { MESSAGE } from './Text'

// 글 분류. id는 DB posts.category 값, path는 분류별 목록 주소, label은 페이지 제목,
// navLabel은 여닫는 창의 메뉴 이름. 창에는 글이 minPostsForNav편 이상일 때만 보인다. CS 정리는 공부(study)에 쓴다.
export const POST_CATEGORIES = [
  { id: 'study', path: '/study', label: MESSAGE.POST_CATEGORY_STUDY, navLabel: MESSAGE.NAV_STUDY, minPostsForNav: 1 },
  { id: 'retrospect', path: '/retrospect', label: MESSAGE.POST_CATEGORY_RETROSPECT, navLabel: MESSAGE.NAV_RETROSPECT, minPostsForNav: 1 },
  { id: 'algorithm', path: '/algorithm', label: MESSAGE.POST_CATEGORY_ALGORITHM, navLabel: MESSAGE.NAV_ALGORITHM, minPostsForNav: 1 },
] as const

export type PostCategory = (typeof POST_CATEGORIES)[number]['id']

// 글쓰기 폼의 분류를 검증할 때 쓰는 id 목록.
export const POST_CATEGORY_IDS: readonly string[] = POST_CATEGORIES.map((c) => c.id)

// 글 주소(slug)에 쓸 수 있는 글자: 영문 소문자, 숫자, 낱말 사이의 하이픈. DB의 posts_slug_check와 같다.
export const POST_SLUG_PATTERN = '[a-z0-9]+(?:-[a-z0-9]+)*'

export function getCategory(id: PostCategory) {
  return POST_CATEGORIES.find((c) => c.id === id) ?? POST_CATEGORIES[0]
}

// 글 썸네일을 두는 Supabase Storage의 공개 버킷. 올리기와 지우기는 주인만 한다(supabase/migrations).
export const POST_IMAGE_BUCKET = 'post-images'

export function getThumbnailUrl(fileName: string) {
  return `${SUPABASE.URL}/storage/v1/object/public/${POST_IMAGE_BUCKET}/${fileName}`
}

// 홈의 글 섹션: 대표 글(pinned: true)은 최근 날짜 순으로 3편까지, 그 아래 최근 글은 대표 글을 뺀 5편까지.
export const PINNED_POST_COUNT = 3
export const RECENT_POST_COUNT = 5

// 글 화면에 넘기는 값. 본문 HTML은 서버에서 만든다(md 파서는 브라우저로 보내지 않는다).
export type PostSummary = {
  slug: string
  title: string
  date: string // YYYY-MM-DD
  category: PostCategory
  summary: string
  pinned: boolean
  thumbnail: string | null // 썸네일 그림의 파일 이름. 주소는 getThumbnailUrl로 만든다
}

// markdown은 복사 버튼이 쓰는 원문이다.
export type Post = PostSummary & { html: string; markdown: string }
