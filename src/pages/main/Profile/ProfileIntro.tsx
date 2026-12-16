import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { INTRO_FRAMES, ORIGIN_LETTERS } from "../../../constants/ProfileIntro";
import { MESSAGE } from "../../../constants/Text";
import type { IntroPhase } from "../../../hooks/useProfileIntro";

// 글자가 사원증으로 날아가는 시간(초). 사진과 이름이 먼저 뜨고 나서 한 글자씩 출발한다.
const FLIGHT = { delay: 0.7, stagger: 0.08, duration: 0.5 };
// 닉네임의 뜻은 마지막 글자와 같이 내려앉도록 늦게 출발해 한 번에 옮겨 간다.
const MEANING_DELAY = FLIGHT.delay + FLIGHT.stagger * (MESSAGE.HANDLE.length - 1);
// 바뀌는 장면(jae0 → zaero)의 글자는 위아래로 엇갈리고, 치고 지우는 장면은 바로 바뀐다.
const MORPH_SECONDS = 0.3;
// 닉네임의 뜻이 Dfizae로 줄어드는 시간(초). 남는 글자가 초록으로 바뀌며 모인다.
const GATHER_SECONDS = 0.6;

const TEXT_CLASS = "text-6xl leading-none font-bold text-ink";
const MEANING_CLASS = "text-2xl font-bold";

const letterVariants: Variants = {
  enter: (isMorph: boolean) => ({ opacity: isMorph ? 0 : 1, y: isMorph ? 20 : 0 }),
  rest: { opacity: 1, y: 0 },
  exit: (isMorph: boolean) => ({ opacity: 0, y: isMorph ? -20 : 0, transition: { duration: isMorph ? MORPH_SECONDS : 0 } }),
};

type Flight = { text: string; left: number; top: number; x: number; y: number; scale: number };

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

// 무대의 조각(글자, 낱말 묶음)마다, 지금 자리에서 프로필 묶음의 같은 조각까지 갈 길을 잰다.
function measureFlights(from: HTMLElement, to: HTMLElement, section: HTMLElement): Flight[] {
  const sources = Array.from(from.querySelectorAll<HTMLElement>("[data-piece]"));
  const targets = Array.from(to.children) as HTMLElement[];
  const scale = parseFloat(getComputedStyle(to).fontSize) / parseFloat(getComputedStyle(from).fontSize);
  return sources.slice(0, targets.length).map((source, i) => {
    const start = offsetWithin(source, section);
    const end = offsetWithin(targets[i], section);
    // 글자 칸의 높이가 달라도 글자가 겹치게 세로 가운데끼리 맞춘다.
    const y = end.top + targets[i].offsetHeight / 2 - (start.top + (source.offsetHeight * scale) / 2);
    return { text: source.textContent ?? "", ...start, x: end.left - start.left, y, scale };
  });
}

type ProfileIntroProps = {
  phase: IntroPhase;
  stageRef: RefObject<HTMLDivElement | null>;
  sectionRef: RefObject<HTMLElement | null>;
  handleRef: RefObject<HTMLElement | null>;
  meaningRef: RefObject<HTMLElement | null>;
  onTyped: () => void;
  onLanded: () => void;
};

