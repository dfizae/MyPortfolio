import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import type { NavCategory } from '../../hooks/useNavCategories'
import { MESSAGE } from '../../constants/Text'
import { IMAGE_INFO } from '../../constants/ImageInfo'
import { LINK } from '../../constants/HyperLink'

const FOCUS_CLASS = 'rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
// hover는 굵기를 바꾸지 않고 밑줄만 늘린다. 굵기가 바뀌면 옆 메뉴가 밀린다 (DESIGN.md §7 내비 링크).
const LINK_CLASS = `relative inline-block whitespace-nowrap text-night-ink before:absolute before:bottom-0 before:left-0 before:block before:h-0.5 before:w-0 before:bg-night-ink before:transition-all before:duration-200 before:content-[''] hover:before:w-full ${FOCUS_CLASS}`

const EXTERNAL_LINKS = [
    { src: '/images/icons/github-mark.svg', alt: IMAGE_INFO.GITHUB_ALT, href: LINK.LINK_GITHUB },
    { src: '/images/icons/velog-mark.svg', alt: IMAGE_INFO.VELOG_ALT, href: LINK.LINK_VELOG },
    { src: '/images/icons/Naver-mark.svg', alt: IMAGE_INFO.NBLOG_ALT, href: LINK.LINK_NBLOG },
]

type GnbProps = {
    menus: readonly string[];
    // 홈 밖(글 페이지)에서는 '/'를 붙여 홈의 해당 섹션으로 이동한다
    anchorPrefix?: string;
    // 글 분류 링크. 섹션 메뉴 뒤에 구분선을 두고 잇는다 (DESIGN.md §7)
    categories?: NavCategory[];
};

type MenuListProps = Required<GnbProps> & { className: string; onNavigate?: () => void };

// 섹션 메뉴, 구분선, 글 분류 링크. 데스크톱 줄과 모바일 펼침 메뉴가 같은 목록을 쓴다.
// 섹션 메뉴도 <a>가 아니라 Link로 둔다. <a>로 #만 바꾸면 ScrollRestoration이 모든 이동을 같은 자리로 기억해, 두 번째 메뉴부터 앞 섹션으로 되돌린다.
function MenuList({ menus, anchorPrefix, categories, className, onNavigate }: MenuListProps) {
    return (
        <ul className={className}>
            {menus.map((menu) => (
                <li key={menu}>
                    <Link to={`${anchorPrefix}#${menu.toLowerCase()}`} className={LINK_CLASS} onClick={onNavigate}>
                        {menu}
                    </Link>
                </li>
            ))}
            {categories.length > 0 && <li aria-hidden="true" className="h-px w-full bg-night-muted/40 lg:h-4 lg:w-px" />}
            {categories.map((category) => (
                <li key={category.path}>
                    <NavLink to={category.path} className={LINK_CLASS} onClick={onNavigate}>
                        {category.label}
                    </NavLink>
                </li>
            ))}
        </ul>
    );
}

function ExternalLinks() {
    return (
        <ul className="flex gap-3">
            {EXTERNAL_LINKS.map((link) => (
                <li key={link.href}>
                    <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex size-9 items-center justify-center rounded-full bg-surface transition-all duration-200 hover:ring-2 hover:ring-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                        <img src={link.src} alt={link.alt} className="size-5" />
                    </a>
                </li>
            ))}
        </ul>
    );
}

// 모든 페이지 위에 고정된 헤더 (어두운 면): 로고, 메뉴, 외부 링크 (DESIGN.md §7 헤더, §9 2026-11-30).
// lg 이상은 한 줄에 다 보이고, 그 아래에서는 메뉴 버튼으로 펼친다.
export default function Gnb({ menus, anchorPrefix = '', categories = [] }: GnbProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="sticky top-0 z-30 w-full border-b border-night-muted/30 bg-night">
            <div className="relative flex h-16 items-center justify-between px-5 lg:px-8">
                <Link to="/" className={`text-xl font-extrabold text-night-ink ${FOCUS_CLASS}`} onClick={closeMenu}>
                    {MESSAGE.TITLE}
                </Link>

                {/* lg 이상: 가운데 메뉴와 오른쪽 외부 링크 */}
                <nav aria-label={MESSAGE.NAV_LABEL} className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
                    <MenuList menus={menus} anchorPrefix={anchorPrefix} categories={categories} className="flex items-center gap-8" />
                </nav>
                <div className="hidden lg:block">
                    <ExternalLinks />
                </div>

                {/* lg 미만: 메뉴 버튼 */}
                <button
                    type="button"
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    aria-label={isMenuOpen ? MESSAGE.MENU_CLOSE : MESSAGE.MENU_OPEN}
                    onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                    className={`flex size-10 items-center justify-center text-night-ink lg:hidden ${FOCUS_CLASS}`}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-2">
                        <path strokeLinecap="round" d={isMenuOpen ? 'M5 5l14 14M19 5L5 19' : 'M4 7h16M4 12h16M4 17h16'} />
                    </svg>
                </button>
            </div>

            {/* lg 미만: 펼친 메뉴 */}
            {isMenuOpen && (
                <nav id="mobile-menu" aria-label={MESSAGE.NAV_LABEL} className="absolute left-0 top-full flex w-full flex-col gap-5 bg-ink p-5 text-xl font-bold lg:hidden">
                    <MenuList menus={menus} anchorPrefix={anchorPrefix} categories={categories} className="flex flex-col gap-5" onNavigate={closeMenu} />
                    <div aria-hidden="true" className="h-px w-full bg-night-muted/40" />
                    <ExternalLinks />
                </nav>
            )}
        </header>
    );
}
