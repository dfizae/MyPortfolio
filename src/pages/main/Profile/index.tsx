import ProfileCard from "./ProfileCard";
import ProfileComment from "./Comment";

// Profile 섹션: 한마디 카드와 그 아래 프로필 카드(기본 정보, 방향, 기술 스택, 교육·협업 경험).
// 화면에 고정해 두고 카드를 밀어 넣고 뒤집던 스크롤 애니메이션은 2026-12-01에 걷어 냈고, 같은 날 Skills 섹션을 이 카드로 합쳤다 (DESIGN.md §9).
export default function Profile() {
  return (
    <section className="w-full bg-canvas flex flex-col gap-12 items-center p-4 md:py-24">
      <ProfileComment />
      <ProfileCard />
    </section>
  );
}
