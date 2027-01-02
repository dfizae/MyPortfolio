import type { ReactNode } from 'react'
import { MAIN_ID } from '../../constants/Anchor'
import Gnb from '../../components/common/Gnb'
import useBlogMenu from '../../hooks/useBlogMenu'

// 칸 너비 (DESIGN.md §3.3). 본문 칸의 65ch는 글자 크기 기준이라 본문과 같은 글자 크기를 준다.
const COLUMN_CLASS = {
  list: 'max-w-3xl',
  article: 'max-w-article text-base md:text-lg',
}

// 글 목록과 글 상세가 함께 쓰는 틀: 헤더 아래에 칸 하나를 가운데에 둔다.
// 모바일 좌우 여백은 한쪽 16px, md 이상은 48px. hero는 헤더 바로 아래에 화면 너비를 다 쓰는 띠다(글 상세 머리말).
export default function BlogLayout({
  children,
  width = 'list',
  hero,
}: {
  children: ReactNode
  width?: keyof typeof COLUMN_CLASS
  hero?: ReactNode
}) {
  const blog = useBlogMenu()
  return (
    <>
      {/* 홈과 같은 헤더 (DESIGN.md §7) */}
      <Gnb blog={blog} />
      {/* 본문으로 건너뛰는 링크의 도착점. tabIndex로 포커스를 받는다 */}
      <main id={MAIN_ID} tabIndex={-1} className="w-full min-h-screen flex flex-col bg-canvas scroll-mt-16 focus:outline-none">
        {hero}
        <div className={`w-full ${hero ? 'px-4 pt-8 pb-4 md:pt-12 md:pb-24' : 'p-4 md:py-24'}`}>
          <div className="w-full md:px-8">
            <div className={`mx-auto flex flex-col gap-8 ${COLUMN_CLASS[width]}`}>{children}</div>
          </div>
        </div>
      </main>
    </>
  )
}
