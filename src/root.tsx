import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { getNavCategoryIds, getPostSummaries } from './utils/posts.server'
import './styles/App.css'

// 모든 페이지가 쓰는 값: 위쪽 메뉴에 보일 글 분류.
// DB를 읽지 못해도 메뉴의 분류 링크만 빠지고 페이지는 열리게 한다.
export async function loader() {
  try {
    return { navCategoryIds: getNavCategoryIds(await getPostSummaries()) }
  } catch (error) {
    console.error('메뉴의 글 분류를 읽지 못했다', error)
    return { navCategoryIds: [] }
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
