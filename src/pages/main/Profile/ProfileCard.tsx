import ProfileImage from "./ProfileImage";
import ProfileInfo from "./ProfileInfo";
import ProfileBack from "./ProfileBack";

// 프로필 카드: 위에 사진과 기본 정보, 구분선 아래에 방향과 교육·협업 경험(ProfileBack).
// 카드를 뒤집어야 보이던 뒷면 내용을 앞면 아래로 펼쳤다 (2026-12-01, DESIGN.md §9).
// 아래 칸의 좌우 여백은 ProfileBack 안쪽 여백(p-4 md:p-6)과 더해 위 칸(px-8 md:px-12)과 같은 선에 맞춘다.
export default function ProfileCard() {
  return (
    <div className="w-full max-w-6xl bg-surface text-ink rounded-2xl shadow-lg">
      <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center justify-center py-12 px-8 md:px-12">
        <ProfileImage />
        <ProfileInfo />
      </div>

      <div className="border-t border-line px-4 py-6 md:px-6">
        <ProfileBack />
      </div>
    </div>
  );
}
