import { Link } from 'react-router'
import { getCategory, type PostSummary } from '../../constants/Posts'

// 글 목록의 한 행: 왼쪽에 제목과 요약, 오른쪽(md 미만은 아래)에 분류와 날짜. 누르면 글 상세로 간다.
// 행 패턴은 DESIGN.md §7 글 목록 행. 행 사이의 선은 PostList가 긋는다.
export default function PostListItem({ post }: { post: PostSummary }) {
  return (
    <li>
      <Link
        to={`/posts/${post.slug}`}
        className="group flex flex-col gap-2 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:flex-row md:items-baseline md:justify-between md:gap-8"
      >
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-xl font-bold text-ink transition-colors duration-200 group-hover:text-brand">{post.title}</span>
          <span className="text-ink-muted">{post.summary}</span>
        </span>
        <span className="flex shrink-0 gap-2 text-sm text-ink-muted">
          <span className="font-medium text-brand">{getCategory(post.category).label}</span>
          <time dateTime={post.date} className="tabular-nums">{post.date}</time>
        </span>
      </Link>
    </li>
  )
}
