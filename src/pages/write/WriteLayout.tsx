import type { ReactNode } from 'react'
import { Toaster } from '../../components/ui/sonner'
import BlogLayout from '../blog/BlogLayout'

// 글쓰기 화면이 함께 쓰는 틀. 저장과 삭제 알림은 화면을 옮겨도 남도록 여기에 띄운다.
// 칸은 글 상세와 같은 본문 칸이다: 본문 미리보기의 줄 길이가 글 상세와 같아야 줄바꿈까지 같게 보인다 (DESIGN.md §7 본문 미리보기).
// 본문 칸은 줄 길이(65ch)의 기준인 글자 크기까지 본문에 맞추므로, 화면의 글자 크기는 안쪽에서 되돌린다. contents라 칸의 간격은 그대로다.
export default function WriteLayout({ children }: { children: ReactNode }) {
  return (
    <BlogLayout width="article">
      <div className="contents text-base">
        {children}
        <Toaster />
      </div>
    </BlogLayout>
  )
}
