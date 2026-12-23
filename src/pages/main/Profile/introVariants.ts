import type { Variants } from 'framer-motion';

// Profile 도입에서 내용이 나타나는 모션 값 (DESIGN.md §5 Profile 도입). 숨길 때는 화면 밖이라 바로 숨긴다.
export const FADE_SECONDS = 0.5;
const STAGGER_SECONDS = 0.1;

// 자식을 차례로 나타나게 하는 묶음
export const cascade = (delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren: STAGGER_SECONDS } },
});

// 묶음에서 order번째(0부터)로 나타나는 줄이 다 올라오기까지 걸리는 시간(초)
export const riseEndSeconds = (order: number) => STAGGER_SECONDS * order + FADE_SECONDS;

// 아래에서 올라오며 나타나는 한 줄, 한 칸
export const riseVariants: Variants = {
  hidden: { opacity: 0, y: 20, transition: { duration: 0 } },
  visible: { opacity: 1, y: 0, transition: { duration: FADE_SECONDS, ease: 'easeOut' } },
};

// 위에서 줄에 매달려 내려와 살짝 흔들리는 사원증
export const badgeVariants: Variants = {
  hidden: { opacity: 0, y: '-130%', rotate: -6, transition: { duration: 0 } },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { type: 'spring', damping: 12, stiffness: 100, opacity: { duration: 0 }, delayChildren: 0.4, staggerChildren: 0.2 },
  },
};
