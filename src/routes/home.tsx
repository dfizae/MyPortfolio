import type { Route } from './+types/home'
import App from '../App'
import { MESSAGE } from '../constants/Text'
import { LINK } from '../constants/HyperLink'
import { PINNED_POST_COUNT, RECENT_POST_COUNT } from '../constants/Posts'
import { getPostSummaries } from '../utils/posts.server'

// Google Search Console이 사이트 주인을 확인하는 값. 공개되는 값이고, 지우면 확인이 풀린다.
const GOOGLE_SITE_VERIFICATION = 'Zs1eps2NFQUQTtaQneNCyu8ovHB7FMy2af_KjTE75BE'

// 홈에 넘길 글: 대표 글(pinned)을 먼저 뽑고, 최근 글은 대표 글을 뺀 나머지에서 뽑는다.
// 홈은 빌드 때 미리 만든다. DB를 읽지 못하면 빌드가 멈춰 글이 빠진 홈이 배포되지 않는다.
export async function loader() {
  const posts = await getPostSummaries()
  const pinned = posts.filter((p) => p.pinned).slice(0, PINNED_POST_COUNT)
  const recent = posts.filter((p) => !pinned.includes(p)).slice(0, RECENT_POST_COUNT)
  return { pinned, recent }
}

export function meta(): Route.MetaDescriptors {
  return [
    { title: MESSAGE.META_TITLE },
    { name: 'description', content: MESSAGE.META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: MESSAGE.META_TITLE },
    { property: 'og:description', content: MESSAGE.META_DESCRIPTION },
    { property: 'og:url', content: LINK.LINK_SITE },
    { property: 'og:locale', content: 'ko_KR' },
    { name: 'google-site-verification', content: GOOGLE_SITE_VERIFICATION },
  ]
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return <App pinnedPosts={loaderData.pinned} recentPosts={loaderData.recent} />
}
