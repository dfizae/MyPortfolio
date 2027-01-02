import { Heart } from 'lucide-react'
import { MESSAGE } from '../../constants/Text'
import { formatCount } from '../../utils/formatCount'

// 글 상세의 좋아요 버튼 (DESIGN.md §7 좋아요 버튼). 숫자를 받기 전(likes가 undefined)과 보내는 동안은 누르지 못한다.
export default function LikeButton({
  likes,
  liked,
  isSending,
  onToggle,
}: {
  likes: number | undefined
  liked: boolean
  isSending: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={liked}
      disabled={likes === undefined || isSending}
      className="flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 font-bold text-ink transition-colors duration-200 hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Heart aria-hidden="true" className={`size-5 ${liked ? 'fill-current text-brand' : ''}`} />
      {MESSAGE.POST_LIKE}
      {likes !== undefined && <span className="tabular-nums">{formatCount(likes)}</span>}
    </button>
  )
}
