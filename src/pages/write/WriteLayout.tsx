import type { ReactNode } from 'react'
import { Toaster } from '../../components/ui/sonner'
import BlogLayout from '../blog/BlogLayout'

// 글쓰기 화면이 함께 쓰는 틀. 저장과 삭제 알림은 화면을 옮겨도 남도록 여기에 띄운다.
export default function WriteLayout({ children }: { children: ReactNode }) {
  return (
    <BlogLayout>
      {children}
      <Toaster />
    </BlogLayout>
  )
}
