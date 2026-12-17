import type { ComponentProps } from "react"
import { Check, ChevronDown } from "lucide-react"
import { Select as SelectPrimitive } from "radix-ui"

// 하나를 고르는 선택 상자. shadcn/ui Select를 가져와 색과 모션을 DESIGN.md 토큰으로 바꿨다 (§7 선택 상자).
// name을 주면 폼을 보낼 때 고른 값이 함께 나간다.
export function Select(props: ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root {...props} />
}

// 누르면 목록이 열리는 칸. 고른 항목의 이름이 보인다.
export function SelectTrigger(props: Omit<ComponentProps<typeof SelectPrimitive.Trigger>, "children" | "className">) {
  return (
    <SelectPrimitive.Trigger
      {...props}
      className="flex w-full cursor-pointer items-center justify-between gap-2 rounded border border-line bg-surface px-4 py-3 text-left leading-tight text-ink focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      <SelectPrimitive.Value />
      <SelectPrimitive.Icon asChild>
        <ChevronDown aria-hidden="true" className="size-5 text-ink-muted" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

// 칸 아래에 열리는 목록.
export function SelectContent({ children }: Pick<ComponentProps<typeof SelectPrimitive.Content>, "children">) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position="popper"
        sideOffset={4}
        data-lenis-prevent
        className="z-30 w-(--radix-select-trigger-width) rounded-lg border border-line bg-surface text-ink shadow-lg duration-200 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0"
      >
        <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

// 목록의 한 항목. 고른 항목에는 체크 표시가 붙는다.
export function SelectItem({ children, value }: { children: string; value: string }) {
  return (
    <SelectPrimitive.Item
      value={value}
      className="flex cursor-pointer items-center justify-between gap-2 rounded px-3 py-2 outline-none select-none data-highlighted:bg-ink/5"
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator>
        <Check aria-hidden="true" className="size-5 text-brand" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}
