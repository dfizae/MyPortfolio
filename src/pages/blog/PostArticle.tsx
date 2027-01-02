import { Link } from 'react-router'
import { ArrowLeft, Eye } from 'lucide-react'
import { getCategory, getThumbnailUrl, type Post } from '../../constants/Posts'
import { MESSAGE } from '../../constants/Text'
import { Toaster } from '../../components/ui/sonner'
import usePostStats from '../../hooks/usePostStats'
import { formatCount } from '../../utils/formatCount'
import BlogLayout from './BlogLayout'
import CopyMarkdownButton from './CopyMarkdownButton'
import LikeButton from './LikeButton'
import OwnerEditLink from './OwnerEditLink'
import PostBody from './PostBody'

// 글 상세 화면: 썸네일을 바탕으로 깐 머리말 띠(분류, 제목, 날짜와 조회수), 그 아래 본문 칸에 홈으로 가는 버튼과
// 마크다운 복사 버튼(주인에게는 수정 링크도), 본문, 좋아요 버튼 (DESIGN.md §7 글 상세 머리말, 좋아요 버튼).
export default function PostArticle({ post }: { post: Post }) {
  const category = getCategory(post.category)
  const { stats, liked, isSending, toggleLike } = usePostStats(post.slug)

  const hero = (
    <header className="relative isolate flex w-full justify-center bg-night px-4 py-16 md:px-12 md:py-24">
      {/* 처음부터 보이는 자리라 늦게 받지 않는다. 글자가 읽히도록 어두운 면을 덮는다 */}
      {post.thumbnail && (
        <>
          <img
            src={getThumbnailUrl(post.thumbnail)}
            alt=""
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-night/70" />
        </>
      )}
      <div className="flex w-full max-w-3xl flex-col items-center gap-4 text-center text-night-ink">
        <Link
          to={category.path}
          className="rounded-full bg-brand px-4 py-1.5 font-bold text-brand-ink transition-colors duration-200 hover:bg-brand-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-night focus-visible:outline-none"
        >
          {category.label}
        </Link>
        <h1 className="text-3xl leading-snug font-bold text-balance md:text-4xl">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm tabular-nums">
          <time dateTime={post.date}>{post.date}</time>
          {stats && (
            <span className="flex items-center gap-1.5">
              <Eye aria-hidden="true" className="size-5" />
              <span className="sr-only">{MESSAGE.POST_VIEWS}</span>
              {formatCount(stats.views)}
            </span>
          )}
        </div>
      </div>
    </header>
  )

  return (
    <BlogLayout width="article" hero={hero}>
      <div className="flex items-center gap-4 text-sm text-ink-muted">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-base font-bold text-ink transition-colors duration-200 hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
          {MESSAGE.POSTS_BACK_HOME}
        </Link>
        <CopyMarkdownButton markdown={post.markdown} />
        <OwnerEditLink slug={post.slug} />
      </div>
      <article className="text-ink">
        {/* 본문 HTML은 서버가 md에서 만든다 (posts.server.ts의 getPost) */}
        <PostBody html={post.html} />
      </article>
      {/* 숫자를 읽지 못했으면(null) 버튼을 그리지 않는다 */}
      {stats !== null && (
        <div className="flex justify-center border-t border-line pt-8">
          <LikeButton likes={stats?.likes} liked={liked} isSending={isSending} onToggle={toggleLike} />
        </div>
      )}
      <Toaster />
    </BlogLayout>
  )
}
