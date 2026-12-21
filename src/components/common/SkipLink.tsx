import { MESSAGE } from '../../constants/Text'
import { MAIN_ID } from '../../constants/Anchor'

// 키보드로 Tab을 처음 누르면 나타나는 링크. 헤더의 링크들을 건너뛰어 본문(<main>)으로 간다 (DESIGN.md §7).
// 평소에는 화면 위쪽 밖에 두고 포커스를 받으면 헤더 위로 내린다. 일반 링크라 스크립트가 실행되기 전에도 동작한다.
export default function SkipLink() {
  return (
    <a
      href={`#${MAIN_ID}`}
      className="fixed left-4 top-2 z-40 -translate-y-20 rounded-lg bg-brand px-6 py-3 font-bold text-brand-ink focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-night"
    >
      {MESSAGE.SKIP_TO_MAIN}
    </a>
  )
}
