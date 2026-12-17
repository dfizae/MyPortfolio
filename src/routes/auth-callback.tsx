import { redirect } from 'react-router'
import type { Route } from './+types/auth-callback'
import { MESSAGE } from '../constants/Text'
import WriteLayout from '../pages/write/WriteLayout'
import { supabase } from '../utils/supabase.client'

// GitHub 로그인을 마치고 돌아오는 주소(/auth/callback). 주소에 붙은 코드를 로그인 상태로 바꾸고 글쓰기로 보낸다.
export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const code = new URL(request.url).searchParams.get('code')
  const { error } = code ? await supabase.auth.exchangeCodeForSession(code) : { error: new Error('주소에 로그인 코드가 없다') }
  if (error) {
    console.error('로그인하지 못했다', error)
    return redirect('/write?login-failed')
  }
  return redirect('/write')
}

export function meta(): Route.MetaDescriptors {
  return [{ title: `${MESSAGE.WRITE_TITLE} | ${MESSAGE.META_NAME}` }, { name: 'robots', content: 'noindex' }]
}

// 코드를 바꾸는 동안만 보인다.
export function HydrateFallback() {
  return (
    <WriteLayout>
      <p className="text-ink-muted">{MESSAGE.WRITE_LOADING}</p>
    </WriteLayout>
  )
}

export default function AuthCallbackRoute() {
  return null
}
