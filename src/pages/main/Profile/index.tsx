import { useCallback, useRef } from "react";
import useProfileIntro from "../../../hooks/useProfileIntro";
import ProfileCard from "./ProfileCard";
import ProfileIntro from "./ProfileIntro";
import ProfileIntroSkip from "./ProfileIntroSkip";

// Profile 섹션: 처음 내려왔을 때 빈 화면에서 닉네임을 치는 도입을 한 번 재생하고, 프로필 묶음(사원증, 소개, 핵심 역량)을 차례로 보인다.
// 재생 중에 건너뛰기 버튼을 누르거나 다른 섹션으로 스크롤하면 끝 장면으로 건너뛴다 (DESIGN.md §5 Profile 도입).
// lg 이상에서는 묶음이 한 화면 가운데에 들어오게 한다. 아래 여백을 헤더 높이만큼 더 줘서 헤더 밑 영역의 가운데에 맞춘다 (Projects 섹션과 같은 방식, 2026-12-12).
// 높이 720px의 노트북 브라우저에서도 한 화면에 들어오게 lg의 여백과 사진을 줄였다. 화면이 더 높으면 가운데 정렬이 여백을 채운다 (DESIGN.md §9 2026-12-17).
export default function Profile() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLParagraphElement>(null);
  const meaningRef = useRef<HTMLParagraphElement>(null);
  const { phase, advance, skip } = useProfileIntro(stageRef);
  const handleTyped = useCallback(() => advance("typing", "badge"), [advance]);
  const handleLanded = useCallback(() => advance("badge", "intro"), [advance]);

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-canvas px-4 py-16 md:py-24 lg:min-h-screen lg:pt-8 lg:pb-24"
    >
      <ProfileIntro phase={phase} stageRef={stageRef} sectionRef={sectionRef} handleRef={handleRef} meaningRef={meaningRef} onTyped={handleTyped} onLanded={handleLanded} />
      {(phase === "typing" || phase === "badge") && <ProfileIntroSkip onSkip={skip} />}
      <ProfileCard phase={phase} handleRef={handleRef} meaningRef={meaningRef} />
    </section>
  );
}
