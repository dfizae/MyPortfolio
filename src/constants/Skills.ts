// 기술이 속한 묶음. 필터 하나에 묶음 하나다.
export type SkillGroup = 'frontend' | 'backend' | 'tool';

export type Skill = {
  name: string;
  icon: string;
  accent: string; // 타일에 커서를 올렸을 때 테두리와 아래 띠에 쓰는 색(--tile-accent). 그 기술 아이콘의 색이고 검정 아이콘은 ink (DESIGN.md §2.1 기술 칩 색)
  group: SkillGroup;
};

// 타일 아래쪽에 적는 분류 이름.
export const SKILL_GROUP_LABELS: Record<SkillGroup, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  tool: 'Tool',
};

// Skills 섹션 제목 옆의 필터. all은 모든 기술을 보인다 (2026-12-13, DESIGN.md §9).
export const SKILL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'tool', label: 'Tool' },
] as const;
export type SkillFilter = typeof SKILL_FILTERS[number]['id'];

// Skills 섹션의 기술 목록. 분류별 줄 없이 이 순서대로 놓이고, 타일마다 번호와 분류 이름이 붙는다 (2026-12-13).
// 제출 PDF(2026-10-06) 1쪽 기술스킬 기준. 근거가 없는 Next.js는 2026-10-12 삭제
// 아이콘 출처: Expo · Pinia · TanStack Query · Vitest · Spring Boot · Java(OpenJDK)는 simple-icons(CC0), Vue 로고는 Evan You(CC BY-NC-SA 4.0)
export const SKILLS: Skill[] = [
  { name: 'HTML', icon: '/images/icons/skills/Html-icon.png', accent: '[--tile-accent:var(--color-tech-html)]', group: 'frontend' },
  { name: 'CSS', icon: '/images/icons/skills/Css-icon.png', accent: '[--tile-accent:var(--color-tech-css)]', group: 'frontend' },
  { name: 'Javascript', icon: '/images/icons/skills/JS-icon.png', accent: '[--tile-accent:var(--color-tech-javascript)]', group: 'frontend' },
  { name: 'Typescript', icon: '/images/icons/skills/TS-icon.png', accent: '[--tile-accent:var(--color-tech-typescript)]', group: 'frontend' },
  // 이 섹션에서만 React와 React Native를 한 타일로 합친다 (2026-12-13 사용자 결정)
  { name: 'React / React Native', icon: '/images/icons/skills/React.svg', accent: '[--tile-accent:var(--color-tech-react)]', group: 'frontend' },
  { name: 'Expo', icon: '/images/icons/skills/Expo.svg', accent: '[--tile-accent:var(--color-ink)]', group: 'frontend' },
  { name: 'Vue', icon: '/images/icons/skills/Vue.svg', accent: '[--tile-accent:var(--color-tech-vue)]', group: 'frontend' },
  { name: 'Tailwind / NativeWind', icon: '/images/icons/skills/Tailwind.svg', accent: '[--tile-accent:var(--color-tech-tailwind)]', group: 'frontend' },
  { name: 'Vite', icon: '/images/icons/skills/Vite.svg', accent: '[--tile-accent:var(--color-tech-vite)]', group: 'frontend' },
  { name: 'Zustand', icon: '/images/icons/skills/Zustand.svg', accent: '[--tile-accent:var(--color-ink)]', group: 'frontend' },
  { name: 'Pinia', icon: '/images/icons/skills/Pinia.svg', accent: '[--tile-accent:var(--color-tech-pinia)]', group: 'frontend' },
  { name: 'TanStack Query', icon: '/images/icons/skills/TanStackQuery.svg', accent: '[--tile-accent:var(--color-tech-tanstack)]', group: 'frontend' },
  { name: 'Swiper', icon: '/images/icons/skills/Swiper-logo.svg', accent: '[--tile-accent:var(--color-tech-swiper)]', group: 'frontend' },
  { name: 'Framer Motion', icon: '/images/icons/skills/FramerMotion-logo.svg', accent: '[--tile-accent:var(--color-tech-framer)]', group: 'frontend' },
  { name: 'Lenis', icon: '/images/icons/skills/Lenis-logo.webp', accent: '[--tile-accent:var(--color-tech-lenis)]', group: 'frontend' },
  { name: 'JEST', icon: '/images/icons/skills/Jest.svg', accent: '[--tile-accent:var(--color-tech-jest)]', group: 'frontend' },
  { name: 'RTL', icon: '/images/icons/skills/ReactTestingLibrary-icon.svg', accent: '[--tile-accent:var(--color-tech-testing-library)]', group: 'frontend' },
  { name: 'Vitest', icon: '/images/icons/skills/Vitest.svg', accent: '[--tile-accent:var(--color-tech-vitest)]', group: 'frontend' },
  { name: 'Java', icon: '/images/icons/skills/Java.svg', accent: '[--tile-accent:var(--color-tech-java)]', group: 'backend' },
  { name: 'Spring Boot', icon: '/images/icons/skills/SpringBoot.svg', accent: '[--tile-accent:var(--color-tech-spring)]', group: 'backend' },
  { name: 'Vercel', icon: '/images/icons/skills/Vercel.svg', accent: '[--tile-accent:var(--color-ink)]', group: 'tool' },
  { name: 'Github', icon: '/images/icons/skills/Github.svg', accent: '[--tile-accent:var(--color-ink)]', group: 'tool' },
  { name: 'Figma', icon: '/images/icons/skills/Figma.svg', accent: '[--tile-accent:var(--color-tech-figma)]', group: 'tool' },
  { name: 'Photoshop', icon: '/images/icons/skills/Photoshop.svg', accent: '[--tile-accent:var(--color-tech-photoshop)]', group: 'tool' },
];
