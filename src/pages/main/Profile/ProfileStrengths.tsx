import { useId } from "react";
import { motion } from "framer-motion";
import { MESSAGE } from "../../../constants/Text";
import { riseVariants } from "./introVariants";

export type Strength = {
  title: string;
  description: string;
};

const DECOR_DIR = "/images/icons/strength";

// 번호 원: 오른쪽 위가 열린 원과 점 안에 번호를 놓는다. 순서를 뜻하지 않는 장식이라 읽지 않게 한다.
function NumberMark({ number }: { number: number }) {
  return (
    <div aria-hidden="true" className="relative -ml-2 flex size-11 shrink-0 items-center justify-center">
      <img src={`${DECOR_DIR}/number-ring.svg`} alt="" className="absolute inset-0 size-full" />
      <img src={`${DECOR_DIR}/number-dot.svg`} alt="" className="absolute top-1.75 right-1.25 size-0.75" />
      <span className="text-4xl leading-none font-bold text-code-line">{number}</span>
    </div>
  );
}

// 둘레를 채우는 점선의 수(선 하나와 빈칸 하나가 한 쌍). 정수라야 한 바퀴 돌아도 시작점에서 끊기지 않는다.
const DASH_PAIRS = 160;

// 카드의 점선 테두리. 첫 화면 로고 원의 점선처럼 둘레를 따라 흐른다 (DESIGN.md §5).
// 선은 카드 가장자리에 걸쳐 그리고 바깥 절반을 둥근 모서리로 잘라, 보이는 두께가 3px이다.
function DashedBorder() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-hidden rounded-2xl">
      <rect
        width="100%"
        height="100%"
        rx="1rem"
        pathLength={1}
        strokeWidth={6}
        strokeDasharray={1 / (DASH_PAIRS * 2)}
        className="fill-none stroke-code motion-safe:animate-dash"
      />
    </svg>
  );
}

// 핵심 역량: 칸 제목 아래에 역량 카드를 lg 이상은 네 칸 한 줄, md는 두 칸씩, 그 아래에서는 위에서 아래로 쌓는다.
// 카드는 사용자가 Figma에 그린 모양이다: 흰 면에 초록 점선 테두리, 번호 원, <소제목 />, 위아래 테두리의 빗금 장식 (DESIGN.md §7 핵심 역량 카드).
// 항목이 없으면 제목까지 그리지 않는다.
export default function ProfileStrengths({ strengths }: { strengths: readonly Strength[] }) {
  const titleId = useId();
  if (strengths.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <motion.h2 id={titleId} variants={riseVariants} className="text-xl font-bold md:text-2xl">{MESSAGE.MY_STRENGTHS_TITLE}</motion.h2>
      <ul aria-labelledby={titleId} className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
        {strengths.map(({ title, description }, i) => (
          <motion.li key={title} variants={riseVariants} className="relative flex flex-col gap-3 rounded-2xl bg-surface p-5.75 text-ink">
            <DashedBorder />
            <div className="flex items-center gap-3">
              <NumberMark number={i + 1} />
              <h3 className="min-w-0 text-lg leading-tight font-bold">
                <span aria-hidden="true">&lt;</span>
                {title}
                <span aria-hidden="true">&nbsp;/&gt;</span>
              </h3>
            </div>
            <div aria-hidden="true" className="h-0.5 bg-code" />
            <p className="text-base whitespace-pre-line">{description}</p>
            {/* 위아래 테두리에 붙는 빗금 장식. 밑변이 점선 위에 겹치게 테두리 두께(3px)만큼 안으로 넣는다. */}
            <img src={`${DECOR_DIR}/edge-slash.svg`} alt="" className="absolute right-16.75 bottom-full w-10 translate-y-0.75" />
            <img src={`${DECOR_DIR}/edge-slash.svg`} alt="" className="absolute top-full left-18.75 w-10 -translate-y-0.75 rotate-180" />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
