import { MESSAGE } from "../../../constants/Text";
import ProfileImage from "./ProfileImage";
import ProfileInfo from "./ProfileInfo";
import ProfileStrengths from "./ProfileStrengths";

// 프로필 묶음: 위에 소개(사진, 기본 정보, 개발을 시작한 계기), 그 아래 전체 폭으로 핵심 역량 카드.
// 바깥 카드 면 없이 섹션 바닥(canvas)에 바로 놓는다.
export default function ProfileCard() {
  return (
    <div className="flex w-full max-w-6xl flex-col gap-10 px-4 text-ink md:px-8 lg:px-6">
      {/* 소개: 사진 옆에 기본 정보와 소개 글 */}
      <div className="flex min-w-0 flex-col gap-6 md:flex-row">
        <ProfileImage />
        <div className="flex min-w-0 flex-col gap-4 md:flex-1 lg:gap-3">
          <ProfileInfo />
          <p className="text-base font-medium">{MESSAGE.MY_DIRECTION_COMMENT}</p>
        </div>
      </div>
      <ProfileStrengths strengths={MESSAGE.MY_STRENGTHS} />
    </div>
  );
}
