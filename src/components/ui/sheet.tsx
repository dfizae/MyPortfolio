import type { ComponentProps, ReactNode } from "react"
import { X } from "lucide-react"
import { Dialog as SheetPrimitive } from "radix-ui"

// 화면 오른쪽에서 밀려 나오는 판. shadcn/ui Sheet를 가져와 색과 모션을 DESIGN.md 토큰으로 바꿨다 (§7 여닫는 창).
// 포커스 가두기, Esc와 바깥 누르기로 닫기, 뒤 화면 스크롤 잠금은 Radix Dialog가 맡는다.
export function Sheet(props: ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root {...props} />
}

export function SheetTrigger(props: ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger {...props} />
}

// 판의 이름. 스크린리더가 열릴 때 읽으므로 화면에 보이지 않더라도 넣는다.
export function SheetTitle(props: ComponentProps<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title {...props} />
}

// 덮개와 판, 닫기 버튼. data-lenis-prevent가 없으면 Lenis가 잠금을 모르고 휠로 뒤 화면을 움직인다.
export function SheetContent({ children, closeLabel }: { children: ReactNode; closeLabel: string }) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay
        data-lenis-prevent
        className="fixed inset-0 z-30 bg-night/60 duration-200 ease-out motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0"
      />
      <SheetPrimitive.Content
        data-lenis-prevent
        // 설명 문구를 따로 두지 않는다고 Radix에 알린다.
        aria-describedby={undefined}
        className="fixed inset-y-0 right-0 z-30 flex w-3/4 max-w-sm flex-col overflow-y-auto overscroll-contain border-l border-line bg-surface px-5 pb-5 text-ink shadow-lg duration-200 ease-out focus:outline-none motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:slide-out-to-right motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:slide-in-from-right"
      >
        <div className="flex h-16 shrink-0 items-center justify-end">
          <SheetPrimitive.Close
            aria-label={closeLabel}
            className="flex size-10 items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <X aria-hidden="true" className="size-6" />
          </SheetPrimitive.Close>
        </div>
        {children}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  )
}
