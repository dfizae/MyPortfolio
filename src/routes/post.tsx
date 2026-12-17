import { data } from 'react-router'
import type { Route } from './+types/post'
import { getPost } from '../utils/posts.server'
import { publicPageHeaders } from '../utils/cache.server'
import PostArticle from '../pages/blog/PostArticle'
import { MESSAGE } from '../constants/Text'
import { LINK } from '../constants/HyperLink'

// 글 상세(/posts/:slug). 요청이 올 때 서버에서 글을 찾아 렌더링한다.
export async function loader({ params }: Route.LoaderArgs) {
  const post = await getPost(params.slug)
  if (!post) throw data(null, { status: 404 })
  return post
}

export function headers({ errorHeaders }: Route.HeadersArgs) {
  return publicPageHeaders(errorHeaders)
}

export function meta({ loaderData }: Route.MetaArgs): Route.MetaDescriptors {
  if (!loaderData) return [{ title: MESSAGE.META_TITLE }]
  const title = `${loaderData.title} | ${MESSAGE.META_NAME}`
  return [
    { title },
    { name: 'description', content: loaderData.summary },
    { property: 'og:type', content: 'article' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: loaderData.summary },
    { property: 'og:url', content: new URL(`posts/${loaderData.slug}`, LINK.LINK_SITE).href },
    { property: 'og:locale', content: 'ko_KR' },
  ]
}

export default function PostRoute({ loaderData }: Route.ComponentProps) {
  return <PostArticle post={loaderData} />
}
