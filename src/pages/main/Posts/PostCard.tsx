import { Link } from 'react-router'
import { getCategory, type PostSummary } from '../../../constants/Posts'
import PostThumbnail from '../../blog/PostThumbnail'

// 홈의 대표 글 한 편: 썸네일(있는 글만), 분류, 날짜, 제목, 요약을 담은 카드. 누르면 글 상세로 간다.
// 카드 패턴(DESIGN.md §7): bg-surface + rounded-2xl + shadow-lg, 흰 바닥과 나뉘게 border-line
// 썸네일은 글자 위에 둔다. 카드가 한 칸으로 넓어지는 md에서만 글 목록 행처럼 글자 오른쪽에 둔다(위에 두면 그림이 너무 커진다).
export default function PostCard({ post }: { post: PostSummary }) {
  return (
    <li>
      <Link
        to={`/posts/${post.slug}`}
        className="group flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-6 text-ink shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:flex-row-reverse md:items-center md:gap-8 md:p-8 lg:flex-col lg:items-stretch lg:gap-4"
      >
        {post.thumbnail && <PostThumbnail fileName={post.thumbnail} className="w-full md:w-40 lg:w-full" />}
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="flex gap-2 text-sm text-ink-muted">
            <span className="font-medium text-brand">{getCategory(post.category).label}</span>
            <time dateTime={post.date}>{post.date}</time>
          </span>
          <span className="text-2xl font-bold text-ink transition-colors duration-200 group-hover:text-brand">{post.title}</span>
          <span className="text-ink-muted">{post.summary}</span>
        </span>
      </Link>
    </li>
  )
}
