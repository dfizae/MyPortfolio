import { useRouteLoaderData } from 'react-router'
import type { loader as rootLoader } from '../root'
import { POST_CATEGORIES } from '../constants/Posts'

type PostLink = { slug: string; title: string }

export type BlogMenu = {
  pinned: PostLink[]
  recent: PostLink[]
  categories: { path: string; label: string }[]
}

// 루트 loader가 정한 글과 분류를 여닫는 창에 쓸 모양으로 돌려준다.
export default function useBlogMenu(): BlogMenu {
  const data = useRouteLoaderData<typeof rootLoader>('root')
  const ids: readonly string[] = data?.navCategoryIds ?? []
  return {
    pinned: data?.pinned ?? [],
    recent: data?.recent ?? [],
    categories: POST_CATEGORIES.filter((c) => ids.includes(c.id)).map((c) => ({ path: c.path, label: c.navLabel })),
  }
}
