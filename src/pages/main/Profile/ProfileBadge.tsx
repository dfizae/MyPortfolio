import type { Ref } from "react";
import { motion } from "framer-motion";
import { MESSAGE } from "../../../constants/Text";
import ProfileImage from "./ProfileImage";
import { badgeVariants, riseVariants } from "./introVariants";

type ProfileBadgeProps = {
  isShown: boolean;
  isHandleShown: boolean;          // 도입에서 글자가 날아와 앉을 때까지 닉네임 자리를 비워 둔다
  handleRef?: Ref<HTMLParagraphElement>;
};

// 사원증: 목걸이 줄에 매달린 세로 카드에 사진, 이름, 닉네임을 차례로 놓는다 (DESIGN.md §7 사원증).
// 닉네임은 글자마다 span으로 나눈다. 도입 애니메이션이 글자별 자리를 잰다.
export default function ProfileBadge({ isShown, isHandleShown, handleRef }: ProfileBadgeProps) {
  return (
    <motion.div
      variants={badgeVariants}
      initial={false}
      animate={isShown ? "visible" : "hidden"}
      className="relative flex w-56 shrink-0 lg:w-48 origin-top flex-col items-center gap-3 self-center rounded-2xl border border-line bg-surface p-4 shadow-lg"
    >
      {/* 목걸이 줄. 섹션 위 끝에서 잘린다. */}
      <span aria-hidden="true" className="absolute bottom-full left-1/2 h-screen w-5 -translate-x-1/2 bg-brand" />
      <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-8 -translate-x-1/2 rounded bg-ink" />
      <span aria-hidden="true" className="h-2 w-14 rounded-full bg-ink/10" />
      <motion.div variants={riseVariants}>
        <ProfileImage />
      </motion.div>
      <div className="flex flex-col items-center gap-1">
        <motion.p variants={riseVariants} className="text-2xl font-bold">{MESSAGE.NAME}</motion.p>
        <p ref={handleRef} className={`text-xl leading-none font-bold text-brand ${isHandleShown ? "" : "opacity-0"}`}>
          {Array.from(MESSAGE.HANDLE).map((char, i) => <span key={i}>{char}</span>)}
        </p>
      </div>
    </motion.div>
  );
}
