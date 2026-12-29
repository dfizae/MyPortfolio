// Supabase의 글을 읽는다. 서버(빌드, 요청을 받는 loader)에서만 실행되고 브라우저 번들에는 들어가지 않는다.
// 로그인하지 않은 방문자와 같은 권한으로 읽는다. 초안은 DB의 권한 규칙이 내주지 않는다.
import { createClient } from '@supabase/supabase-js'
import { PINNED_POST_COUNT, POST_CATEGORIES, RECENT_POST_COUNT, type Post, type PostCategory, type PostSummary } from '../constants/Posts'
import { SUPABASE } from '../constants/Supabase'
import type { Database } from '../types/database'

// 응답 없이 멈춘 요청을 끊는 시간(ms). 끊긴 읽기 요청은 supabase-js가 1초 뒤 다시 보낸다.
// 제한이 없으면 요청 하나만 멈춰도 홈을 미리 만드는 10초를 넘겨 배포가 실패한다(2026-12-17 운영 배포에서 확인).
const REQUEST_TIMEOUT_MS = 2500

// 패키지의 db.timeout은 끊은 뒤 다시 보내지 않아 fetch에 직접 건다.
const supabase = createClient<Database>(SUPABASE.URL, SUPABASE.PUBLISHABLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
  global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) }) },
})

const SUMMARY_COLUMNS = 'slug, title, date, category, summary, pinned, thumbnail'

// DB가 분류를 세 값으로 제한하므로(posts_category_check) 타입만 좁힌다.
function toSummary(row: Omit<PostSummary, 'category'> & { category: string }): PostSummary {
  return { ...row, category: row.category as PostCategory }
}

// 공개한 글의 요약 목록. 최근 날짜 순.
export async function getPostSummaries(): Promise<PostSummary[]> {
  const { data, error } = await supabase
    .from('posts')
    .select(SUMMARY_COLUMNS)
    .eq('draft', false)
    .order('date', { ascending: false })
    .order('slug')
  if (error) throw new Error(`글 목록을 읽지 못했다: ${error.message}`)
  return data.map(toSummary)
}

// 여닫는 창에 보일 분류. 분류마다 글이 minPostsForNav편 이상일 때만 넣는다.
export function getNavCategoryIds(posts: PostSummary[]): PostCategory[] {
  return POST_CATEGORIES.filter((c) => posts.filter((p) => p.category === c.id).length >= c.minPostsForNav).map((c) => c.id)
}

// 홈과 여닫는 창에 보일 글: 대표 글(pinned)을 먼저 뽑고, 최근 글은 대표 글을 뺀 나머지에서 뽑는다.
export function pickPosts(posts: PostSummary[]): { pinned: PostSummary[]; recent: PostSummary[] } {
  const pinned = posts.filter((p) => p.pinned).slice(0, PINNED_POST_COUNT)
  return { pinned, recent: posts.filter((p) => !pinned.includes(p)).slice(0, RECENT_POST_COUNT) }
}

// 공개한 글 하나를 본문 HTML, md 원문과 함께 돌려준다. 없거나 초안이면 null.
// md를 HTML로 바꾸는 코드(markdown.ts)는 글 상세에서만 쓰므로 여기서, DB를 읽는 동안 함께 불러온다.
// 글이 없을 때도 불러오므로, 배포한 서버에 파서나 하이라이터 패키지가 빠졌으면 공개한 글이 없어도 없는 글 주소에서 바로 드러난다.
export async function getPost(slug: string): Promise<Post | null> {
  const [{ data, error }, { renderMarkdown }] = await Promise.all([
    supabase.from('posts').select(`${SUMMARY_COLUMNS}, body`).eq('slug', slug).eq('draft', false).maybeSingle(),
    import('./markdown'),
  ])
  if (error) throw new Error(`글을 읽지 못했다: ${error.message}`)
  if (!data) return null
  const { body, ...summary } = data
  const html = await renderMarkdown(body)
  return { ...toSummary(summary), html, markdown: body.trim() }
}
