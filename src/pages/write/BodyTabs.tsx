import { useRef, useState, type ReactNode } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { MESSAGE } from '../../constants/Text'
import PostBody from '../blog/PostBody'

type Preview = { status: 'loading' | 'empty' | 'failed' } | { status: 'ready'; html: string }

const NOTICE = {
  loading: MESSAGE.WRITE_PREVIEW_LOADING,
  empty: MESSAGE.WRITE_PREVIEW_EMPTY,
  failed: MESSAGE.WRITE_PREVIEW_FAILED,
}

// 본문 단계의 "편집 / 미리보기" 탭 (DESIGN.md §7 본문 미리보기).
// 미리보기는 지금 쓴 md를 글 상세와 같은 변환(renderMarkdown), 같은 본문 스타일(PostBody)로 그린다. 초안은 글 주소로 열 수 없어 여기서 본다.
// children은 편집 칸이다. 미리보기를 보는 동안에도 폼에 남아 있어야 저장할 때 본문이 함께 가므로 감추기만 한다.
export default function BodyTabs({ getMarkdown, children }: { getMarkdown: () => string; children: ReactNode }) {
  const [tab, setTab] = useState('edit')
  const [preview, setPreview] = useState<Preview>({ status: 'loading' })
  // 늦게 끝난 앞 변환이 새 결과를 덮지 않게 마지막 요청의 결과만 받는다.
  const lastRequest = useRef(0)

  // 변환 코드는 미리보기를 열 때 불러온다. 맨 위에서 불러오면 방문자도 파서를 받는다(markdown.ts).
  const showPreview = async () => {
    lastRequest.current += 1
    const request = lastRequest.current
    const markdown = getMarkdown()
    if (!markdown.trim()) {
      setPreview({ status: 'empty' })
      return
    }
    setPreview({ status: 'loading' })
    try {
      const { renderMarkdown } = await import('../../utils/markdown')
      const html = await renderMarkdown(markdown)
      if (request === lastRequest.current) setPreview({ status: 'ready', html })
    } catch (error) {
      console.error('미리보기를 만들지 못했다', error)
      if (request === lastRequest.current) setPreview({ status: 'failed' })
    }
  }

  const changeTab = (next: string) => {
    setTab(next)
    if (next === 'preview') void showPreview()
  }

  return (
    <Tabs value={tab} onValueChange={changeTab}>
      <TabsList aria-label={MESSAGE.WRITE_BODY_TABS}>
        <TabsTrigger value="edit">{MESSAGE.WRITE_TAB_EDIT}</TabsTrigger>
        <TabsTrigger value="preview">{MESSAGE.WRITE_TAB_PREVIEW}</TabsTrigger>
      </TabsList>
      {/* 편집 칸 안에 포커스를 받는 입력칸이 있어 칸 자체는 Tab 순서에서 뺀다 */}
      <TabsContent value="edit" forceMount hidden={tab !== 'edit'} tabIndex={-1}>
        {children}
      </TabsContent>
      <TabsContent value="preview">
        {preview.status === 'ready' ? (
          <PostBody html={preview.html} />
        ) : (
          <p role="status" className="text-ink-muted">{NOTICE[preview.status]}</p>
        )}
      </TabsContent>
    </Tabs>
  )
}
