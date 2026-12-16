import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import CopyMarkdownButton from '../../../pages/blog/CopyMarkdownButton'
import { Toaster } from '../../../components/ui/sonner'
import { MESSAGE } from '../../../constants/Text'

const MARKDOWN = '## 문제\n\n본문'

function setup() {
  // userEvent가 navigator.clipboard를 흉내 낸 것으로 바꾼다.
  const user = userEvent.setup()
  render(
    <>
      <CopyMarkdownButton markdown={MARKDOWN} />
      <Toaster />
    </>,
  )
  return user
}

describe('마크다운 복사 버튼', () => {
  it('누르면 원문을 클립보드에 넣고 복사했다고 알린다', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: MESSAGE.POST_COPY }))

    expect(await navigator.clipboard.readText()).toBe(MARKDOWN)
    expect(await screen.findByText(MESSAGE.POST_COPY_DONE)).toBeInTheDocument()
  })

  it('브라우저가 복사를 막으면 실패했다고 알린다', async () => {
    const user = setup()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('NotAllowedError'))
    await user.click(screen.getByRole('button', { name: MESSAGE.POST_COPY }))

    expect(await screen.findByText(MESSAGE.POST_COPY_FAILED)).toBeInTheDocument()
  })
})
