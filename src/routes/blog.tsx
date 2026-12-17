import type { Route } from './+types/blog'
import { getPostSummaries } from '../utils/posts.server'
import { publicPageHeaders } from '../utils/cache.server'
import CategoryPage from '../pages/blog/CategoryPage'
import { MESSAGE } from '../constants/Text'
import { LINK } from '../constants/HyperLink'

// 전체 글 목록(/blog). 분류를 가리지 않고 최근 날짜 순으로 보여 준다. 첫 화면의 블로그 버튼이 여기로 온다.
export async function loader() {
  return { posts: await getPostSummaries() }
}

export function headers({ errorHeaders }: Route.HeadersArgs) {
  return publicPageHeaders(errorHeaders)
}

export function meta(): Route.MetaDescriptors {
  const title = `${MESSAGE.BLOG_TITLE} | ${MESSAGE.META_NAME}`
  return [
    { title },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:url', content: new URL('blog', LINK.LINK_SITE).href },
    { property: 'og:locale', content: 'ko_KR' },
  ]
}

export default function BlogRoute({ loaderData }: Route.ComponentProps) {
  return <CategoryPage label={MESSAGE.BLOG_TITLE} posts={loaderData.posts} />
}
