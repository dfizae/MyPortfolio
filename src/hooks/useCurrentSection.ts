import { useEffect, useState } from 'react'

// 화면 가운데에 걸친 섹션의 id를 돌려준다. 어느 섹션도 아니면(첫 화면) null.
// ids는 렌더링마다 새로 만들지 않은 배열을 준다. 바뀌면 관찰을 다시 시작한다.
export default function useCurrentSection(ids: readonly string[]): string | null {
  const [current, setCurrent] = useState<string | null>(null)

  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) visible.add(target.id)
          else visible.delete(target.id)
        }
        // 경계에서 둘이 함께 걸리면 아래 섹션으로 본다.
        setCurrent(ids.filter((id) => visible.has(id)).at(-1) ?? null)
      },
      { rootMargin: '-50% 0px' },
    )
    for (const id of ids) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [ids])

  return current
}
