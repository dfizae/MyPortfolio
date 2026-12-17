// Supabase 프로젝트 주소와 공개 키. 브라우저에 그대로 나가도 되는 값이고, 누가 무엇을 할 수 있는지는 DB의 권한 규칙이 정한다(supabase/migrations).
// service_role이나 secret 키는 권한 규칙을 건너뛰므로 이 저장소에 두지 않는다.
export const SUPABASE = Object.freeze({
  URL: 'https://uqivljvaxixrzjzrckbu.supabase.co',
  PUBLISHABLE_KEY: 'sb_publishable_4Ycld6Y2TwPn8ahHDKTVow_WIRaybLS',
})
