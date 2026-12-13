import type { Experience } from "../../../constants/Experience";
import { IMAGE_INFO } from "../../../constants/ImageInfo";

// 교육·협업 경험 카드 목록: 이름 pill, 기간, 설명, 링크가 있으면 오른쪽 아래에 GitHub 아이콘.
// 어두운 면: ink 배경 + night-ink 글자, 보조는 night-muted (docs/DESIGN.md §2.1, 2026-11-26).
// 카드 제목 pill 만 brand — 브랜드 면적 규칙(§2.3) 안의 작은 면.
// lg 이상에서는 오른쪽 칸에 세로로 쌓고, md에서는 한 줄에 나란히 놓는다. 2026-12-12의 얇은 카드에서 큰 카드로 되돌렸다 (2026-12-13, DESIGN.md §9).
export default function ProfileBackInfo({ experiences }: { experiences: Experience[] }) {
  return (
    <ul className="flex flex-col gap-7 md:flex-row lg:flex-col">
      {experiences.map((exp) => (
        <li key={exp.name} className="flex flex-col gap-3 rounded-2xl bg-ink p-5 text-night-ink shadow-lg md:flex-1 lg:flex-none">
          <h3 className="rounded-full bg-brand px-4 py-1 text-center text-lg font-bold text-brand-ink">{exp.name}</h3>
          <span className="border-b-2 border-night-muted/30 pb-1 text-sm text-night-muted">{exp.duration}</span>
          <p className="text-base whitespace-pre-line text-night-ink">{exp.description}</p>
          {exp.link && (
            <a
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto self-end rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img src="/images/icons/github-mark.svg" alt={IMAGE_INFO.GITHUB_ALT} loading="lazy" className="size-9 rounded-full bg-surface" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
