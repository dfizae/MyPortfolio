import { Link } from 'react-router'
import { getCategory, type Post } from '../../constants/Posts'
import { MESSAGE } from '../../constants/Text'
import { Toaster } from '../../components/ui/sonner'
import BlogLayout from './BlogLayout'
import CopyMarkdownButton from './CopyMarkdownButton'
import PostBody from './PostBody'
import PostThumbnail from './PostThumbnail'

// 글 상세 화면: 홈으로 가는 링크, 분류, 날짜, 마크다운 복사 버튼, 제목과 그 옆의 썸네일(있는 글만), 그 아래 본문.
export default function PostArticle({ post }: { post: Post }) {
  const category = getCategory(post.category)
  return (
    <BlogLayout width="article">
      <Link
        to="/"
        className="self-start rounded text-sm text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {MESSAGE.POSTS_BACK_HOME}
      </Link>
      <article className="flex flex-col gap-8 text-ink">
        <header className="flex flex-col gap-2 border-b-2 border-line pb-4">
          <div className="flex items-center gap-2 text-sm text-ink-muted">
            <Link to={category.path}>{category.label}</Link>
            <time dateTime={post.date}>{post.date}</time>
            <CopyMarkdownButton markdown={post.markdown} />
          </div>
          <div className="flex items-center gap-4 md:gap-8">
            <h1 className="min-w-0 flex-1 text-3xl md:text-4xl font-bold leading-snug text-ink">{post.title}</h1>
            {post.thumbnail && <PostThumbnail fileName={post.thumbnail} className="w-24 md:w-40" lazy={false} />}
          </div>
        </header>
        {/* 본문 HTML은 서버가 md에서 만든다 (posts.server.ts의 getPost) */}
        <PostBody html={post.html} />
      </article>
      <Toaster />
    </BlogLayout>
  )
}
