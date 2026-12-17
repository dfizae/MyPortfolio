// 기술이 속한 묶음. 화면에서 한 줄이 된다.
export type SkillGroup = 'frontend' | 'backend' | 'tool';

export type Skill = {
  name: string;
  icon?: string; // 로고가 글자뿐이라 칩 크기에서 읽히지 않으면 비워 둔다
  tint: string; // 칩 바탕. 그 기술 아이콘의 색을 연하게 쓰고 검정 아이콘은 ink (DESIGN.md §2.1 기술 칩 색)
  group: SkillGroup;
};

// Skills 섹션의 줄 순서와 줄 이름.
export const SKILL_GROUPS: { id: SkillGroup; label: string }[] = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'tool', label: 'Tool' },
];

// Skills 섹션의 기술 목록. 분류별 줄 안에서 이 순서대로 놓인다.
// 제출 PDF(2026-10-06) 1쪽 기술스킬 기준. Next.js와 shadcn/ui는 2026-12-17 사용자 요청으로 더하고 Lenis는 뺐다
// 아이콘 출처: Expo · Pinia · TanStack Query · Vitest · Spring Boot · Java(OpenJDK) · Next.js · shadcn/ui는 simple-icons(CC0), Vue 로고는 Evan You(CC BY-NC-SA 4.0)
export const SKILLS: Skill[] = [
  { name: 'HTML', icon: '/images/icons/skills/Html-icon.png', tint: 'bg-tech-html/30', group: 'frontend' },
  { name: 'CSS', icon: '/images/icons/skills/Css-icon.png', tint: 'bg-tech-css/30', group: 'frontend' },
  { name: 'Javascript', icon: '/images/icons/skills/JS-icon.png', tint: 'bg-tech-javascript/30', group: 'frontend' },
  { name: 'Typescript', icon: '/images/icons/skills/TS-icon.png', tint: 'bg-tech-typescript/30', group: 'frontend' },
  // 이 섹션에서만 React와 React Native를 한 칩으로 합친다 (2026-12-13 사용자 결정)
  { name: 'React / React Native', icon: '/images/icons/skills/React.svg', tint: 'bg-tech-react/30', group: 'frontend' },
  { name: 'Next.js', icon: '/images/icons/skills/Nextjs.svg', tint: 'bg-ink/10', group: 'frontend' },
  { name: 'Expo', icon: '/images/icons/skills/Expo.svg', tint: 'bg-ink/10', group: 'frontend' },
  { name: 'Vue', icon: '/images/icons/skills/Vue.svg', tint: 'bg-tech-vue/30', group: 'frontend' },
  { name: 'Tailwind / NativeWind', icon: '/images/icons/skills/Tailwind.svg', tint: 'bg-tech-tailwind/30', group: 'frontend' },
  { name: 'shadcn/ui', icon: '/images/icons/skills/Shadcn.svg', tint: 'bg-ink/10', group: 'frontend' },
  { name: 'Vite', icon: '/images/icons/skills/Vite.svg', tint: 'bg-tech-vite/30', group: 'frontend' },
  { name: 'Zustand', icon: '/images/icons/skills/Zustand.webp', tint: 'bg-ink/10', group: 'frontend' },
  { name: 'Pinia', icon: '/images/icons/skills/Pinia.svg', tint: 'bg-tech-pinia/30', group: 'frontend' },
  { name: 'TanStack Query', icon: '/images/icons/skills/TanStackQuery.svg', tint: 'bg-tech-tanstack/30', group: 'frontend' },
  { name: 'Swiper', icon: '/images/icons/skills/Swiper-logo.svg', tint: 'bg-tech-swiper/30', group: 'frontend' },
  { name: 'Framer Motion', icon: '/images/icons/skills/FramerMotion-logo.svg', tint: 'bg-tech-framer/30', group: 'frontend' },
  { name: 'JEST', icon: '/images/icons/skills/Jest.svg', tint: 'bg-tech-jest/30', group: 'frontend' },
  { name: 'RTL', icon: '/images/icons/skills/ReactTestingLibrary-icon.svg', tint: 'bg-tech-testing-library/30', group: 'frontend' },
  { name: 'Vitest', icon: '/images/icons/skills/Vitest.svg', tint: 'bg-tech-vitest/30', group: 'frontend' },
  { name: 'Java', icon: '/images/icons/skills/Java.svg', tint: 'bg-tech-java/30', group: 'backend' },
  { name: 'Spring Boot', icon: '/images/icons/skills/SpringBoot.svg', tint: 'bg-tech-spring/30', group: 'backend' },
  { name: 'Vercel', icon: '/images/icons/skills/Vercel.svg', tint: 'bg-ink/10', group: 'tool' },
  { name: 'Github', icon: '/images/icons/skills/Github.svg', tint: 'bg-ink/10', group: 'tool' },
  { name: 'Figma', icon: '/images/icons/skills/Figma.svg', tint: 'bg-tech-figma/30', group: 'tool' },
  { name: 'Photoshop', icon: '/images/icons/skills/Photoshop.svg', tint: 'bg-tech-photoshop/30', group: 'tool' },
];
