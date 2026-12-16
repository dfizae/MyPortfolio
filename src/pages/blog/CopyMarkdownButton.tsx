import { Copy } from 'lucide-react'
import { toast } from 'sonner'
import { MESSAGE } from '../../constants/Text'

// 이어서 눌러도 알림이 쌓이지 않고 하나만 바뀌게 하는 이름.
const TOAST_ID = 'copy-markdown'

// 글의 md 원문을 클립보드에 복사하고 결과를 토스트로 알리는 버튼 (DESIGN.md §7 마크다운 복사 버튼).
export default function CopyMarkdownButton({ markdown }: { markdown: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      toast.success(MESSAGE.POST_COPY_DONE, { id: TOAST_ID })
    } catch {
      // 브라우저가 클립보드 권한을 막으면 여기로 온다.
      toast.error(MESSAGE.POST_COPY_FAILED, { id: TOAST_ID })
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="ml-auto flex cursor-pointer items-center gap-1.5 rounded py-1 transition-colors duration-200 hover:text-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      <Copy aria-hidden="true" className="size-5" />
      {MESSAGE.POST_COPY}
    </button>
  )
}
