---
paths:
  - "src/routes.ts"
  - "src/routes/**"
  - "src/root.tsx"
  - "src/utils/posts.server.ts"
  - "src/utils/markdown.ts"
  - "src/constants/Posts.ts"
  - "src/utils/supabase.client.ts"
  - "supabase/**"
  - "react-router.config.ts"
  - "vercel.json"
---

# 라우팅, 서버 렌더링, 글

## 라우트

- 경로는 `src/routes.ts`에만 등록하고, 라우트 모듈은 `src/routes/`에 둔다. 라우트 모듈은 loader, `meta`, 화면 조립만 맡고 화면 UI는 `src/pages/`의 컴포넌트에 둔다.
- 라우트 모듈은 기본 컴포넌트(`HydrateFallback` 포함)와 `meta`, `links`, `headers`, `loader`, `clientLoader`, `clientAction`만 export한다(`eslint.config.js`의 react-refresh 규칙이 허용하는 이름). `ErrorBoundary`는 `src/root.tsx`에만 둔다(규칙 50).
- 페이지의 `<title>`, description, OG 태그는 그 라우트의 `meta`에 둔다. 문구는 `Text.ts`의 `META_*`, 주소는 `HyperLink.ts`의 `LINK_SITE`로 만든다(DESIGN.md §6 메타).
- `react-router.config.ts`는 `ssr: true`다. `prerender`에 넣은 경로(지금은 `/`)만 빌드 때 HTML을 만들고, 나머지 경로는 요청 때 서버(Vercel 함수)가 렌더링한다.
- 새 경로를 미리 만들지 요청 때 렌더링할지는 내용이 배포 때만 바뀌는지로 정한다. 정하기 어려우면 묻는다.
- 글 상세(`/posts/:slug`)는 항상 등록한다.
- 없는 주소나 없는 글은 loader에서 `throw data(null, { status: 404 })`로 끝낸다. 화면은 `src/root.tsx`의 `ErrorBoundary`가 그린다. 오류가 나면 그 라우트의 `meta`는 불리지 않고 루트의 `meta`가 제목을 정한다.
- 새 경로를 만들면 그 주소의 응답 HTML에 제목과 OG 태그가 있는지 확인한다. 미리 만드는 경로는 `build/client/<경로>/index.html`도 확인한다. 돌리는 검증은 `AGENTS.md` "완료와 보고", 확인 명령은 `new-page-route` 스킬에 있다.

## 렌더링 방식과 캐시

- `/`는 빌드 때 미리 만든다. 빌드할 때 DB를 읽지 못하면 빌드가 멈춘다(글이 빠진 홈을 배포하지 않으려는 것이다). 홈에 보이는 글이 바뀌면 DB의 트리거(`private.redeploy_home`)가 Vercel에 재배포를 요청한다. 주소는 Supabase Vault의 `home_deploy_hook`에 있고 저장소에 적지 않는다. 홈에 보이는 칸을 더하면 트리거의 조건도 함께 고친다.
- 글 목록과 글 상세는 요청 때 서버가 렌더링하고 CDN이 1분 동안 다시 쓴다. 라우트의 `headers`에서 `publicPageHeaders`(`src/utils/cache.server.ts`)를 돌려준다. 404와 오류는 저장하지 않는다.
- 캐시하는 페이지의 loader는 요청한 사람마다 다른 값(쿠키, 로그인 상태)을 읽지 않는다. 읽으면 한 사람의 응답이 다른 사람에게 나간다.
- `/write`와 `/auth/callback`은 브라우저에서만 돈다(`clientLoader`, `clientAction`). 서버 `loader`를 두지 않는다.

## 서버에서만 도는 코드

