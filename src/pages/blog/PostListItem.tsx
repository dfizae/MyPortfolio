import { Link } from 'react-router'
import { getCategory, getThumbnailUrl, type PostSummary } from '../../constants/Posts'
import useToday from '../../hooks/useToday'
import { formatPostDate } from '../../utils/relativeDate'

// 글 목록의 한 줄 (DESIGN.md §7 글 목록 행): 왼쪽에 분류, 제목, 두 줄까지의 요약, 날짜, 오른쪽에 썸네일(있는 글만).
// 날짜는 서버가 준 HTML에는 그대로 있고, 브라우저에서 방문자의 오늘 기준으로 "3일 전"처럼 바뀐다.
export default function PostListItem({ post }: { post: PostSummary }) {
  const today = useToday()
  return (
    <li>
      <Link
        to={`/posts/${post.slug}`}
        className="group flex items-center gap-4 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:gap-8"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="text-sm font-medium text-brand">{getCategory(post.category).label}</span>
          <span className="flex flex-col gap-1">
            <span className="text-xl font-bold text-ink transition-colors duration-200 group-hover:text-brand">{post.title}</span>
            <span className="line-clamp-2 text-ink-muted">{post.summary}</span>
          </span>
          <time dateTime={post.date} className="text-sm text-ink-muted tabular-nums">
            {today ? formatPostDate(post.date, today) : post.date}
          </time>
        </span>
        {/* 썸네일은 꾸밈이라 읽지 않게 한다. 링크의 이름은 제목이 맡는다 */}
        {post.thumbnail && (
          <img
            src={getThumbnailUrl(post.thumbnail)}
            alt=""
            width={480}
            height={320}
            loading="lazy"
            decoding="async"
            className="aspect-3/2 w-24 shrink-0 rounded-lg border border-line bg-ink/5 object-cover md:w-40"
          />
        )}
      </Link>
    </li>
  )
}
