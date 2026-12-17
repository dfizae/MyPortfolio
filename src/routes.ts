import { type RouteConfig, index, route } from '@react-router/dev/routes'
import { POST_CATEGORIES } from './constants/Posts'

export default [
  index('routes/home.tsx'),
  // 없는 글 주소는 loader가 404로 끝낸다.
  route('posts/:slug', 'routes/post.tsx'),
  route('blog', 'routes/blog.tsx'),
  // 분류별 목록은 같은 모듈을 주소만 바꿔 쓴다 (/study, /retrospect, /algorithm)
  ...POST_CATEGORIES.map((c) => route(c.path.slice(1), 'routes/category.tsx', { id: `category-${c.id}` })),
  // 글쓰기(본인만). 메뉴에는 넣지 않고 주소로 들어간다.
  route('write', 'routes/write.tsx', [index('routes/write-list.tsx'), route(':id', 'routes/write-post.tsx')]),
  route('auth/callback', 'routes/auth-callback.tsx'),
] satisfies RouteConfig
