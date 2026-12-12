import { Link } from "react-router";
import { MESSAGE } from "../../constants/Text";
import { LOGO_MARK } from "../../constants/Logo";
import AnimatedLetters from "../../components/common/AnimatedLetters";
import TitleDotGrid from "./TitleDotGrid";

// 부제목은 보조 글자색으로 두고, 3초마다 글자가 왼쪽부터 차례로 밝아졌다 돌아온다 (DESIGN.md §9 2026-11-30).
const SUBTITLE_CLASS = "font-medium text-center text-night-muted leading-normal";
// 띠가 넓은 화면에서도 끊기지 않도록 한 묶음 안에서 특징을 여러 번 되풀이한다.
const TRAIT_REPEAT = 3;

// 로고(MainLogo.svg)를 그대로 옮긴 원: 코드 화면 배경 위의 픽셀 글자. 점선 테두리만 천천히 돌고 글자는 돌지 않는다.
// 글자는 네온 사인처럼 가끔 깜빡인다.
function LogoMark() {
    return (
        <div className="group relative size-70 overflow-hidden rounded-full bg-ink lg:size-90">
            {/* 로고의 코드 화면. 평소에는 흐리고, 원에 커서를 올리면 또렷해진다.
                첫 화면에서 가장 큰 요소(Lighthouse LCP)라 다른 이미지보다 먼저 받는다 (2026-12-01 측정). */}
            <img
                src="/images/pics/logo-code.webp"
                alt=""
                width={720}
                height={720}
                fetchPriority="high"
                className="absolute inset-0 size-full opacity-30 transition-opacity duration-200 group-hover:opacity-100"
            />
            <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-dashed border-code-line motion-safe:animate-ring" />
            <h1 className="absolute inset-0">
                <svg viewBox={LOGO_MARK.viewBox} role="img" aria-label={MESSAGE.TITLE} className="size-full fill-code">
                    {/* 로고의 글자 빛 번짐. 코드 화면 위에서 글자가 묻히지 않게 로고 그대로 둔다 (DESIGN.md §9 2026-11-30). */}
                    <filter id="logo-glow">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="7.5" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 1  0 0 0 0 0.333  0 0 0 1 0" result="glow" />
                        <feMerge>
                            <feMergeNode in="glow" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <g filter="url(#logo-glow)">
                        {/* 네온 사인처럼 가끔 짧게 깜빡인다. 두 줄의 주기를 달리해 따로 깜빡이게 한다 (DESIGN.md §5). */}
                        <path d={LOGO_MARK.tagline} className="motion-safe:animate-flicker-alt" />
                        <path d={LOGO_MARK.title} className="motion-safe:animate-flicker" />
                    </g>
                </svg>
            </h1>
        </div>
    );
}

// 특징을 적은 띠. 같은 묶음 둘을 이어 붙여 왼쪽으로 흘린다. 읽는 내용은 한 번만 따로 둔다.
function TraitMarquee() {
    const traits = Array.from({ length: TRAIT_REPEAT }, () => MESSAGE.TITLE_TRAITS).flat();

    return (
        <div className="overflow-hidden border-t border-night-muted/30 bg-ink py-1.5">
            <p className="sr-only">{MESSAGE.TITLE_TRAITS.join(", ")}</p>
            <div aria-hidden="true" className="flex w-max motion-safe:animate-marquee">
                {[0, 1].map((half) => (
                    <ul key={half} className="flex shrink-0 text-sm font-extrabold uppercase text-night-ink lg:text-base">
                        {traits.map((trait, index) => (
                            <li key={index} className="flex items-center whitespace-nowrap">
                                {trait}
                                <span className="px-6 text-accent lg:px-10">⛦</span>
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

// 첫 화면 (어두운 면): 점 격자 위에 로고 원, 부제목, 블로그 버튼(전체 글 목록 /blog로 간다). 맨 아래에 특징 띠.
// 위에 고정된 헤더 높이만큼 끌어올려 헤더와 합쳐 한 화면을 채운다 (DESIGN.md §7, §9 2026-11-30).
export default function Title() {
    return (
        <section className="relative -mt-16 flex min-h-screen w-full flex-col overflow-hidden bg-night pt-16">
            <div className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 py-8 lg:gap-7">
                <TitleDotGrid />
                <LogoMark />
                <div className="relative block lg:hidden">
                    <AnimatedLetters
                        text={MESSAGE.TITLE_SUB_MOBILE}
                        highlights={MESSAGE.TITLE_HIGHLIGHTS}
                        highlightClassName="text-accent"
                        glint
                        className={`${SUBTITLE_CLASS} text-lg`}
                    />
                </div>
                <div className="relative hidden lg:block">
                    <AnimatedLetters
                        text={MESSAGE.TITLE_SUB_DESKTOP}
                        highlights={MESSAGE.TITLE_HIGHLIGHTS}
                        highlightClassName="text-accent"
                        glint
                        className={`${SUBTITLE_CLASS} text-2xl`}
                    />
                </div>
                <Link
                    to="/blog"
                    className="relative rounded-lg bg-brand px-6 py-3 font-bold text-brand-ink transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                >
                    {MESSAGE.TITLE_CTA} <span aria-hidden="true">→</span>
                </Link>
            </div>
            <TraitMarquee />
        </section>
    );
}
