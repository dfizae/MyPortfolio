# MyPortfolio

Vite 7 + React Router 8(프레임워크 모드, `ssr: true`. 홈만 빌드 때 HTML을 미리 만들고 글 목록과 글 상세는 요청 때 서버에서 렌더링) + React 19 + TypeScript + Tailwind v4 로 만든 원페이지 스크롤 포트폴리오.
framer-motion(등장·글자 애니메이션) · lenis(스무스 스크롤) · lottie-react(섹션 아이콘) · lucide-react(화면 아이콘) · @formspree/react(Contact 폼) · shadcn/ui(여닫는 창, 토스트, 글쓰기 화면) · Supabase(글 DB, 로그인) · @vercel/analytics(방문 통계, Vercel에서 빌드한 번들에만 들어간다). Vercel 배포.

하네스 지침(규칙·스킬 적용, 시작 전에 물을 것, 완료 보고)은 `AGENTS.md`에 있고 아래 줄로 함께 불러온다. 사람용 구성 설명은 `docs/harness.md`.

@AGENTS.md

## 명령

- `pnpm run dev` · `pnpm run build` (react-router typegen && tsc -b && react-router build → `build/client` 정적 파일, `build/server` 서버 번들) · `pnpm run preview` · `pnpm run lint` · `pnpm exec vitest run` · `pnpm run e2e`(Playwright, `pnpm run build` 뒤에)
- 스타일·문구 변경 후 최소 `pnpm run lint && pnpm exec vitest run`. 레이아웃·의존성 변경은 `pnpm run build`까지.
- 글꼴: `pnpm run fonts:build`(사이트 문구의 글자만 담은 글꼴 파일 `src/assets/fonts`와 선언 `src/styles/fonts.css`를 다시 만든다). `src/constants`의 문구를 바꾼 뒤에 돌린다. 글자가 그대로면 결과도 그대로다.
- 하네스: `pnpm run tokens:check`(토큰 위반 + DESIGN.md ↔ `@theme`) · `pnpm run design:check`(빌드된 페이지의 디자인 안티패턴, `pnpm run build` 뒤에) · `pnpm run harness:check` · `pnpm run harness:sync`. 언제 돌리는지는 `AGENTS.md` "완료와 보고".
- 로컬 `pnpm run preview`는 서버 렌더링까지 돌린다(`/blog`, `/posts/x`를 요청 때 렌더링해 응답한다). 홈(`/`)도 미리 만든 파일 대신 요청 때 렌더링해 응답한다. Vercel에서는 홈이 미리 만든 파일로 나가고 `/blog`는 함수가 렌더링한다 (2026-12-15 미리보기 배포의 `x-vercel-cache`로 확인: `/` HIT, `/blog` MISS).

## 구조

- `src/root.tsx`(html 뼈대) · `src/routes.ts`(경로 목록) · `src/routes/`(라우트 모듈, `meta`) — React Router 프레임워크 모드. `react-router.config.ts`의 `prerender`에 넣은 경로(지금은 `/`)만 빌드 때 HTML이 만들어지고, 나머지는 요청 때 서버(Vercel 함수)가 렌더링한다. `vercel.json`은 프레임워크를 `react-router`로 지정한다.
- `supabase/migrations/` — 글 테이블(`posts`)과 권한 규칙 SQL. 공개한 글은 누구나 읽고, 초안 읽기와 쓰기는 사이트 주인만 한다. 주소와 공개 키는 `src/constants/Supabase.ts`, 타입은 `src/types/database.ts`
- `src/utils/posts.server.ts` — 글을 DB에서 읽어 HTML로 바꾼다(서버에서만 실행). 분류와 홈 섹션 개수는 `src/constants/Posts.ts`.
- `src/pages/write/` `src/routes/write*.tsx` `src/routes/auth-callback.tsx` — 글쓰기 화면(`/write`). 브라우저에서만 돌고 GitHub로 로그인한 본인만 쓴다. 연결은 `src/utils/supabase.client.ts`
- `src/pages/blog/` — 글 목록, 글 상세, 분류별 목록 화면 (`/posts/:slug`, `/study`, `/retrospect`, `/algorithm`)
- `src/pages/error/` — 없는 주소(404)와 오류 화면. `src/root.tsx`의 `ErrorBoundary`가 그린다
- `src/pages/main/<Section>/` — 섹션별 컴포넌트 (Title · Profile · Projects · Posts · Contact). `index.tsx`가 컨테이너, 나머지는 프레젠터.
- `src/components/common/` — 공용 (Gnb: 모든 페이지 위에 고정된 헤더, SkipLink: Tab을 처음 누르면 나타나 본문으로 건너뛰는 링크, MenuPanel: 블로그 글로 가는 여닫는 창, SectionBeads: 홈 오른쪽의 섹션 이동, ScrollFadeIn, AnimatedLetters, LottieIcon)
- `src/components/ui/` — shadcn/ui에서 가져와 토큰으로 바꾼 부품 (sheet: 여닫는 창, sonner: 토스트, select: 선택 상자, alert-dialog: 확인 창). 설정은 `components.json`, 별칭 `#components/*`는 `package.json`의 `imports`
- `src/constants/` — 데이터·문구. **`Text.ts`의 `MESSAGE`가 모든 사용자 노출 문구**, 그 외 `Projects.ts` `Skills.ts` `HyperLink.ts` `ImageInfo.ts`
- `src/styles/App.css` — 전역 CSS, `@theme` 토큰
- `src/styles/fonts.css` `src/assets/fonts/` — 글꼴 선언(@font-face)과 사이트 문구의 글자만 담은 글꼴 파일. `scripts/build-fonts.cjs`가 만든다. 직접 고치지 않는다 (DESIGN.md §3.1, §9 2026-12-22)
- `src/tests/` — vitest + React Testing Library (jsdom, IntersectionObserver 모킹은 `setup.ts`)
- `e2e/` `playwright.config.ts` — Playwright E2E(`*.e2e.ts`). 빌드한 결과를 미리보기 서버로 띄워 1440과 390 너비에서 이동, 키보드 포커스, 404를 본다
- `.github/workflows/ci.yml` — 푸시마다 lint, 단위 테스트, 토큰·하네스 검사, 빌드, 디자인 검사, E2E
- `tailwind.config.js` — v3 잔재. Tailwind v4에선 읽지 않음. 토큰은 `@theme`에만 둔다.
- `.agents/` — 하네스 정본(`rules/` 00~70, `skills/` 4종). `.claude/`는 그 미러와 `settings.json`(권한, 편집 직후 훅)이다. `.claude/`의 rules·skills는 직접 고치지 않는다.
- `scripts/` — 토큰·디자인·하네스 검사(`check-tokens.cjs`, `token-allowlist.json`, `check-design.cjs`, `design-baseline.json`, `check-harness.cjs`, `sync-harness.cjs`, `hooks/post-edit-check.cjs`)와 글꼴 생성(`build-fonts.cjs`)

