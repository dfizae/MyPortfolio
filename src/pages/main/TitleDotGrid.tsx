import { useEffect, useRef } from 'react';

// 점 격자의 모양과 커서 반응 범위 (DESIGN.md §7 첫 화면 점 격자). 단위는 CSS px.
const GRID = { step: 32, radius: 1.5, alpha: 0.35 };
const REACTION = { reach: 120, grow: 3 };

type Pointer = { x: number; y: number } | null;

// 첫 화면 바탕의 점 격자. 평소에는 멈춰 있고, 마우스 커서 근처의 점만 커지고 밝아진다.
// 커서가 움직일 때만 다시 그린다. 계속 도는 애니메이션이 아니다 (DESIGN.md §1, §9 2026-11-30).
export default function TitleDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !area || !context) return;

    const styles = getComputedStyle(canvas);
    const baseColor = styles.getPropertyValue('--color-night-muted');
    const nearColor = styles.getPropertyValue('--color-night-ink');
    const reducesMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let pointer: Pointer = null;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const { width, height } = area.getBoundingClientRect();
      const scale = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);

      for (let y = GRID.step / 2; y < height; y += GRID.step) {
        for (let x = GRID.step / 2; x < width; x += GRID.step) {
          const distance = pointer ? Math.hypot(x - pointer.x, y - pointer.y) : Infinity;
          const closeness = Math.max(0, 1 - distance / REACTION.reach);
          context.globalAlpha = GRID.alpha + (1 - GRID.alpha) * closeness;
          context.fillStyle = closeness > 0 ? nearColor : baseColor;
          context.beginPath();
          context.arc(x, y, GRID.radius + REACTION.grow * closeness, 0, Math.PI * 2);
          context.fill();
        }
      }
    };
    const requestDraw = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reducesMotion) return;
      const box = area.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
      requestDraw();
    };
    const handlePointerLeave = () => {
      pointer = null;
      requestDraw();
    };

    draw();
    const observer = new ResizeObserver(requestDraw);
    observer.observe(area);
    area.addEventListener('pointermove', handlePointerMove);
    area.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      observer.disconnect();
      area.removeEventListener('pointermove', handlePointerMove);
      area.removeEventListener('pointerleave', handlePointerLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
