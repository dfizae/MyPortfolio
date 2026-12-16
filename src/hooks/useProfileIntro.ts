import { useCallback, useEffect, useState, type RefObject } from 'react';

// waiting: 화면에 들어오기 전(내용을 숨김) → typing: 타이핑 → badge: 사원증 등장 → intro: 소개 등장 → done: 모두 보임
export type IntroPhase = 'waiting' | 'typing' | 'badge' | 'intro' | 'done';

// 무대가 이만큼 보이면 시작하고, 재생 중에 이보다 적게 보이면 끝 장면으로 건너뛴다.
const START_RATIO = 0.6;

// 페이지를 새로 열 때마다 한 번만 재생한다. 글을 보고 홈으로 돌아왔을 때 되풀이하지 않는다.
let hasPlayed = false;

// Profile 도입 애니메이션의 진행 단계. 서버에서 그린 HTML과 자바스크립트가 없을 때를 위해 처음 값은 done(모두 보임)이다.
// 처음부터 Profile이 화면에 걸쳐 있거나(새로고침, 앵커 이동) 동작 줄이기를 켰으면 재생하지 않는다.
export default function useProfileIntro(stageRef: RefObject<HTMLElement | null>) {
  const [phase, setPhase] = useState<IntroPhase>('done');

  useEffect(() => {
    const stage = stageRef.current;
    const reducesMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (!stage || hasPlayed || reducesMotion) return;

    let isArmed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!isArmed) {
          const isBelowScreen = !entry.isIntersecting && entry.boundingClientRect.top > 0;
          if (!isBelowScreen) return observer.disconnect();
          isArmed = true;
          setPhase('waiting');
        } else if (entry.intersectionRatio >= START_RATIO) {
          hasPlayed = true;
          setPhase((current) => (current === 'waiting' ? 'typing' : current));
        } else if (hasPlayed) {
          observer.disconnect();
          setPhase('done');
        }
      },
      { threshold: [0, START_RATIO] },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageRef]);

  // 건너뛰기와 겹쳐도 되돌아가지 않도록, 기다리던 단계일 때만 다음으로 넘긴다.
  const advance = useCallback((from: IntroPhase, to: IntroPhase) => {
    setPhase((current) => (current === from ? to : current));
  }, []);
  const skip = useCallback(() => {
    setPhase((current) => (current === 'waiting' ? current : 'done'));
  }, []);

  return { phase, advance, skip };
}
