import { MESSAGE } from "../../constants/Text";
import { LOGO_PIXEL_TAGLINE, LOGO_PIXEL_TITLE } from "../../constants/Logo";
import AnimatedLetters from "../../components/common/AnimatedLetters";
import TitleDotGrid from "./TitleDotGrid";

const SUBTITLE_CLASS = "font-medium text-center text-night-muted leading-normal";
// 띠가 넓은 화면에서도 끊기지 않도록 한 묶음 안에서 특징을 여러 번 되풀이한다.
const TRAIT_REPEAT = 3;

// 로고(MainLogo.svg)와 같은 모양: 어두운 원 안의 픽셀 글자. 점선 테두리만 천천히 돌고 글자는 돌지 않는다.
function LogoMark() {
    return (
        <div className="relative flex size-70 items-center justify-center rounded-full bg-ink lg:size-90">
            <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-dashed border-code-line motion-safe:animate-ring" />
            <div className="relative flex w-2/3 flex-col items-center gap-3 lg:gap-5">
                <svg viewBox={LOGO_PIXEL_TAGLINE.viewBox} aria-hidden="true" className="w-5/6 fill-code/70">
                    <path d={LOGO_PIXEL_TAGLINE.path} />
                </svg>
                <h1 className="w-full">
                    <svg viewBox={LOGO_PIXEL_TITLE.viewBox} role="img" aria-label={MESSAGE.TITLE} className="w-full fill-code">
                        <path d={LOGO_PIXEL_TITLE.path} />
                    </svg>
                </h1>
            </div>
        </div>
    );
}

// 특징을 적은 띠. 같은 묶음 둘을 이어 붙여 왼쪽으로 흘린다. 읽는 내용은 한 번만 따로 둔다.
function TraitMarquee() {
    const traits = Array.from({ length: TRAIT_REPEAT }, () => MESSAGE.TITLE_TRAITS).flat();

    return (
        <div className="overflow-hidden border-t border-night-muted/30 bg-ink py-4 lg:py-5">
            <p className="sr-only">{MESSAGE.TITLE_TRAITS.join(", ")}</p>
            <div aria-hidden="true" className="flex w-max motion-safe:animate-marquee">
                {[0, 1].map((half) => (
                    <ul key={half} className="flex shrink-0 text-lg font-extrabold uppercase text-night-ink lg:text-2xl">
                        {traits.map((trait, index) => (
                            <li key={index} className="flex items-center whitespace-nowrap">
                                {trait}
                                <span className="px-6 text-accent lg:px-10">*</span>
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}

// 첫 화면 (어두운 면): 점 격자 위에 로고 원, 부제목, 프로젝트 버튼. 맨 아래에 특징 띠.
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
                        className={`${SUBTITLE_CLASS} text-lg`}
                    />
                </div>
                <div className="relative hidden lg:block">
                    <AnimatedLetters
                        text={MESSAGE.TITLE_SUB_DESKTOP}
                        highlights={MESSAGE.TITLE_HIGHLIGHTS}
                        highlightClassName="text-accent"
                        className={`${SUBTITLE_CLASS} text-2xl`}
                    />
                </div>
                <a
                    href="#project"
                    className="relative rounded-lg bg-brand px-6 py-3 font-bold text-brand-ink transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                >
                    {MESSAGE.TITLE_CTA} <span aria-hidden="true">→</span>
                </a>
            </div>
            <TraitMarquee />
        </section>
    );
}
