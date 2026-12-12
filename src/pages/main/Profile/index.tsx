import ProfileCard from "./ProfileCard";

// Profile 섹션: 프로필 카드 한 장(한마디, 기본 정보, 방향, 기술 스택, 교육·협업 경험).
// 화면에 고정해 두고 카드를 밀어 넣고 뒤집던 스크롤 애니메이션은 2026-12-01에 걷어 냈고, 같은 날 Skills 섹션을 이 카드로 합쳤다 (DESIGN.md §9).
// lg 이상에서는 카드가 한 화면 가운데에 들어오게 한다. 아래 여백을 헤더 높이만큼 더 줘서 헤더 밑 영역의 가운데에 맞춘다 (Projects 섹션과 같은 방식, 2026-12-12).
export default function Profile() {
  return (
    <section className="w-full bg-canvas flex flex-col items-center justify-center p-4 md:py-24 lg:min-h-screen lg:pt-6 lg:pb-22">
      <ProfileCard />
    </section>
  );
}
