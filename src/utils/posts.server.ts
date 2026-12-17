// Supabase의 글을 읽는다. 서버(빌드, 요청을 받는 loader)에서만 실행되고 브라우저 번들에는 들어가지 않는다.
// 로그인하지 않은 방문자와 같은 권한으로 읽는다. 초안은 DB의 권한 규칙이 내주지 않는다.
import { createClient } from '@supabase/supabase-js'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import { POST_CATEGORIES, type Post, type PostCategory, type PostSummary } from '../constants/Posts'
import { SUPABASE } from '../constants/Supabase'
import type { Database } from '../types/database'

const supabase = createClient<Database>(SUPABASE.URL, SUPABASE.PUBLISHABLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
})

const SUMMARY_COLUMNS = 'slug, title, date, category, summary, pinned'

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

// 위쪽 메뉴에 보일 분류. 분류마다 글이 minPostsForNav편 이상일 때만 넣는다.
export function getNavCategoryIds(posts: PostSummary[]): PostCategory[] {
  return POST_CATEGORIES.filter((c) => posts.filter((p) => p.category === c.id).length >= c.minPostsForNav).map((c) => c.id)
}

// 공개한 글 하나를 본문 HTML, md 원문과 함께 돌려준다. 없거나 초안이면 null.
// md 안의 HTML 태그는 remark-rehype가 버리므로 화면에 들어가지 않는다.
export async function getPost(slug: string): Promise<Post | null> {
  const { data, error } = await supabase.from('posts').select(`${SUMMARY_COLUMNS}, body`).eq('slug', slug).eq('draft', false).maybeSingle()
  if (error) throw new Error(`글을 읽지 못했다: ${error.message}`)
  if (!data) return null
  const { body, ...summary } = data
  const html = String(await unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeStringify).process(body))
  return { ...toSummary(summary), html, markdown: body.trim() }
}
