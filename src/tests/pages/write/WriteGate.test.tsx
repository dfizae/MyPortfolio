import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { MESSAGE } from '../../../constants/Text'
import WriteGate from '../../../pages/write/WriteGate'

function setup(access: 'guest' | 'stranger' | 'failed', hasLoginFailed = false) {
  const onLogin = vi.fn()
  const onLogout = vi.fn()
  render(<WriteGate access={access} hasLoginFailed={hasLoginFailed} onLogin={onLogin} onLogout={onLogout} />)
  return { onLogin, onLogout, user: userEvent.setup() }
}

describe('글쓰기 입구', () => {
  it('로그인 전에는 로그인 버튼을 보여 준다', async () => {
    const { onLogin, user } = setup('guest')
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_LOGIN }))
    expect(onLogin).toHaveBeenCalledOnce()
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('로그인에 실패하고 돌아오면 알린다', () => {
    setup('guest', true)
    expect(screen.getByRole('alert')).toHaveTextContent(MESSAGE.WRITE_LOGIN_FAILED)
  })

  it('주인이 아닌 계정에는 안내와 로그아웃만 보여 준다', async () => {
    const { onLogout, user } = setup('stranger')
    expect(screen.getByText(MESSAGE.WRITE_NOT_OWNER)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: MESSAGE.WRITE_LOGIN })).toBeNull()
    await user.click(screen.getByRole('button', { name: MESSAGE.WRITE_LOGOUT }))
    expect(onLogout).toHaveBeenCalledOnce()
  })
})
