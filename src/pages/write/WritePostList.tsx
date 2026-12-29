import { Link } from 'react-router'
import { Plus } from 'lucide-react'
import { getCategory, type PostCategory } from '../../constants/Posts'
import { MESSAGE } from '../../constants/Text'
import { PLAIN_BUTTON_CLASS, PRIMARY_BUTTON_CLASS } from './styles'

export type WritePostItem = { id: string; title: string; date: string; category: PostCategory; draft: boolean }

// 글쓰기 첫 화면: 새 글 버튼과 초안을 포함한 모든 글. 누르면 고치는 화면으로 간다.
export default function WritePostList({ posts, onLogout }: { posts: WritePostItem[]; onLogout: () => void }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold text-ink lg:text-6xl">{MESSAGE.WRITE_LIST_TITLE}</h1>
        <div className="flex gap-3">
          <button type="button" onClick={onLogout} className={PLAIN_BUTTON_CLASS}>
            {MESSAGE.WRITE_LOGOUT}
          </button>
          <Link to="/write/new" className={`flex items-center gap-2 ${PRIMARY_BUTTON_CLASS}`}>
            <Plus aria-hidden="true" className="size-5" />
            {MESSAGE.WRITE_NEW}
          </Link>
        </div>
      </div>
      {posts.length === 0 ? (
        <p className="text-ink-muted">{MESSAGE.POSTS_EMPTY}</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                to={`/write/${post.id}`}
                className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6 text-ink shadow-lg focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
              >
                <span className="flex gap-2 text-sm text-ink-muted">
                  <span className="font-medium text-brand">{getCategory(post.category).label}</span>
                  <time dateTime={post.date}>{post.date}</time>
                  {post.draft && <span className="font-bold text-ink">{MESSAGE.WRITE_DRAFT_LABEL}</span>}
                </span>
                {/* 임시저장한 초안은 제목이 없을 수 있다 */}
                <span className={`text-2xl font-bold ${post.title ? '' : 'text-ink-muted'}`}>{post.title || MESSAGE.WRITE_UNTITLED}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
