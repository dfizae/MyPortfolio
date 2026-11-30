import { SKILL_ICONS } from "../../../constants/Projects";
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

// 프로젝트의 기술 칩과 링크 아이콘. 카드(ProjectCard)와 책(ProjectBook)이 같이 쓴다.
export default function ProjectMeta({ project }: { project: Project }) {
  const links = LINK_ICONS.filter(({ key }) => project.links[key]);

  return (
    <>
      <ul className="flex flex-wrap gap-2" aria-label={MESSAGE.PROJECT_STACK}>
        {project.skill.map((skill) => (
          <li key={skill} className="flex items-center gap-1.5 bg-canvas text-ink rounded-lg text-sm px-3 py-1">
            {/* 기술 이름이 바로 옆에 있어 아이콘은 장식으로 둔다. */}
            {SKILL_ICONS[skill] && <img src={SKILL_ICONS[skill]} alt="" className="size-4" />}
            {skill}
          </li>
        ))}
      </ul>

      {links.length > 0 && (
        <ul className="flex gap-5 justify-end items-center">
          {links.map(({ key, icon, alt }) => (
            <li key={key}>
              <a href={project.links[key]} target="_blank" rel="noopener noreferrer">
                <img src={icon} alt={alt} className="w-5 h-5" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
