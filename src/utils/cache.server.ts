// 글 페이지의 응답을 CDN이 1분 동안 다시 쓰게 한다. 그 뒤 10분까지는 저장해 둔 응답을 먼저 보내고 뒤에서 새로 만든다.
// 로그인 상태가 응답에 들어가지 않아(브라우저에만 있다) 모든 방문자가 같은 응답을 받아도 된다.
const PUBLIC_PAGE = { 'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=600' }

// 라우트의 headers가 돌려줄 값. 404나 오류 응답은 저장하지 않는다.
export function publicPageHeaders(errorHeaders: Headers | undefined): HeadersInit {
  return errorHeaders ?? PUBLIC_PAGE
}
