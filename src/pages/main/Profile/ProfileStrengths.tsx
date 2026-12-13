import { useId } from "react";
import { MESSAGE } from "../../../constants/Text";

export type Strength = {
  title: string;
  evidence: string;
};

// 핵심 역량: 칸 제목 아래에 역량을 md 이상은 가로로 나란히, 그 아래에서는 위에서 아래로 쌓는다. 역량마다 제목 한 줄과 근거 한 줄.
// 칸 제목은 교육·협업 경험과 같은 크기다. 역량마다 Skills 타일처럼 흰 면에 선 테두리를 두른 칸에 담고,
// 커서를 올리면 칸이 살짝 뜨고 테두리와 아래 띠가 brand 색으로 바뀐다 (DESIGN.md §7).
// 항목이 없으면 제목까지 그리지 않는다.
export default function ProfileStrengths({ strengths }: { strengths: readonly Strength[] }) {
  const titleId = useId();
  if (strengths.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <h2 id={titleId} className="text-xl font-bold md:text-2xl">{MESSAGE.MY_STRENGTHS_TITLE}</h2>
      <ul aria-labelledby={titleId} className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {strengths.map(({ title, evidence }) => (
          <li
            key={title}
            className="relative flex flex-col gap-1 overflow-hidden border border-line bg-surface p-4 transition duration-200 before:absolute before:inset-x-0 before:bottom-0 before:h-0 before:bg-brand before:transition-[height] before:duration-200 hover:border-brand hover:shadow-lg hover:before:h-1 motion-safe:hover:-translate-y-1 lg:p-3"
          >
            <p className="font-semibold text-ink">{title}</p>
            <p className="text-sm text-ink-muted">{evidence}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
