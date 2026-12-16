import { useCallback, useEffect, useState, type RefObject } from 'react';

// pending: 서버가 그린 HTML(재생할지 정하기 전) → waiting: 화면에 들어오기 전 → typing: 타이핑 → badge: 사원증 등장
// → intro: 소개 등장 → done: 모두 보임. typing까지는 CSS가 내용을 가린다 (App.css의 data-profile-intro).
export type IntroPhase = 'pending' | 'waiting' | 'typing' | 'badge' | 'intro' | 'done';

// 무대가 이만큼 보이면 시작하고, 재생 중에 이보다 적게 보이면 끝 장면으로 건너뛴다.
const START_RATIO = 0.6;

// 페이지를 새로 열거나 새로고침할 때마다 한 번 재생한다. 글을 보고 홈으로 돌아왔을 때는 되풀이하지 않는다.
let hasPlayed = false;

// Profile 도입 애니메이션의 진행 단계. 처음부터 Profile을 지나친 자리에서 열렸거나 동작 줄이기를 켰으면 재생하지 않는다.
export default function useProfileIntro(stageRef: RefObject<HTMLElement | null>) {
  const [phase, setPhase] = useState<IntroPhase>(() => (hasPlayed ? 'done' : 'pending'));

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || hasPlayed) return;
    const reducesMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let isArmed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isOnScreen = entry.intersectionRatio >= START_RATIO;
        if (!isArmed) {
          const isPassed = !isOnScreen && entry.boundingClientRect.top < 0;
          if (reducesMotion || isPassed) {
            observer.disconnect();
            setPhase('done');
            return;
          }
          isArmed = true;
          setPhase('waiting');
        }
        if (isOnScreen) {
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
  const skip = useCallback(() => setPhase('done'), []);

  return { phase, advance, skip };
}
