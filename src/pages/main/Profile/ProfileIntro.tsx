import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { INTRO_FRAMES } from "../../../constants/ProfileIntro";
import type { IntroPhase } from "../../../hooks/useProfileIntro";

// 글자가 사원증으로 날아가는 시간(초). 사진과 이름이 먼저 뜨고 나서 한 글자씩 출발한다.
const FLIGHT = { delay: 0.7, stagger: 0.08, duration: 0.5 };
// 바뀌는 장면(jae0 → zaero)의 글자는 위아래로 엇갈리고, 치고 지우는 장면은 바로 바뀐다.
const MORPH_SECONDS = 0.3;

const TEXT_CLASS = "text-6xl leading-none font-bold text-ink";

const letterVariants: Variants = {
  enter: (isMorph: boolean) => ({ opacity: isMorph ? 0 : 1, y: isMorph ? 20 : 0 }),
  rest: { opacity: 1, y: 0 },
  exit: (isMorph: boolean) => ({ opacity: 0, y: isMorph ? -20 : 0, transition: { duration: isMorph ? MORPH_SECONDS : 0 } }),
};

type Flight = { char: string; left: number; top: number; x: number; y: number; scale: number };

// ancestor 안에서의 자리. 사원증이 내려오는 중이어도 다 내려온 자리를 얻도록 transform을 뺀 offset을 더한다.
function offsetWithin(element: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  for (let node: HTMLElement | null = element; node && node !== ancestor; node = node.offsetParent as HTMLElement | null) {
    left += node.offsetLeft;
    top += node.offsetTop;
  }
  return { left, top };
}

// 타이핑 줄의 글자마다, 지금 자리에서 사원증 닉네임의 같은 글자까지 갈 길을 잰다.
function measureFlights(line: HTMLElement, handle: HTMLElement, section: HTMLElement): Flight[] {
  const sources = Array.from(line.querySelectorAll<HTMLElement>("[data-letter]"));
  const targets = Array.from(handle.children) as HTMLElement[];
  const scale = parseFloat(getComputedStyle(handle).fontSize) / parseFloat(getComputedStyle(line).fontSize);
  return sources.slice(0, targets.length).map((source, i) => {
    const from = offsetWithin(source, section);
    const to = offsetWithin(targets[i], section);
    // 글자 칸의 높이가 달라도 글자가 겹치게 세로 가운데끼리 맞춘다.
    const y = to.top + targets[i].offsetHeight / 2 - (from.top + (source.offsetHeight * scale) / 2);
    return { char: source.textContent ?? "", ...from, x: to.left - from.left, y, scale };
  });
}

type ProfileIntroProps = {
  phase: IntroPhase;
  stageRef: RefObject<HTMLDivElement | null>;
  sectionRef: RefObject<HTMLElement | null>;
  handleRef: RefObject<HTMLElement | null>;
  onTyped: () => void;
  onLanded: () => void;
};

// Profile 도입의 무대: 빈 화면 가운데에서 이름을 치고 바꾸다가, 완성된 닉네임을 사원증으로 보낸다 (DESIGN.md §5 Profile 도입).
// 읽을 내용은 모두 아래 프로필 묶음에 있어 무대는 읽지 않게 한다.
export default function ProfileIntro({ phase, stageRef, sectionRef, handleRef, onTyped, onLanded }: ProfileIntroProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [flights, setFlights] = useState<Flight[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const frame = INTRO_FRAMES[frameIndex];
  const isMorph = frame.isMorph ?? false;

  useEffect(() => {
    if (phase !== "typing") return;
    const timer = window.setTimeout(() => {
      if (frameIndex < INTRO_FRAMES.length - 1) {
        setFrameIndex(frameIndex + 1);
        return;
      }
      if (lineRef.current && handleRef.current && sectionRef.current) {
        setFlights(measureFlights(lineRef.current, handleRef.current, sectionRef.current));
      }
      onTyped();
    }, frame.hold);
    return () => window.clearTimeout(timer);
  }, [phase, frameIndex, frame.hold, handleRef, sectionRef, onTyped]);

  useEffect(() => {
    if (phase !== "badge") return;
    const seconds = FLIGHT.delay + FLIGHT.stagger * Math.max(0, flights.length - 1) + FLIGHT.duration;
    const timer = window.setTimeout(onLanded, seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [phase, flights.length, onLanded]);

  const caret = (
    <span key="caret" className="relative h-15 w-0">
      {/* 글자가 바뀔 때마다 새로 그려, 치는 동안에는 켜져 있고 멈추면 깜빡인다. */}
      <span key={frameIndex} className="absolute inset-y-0 left-1 w-1 animate-caret bg-brand" />
    </span>
  );

  return (
    <div ref={stageRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-svh items-center justify-center pb-16">
      {phase === "typing" && (
        <div ref={lineRef} className={`flex h-15 items-center ${TEXT_CLASS}`}>
          <AnimatePresence mode="popLayout" initial={false} custom={isMorph}>
            {frame.letters.flatMap((letter, i) => [
              ...(i === frame.caret ? [caret] : []),
              <motion.span
                key={letter.id}
                data-letter
                layout="position"
                custom={isMorph}
                variants={letterVariants}
                initial="enter"
                animate="rest"
                exit="exit"
                transition={{ duration: isMorph ? MORPH_SECONDS : 0.1, ease: "easeOut" }}
                className="inline-block"
              >
                {letter.char}
              </motion.span>,
            ])}
          </AnimatePresence>
          {frame.caret === frame.letters.length && caret}
        </div>
      )}
      {phase === "badge" && flights.map(({ char, left, top, x, y, scale }, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, scale: 1, color: "var(--color-ink)" }}
          animate={{ x, y, scale, color: "var(--color-brand)" }}
          transition={{ delay: FLIGHT.delay + FLIGHT.stagger * i, duration: FLIGHT.duration, ease: "easeInOut" }}
          style={{ left, top, originX: 0, originY: 0 }}
          className={`absolute ${TEXT_CLASS}`}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}
