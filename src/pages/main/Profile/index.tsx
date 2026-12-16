import ProfileCard from "./ProfileCard";

// Profile 섹션: 프로필 묶음 하나(사진과 기본 정보, 소개 글, 핵심 역량). 바깥 카드 면 없이 섹션 바닥에 바로 놓는다 (2026-12-13, DESIGN.md §9).
// lg 이상에서는 묶음이 한 화면 가운데에 들어오게 한다. 아래 여백을 헤더 높이만큼 더 줘서 헤더 밑 영역의 가운데에 맞춘다 (Projects 섹션과 같은 방식, 2026-12-12).
// 위아래 여백은 다른 섹션보다 넓게 둔다. 화면이 낮아도 첫 화면과 다음 섹션에 붙지 않게 한다 (2026-12-13 사용자 요청).
export default function Profile() {
  return (
    <section className="flex w-full flex-col items-center justify-center bg-canvas px-4 py-16 md:py-24 lg:min-h-screen lg:pt-24 lg:pb-40">
      <ProfileCard />
    </section>
  );
}
