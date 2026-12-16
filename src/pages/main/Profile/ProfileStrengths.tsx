import { useId } from "react";
import { MESSAGE } from "../../../constants/Text";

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

// 핵심 역량: 칸 제목 아래에 역량 카드를 lg 이상은 네 칸 한 줄, md는 두 칸씩, 그 아래에서는 위에서 아래로 쌓는다.
// 카드는 사용자가 Figma에 그린 모양이다: 흰 면에 초록 점선 테두리, 번호 원, <소제목 />, 두 모서리의 장식 (DESIGN.md §7 핵심 역량 카드).
// 항목이 없으면 제목까지 그리지 않는다.
export default function ProfileStrengths({ strengths }: { strengths: readonly Strength[] }) {
  const titleId = useId();
  if (strengths.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <h2 id={titleId} className="text-xl font-bold md:text-2xl">{MESSAGE.MY_STRENGTHS_TITLE}</h2>
      <ul aria-labelledby={titleId} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {strengths.map(({ title, description }, i) => (
          <li key={title} className="relative flex flex-col gap-3 rounded-2xl border-3 border-dashed border-code bg-surface p-5 text-ink">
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
            {/* 테두리 위에 겹치는 모서리 장식. 테두리 두께만큼 바깥으로 뺀다. */}
            <img src={`${DECOR_DIR}/corner-top-right.svg`} alt="" className="absolute -top-0.75 -right-0.75 size-9" />
            <img src={`${DECOR_DIR}/corner-bottom-left.svg`} alt="" className="absolute -bottom-0.75 -left-0.75 size-9" />
          </li>
        ))}
      </ul>
    </div>
  );
}
