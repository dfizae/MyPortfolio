import { MESSAGE } from "../../../constants/Text";
import { EXPERIENCES } from "../../../constants/Experience";
import ProfileComment from "./Comment";
import ProfileImage from "./ProfileImage";
import ProfileInfo from "./ProfileInfo";
import ProfileSkills from "./ProfileSkills";
import ProfileBackInfo from "./ProfileBackInfo";

const HEADING_CLASS = "text-xl md:text-2xl lg:text-xl font-bold";

// 프로필 카드: 맨 위에 한마디 줄, 그 아래 세 칸(사진과 기본 정보, 개발자로서의 방향과 기술 스택, 교육·협업 경험).
// lg 이상에서는 세 칸을 한 줄에 나란히 놓아 섹션이 한 화면에 들어오게 한다 (2026-12-12, DESIGN.md §9).
// md에서는 앞의 두 칸이 한 줄, 경험이 구분선 아래 한 줄이고, md 미만에서는 위에서 아래로 쌓인다.
export default function ProfileCard() {
  return (
    <div className="w-full max-w-6xl bg-surface text-ink rounded-2xl shadow-lg">
      <ProfileComment />

      <div className="flex flex-col gap-10 px-6 py-8 md:flex-row md:flex-wrap md:gap-x-12 md:p-12 lg:flex-nowrap lg:gap-6 lg:p-6">
        {/* 사진과 기본 정보. md에서는 1/3이면 이메일 한 줄이 들어가지 않아 조금 넓게 둔다. */}
        <div className="flex flex-col gap-6 md:w-2/5 lg:w-56 lg:shrink-0 lg:gap-4">
          <ProfileImage />
          <ProfileInfo />
        </div>

        {/* 방향과 기술 스택 */}
        <div className="flex flex-col gap-8 md:flex-1 lg:gap-5">
          <div className="flex flex-col gap-3 lg:gap-2">
            <h2 className={HEADING_CLASS}>{MESSAGE.MY_DIRECTION_TITLE}</h2>
            <p className="text-base md:text-lg lg:text-base font-medium">{MESSAGE.MY_DIRECTION_COMMENT}</p>
          </div>
          <div className="flex flex-col gap-4 lg:gap-3">
            <h2 className={HEADING_CLASS}>{MESSAGE.SKILLS_TITLE}</h2>
            <ProfileSkills />
          </div>
        </div>

        {/* 교육·협업 경험. md에서는 구분선 아래로 내려가 한 줄을 다 쓴다. */}
        <div className="flex flex-col gap-4 md:w-full md:border-t md:border-line md:pt-10 lg:w-72 lg:shrink-0 lg:gap-3 lg:border-t-0 lg:pt-0">
          <h2 className={HEADING_CLASS}>{MESSAGE.MY_EXPERIENCE_TITLE}</h2>
          <ProfileBackInfo experiences={EXPERIENCES} />
        </div>
      </div>
    </div>
  );
}
