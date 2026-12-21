import { useRouteLoaderData } from 'react-router'
import type { loader as rootLoader } from '../root'
import { POST_CATEGORIES } from '../constants/Posts'

type PostLink = { slug: string; title: string }

export type BlogMenu = {
  // 글 목록을 받았는지. 등록하지 않은 주소(루트 loader가 돌지 않는다)와 DB를 읽지 못한 때는 false다
  postsLoaded: boolean
  pinned: PostLink[]
  recent: PostLink[]
  categories: { path: string; label: string }[]
}

// 루트 loader가 정한 글과 분류를 여닫는 창에 쓸 모양으로 돌려준다.
export default function useBlogMenu(): BlogMenu {
  const data = useRouteLoaderData<typeof rootLoader>('root')
  const ids: readonly string[] = data?.navCategoryIds ?? []
  return {
    postsLoaded: data != null,
    pinned: data?.pinned ?? [],
    recent: data?.recent ?? [],
    categories: POST_CATEGORIES.filter((c) => ids.includes(c.id)).map((c) => ({ path: c.path, label: c.navLabel })),
  }
}
