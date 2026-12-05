import type { Variants } from 'framer-motion';

// 글자 사이 간격과 첫 글자가 시작하기까지의 시간(초). 등장과 글자 반짝임이 같은 값을 쓴다 (DESIGN.md §5).
export const LETTER_STAGGER_SECONDS = 0.03;
export const LETTER_START_DELAY_SECONDS = 0.3;

// AnimatedLetters의 모션 값. 컨테이너가 글자를 차례로 등장시키고, 글자는 아래에서 스프링으로 올라온다.
export const staggerContainerVariants: Variants = {
  hidden: { 
    opacity: 0 
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: LETTER_STAGGER_SECONDS,
      delayChildren: LETTER_START_DELAY_SECONDS,
    },
  },
};

export const letterVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    transition: { type: 'spring', damping: 12, stiffness: 100 }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', damping: 12, stiffness: 100 }
  },
};