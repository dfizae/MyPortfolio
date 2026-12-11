import { SKILL_BADGES } from "../../../constants/Projects";
import type { Project, ProjectLinks } from "../../../constants/Projects";
import { MESSAGE } from "../../../constants/Text";
import { IMAGE_INFO } from "../../../constants/ImageInfo";

// 링크 아이콘 순서. 값이 있는 링크만 그린다 (DESIGN.md §9 2026-10-12).
const LINK_ICONS: { key: keyof ProjectLinks; icon: string; alt: string }[] = [
  { key: "github", icon: "/images/icons/github-mark.svg", alt: IMAGE_INFO.PROJECT_GITHUB_ALT },
  { key: "figma", icon: "/images/icons/skills/Figma.svg", alt: IMAGE_INFO.PROJECT_FIGMA_ALT },
  { key: "web", icon: "/images/icons/website-mark.svg", alt: IMAGE_INFO.PROJECT_WEB_ALT },
  { key: "blog", icon: "/images/icons/Naver-mark.svg", alt: IMAGE_INFO.PROJECT_BLOG_ALT },
];

// 프로젝트의 기술 칩.
export function ProjectSkills({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={MESSAGE.PROJECT_STACK}>
      {project.skill.map((skill) => {
        const badge = SKILL_BADGES[skill];
        return (
          <li key={skill} className={`flex items-center gap-1.5 text-ink rounded-lg text-sm px-3 py-1 ${badge?.tint ?? "bg-canvas"}`}>
            {/* 기술 이름이 바로 옆에 있어 아이콘은 장식으로 둔다. */}
            {badge?.icon && <img src={badge.icon} alt="" loading="lazy" className="size-4" />}
            {skill}
          </li>
        );
      })}
    </ul>
  );
}

// 프로젝트의 링크 아이콘. 값이 있는 링크가 없으면 아무것도 그리지 않는다.
// 옆의 기술 칩이 자리를 다 써도 아이콘이 찌그러지지 않게 묶음이 줄어들지 않도록 둔다.
export function ProjectLinks({ project }: { project: Project }) {
  const links = LINK_ICONS.filter(({ key }) => project.links[key]);
  if (links.length === 0) return null;

  return (
    <ul className="flex shrink-0 gap-5 justify-end items-center">
      {links.map(({ key, icon, alt }) => (
        <li key={key}>
          <a href={project.links[key]} target="_blank" rel="noopener noreferrer">
            <img src={icon} alt={alt} loading="lazy" className="w-5 h-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

// 기술 칩과 링크 아이콘을 차례로 그린다. 카드(ProjectCard)와 책(ProjectBook)의 퍼블리싱 장이 쓴다.
export default function ProjectMeta({ project }: { project: Project }) {
  return (
    <>
      <ProjectSkills project={project} />
      <ProjectLinks project={project} />
    </>
  );
}