- `src/utils/posts.server.ts`(글 읽기)는 loader(`src/routes/**`, `src/root.tsx`)와 테스트에서만 import한다.
- md를 글 HTML로 바꾸는 `src/utils/markdown.ts`(파서, 하이라이터)는 두 곳에서만, 쓰는 순간에 `import()`로 불러온다: `posts.server.ts`의 `getPost`, 글쓰기 화면의 미리보기(`src/pages/write/BodyTabs.tsx`). 파일 맨 위에서 import하면 서버는 다른 화면도 새로 뜰 때 파서를 읽고, 브라우저는 방문자 모두가 파서를 받는다. 글 상세와 미리보기가 같게 나오도록 변환은 이 파일 하나에만 둔다.
- `src/utils/supabase.client.ts`(로그인 상태가 있는 연결)는 `/write` 갈래의 `clientLoader`, `clientAction`, 이벤트 핸들러에서만 import한다. 다른 화면에서 import하면 방문자 모두가 supabase-js를 받는다. 글 상세의 수정 링크(`src/pages/blog/OwnerEditLink.tsx`)만 예외다: 로그인 기록(`SUPABASE.AUTH_STORAGE_KEY`)이 있는 브라우저에서만 `import()`로 불러와 주인인지 묻는다.
- 방문자마다 다른 값(조회수, 좋아요, 주인 여부)은 캐시하는 페이지의 loader에 넣지 않고 화면이 뜬 뒤 브라우저에서 받는다. 조회수와 좋아요는 `src/utils/postStats.client.ts`가 DB의 함수를 `fetch`로 바로 부른다(supabase-js를 쓰지 않는다).
- 컴포넌트가 쓰는 글 타입과 상수는 `src/constants/Posts.ts`에서 가져온다.

## 글과 DB (Supabase)

- 글은 Supabase의 `posts` 테이블에 있고 사용자가 `/write`에서 쓴다. 요청 없이 글을 새로 쓰거나 본문을 고치지 않는다. 점검을 요청받으면 `post-check` 스킬을 따른다.
- 테이블이나 권한 규칙을 바꾸면 `supabase/migrations/`에 SQL 파일을 더하고 DB에 적용한다. 이미 적용한 파일은 고치지 않는다. 적용하기 전에 확인을 요청한다.
- 누가 무엇을 할 수 있는지는 DB의 권한 규칙(RLS)이 정한다. 화면에서 버튼을 감추는 것을 막는 방법으로 치지 않는다. 새 테이블에는 RLS를 켜고 방문자, 로그인한 다른 사람, 주인 세 경우를 시험한다.
- `posts`의 칸을 바꾸면 `src/types/database.ts`, `src/utils/posts.server.ts`, `src/utils/postForm.ts`, `src/constants/Posts.ts`의 타입과 각 테스트를 함께 고친다.
- 글의 조회수와 좋아요 수는 `post_stats`에 글마다 숫자 두 개로만 둔다. 누가 봤는지, 누가 눌렀는지는 저장하지 않는다. 표는 직접 읽지 못하고 함수(`get_post_stats`, `record_post_view`, `like_post`)로만 읽고 올린다. 조회수는 운영 주소(`LINK_SITE`)에서만 올려, 로컬 미리보기와 테스트와 측정은 DB에 쓰지 않는다.
- 글의 썸네일 그림은 Supabase Storage의 공개 버킷 `post-images`에 쌓이고 `posts.thumbnail`에는 파일 이름만 둔다. 올리기와 지우기는 주인만 한다(`storage.objects`의 권한 규칙). 더 쓰지 않는 그림은 `src/routes/write-post.tsx`가 지운다: 글을 지울 때 그 글의 그림, 썸네일을 바꾸거나 뺀 글을 저장할 때 앞의 그림, 글 저장에 실패했을 때 방금 올린 그림. 그림을 쓰는 곳을 더하면 지우는 조건도 함께 고친다.
- 분류를 더하면 `src/constants/Posts.ts`의 `POST_CATEGORIES`, DB의 `posts_category_check`, `Text.ts`의 분류 문구, DESIGN.md §6의 분류 메뉴 규칙을 함께 본다.
- 글 HTML은 `posts`의 md로만 만든다. md 안의 HTML 태그는 버린다. 다른 곳에서 받은 텍스트를 HTML로 넣지 않는다(규칙 50).
