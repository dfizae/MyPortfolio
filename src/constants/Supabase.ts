// Supabase 프로젝트 주소와 공개 키. 브라우저에 그대로 나가도 되는 값이고, 누가 무엇을 할 수 있는지는 DB의 권한 규칙이 정한다(supabase/migrations).
// service_role이나 secret 키는 권한 규칙을 건너뛰므로 이 저장소에 두지 않는다.
export const SUPABASE = Object.freeze({
  URL: 'https://uqivljvaxixrzjzrckbu.supabase.co',
  PUBLISHABLE_KEY: 'sb_publishable_4Ycld6Y2TwPn8ahHDKTVow_WIRaybLS',
  // 로그인 상태를 이 브라우저에 저장하는 이름. supabase-js가 프로젝트 주소로 만드는 기본 이름과 같다(바꾸면 로그인이 풀린다).
  // 글 상세가 supabase-js를 받지 않고도 로그인 기록이 있는지 볼 수 있게 여기에 둔다.
  AUTH_STORAGE_KEY: 'sb-uqivljvaxixrzjzrckbu-auth-token',
})
