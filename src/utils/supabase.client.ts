import { createClient } from '@supabase/supabase-js'
import { SUPABASE } from '../constants/Supabase'
import type { Database } from '../types/database'

// 글쓰기 화면과 글 상세의 수정 링크가 쓰는 브라우저용 연결. 로그인 상태는 이 브라우저에만 저장한다.
// 로그인 뒤 돌아온 주소의 코드는 auth-callback 라우트가 직접 처리하므로 자동 감지를 끈다.
export const supabase = createClient<Database>(SUPABASE.URL, SUPABASE.PUBLISHABLE_KEY, {
  auth: { flowType: 'pkce', detectSessionInUrl: false, storageKey: SUPABASE.AUTH_STORAGE_KEY },
})
