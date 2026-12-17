import { Outlet, useRevalidator, useSearchParams } from 'react-router'
import type { Route } from './+types/write'
import { supabase } from '../utils/supabase.client'
import { MESSAGE } from '../constants/Text'
import WriteGate from '../pages/write/WriteGate'
import WriteLayout from '../pages/write/WriteLayout'

// 글쓰기(/write)의 입구. 브라우저에서만 돌고, 사이트 주인에게만 안쪽 화면을 보여 준다.
// 여기서는 화면만 고른다. 주인이 아닌 사람의 쓰기는 DB의 권한 규칙이 막는다(supabase/migrations).
export async function clientLoader() {
  const { data } = await supabase.auth.getSession()
  if (!data.session) return { access: 'guest' as const }
  const { data: isOwner, error } = await supabase.rpc('is_owner')
  if (error) {
    console.error('주인인지 확인하지 못했다', error)
    return { access: 'failed' as const }
  }
  return { access: isOwner ? ('owner' as const) : ('stranger' as const) }
}

// 검색에서 뺀다. robots.txt로 막으면 검색 로봇이 이 noindex를 읽지 못하므로 거기에는 적지 않는다.
export function meta(): Route.MetaDescriptors {
  return [{ title: `${MESSAGE.WRITE_TITLE} | ${MESSAGE.META_NAME}` }, { name: 'robots', content: 'noindex' }]
}

export function HydrateFallback() {
  return (
    <WriteLayout>
      <p className="text-ink-muted">{MESSAGE.WRITE_LOADING}</p>
    </WriteLayout>
  )
}

export default function WriteRoute({ loaderData }: Route.ComponentProps) {
  const [searchParams] = useSearchParams()
  const revalidator = useRevalidator()

  const login = () =>
    supabase.auth.signInWithOAuth({ provider: 'github', options: { redirectTo: `${window.location.origin}/auth/callback` } })
  const logout = async () => {
    await supabase.auth.signOut()
    await revalidator.revalidate()
  }

  return (
    <WriteLayout>
      {loaderData.access === 'owner' ? (
        <Outlet context={{ logout }} />
      ) : (
        <WriteGate access={loaderData.access} hasLoginFailed={searchParams.has('login-failed')} onLogin={login} onLogout={logout} />
      )}
    </WriteLayout>
  )
}