## 디자인 규칙 — 상세·단일 소스는 `docs/DESIGN.md`

- 색 · 글자 크기 · 간격 · 라디우스 · 모션 값은 `@theme` 토큰만 사용. Tailwind 기본 팔레트(`slate-*` `indigo-*` `gray-*` 등), 임의 hex, 임의 px 금지.
- 새 값이 필요하면 **DESIGN.md에 먼저 추가 → `@theme` → 컴포넌트**. 순서를 거꾸로 하지 않는다.
- DESIGN.md의 `___`는 아직 미결정 값. 그 값이 필요하면 **추측해서 채우지 말고 사용자에게 묻는다.**
- 토큰이 아직 없는 영역은 새 색·크기를 추가하지 말고 기존 클래스를 재사용한다.
- 기존 raw 클래스는 토큰 작업 때 **만지는 파일만** 점진 교체. 전체 일괄 치환 금지 (diff 검토 불가).
- 반응형은 `md:` `lg:` 두 단계만.
- 모션은 DESIGN.md §5 값만. `prefers-reduced-motion` 존중.

## 콘텐츠 규칙

- 사용자 노출 문구는 전부 `src/constants/Text.ts`. 컴포넌트 하드코딩 금지.
- 톤 · 한영 혼용 · 이모지 규칙은 DESIGN.md §6.
- 문구를 바꾸면 `src/tests/**`가 그 문구를 직접 비교하는지 확인하고 같이 갱신.
- 문구를 바꾸면 `pnpm run fonts:build`로 글꼴 파일을 다시 만든다. 빠뜨리면 `src/tests/styles/fonts.test.ts`가 실패한다.

## 작업 관례

- 커밋: `feat:` `fix:` `refactor:` `docs:` `chore:` `test:` + 한국어 요약 (기존 관례). 커밋·푸시는 요청 시에만.
- main에는 직접 푸시하지 않는다. 작업 브랜치(`feat/…`)를 푸시하고 CI가 통과한 PR로 합친다 (2026-12-21). 합칠 때는 병합 커밋을 만든다(스쿼시, rebase 금지). PR 제목은 커밋과 같은 형식으로 쓰고, 본문에는 무엇을 왜 바꿨는지와 돌린 검증을 적는다. PR은 공개된다(규칙 50의 공개 저장소 항목을 따른다).
- 테스트가 깨지면 스펙을 테스트에 맞춰 바꾸지 말고 원인(셀렉터 / 문구 / 구조)을 보고한다.
- 작업 중 새로 합의된 디자인 규칙은 DESIGN.md §9에 `[날짜] 규칙 — 왜` 형식으로 추가한다.

## 다른 PC에서 이어서 작업하기

Claude Code의 대화 기록·메모리는 PC별이라 따라오지 않는다. git에 없는 세 가지를 맞춘 뒤, **이 파일 → `docs/DESIGN.md` §2.2 진행 현황** 순으로 읽고 시작한다.

1. 환경: `git clone https://github.com/dfizae/MyPortfolio.git && pnpm install --frozen-lockfile` (Node 24, pnpm 11 기준. 2026-11-30 npm에서 pnpm으로 바꿨다). 레포 로컬 author 설정: `git config user.name dfizae` (email `gaza1268@naver.com`).
2. 레퍼런스 레포 clone — `docs/DESIGN.md` §1이 `C:\Users\SSAFY\refs\…` 절대경로를 가리키므로 경로가 다르면 §1을 갱신:
   - `git clone https://github.com/uxjoseph/supanova-design-skill.git`
   - `git clone https://github.com/Leonxlnx/taste-skill.git`
3. IDE에서 `docs/DESIGN.md`를 열어 둔 채 Claude가 편집하면 오래된 버퍼 저장으로 덮어쓸 수 있다 — Claude가 고친 직후엔 파일을 다시 연다.
