import { Link } from 'react-router'
import MenuPanel from './MenuPanel'
import type { BlogMenu } from '../../hooks/useBlogMenu'
import { MESSAGE } from '../../constants/Text'
import { IMAGE_INFO } from '../../constants/ImageInfo'
import { LINK } from '../../constants/HyperLink'

const EXTERNAL_LINKS = [
    { src: '/images/icons/github-mark.svg', alt: IMAGE_INFO.GITHUB_ALT, href: LINK.LINK_GITHUB },
    { src: '/images/icons/velog-mark.svg', alt: IMAGE_INFO.VELOG_ALT, href: LINK.LINK_VELOG },
    { src: '/images/icons/Naver-mark.svg', alt: IMAGE_INFO.NBLOG_ALT, href: LINK.LINK_NBLOG },
]

type GnbProps = {
    menus: readonly string[];
    // 홈 밖(글 페이지)에서는 '/'를 붙여 홈의 해당 섹션으로 이동한다
    anchorPrefix?: string;
    blog: BlogMenu;
};

// 모든 페이지 위에 고정된 헤더 (어두운 면): 왼쪽에 로고와 외부 링크, 오른쪽에 여닫는 창 버튼 (DESIGN.md §7 헤더, §9 2026-12-18).
// 홈의 섹션 이동은 화면 오른쪽의 SectionBeads가 맡는다.
export default function Gnb({ menus, anchorPrefix = '', blog }: GnbProps) {
    return (
        <header className="sticky top-0 z-30 w-full border-b border-night-muted/30 bg-night">
            <div className="flex h-16 items-center justify-between px-5 lg:px-8">
                <div className="flex items-center gap-4 lg:gap-6">
                    <Link to="/" className="rounded text-xl font-extrabold text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                        {MESSAGE.TITLE}
                    </Link>
                    <ul className="flex gap-2">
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
                </div>
                <MenuPanel menus={menus} anchorPrefix={anchorPrefix} blog={blog} />
            </div>
        </header>
    );
}
