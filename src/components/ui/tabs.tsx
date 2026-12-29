import type { ComponentProps } from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

// 한 자리에서 내용을 바꿔 보는 탭. shadcn/ui Tabs를 가져와 모양을 분류 탭과 같은 토큰으로 바꿨다 (DESIGN.md §7 본문 미리보기).
// 좌우 화살표 키로 탭을 옮기는 일과 탭과 내용을 aria로 잇는 일은 Radix가 맡는다.
export function Tabs(props: ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root {...props} className="flex flex-col gap-6" />
}

export function TabsList(props: ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List {...props} className="flex gap-4 border-b border-line md:gap-6" />
}

export function TabsTrigger(props: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      {...props}
      className="-mb-px cursor-pointer border-b-2 border-transparent py-3 font-medium whitespace-nowrap text-ink-muted transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand data-[state=active]:border-brand data-[state=active]:text-brand"
    />
  )
}

// 고르지 않은 탭의 내용은 그리지 않는다. 폼의 칸처럼 값을 잃으면 안 되는 내용은 forceMount로 남기고 쓰는 쪽에서 hidden으로 감춘다.
export function TabsContent(props: ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content {...props} className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand" />
}
