import { MESSAGE } from "../../../constants/Text";

// 프로필 카드 맨 위의 한마디 줄. 따로 놓던 카드를 2026-12-12에 프로필 카드 안으로 옮겼다 (DESIGN.md §9).
export default function ProfileComment() {
  return (
    <p className="border-b border-line px-6 py-6 text-center text-xl font-bold leading-normal text-balance whitespace-pre-line md:px-12 md:text-2xl lg:py-3">
      {MESSAGE.COMMENT}
    </p>
  );
}
