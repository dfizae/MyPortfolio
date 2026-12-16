import { useEffect } from 'react';
import Lenis from 'lenis';

// 한 번에 내려간 뒤, 남은 휠 관성이 화면을 밀지 않도록 스크롤을 잠깐 더 멈춰 두는 시간(ms).
const SNAP_SETTLE_MS = 400;

// 페이지 전체에 lenis 스무스 스크롤을 건다. 언마운트 때 해제한다.
// snapTargetId를 주면 그 요소보다 위(첫 화면)에서 아래로 스크롤할 때 그 요소까지 한 번에 내려간다 (DESIGN.md §5 Profile 도입).
export default function useSmoothScroll(snapTargetId?: string) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const reducesMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const snapTarget = snapTargetId && !reducesMotion ? document.getElementById(snapTargetId) : null;
    let settleTimer: number | undefined;

    if (snapTarget) {
      lenis.on('virtual-scroll', ({ deltaY, event }) => {
        const isScrollingDown = deltaY > 0 && event.type !== 'touchend' && !event.ctrlKey;
        if (!isScrollingDown || lenis.isLocked || lenis.isStopped) return;
        // 모바일 메뉴처럼 화면을 덮은 부품 위에서 스크롤할 때는 내려가지 않는다.
        if (event.target instanceof Element && event.target.closest('[data-lenis-prevent]')) return;
        // 헤더 높이만큼 둔 scroll-margin을 뺀 자리가 도착점이다. 1px은 소수점 오차다.
        const distance = snapTarget.getBoundingClientRect().top - parseFloat(getComputedStyle(snapTarget).scrollMarginTop);
        if (distance <= 1) return;
        lenis.scrollTo(snapTarget, {
          lock: true,
          onComplete: () => {
            lenis.stop();
            settleTimer = window.setTimeout(() => lenis.start(), SNAP_SETTLE_MS);
          },
        });
      });
    }

    return () => {
      window.clearTimeout(settleTimer);
      lenis.destroy();
    };
  }, [snapTargetId]);
}
