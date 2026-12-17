import type { Ref } from "react";
import { motion } from "framer-motion";
import { MESSAGE } from "../../../constants/Text";
import type { IntroPhase } from "../../../hooks/useProfileIntro";
import ProfileBadge from "./ProfileBadge";
import ProfileInfo from "./ProfileInfo";
import ProfileStrengths from "./ProfileStrengths";
import { cascade } from "./introVariants";

// 소개의 다섯 줄이 나타나기 시작한 뒤에 핵심 역량이 이어지게 하는 시간(초)
const STRENGTHS_DELAY_SECONDS = 0.5;

type ProfileCardProps = {
  phase?: IntroPhase;
  handleRef?: Ref<HTMLParagraphElement>;
  meaningRef?: Ref<HTMLParagraphElement>;
};

// 프로필 묶음: 위에 사원증과 소개, 그 아래 전체 폭으로 핵심 역량 카드.
// 바깥 카드 면 없이 섹션 바닥(canvas)에 바로 놓는다. 도입 단계(phase)에 따라 차례로 나타난다.
export default function ProfileCard({ phase = "done", handleRef, meaningRef }: ProfileCardProps) {
  // pending은 서버가 그린 HTML이라 보이는 상태로 둔다. 자바스크립트가 꺼진 화면에서도 읽혀야 한다.
  const isIntroShown = phase === "pending" || phase === "intro" || phase === "done";

  return (
    <div data-profile-intro={phase} className="flex w-full max-w-6xl flex-col gap-10 px-4 text-ink md:px-8 lg:gap-8 lg:px-6">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-10 lg:gap-16">
        <ProfileBadge isShown={isIntroShown || phase === "badge"} isHandleShown={isIntroShown} handleRef={handleRef} />
        <ProfileInfo isShown={isIntroShown} meaningRef={meaningRef} />
      </div>
      <motion.div variants={cascade(STRENGTHS_DELAY_SECONDS)} initial={false} animate={isIntroShown ? "visible" : "hidden"}>
        <ProfileStrengths strengths={MESSAGE.MY_STRENGTHS} />
      </motion.div>
    </div>
  );
}
