import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { getNavCategoryIds, getPostSummaries, pickPosts } from './utils/posts.server'
import type { PostSummary } from './constants/Posts'
import './styles/App.css'

// 창에는 제목만 보이므로 주소와 제목만 넘긴다.
const toLink = ({ slug, title }: PostSummary) => ({ slug, title })

// 모든 페이지가 쓰는 값: 여닫는 창에 보일 대표 글, 최근 글, 글 분류.
// DB를 읽지 못해도 창의 글과 분류만 빠지고 페이지는 열리게 한다.
export async function loader() {
  try {
    const posts = await getPostSummaries()
    const { pinned, recent } = pickPosts(posts)
    return { navCategoryIds: getNavCategoryIds(posts), pinned: pinned.map(toLink), recent: recent.map(toLink) }
  } catch (error) {
    console.error('창에 보일 글을 읽지 못했다', error)
    return { navCategoryIds: [], pinned: [], recent: [] }
  }
}

// 모든 페이지의 html 뼈대.
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

// 라우트 화면이 들어가는 자리.
export default function Root() {
  return <Outlet />
}
