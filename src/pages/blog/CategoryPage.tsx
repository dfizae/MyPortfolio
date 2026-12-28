import type { PostSummary } from '../../constants/Posts'
import { MESSAGE } from '../../constants/Text'
import BlogLayout from './BlogLayout'
import CategoryTabs from './CategoryTabs'
import PostList from './PostList'

// 글 목록 화면: 머리말(영문 라벨, 제목, 설명), 분류 탭, 글 목록 (DESIGN.md §7 글 목록 머리말).
// 전체 목록(/blog)과 분류별 목록(/study 등)이 함께 쓰고, 어느 분류인지는 탭이 알린다. 글이 없으면 안내 문구를 보여 준다.
export default function CategoryPage({ posts }: { posts: PostSummary[] }) {
  return (
    <BlogLayout>
      <header className="flex flex-col gap-2">
        <p className="text-sm font-bold text-brand">{MESSAGE.BLOG_LABEL}</p>
        <h1 className="text-3xl leading-snug font-bold text-balance text-ink md:text-4xl">{MESSAGE.BLOG_HEADING}</h1>
        <p className="text-ink-muted">{MESSAGE.BLOG_DESCRIPTION}</p>
      </header>
      <CategoryTabs />
      {posts.length > 0 ? <PostList posts={posts} /> : <p className="text-ink-muted">{MESSAGE.POSTS_EMPTY}</p>}
    </BlogLayout>
  )
}
