import { Link } from 'react-router'
import { getCategory, type PostSummary } from '../../../constants/Posts'

// 홈의 대표 글 한 편: 분류, 날짜, 제목, 요약을 담은 카드. 누르면 글 상세로 간다.
// 카드 패턴(DESIGN.md §7): bg-surface + rounded-2xl + shadow-lg, 흰 바닥과 나뉘게 border-line
export default function PostCard({ post }: { post: PostSummary }) {
  return (
    <li>
      <Link
        to={`/posts/${post.slug}`}
        className="group flex h-full flex-col gap-2 rounded-2xl border border-line bg-surface p-6 text-ink shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:p-8"
      >
        <span className="flex gap-2 text-sm text-ink-muted">
          <span className="font-medium text-brand">{getCategory(post.category).label}</span>
          <time dateTime={post.date}>{post.date}</time>
        </span>
        <span className="text-2xl font-bold text-ink transition-colors duration-200 group-hover:text-brand">{post.title}</span>
        <span className="text-ink-muted">{post.summary}</span>
      </Link>
    </li>
  )
}
