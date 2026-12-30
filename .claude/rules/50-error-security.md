---
paths:
  - "src/**"
  - "supabase/**"
  - ".env"
  - ".env.*"
  - "vercel.json"
---

# 오류 처리, 개인정보, 보안

## 오류 처리

- 예외를 빈 `catch`로 삼키거나 `console.log`만 남기고 끝내지 않는다.
- 기술적인 오류 메시지를 화면에 그대로 보여 주지 않는다. 안내 문구는 `Text.ts`에 둔다.
- 폼 입력 오류는 그 필드 가까이에 보인다(Contact 폼의 Formspree `ValidationError`).
- 전송에 실패해도 입력값을 지우지 않고 다시 보낼 수 있게 한다. 보내는 중에는 버튼을 막아 중복 전송을 막는다.
- 없는 주소와 없는 글은 404로 끝낸다(규칙 20). loader나 화면이 던진 오류는 `src/root.tsx`의 `ErrorBoundary`가 받아 `src/pages/error/ErrorPage.tsx`로 보인다(404는 찾을 수 없다는 안내, 그 밖은 열지 못했다는 안내와 다시 시도). 어느 화면에서 실패해도 헤더와 돌아갈 링크가 같도록 루트 하나만 둔다. 영역별로 격리하려고 라우트 모듈에 `ErrorBoundary`를 더할 때는 확인을 요청한다.
- loader에서 읽기에 실패하면 삼키지 말고 던진다(`src/utils/posts.server.ts`). 없어도 페이지가 성립하는 값만 잡아서 비운다(`src/root.tsx`의 loader: 여닫는 창의 글).
- 보여 줄 데이터가 없으면 빈 틀을 남기지 않는다. 기존 방식을 따른다: 글이 없으면 홈 글 섹션을 그리지 않고(`src/pages/main/Posts/index.tsx`), 글이 적은 분류는 메뉴에서 숨긴다(`POST_CATEGORIES`의 `minPostsForNav`).

## 개인정보 (공개 사이트, 공개 저장소)

- 누구나 여는 페이지다. 생년월일과 거주지는 싣지 않고, 연락처 번호는 가린 채로 둔다(DESIGN.md §6 공개 범위). 이 규칙을 완화하는 요청은 위험을 먼저 알린 뒤 진행한다.
- 방문 통계는 Vercel Web Analytics(`@vercel/analytics`, `src/root.tsx`)로만 모은다. 이벤트에 방문자를 알아볼 수 있는 값(이름, 이메일, 폼 입력값)을 실어 보내지 않는다. 통계 도구를 더하거나 바꿀 때는 확인을 요청한다. 글 상세에 보이는 조회수와 좋아요 수는 DB에 숫자만 둔다(규칙 20). 방문자를 알아볼 수 있는 값을 함께 저장하지 않는다.
- 저장소도 공개다. 커밋하는 파일, 커밋 메시지, PR의 제목과 본문에 비밀 키, 토큰, 개인 메모, 로컬 전용 문서의 내용을 쓰지 않는다.

## 보안과 환경 변수

- `import.meta.env`의 `VITE_` 값은 브라우저 번들에 그대로 들어간다고 본다. 비밀 값을 넣지 않는다. Formspree 폼 id와 Supabase의 주소, publishable 키(`src/constants/Supabase.ts`)는 공개되는 값이다. Supabase의 `service_role`, secret 키는 권한 규칙을 건너뛰므로 저장소와 `VITE_` 값에 두지 않는다.
- `dangerouslySetInnerHTML`은 `src/pages/blog/PostBody.tsx` 한 곳에만 쓴다. 넘기는 HTML은 주인만 쓸 수 있는 글의 md를 `renderMarkdown`(`src/utils/markdown.ts`)으로 바꾼 것뿐이다: 글 상세의 본문과 글쓰기 화면의 미리보기. 외부(RSS, API)에서 받은 텍스트와 사용자 입력은 문자열로 렌더링한다.
- 주소와 검색 파라미터 값은 믿지 않고 검증한 뒤 쓴다.
