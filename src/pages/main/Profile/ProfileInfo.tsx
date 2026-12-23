import { useRef, useState, type ReactNode, type Ref } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MESSAGE } from "../../../constants/Text";
import { cascade, FADE_SECONDS, riseEndSeconds, riseVariants } from "./introVariants";

// 소개에서 차례로 나타나는 줄의 순서(0부터): 학력, 이메일, 구분선, 그 뒤로 소개 글의 문장들
const COMMENT_ORDER_START = 3;

type Piece = { text: string; isMarked: boolean };

// 한 줄을 강조 구절과 나머지로 나눈다. 구절은 문장에 나오는 순서대로 찾고, 없는 구절은 건너뛴다.
function splitByHighlights(line: string, highlights: readonly string[]): Piece[] {
  const pieces: Piece[] = [];
  let rest = line;
  for (const highlight of highlights) {
    const start = highlight ? rest.indexOf(highlight) : -1;
    if (start === -1) continue;
    if (start > 0) pieces.push({ text: rest.slice(0, start), isMarked: false });
    pieces.push({ text: highlight, isMarked: true });
    rest = rest.slice(start + highlight.length);
  }
  if (rest) pieces.push({ text: rest, isMarked: false });
  return pieces;
}

// 소개의 강조 구절. 보이고 화면에 다 들어오면 형광펜 바탕이 왼쪽에서 오른쪽으로 한 번 칠해진다 (DESIGN.md §5 형광펜 강조).
// delay는 칠하기 전에 기다리는 시간(초)이다: 그 줄이 올라오는 시간과 같은 줄의 앞 구절을 칠하는 시간.
// isLow면 글자 높이의 아래쪽 40%만 칠한다.
function Highlight({ isShown, delay, isLow = false, children }: { isShown: boolean; delay: number; isLow?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 1 });
  const reducesMotion = useReducedMotion();

  return (
    <motion.mark
      ref={ref}
      initial={false}
      animate={{ backgroundSize: isShown && isInView ? "100% 100%" : "0% 100%" }}
      transition={reducesMotion ? { duration: 0 } : { delay, duration: FADE_SECONDS, ease: "easeOut" }}
      className={isLow ? "highlight-sweep highlight-sweep-low" : "highlight-sweep"}
    >
      {children}
    </motion.mark>
  );
}

// 한 줄의 글자. 강조 구절은 형광펜으로 칠한다. 도입을 재생했으면(isDelayed) 이 줄이 다 올라온 뒤부터, 구절은 앞에서부터 하나씩 이어서 칠한다.
function Line({ text, order, isShown, isDelayed }: { text: string; order: number; isShown: boolean; isDelayed: boolean }) {
  const riseDelay = isDelayed ? riseEndSeconds(order) : 0;
  let markedCount = 0;
  return splitByHighlights(text, MESSAGE.PROFILE_HIGHLIGHTS).map((piece) =>
    piece.isMarked ? <Highlight key={piece.text} isShown={isShown} delay={riseDelay + FADE_SECONDS * markedCount++}>{piece.text}</Highlight> : piece.text,
  );
}

// 사원증 옆의 소개: 닉네임의 뜻, 학력, 이메일, 개발을 시작한 계기. 도입이 끝나면 위에서부터 한 줄씩 나타난다.
// 닉네임의 뜻은 도입에서 글자가 날아와 앉으므로 움직이지 않고 바로 보인다.
// 이름은 사원증에 있다. 연락처는 2026-12-13에 뺐다 (DESIGN.md §9).
type ProfileInfoProps = { isShown: boolean; meaningRef?: Ref<HTMLParagraphElement> };

export default function ProfileInfo({ isShown, meaningRef }: ProfileInfoProps) {
  // 한 번이라도 가려졌으면(도입을 재생했으면) 줄이 차례로 올라오므로 형광펜은 그 뒤에 칠한다.
  const [wasHidden, setWasHidden] = useState(!isShown);
  if (!isShown && !wasHidden) setWasHidden(true);

  return (
    <motion.div
      variants={cascade()}
      initial={false}
      animate={isShown ? "visible" : "hidden"}
      className="flex min-w-0 flex-col gap-5 md:flex-1 lg:gap-4"
    >
      <p ref={meaningRef} className={`flex flex-wrap gap-x-1.5 text-2xl font-bold ${isShown ? "" : "opacity-0"}`}>
        <span className="text-brand"><Highlight isLow isShown={isShown} delay={0}>{MESSAGE.HANDLE}</Highlight></span>
        <span><Highlight isLow isShown={isShown} delay={FADE_SECONDS}>{MESSAGE.HANDLE_MEANING}</Highlight></span>
      </p>
      <ul className="flex flex-col gap-2">
        {[MESSAGE.CERTIFICATE, MESSAGE.EMAIL].map((message, index) => (
          <motion.li key={message} variants={riseVariants} className="text-base">
            <Line text={message} order={index} isShown={isShown} isDelayed={wasHidden} />
          </motion.li>
        ))}
      </ul>
      <motion.div aria-hidden="true" variants={riseVariants} className="h-px bg-line" />
      <p className="flex flex-col gap-2 text-lg font-medium lg:gap-1.5">
        {MESSAGE.MY_DIRECTION_COMMENT.split("\n").map((sentence, index) => (
          <motion.span key={sentence} variants={riseVariants} className="block">
            <Line text={sentence} order={COMMENT_ORDER_START + index} isShown={isShown} isDelayed={wasHidden} />
          </motion.span>
        ))}
      </p>
    </motion.div>
  );
}
