import type { Experience } from "../../../constants/Experience";
import { IMAGE_INFO } from "../../../constants/ImageInfo";

// 교육·협업 경험 카드 목록: 이름, 기간, 설명, 링크가 있으면 GitHub 아이콘.
// 어두운 면: ink 배경 + night-ink 글자, 보조는 night-muted (docs/DESIGN.md §2.1, 2026-11-26).
// 카드 제목 pill 만 brand — 브랜드 면적 규칙(§2.3) 안의 작은 면.
// lg 이상에서는 프로필 카드의 오른쪽 칸에 얇게 세로로 쌓고, md에서는 한 줄에 나란히 놓는다 (2026-12-12, DESIGN.md §9).
export default function ProfileBackInfo({ experiences }: { experiences: Experience[] }) {
  return (
    <ul className="flex flex-col gap-4 md:flex-row md:gap-6 lg:flex-col lg:gap-3">
      {experiences.map((exp) => (
        <li key={exp.name} className="flex flex-col gap-2 rounded-2xl bg-ink p-5 text-night-ink shadow-lg md:flex-1 lg:flex-none lg:gap-1.5 lg:p-3">
          <h3 className="self-start rounded-full bg-brand px-4 py-1 text-base font-bold text-brand-ink lg:px-3 lg:text-sm">{exp.name}</h3>
          <div className="flex items-center justify-between gap-2 border-b-2 border-night-muted/30 pb-1">
            <span className="text-sm text-night-muted">{exp.duration}</span>
            {exp.link && (
              <a
                href={exp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <img src="/images/icons/github-mark.svg" alt={IMAGE_INFO.GITHUB_ALT} loading="lazy" className="size-7 rounded-full bg-surface lg:size-6" />
              </a>
            )}
          </div>
          <p className="text-base text-night-ink whitespace-pre-line lg:text-sm">{exp.description}</p>
        </li>
      ))}
    </ul>
  );
}
