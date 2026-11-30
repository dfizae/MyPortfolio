import { motion } from "framer-motion";
import { MESSAGE } from "../../constants/Text";
import { LOGO_PIXEL_TITLE } from "../../constants/Logo";
import AnimatedLetters from "../../components/common/AnimatedLetters";
import { usePointerLens } from "../../hooks/usePointerLens";
// 렌즈 안에 비치는 코드는 이 파일의 소스 그대로다.
import titleSource from "./Title.tsx?raw";

const SUBTITLE_CLASS = "font-medium text-center text-night-muted leading-normal";

// 첫 화면 (어두운 면): 제목과 부제목, 그 위에 커서를 따라 움직이는 렌즈.
// 렌즈 안에서는 제목이 로고의 픽셀 글자로, 바탕이 코드로 보인다 (DESIGN.md §7 첫 화면 렌즈, §9 2026-11-30).
export default function Title() {
    const lens = usePointerLens();

    return (
        <header
            ref={lens.areaRef}
            onPointerMove={lens.handlePointerMove}
            onPointerLeave={lens.handlePointerLeave}
            className="relative flex w-full min-h-screen items-center justify-center overflow-hidden bg-night"
        >
            {/* 제목과 부제목 */}
            <div className="flex flex-col items-center gap-3 px-4 lg:gap-5">
                {/* 픽셀 제목을 제목과 같은 칸에 겹치고 글자 밑선에 맞춘다. 렌즈보다 위에 그리고 렌즈 모양으로 잘라 낸다. */}
                <div className="grid items-baseline">
                    <AnimatedLetters
                        text={MESSAGE.TITLE}
                        className="col-start-1 row-start-1 font-extrabold leading-none text-night-ink text-display-sm lg:text-display"
                    />
                    <motion.svg
                        ref={lens.anchorRef}
                        style={{ clipPath: lens.clipPath }}
                        viewBox={LOGO_PIXEL_TITLE.viewBox}
                        aria-hidden="true"
                        className="relative z-20 col-start-1 row-start-1 w-full fill-code"
                    >
                        <path d={LOGO_PIXEL_TITLE.path} />
                    </motion.svg>
                </div>
                <div className="block lg:hidden">
                    <AnimatedLetters
                        text={MESSAGE.TITLE_SUB_MOBILE}
                        highlights={MESSAGE.TITLE_HIGHLIGHTS}
                        highlightClassName="text-accent"
                        className={`${SUBTITLE_CLASS} text-lg`}
                    />
                </div>
                <div className="hidden lg:block">
                    <AnimatedLetters
                        text={MESSAGE.TITLE_SUB_DESKTOP}
                        highlights={MESSAGE.TITLE_HIGHLIGHTS}
                        highlightClassName="text-accent"
                        className={`${SUBTITLE_CLASS} text-2xl`}
                    />
                </div>
            </div>

            {/* 렌즈 */}
            <motion.div
                aria-hidden="true"
                style={{ x: lens.x, y: lens.y, opacity: lens.opacity }}
                className="pointer-events-none absolute left-0 top-0 z-10"
            >
                <div
                    ref={lens.ringRef}
                    className="absolute size-35 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-dashed border-code-line bg-ink lg:size-75"
                >
                    {/* 코드는 줄 앞쪽이 보이도록 왼쪽에 붙이고, 세로로만 가운데에 둔다. */}
                    <pre className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xs text-night-muted lg:left-8">
                        {titleSource}
                    </pre>
                </div>
            </motion.div>
        </header>
    );
}
