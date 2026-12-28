import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router'
import useCurrentSection from '../../hooks/useCurrentSection'
import { MESSAGE } from '../../constants/Text'

// 홈의 섹션 순서 (App.tsx). 글 섹션은 비즈가 없지만 바닥색과 초록 원의 자리를 알아야 해서 함께 본다.
const SECTION_IDS = ['hero', 'profile', 'posts', 'skill', 'project', 'contact'] as const

// 홈 오른쪽에 떠 있는 섹션 이동: 세로선으로 이은 구슬과 선을 타고 움직이는 초록 원 (DESIGN.md §7 섹션 비즈).
// lg 미만에서는 보이지 않고 섹션으로 바로 가는 메뉴도 없다 (2026-12-28 사용자 요청으로 여닫는 창의 홈 섹션 메뉴를 뺐다).
export default function SectionBeads({ menus }: { menus: readonly string[] }) {
  const current = useCurrentSection(SECTION_IDS) ?? 'hero'
  const reducesMotion = useReducedMotion()
  // 첫 화면과 Contact는 어두운 면이라 구슬과 선을 밝게 바꾼다.
  const isOnDark = current === 'hero' || current === 'contact'
  const lineClass = isOnDark ? 'before:bg-night-muted' : 'before:bg-ink-muted'
  const beadClass = isOnDark ? 'bg-night-muted group-hover:bg-night-ink' : 'bg-ink-muted group-hover:bg-ink'

  const beads = [MESSAGE.MENU_HERO, ...menus]
  const beadIndex = beads.findIndex((bead) => bead.toLowerCase() === current)
  // 구슬이 없는 글 섹션에서는 초록 원이 앞뒤 섹션(Profile, Skill)의 가운데에 선다.
  const markerIndex = beadIndex >= 0 ? beadIndex : beads.findIndex((bead) => bead.toLowerCase() === 'profile') + 0.5

  return (
    <nav aria-label={MESSAGE.NAV_SECTIONS} className="fixed top-1/2 right-2 z-10 hidden -translate-y-1/2 lg:block">
      <ul className={`relative flex flex-col before:absolute before:inset-y-5 before:left-1/2 before:w-px before:-translate-x-1/2 before:transition-colors before:duration-200 before:content-[''] ${lineClass}`}>
        {beads.map((bead, index) => {
          const isCurrent = index === beadIndex
          return (
            <li key={bead}>
              {/* <a>가 아니라 Link로 둔다. <a>로 #만 바꾸면 ScrollRestoration이 모든 이동을 같은 자리로 기억한다. */}
              <Link
                to={`#${bead.toLowerCase()}`}
                aria-current={isCurrent ? 'location' : undefined}
                className="group relative flex h-10 w-6 items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {/* 지금 섹션의 이름은 본문과 겹치지 않는 너비(xl)에서만 늘 보인다 (DESIGN.md §9 2026-12-18) */}
                <span
                  className={`pointer-events-none absolute right-full whitespace-nowrap rounded-full bg-ink px-2 py-1 text-sm font-medium text-night-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${isCurrent ? 'xl:opacity-100' : ''}`}
                >
                  {bead}
                </span>
                <span aria-hidden="true" className={`size-2.5 rounded-full transition-colors duration-200 ${beadClass}`} />
              </Link>
            </li>
          )
        })}
      </ul>

      {/* 지금 섹션을 가리키는 초록 원. 높이가 구슬 한 칸과 같아 100%마다 한 칸씩 내려간다. */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ y: `${markerIndex * 100}%` }}
        transition={{ duration: reducesMotion ? 0 : 0.5, ease: 'easeOut' }}
        className="pointer-events-none absolute top-0 left-0 flex h-10 w-6 items-center justify-center"
      >
        <span className={`size-4 rounded-full transition-colors duration-200 ${isOnDark ? 'bg-accent' : 'bg-brand'}`} />
      </motion.span>
    </nav>
  )
}
