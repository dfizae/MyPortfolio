import { useId } from "react";
import { MESSAGE } from "../../../constants/Text";

export type Strength = {
  title: string;
  evidence: string;
};

// 핵심 역량: 칸 제목 아래에 역량을 md 이상은 가로로 나란히, 그 아래에서는 위에서 아래로 쌓는다. 역량마다 제목 한 줄과 근거 한 줄.
// 칸 제목은 교육·협업 경험과 같은 크기이고, 항목은 프로젝트 카드의 문제 해결 사례처럼 굵은 줄, 흐린 줄, 위쪽 선을 쓴다 (DESIGN.md §7).
// 항목이 없으면 제목까지 그리지 않는다.
export default function ProfileStrengths({ strengths }: { strengths: readonly Strength[] }) {
  const titleId = useId();
  if (strengths.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <h2 id={titleId} className="text-xl font-bold md:text-2xl">{MESSAGE.MY_STRENGTHS_TITLE}</h2>
      <ul aria-labelledby={titleId} className="grid grid-cols-1 md:grid-cols-3 md:gap-x-6">
        {strengths.map(({ title, evidence }) => (
          <li key={title} className="flex flex-col gap-1 border-t border-line py-2">
            <p className="font-semibold text-ink">{title}</p>
            <p className="text-sm text-ink-muted">{evidence}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
