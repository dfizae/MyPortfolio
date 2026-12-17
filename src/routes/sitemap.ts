import { LINK } from '../constants/HyperLink'
import { POST_CATEGORIES } from '../constants/Posts'
import { publicPageHeaders } from '../utils/cache.server'
import { getNavCategoryIds, getPostSummaries } from '../utils/posts.server'

// 검색 로봇이 읽는 페이지 목록(/sitemap.xml). 공개한 글은 자동으로 들어가고, 글이 없는 분류 목록은 뺀다.
export async function loader() {
  const posts = await getPostSummaries()
  const navCategoryIds = getNavCategoryIds(posts)
  const paths = [
    '/',
    '/blog',
    ...POST_CATEGORIES.filter((c) => navCategoryIds.includes(c.id)).map((c) => c.path),
    ...posts.map((post) => `/posts/${post.slug}`),
  ]
  const urls = paths.map((path) => `  <url><loc>${new URL(path, LINK.LINK_SITE).href}</loc></url>`)
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n')

  const headers = new Headers(publicPageHeaders(undefined))
  headers.set('Content-Type', 'application/xml; charset=utf-8')
  return new Response(xml, { headers })
}
