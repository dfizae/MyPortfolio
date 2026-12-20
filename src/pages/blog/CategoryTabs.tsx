import { NavLink } from 'react-router'
import { POST_CATEGORIES } from '../../constants/Posts'
import { MESSAGE } from '../../constants/Text'
import useBlogMenu from '../../hooks/useBlogMenu'

const TAB_CLASS =
  '-mb-px block border-b-2 border-transparent py-3 font-medium whitespace-nowrap text-ink-muted transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand aria-[current=page]:border-brand aria-[current=page]:text-brand'

// 글 목록 위의 분류 탭 (DESIGN.md §7 분류 탭): 전체와, 글이 있는 분류만 보인다.
// 탭은 이미 있는 주소(/blog, /study 등)로 가는 링크라 고른 분류가 주소에 남는다.
export default function CategoryTabs() {
  const visiblePaths = useBlogMenu().categories.map((c) => c.path)
  const categories = POST_CATEGORIES.filter((c) => visiblePaths.includes(c.path))
  if (categories.length === 0) return null

  const tabs = [{ path: '/blog', label: MESSAGE.BLOG_TAB_ALL }, ...categories]
  return (
    <nav aria-label={MESSAGE.NAV_CATEGORIES}>
      <ul className="flex gap-4 border-b border-line md:gap-6">
        {tabs.map(({ path, label }) => (
          <li key={path}>
            <NavLink to={path} className={TAB_CLASS}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
