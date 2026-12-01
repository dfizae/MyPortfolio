import { MESSAGE } from "../../../constants/Text";
import { EXPERIENCES } from "../../../constants/Experience";
import ProfileImage from "./ProfileImage";
import ProfileInfo from "./ProfileInfo";
import ProfileSkills from "./ProfileSkills";
import ProfileBackInfo from "./ProfileBackInfo";

const HEADING_CLASS = "text-xl md:text-2xl font-bold";

// 프로필 카드: 왼쪽에 사진과 기본 정보, 오른쪽에 개발자로서의 방향과 기술 스택, 구분선 아래에 교육·협업 경험.
// 홈의 Skills 섹션을 이 카드의 기술 스택으로 합쳤다 (2026-12-01, DESIGN.md §9). md 미만에서는 위에서 아래로 쌓인다.
export default function ProfileCard() {
  return (
    <div className="w-full max-w-6xl bg-surface text-ink rounded-2xl shadow-lg">
      <div className="flex flex-col gap-10 px-6 py-8 md:flex-row md:gap-12 md:p-12">
        {/* 왼쪽: 사진과 기본 정보. md에서는 1/3이면 이메일 한 줄이 들어가지 않아 조금 넓게 둔다. */}
        <div className="flex flex-col gap-6 md:w-2/5 lg:w-1/3">
          <ProfileImage />
          <ProfileInfo />
        </div>

        {/* 오른쪽: 방향과 기술 스택 */}
        <div className="flex flex-col gap-8 md:flex-1">
          <div className="flex flex-col gap-3">
            <h2 className={HEADING_CLASS}>{MESSAGE.MY_DIRECTION_TITLE}</h2>
            <p className="text-base md:text-lg font-medium">{MESSAGE.MY_DIRECTION_COMMENT}</p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className={HEADING_CLASS}>{MESSAGE.SKILLS_TITLE}</h2>
            <ProfileSkills />
          </div>
        </div>
      </div>

      {/* 아래: 교육·협업 경험 */}
      <div className="flex flex-col gap-4 border-t border-line px-6 py-8 md:px-12 md:py-10">
        <h2 className={HEADING_CLASS}>{MESSAGE.MY_EXPERIENCE_TITLE}</h2>
        <ProfileBackInfo experiences={EXPERIENCES} />
      </div>
    </div>
  );
}
