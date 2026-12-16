import { SkipForward } from "lucide-react";
import { MESSAGE } from "../../../constants/Text";

// Profile 도입을 건너뛰고 끝 장면을 바로 보이는 동그란 버튼. 화면 오른쪽 아래에 둔다 (DESIGN.md §7 건너뛰기 버튼).
// 평소에는 아이콘만 보이고, hover나 키보드 포커스에서 글자와 네온 그림자가 서서히 나타난다.
// 섹션은 헤더 높이만큼 내려온 자리에서 시작하므로, 화면 아래 끝보다 위에 오도록 그만큼 더 띄운다.
export default function ProfileIntroSkip({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-svh items-end justify-end px-6 pb-24 md:px-10">
      <button
        type="button"
        onClick={onSkip}
        className="group pointer-events-auto relative flex size-12 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition duration-500 hover:border-brand hover:text-brand hover:shadow-neon focus-visible:border-brand focus-visible:text-brand focus-visible:shadow-neon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        <SkipForward aria-hidden="true" className="size-5" />
        <span className="pointer-events-none absolute right-full mr-4 text-base font-bold text-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          {MESSAGE.INTRO_SKIP}
        </span>
      </button>
    </div>
  );
}
