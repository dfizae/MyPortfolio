import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet'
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
// lg 이상은 한 줄에 다 보이고, 그 아래에서는 메뉴 버튼으로 오른쪽에서 여는 메뉴(shadcn/ui Sheet)에 담는다.
export default function Gnb({ menus, anchorPrefix = '', categories = [] }: GnbProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);

    // 메뉴를 연 채로 화면이 lg 이상으로 넓어지면 닫는다. 메뉴 버튼이 사라져 뒤 화면의 잠금만 남기 때문이다.
    useEffect(() => {
        if (!isMenuOpen) return;
        const desktop = window.matchMedia?.('(min-width: 64rem)');
        desktop?.addEventListener('change', closeMenu);
        return () => desktop?.removeEventListener('change', closeMenu);
    }, [isMenuOpen]);

    return (
        <header className="sticky top-0 z-30 w-full border-b border-night-muted/30 bg-night">
            <div className="relative flex h-16 items-center justify-between px-5 lg:px-8">
                <Link to="/" className={`text-xl font-extrabold text-night-ink ${FOCUS_CLASS}`}>
                    {MESSAGE.TITLE}
                </Link>

                {/* lg 이상: 가운데 메뉴와 오른쪽 외부 링크 */}
                <nav aria-label={MESSAGE.NAV_LABEL} className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
                    <MenuList menus={menus} anchorPrefix={anchorPrefix} categories={categories} className="flex items-center gap-8" />
                </nav>
                <div className="hidden lg:block">
                    <ExternalLinks />
                </div>

                {/* lg 미만: 메뉴 버튼과 오른쪽에서 열리는 메뉴 */}
                <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                    <SheetTrigger
                        aria-label={MESSAGE.MENU_OPEN}
                        className={`flex size-10 items-center justify-center text-night-ink lg:hidden ${FOCUS_CLASS}`}
                    >
                        <Menu aria-hidden="true" className="size-6" />
                    </SheetTrigger>
                    <SheetContent closeLabel={MESSAGE.MENU_CLOSE}>
                        <SheetTitle className="sr-only">{MESSAGE.NAV_LABEL}</SheetTitle>
                        <nav aria-label={MESSAGE.NAV_LABEL} className="flex flex-col gap-5 text-xl font-bold">
                            <MenuList menus={menus} anchorPrefix={anchorPrefix} categories={categories} className="flex flex-col gap-5" onNavigate={closeMenu} />
                            <div aria-hidden="true" className="h-px w-full bg-night-muted/40" />
                            <ExternalLinks />
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}
