import { useEffect, useRef } from 'react';
import type { PointerEvent } from 'react';
import { useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

// 렌즈가 쉬는 자리. 기준 요소 상자 안에서의 비율이다 (DESIGN.md §5, Figma "히어로 시안 2026-11 (렌즈)").
const REST_RATIO = { x: 0.7, y: 0.3 };
const FOLLOW_SPRING = { damping: 20, stiffness: 200 };

// 마우스 커서를 따라 움직이는 둥근 렌즈의 위치와, 렌즈 안에서만 보일 요소에 줄 clip-path를 만든다.
// area는 커서를 읽는 영역, anchor는 렌즈 안에서만 보일 요소, ring은 렌즈의 원이다.
// 커서가 area 밖에 있거나 마우스가 아닌 입력이면 anchor 위의 쉬는 자리에 머문다 (DESIGN.md §9 2026-11-30).
export function usePointerLens() {
  const areaRef = useRef<HTMLElement>(null);
  const anchorRef = useRef<SVGSVGElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const restPosition = useRef({ x: 0, y: 0 });
  const isFollowing = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, FOLLOW_SPRING);
  const y = useSpring(targetY, FOLLOW_SPRING);
  // 위치를 재기 전에는 렌즈를 그리지 않는다. 빌드 때 만든 HTML에는 렌즈가 없는 첫 화면만 보인다.
  const opacity = useMotionValue(0);
  const radius = useMotionValue(0);
  const anchorLeft = useMotionValue(0);
  const anchorTop = useMotionValue(0);
  const clipX = useTransform(() => x.get() - anchorLeft.get());
  const clipY = useTransform(() => y.get() - anchorTop.get());
  const clipPath = useMotionTemplate`circle(${radius}px at ${clipX}px ${clipY}px)`;

  useEffect(() => {
    const area = areaRef.current;
    const anchor = anchorRef.current;
    const ring = ringRef.current;
    if (!area || !anchor || !ring) return;

    const measure = () => {
      const areaBox = area.getBoundingClientRect();
      const anchorBox = anchor.getBoundingClientRect();
      anchorLeft.set(anchorBox.left - areaBox.left);
      anchorTop.set(anchorBox.top - areaBox.top);
      radius.set(ring.offsetWidth / 2);
      restPosition.current = {
        x: anchorLeft.get() + anchorBox.width * REST_RATIO.x,
        y: anchorTop.get() + anchorBox.height * REST_RATIO.y,
      };
      if (!isFollowing.current) {
        targetX.set(restPosition.current.x);
        targetY.set(restPosition.current.y);
      }
    };

    measure();
    x.jump(restPosition.current.x);
    y.jump(restPosition.current.y);
    opacity.set(1);

    // 웹폰트가 늦게 적용되거나 창 크기가 바뀌면 다시 잰다.
    // anchor의 크기는 그대로인데 형제(부제목)의 높이가 바뀌어 자리만 옮겨지는 경우가 있어, area까지의 조상도 함께 본다.
    const observer = new ResizeObserver(measure);
    observer.observe(ring);
    for (let element: Element | null = anchor; element; element = element.parentElement) {
      observer.observe(element);
      if (element === area) break;
    }
    return () => observer.disconnect();
  }, [anchorLeft, anchorTop, opacity, radius, targetX, targetY, x, y]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion) return;
    const areaBox = event.currentTarget.getBoundingClientRect();
    isFollowing.current = true;
    targetX.set(event.clientX - areaBox.left);
    targetY.set(event.clientY - areaBox.top);
  };

  const handlePointerLeave = () => {
    isFollowing.current = false;
    targetX.set(restPosition.current.x);
    targetY.set(restPosition.current.y);
  };

  return { areaRef, anchorRef, ringRef, x, y, opacity, clipPath, handlePointerMove, handlePointerLeave };
}
