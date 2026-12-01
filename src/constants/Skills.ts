export type Skill = {
  name: string;
  icon: string;
  tint: string; // 칩 바탕. 그 기술 아이콘의 색을 연하게, 검정 아이콘은 ink (DESIGN.md §2.1 기술 칩 색)
};

// 프로필 카드 기술 스택의 분류 이름과 분류별 기술 목록 (2026-12-01 Skills 섹션을 프로필 카드로 합침).
export const category = ['Language', 'Frontend', "Library", "Test", "Deployment", "etc"] as const;
export type Category = typeof category[number];

export const skillData: Record<Category, Skill[]> = {
    'Language': [
        { name: 'HTML', icon: '/images/icons/skills/Html-icon.png', tint: 'bg-tech-html/30' },
        { name: 'CSS', icon: '/images/icons/skills/Css-icon.png', tint: 'bg-tech-css/30' },
        { name: 'Javascript', icon: '/images/icons/skills/JS-icon.png', tint: 'bg-tech-javascript/30' },
        { name: 'Typescript', icon: '/images/icons/skills/TS-icon.png', tint: 'bg-tech-typescript/30' }
    ],
    // 제출 PDF(2026-10-06) 1쪽 기술스킬 기준. 근거가 없는 Next.js는 2026-10-12 삭제
    // 아이콘 출처: Expo · Pinia · TanStack Query · Vitest는 simple-icons(CC0), Vue 로고는 Evan You(CC BY-NC-SA 4.0)
    'Frontend': [
        { name: 'React', icon: '/images/icons/skills/React.svg', tint: 'bg-tech-react/30' },
        { name: 'React Native', icon: '/images/icons/skills/React.svg', tint: 'bg-tech-react/30' },
        { name: 'Expo', icon: '/images/icons/skills/Expo.svg', tint: 'bg-ink/10' },
        { name: 'Vue', icon: '/images/icons/skills/Vue.svg', tint: 'bg-tech-vue/30' },
        { name: 'Tailwind / NativeWind', icon: '/images/icons/skills/Tailwind.svg', tint: 'bg-tech-tailwind/30' },
        { name: 'Vite', icon: '/images/icons/skills/Vite.svg', tint: 'bg-tech-vite/30' },
        { name: 'Zustand', icon: '/images/icons/skills/Zustand.svg', tint: 'bg-ink/10' },
        { name: 'Pinia', icon: '/images/icons/skills/Pinia.svg', tint: 'bg-tech-pinia/30' }
    ],
    'Library': [
        { name: 'TanStack Query', icon: '/images/icons/skills/TanStackQuery.svg', tint: 'bg-tech-tanstack/30' },
        { name: 'Swiper', icon: '/images/icons/skills/Swiper-logo.svg', tint: 'bg-tech-swiper/30' },
        { name: 'Framer Motion', icon: '/images/icons/skills/FramerMotion-logo.svg', tint: 'bg-tech-framer/30' },
        { name: 'Lenis', icon: '/images/icons/skills/Lenis-logo.webp', tint: 'bg-tech-lenis/30' },
        { name: 'Lottie', icon: '/images/icons/skills/Lottie-logo.svg', tint: 'bg-tech-lottie/30' },
    ]
    ,
    'Test': [
        { name: 'JEST', icon: '/images/icons/skills/Jest.svg', tint: 'bg-tech-jest/30' },
        { name: 'RTL', icon: '/images/icons/skills/ReactTestingLibrary-icon.svg', tint: 'bg-tech-testing-library/30' },
        { name: 'Vitest', icon: '/images/icons/skills/Vitest.svg', tint: 'bg-tech-vitest/30' },
    ],
    'Deployment': [
        { name: 'Vercel', icon: '/images/icons/skills/Vercel.svg', tint: 'bg-ink/10' },
    ],
    'etc': [
        { name: 'Github', icon: '/images/icons/skills/Github.svg', tint: 'bg-ink/10' },
        { name: 'Figma', icon: '/images/icons/skills/Figma.svg', tint: 'bg-tech-figma/30' },
        { name: 'Photoshop', icon: '/images/icons/skills/Photoshop.svg', tint: 'bg-tech-photoshop/30' },
    ]
};