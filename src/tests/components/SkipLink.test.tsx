import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import SkipLink from '../../components/common/SkipLink'
import { MESSAGE } from '../../constants/Text'
import { MAIN_ID } from '../../constants/Anchor'

describe('본문으로 건너뛰는 링크', () => {
  it('본문의 id를 가리키는 링크다', () => {
    // Given, When
    render(<SkipLink />)

    // Then
    expect(screen.getByRole('link', { name: MESSAGE.SKIP_TO_MAIN })).toHaveAttribute('href', `#${MAIN_ID}`)
  })

  it('Tab을 처음 누르면 뒤에 있는 링크보다 먼저 포커스를 받는다', async () => {
    // Given
    const user = userEvent.setup()
    render(
      <>
        <SkipLink />
        <a href="/">헤더 링크</a>
        <main id={MAIN_ID} tabIndex={-1} />
      </>
    )

    // When
    await user.tab()

    // Then
    expect(screen.getByRole('link', { name: MESSAGE.SKIP_TO_MAIN })).toHaveFocus()
  })
})