// Profile 도입의 무대: 빈 화면 가운데에서 이름을 치고 바꾸다가, 완성된 닉네임은 사원증으로, 그 뜻은 소개의 맨 위로 보낸다 (DESIGN.md §5 Profile 도입).
// 읽을 내용은 모두 아래 프로필 묶음에 있어 무대는 읽지 않게 한다.
export default function ProfileIntro({ phase, stageRef, sectionRef, handleRef, meaningRef, onTyped, onLanded }: ProfileIntroProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [meaningFlights, setMeaningFlights] = useState<Flight[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const frame = INTRO_FRAMES[frameIndex];
  const isMorph = frame.isMorph ?? false;
  const isLastLetterKept = INTRO_FRAMES[frameIndex - 1]?.letters.at(-1)?.id === frame.letters.at(-1)?.id;
  const isGathered = frame.meaning === "handle";
  const isLastFrame = frameIndex === INTRO_FRAMES.length - 1;

  useEffect(() => {
    if (phase !== "typing") return;
    const timer = window.setTimeout(() => {
      if (!isLastFrame) {
        setFrameIndex(frameIndex + 1);
        return;
      }
      const section = sectionRef.current;
      if (section && lineRef.current && handleRef.current) setFlights(measureFlights(lineRef.current, handleRef.current, section));
      if (section && captionRef.current && meaningRef.current) setMeaningFlights(measureFlights(captionRef.current, meaningRef.current, section));
      onTyped();
    }, frame.hold);
    return () => window.clearTimeout(timer);
  }, [phase, frameIndex, isLastFrame, frame.hold, handleRef, meaningRef, sectionRef, onTyped]);

  useEffect(() => {
    if (phase !== "badge") return;
    const timer = window.setTimeout(onLanded, (MEANING_DELAY + FLIGHT.duration) * 1000);
    return () => window.clearTimeout(timer);
  }, [phase, onLanded]);

  return (
    <div ref={stageRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-svh items-center justify-center pb-16">
      {phase === "typing" && (
        <div ref={lineRef} className={`flex h-15 items-center ${TEXT_CLASS}`}>
          <AnimatePresence mode="popLayout" initial={false} custom={isMorph}>
            {frame.letters.map((letter) => (
              <motion.span
                key={letter.id}
                data-piece
                layout="position"
                custom={isMorph}
                variants={letterVariants}
                initial="enter"
                animate="rest"
                exit="exit"
                transition={{ duration: isMorph ? MORPH_SECONDS : 0, ease: "easeOut" }}
                className="inline-block"
              >
                {letter.char}
              </motion.span>
            ))}
          </AnimatePresence>
          {/* 커서는 언제나 글자의 오른쪽 끝에 있다. 마지막 글자가 옆으로 밀리면 같은 속도로 따라가고, 새로 생기면 바로 그 뒤로 옮긴다. */}
          <motion.span
            layout="position"
            transition={{ duration: isMorph && isLastLetterKept ? MORPH_SECONDS : 0, ease: "easeOut" }}
            className="relative h-15 w-0"
          >
            {/* 글자가 바뀔 때마다 새로 그려, 치는 동안에는 켜져 있고 멈추면 깜빡인다. */}
            <span key={frameIndex} className="absolute inset-y-0 left-1 w-1 animate-caret bg-brand" />
          </motion.span>
        </div>
      )}
      {/* 닉네임의 뜻. 나타날 때 타이핑 줄이 밀리지 않도록 줄 아래에 띄운다. */}
      {phase === "typing" && frame.meaning && (
        <motion.p
          ref={captionRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: MORPH_SECONDS, ease: "easeOut" }}
          className={`absolute inset-x-4 top-1/2 mt-8 flex flex-wrap justify-center gap-x-1.5 text-ink ${MEANING_CLASS}`}
        >
          <span data-piece className="inline-flex whitespace-pre">
            <AnimatePresence mode="popLayout" initial={false}>
              {ORIGIN_LETTERS.map(({ char, isKept }, i) => (isKept || !isGathered) && (
                <motion.span
                  key={i}
                  layout="position"
                  animate={{ color: isGathered ? "var(--color-brand)" : "var(--color-ink)" }}
                  exit={{ opacity: 0, transition: { duration: GATHER_SECONDS / 2 } }}
                  transition={{ duration: GATHER_SECONDS, ease: "easeInOut" }}
                >
                  {char}
                </motion.span>
              ))}
            </AnimatePresence>
          </span>
          <motion.span data-piece layout="position" transition={{ duration: GATHER_SECONDS, ease: "easeInOut" }}>
            {MESSAGE.HANDLE_MEANING}
          </motion.span>
        </motion.p>
      )}
      {phase === "badge" && flights.map(({ text, left, top, x, y, scale }, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, scale: 1, color: "var(--color-ink)" }}
          animate={{ x, y, scale, color: "var(--color-brand)" }}
          transition={{ delay: FLIGHT.delay + FLIGHT.stagger * i, duration: FLIGHT.duration, ease: "easeInOut" }}
          style={{ left, top, originX: 0, originY: 0 }}
          className={`absolute ${TEXT_CLASS}`}
        >
          {text}
        </motion.span>
      ))}
      {phase === "badge" && meaningFlights.map(({ text, left, top, x, y, scale }, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, scale: 1 }}
          animate={{ x, y, scale }}
          transition={{ delay: MEANING_DELAY, duration: FLIGHT.duration, ease: "easeInOut" }}
          style={{ left, top, originX: 0, originY: 0 }}
          className={`absolute whitespace-nowrap ${MEANING_CLASS} ${i === 0 ? "text-brand" : "text-ink"}`}
        >
          {text}
        </motion.span>
      ))}
    </div>
  );
}
