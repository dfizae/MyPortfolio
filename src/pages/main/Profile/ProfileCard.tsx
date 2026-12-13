import { MESSAGE } from "../../../constants/Text";
import { EXPERIENCES } from "../../../constants/Experience";
import ProfileImage from "./ProfileImage";
import ProfileInfo from "./ProfileInfo";
import ProfileBackInfo from "./ProfileBackInfo";
import ProfileStrengths from "./ProfileStrengths";

// 프로필 묶음: 왼쪽에 소개(사진, 기본 정보, 개발을 시작한 계기)와 그 아래 핵심 역량, 오른쪽에 교육·협업 경험.
// 흰 카드 면 없이 섹션 바닥(canvas)에 바로 놓는다. 기술 스택은 Skills 섹션으로 옮겼다 (2026-12-13, DESIGN.md §9).
// lg 미만에서는 소개, 핵심 역량, 경험 순서로 위에서 아래로 쌓인다.
export default function ProfileCard() {
  return (
    <div className="flex w-full max-w-6xl flex-col gap-10 px-4 text-ink md:px-8 lg:flex-row lg:items-center lg:gap-16 lg:px-6">
      <div className="flex min-w-0 flex-col gap-6 lg:flex-1">
        {/* 소개: 사진 옆에 기본 정보와 소개 글 */}
        <div className="flex min-w-0 flex-col gap-6 md:flex-row">
          <ProfileImage />
          <div className="flex min-w-0 flex-col gap-4 md:flex-1 lg:gap-3">
            <ProfileInfo />
            <p className="text-base font-medium">{MESSAGE.MY_DIRECTION_COMMENT}</p>
          </div>
        </div>
        {/* 핵심 역량: 소개 아래에 왼쪽 칸 전체 폭으로, md 이상은 가로로 나란히 */}
        <ProfileStrengths strengths={MESSAGE.MY_STRENGTHS} />
      </div>

      {/* 교육·협업 경험 */}
      <div className="flex flex-col gap-4 lg:w-88 lg:shrink-0">
        <h2 className="text-xl font-bold md:text-2xl">{MESSAGE.MY_EXPERIENCE_TITLE}</h2>
        <ProfileBackInfo experiences={EXPERIENCES} />
      </div>
    </div>
  );
}
