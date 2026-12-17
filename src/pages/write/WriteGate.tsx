import { MESSAGE } from '../../constants/Text'
import { PLAIN_BUTTON_CLASS, PRIMARY_BUTTON_CLASS } from './styles'

type WriteGateProps = {
  // guest: 로그인 전, stranger: 주인이 아닌 계정, failed: 확인하지 못함
  access: 'guest' | 'stranger' | 'failed'
  hasLoginFailed: boolean
  onLogin: () => void
  onLogout: () => void
}

const GUIDE = { guest: MESSAGE.WRITE_LOGIN_GUIDE, stranger: MESSAGE.WRITE_NOT_OWNER, failed: MESSAGE.WRITE_LOAD_FAILED }

// 주인이 아닌 사람에게 보이는 화면: 로그인 버튼이나 안내 문구.
export default function WriteGate({ access, hasLoginFailed, onLogin, onLogout }: WriteGateProps) {
  return (
    <div className="flex flex-col items-start gap-6 text-ink">
      <h1 className="text-4xl font-bold lg:text-6xl">{MESSAGE.WRITE_TITLE}</h1>
      <p className="text-ink-muted">{GUIDE[access]}</p>
      {hasLoginFailed && access === 'guest' && <p role="alert">{MESSAGE.WRITE_LOGIN_FAILED}</p>}
      {access === 'guest' && (
        <button type="button" onClick={onLogin} className={PRIMARY_BUTTON_CLASS}>
          {MESSAGE.WRITE_LOGIN}
        </button>
      )}
      {access === 'stranger' && (
        <button type="button" onClick={onLogout} className={PLAIN_BUTTON_CLASS}>
          {MESSAGE.WRITE_LOGOUT}
        </button>
      )}
    </div>
  )
}
