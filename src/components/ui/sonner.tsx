import { CircleCheck, CircleX } from "lucide-react"
import { Toaster as Sonner } from "sonner"
import { MESSAGE } from "../../constants/Text"

// 짧은 결과 알림이 뜨는 자리. shadcn/ui Sonner를 가져와 기본 모양을 끄고 DESIGN.md 토큰으로 그린다 (§7 토스트).
// 알림을 쓰는 화면에만 둔다. 띄울 때는 sonner의 toast를 부른다.
export function Toaster() {
  return (
    <Sonner
      position="bottom-center"
      containerAriaLabel={MESSAGE.TOAST_LABEL}
      icons={{
        success: <CircleCheck aria-hidden="true" className="size-5" />,
        error: <CircleX aria-hidden="true" className="size-5" />,
      }}
      // Sonner는 시스템 글꼴을 직접 지정한다. 사이트 글꼴을 물려받게 한다.
      style={{ fontFamily: "inherit" }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-full items-center gap-3 rounded-lg bg-ink px-4 py-3 text-base text-night-ink shadow-lg",
        },
      }}
    />
  )
}
