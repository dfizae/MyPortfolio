import type { ComponentProps, ReactNode } from "react"
import { AlertDialog as AlertDialogPrimitive } from "radix-ui"

// 되돌릴 수 없는 동작을 확인하는 창. shadcn/ui Alert Dialog를 가져와 색과 모션을 DESIGN.md 토큰으로 바꿨다 (§7 확인 창).
// 실수로 닫히지 않도록 바깥을 눌러도 닫히지 않고, Esc와 취소 버튼으로만 닫힌다.
export function AlertDialog(props: ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root {...props} />
}

export function AlertDialogTrigger(props: ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return <AlertDialogPrimitive.Trigger {...props} />
}

export function AlertDialogCancel(props: ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return <AlertDialogPrimitive.Cancel {...props} />
}

// 덮개와 창. 제목과 설명은 스크린리더가 열릴 때 읽는다.
export function AlertDialogContent({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay
        data-lenis-prevent
        className="fixed inset-0 z-30 bg-night/60 duration-200 ease-out motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0"
      />
      <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center p-4">
        <AlertDialogPrimitive.Content
          data-lenis-prevent
          className="pointer-events-auto flex w-full max-w-md flex-col gap-6 rounded-2xl border border-line bg-surface p-6 text-ink shadow-lg duration-200 ease-out focus:outline-none motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0"
        >
          <div className="flex flex-col gap-2">
            <AlertDialogPrimitive.Title className="text-xl font-bold">{title}</AlertDialogPrimitive.Title>
            <AlertDialogPrimitive.Description className="text-ink-muted">{description}</AlertDialogPrimitive.Description>
          </div>
          <div className="flex justify-end gap-3">{children}</div>
        </AlertDialogPrimitive.Content>
      </div>
    </AlertDialogPrimitive.Portal>
  )
}
