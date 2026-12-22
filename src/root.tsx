import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import type { Route } from './+types/root'
import { getNavCategoryIds, getPostSummaries, pickPosts } from './utils/posts.server'
import type { PostSummary } from './constants/Posts'
import { MESSAGE } from './constants/Text'
import { THEME_COLOR } from './constants/Theme'
import ErrorPage from './pages/error/ErrorPage'
import SkipLink from './components/common/SkipLink'
import './styles/fonts.css'
import './styles/App.css'

// 창에는 제목만 보이므로 주소와 제목만 넘긴다.
const toLink = ({ slug, title }: PostSummary) => ({ slug, title })

// 모든 페이지가 쓰는 값: 여닫는 창에 보일 대표 글, 최근 글, 글 분류.
// DB를 읽지 못해도 창의 글과 분류만 빠지고 페이지는 열리게 한다. 그때는 null을 돌려줘 글이 0편인 것과 구분한다.
export async function loader() {
  try {
    const posts = await getPostSummaries()
    const { pinned, recent } = pickPosts(posts)
    return { navCategoryIds: getNavCategoryIds(posts), pinned: pinned.map(toLink), recent: recent.map(toLink) }
  } catch (error) {
    console.error('창에 보일 글을 읽지 못했다', error)
    return null
  }
}

// loader가 던진 404 응답(없는 글)과 맞는 라우트가 없는 주소가 여기에 해당한다.
const isNotFound = (error: unknown) => isRouteErrorResponse(error) && error.status === 404

// 오류 화면의 제목. 오류가 나면 아래 라우트의 meta는 불리지 않고 이 값만 쓰인다. 검색에서는 뺀다.
export function meta({ error }: Route.MetaArgs): Route.MetaDescriptors {
  if (!error) return [{ title: MESSAGE.META_TITLE }]
  const heading = isNotFound(error) ? MESSAGE.ERROR_NOT_FOUND_TITLE : MESSAGE.ERROR_FAILED_TITLE
  return [{ title: `${heading} | ${MESSAGE.META_NAME}` }, { name: 'robots', content: 'noindex' }]
}

// 모든 페이지의 html 뼈대.
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content={THEME_COLOR} />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <Meta />
        <Links />
      </head>
      <body>
        <SkipLink />
        {children}
        <ScrollRestoration />
        <Scripts />
        {/* 방문 통계(Vercel Web Analytics). 스크립트 주소(/_vercel/insights)는 Vercel에만 있어, 다른 곳에서 빌드한 번들에는 넣지 않는다. */}
        {__ON_VERCEL__ && <Analytics />}
      </body>
    </html>
  )
}

// 라우트 화면이 들어가는 자리.
export default function Root() {
  return <Outlet />
}

// 아래 라우트의 loader나 화면이 던진 오류를 받아 안내 화면으로 바꾼다. 오류 내용은 화면에 내보내지 않는다.
// 라우트마다 두지 않고 여기 하나만 둔다: 어느 화면에서 실패해도 헤더와 돌아갈 링크가 같아야 한다.
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  return <ErrorPage notFound={isNotFound(error)} />
}
