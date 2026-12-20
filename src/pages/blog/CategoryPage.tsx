import type { PostSummary } from '../../constants/Posts'
import { MESSAGE } from '../../constants/Text'
import BlogLayout from './BlogLayout'
import CategoryTabs from './CategoryTabs'
import PostList from './PostList'

// 글 목록 화면. 전체 목록(/blog)과 분류별 목록(/study 등)이 함께 쓰고, 어느 분류인지는 탭이 알린다.
// 글이 없으면 안내 문구를 보여 준다.
export default function CategoryPage({ posts }: { posts: PostSummary[] }) {
  return (
    <BlogLayout>
      <h1 className="text-4xl lg:text-6xl font-bold text-ink">{MESSAGE.BLOG_TITLE}</h1>
      <CategoryTabs />
      {posts.length > 0 ? <PostList posts={posts} /> : <p className="text-ink-muted">{MESSAGE.POSTS_EMPTY}</p>}
    </BlogLayout>
  )
}
