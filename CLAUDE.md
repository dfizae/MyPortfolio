# MyPortfolio

Vite 7 + React Router 8(프레임워크 모드, `ssr: false` + 빌드 때 HTML 미리 생성) + React 19 + TypeScript + Tailwind v4 로 만든 포트폴리오 겸 블로그. 홈은 원페이지 스크롤이고, 글 상세와 분류별 목록은 따로 주소가 있다.
framer-motion(등장·글자 애니메이션) · lenis(스무스 스크롤) · lottie-react(섹션 아이콘) · @formspree/react(Contact 폼). Vercel 배포.

하네스 지침(규칙·스킬 적용, 시작 전에 물을 것, 완료 보고)은 `AGENTS.md`에 있고 아래 줄로 함께 불러온다. 사람용 구성 설명은 `docs/harness.md`.

@AGENTS.md

## 명령

- `npm run dev` · `npm run build` (react-router typegen && tsc -b && react-router build → `build/client`) · `npm run preview` · `npm run lint` · `npm run typecheck` · `npx vitest run`
- 스타일·문구 변경 후 최소 `npm run lint && npx vitest run`. 레이아웃·의존성 변경은 `npm run build`까지.
- 하네스: `npm run tokens:check`(토큰 위반 + DESIGN.md ↔ `@theme`) · `npm run harness:check` · `npm run harness:sync`. 언제 돌리는지는 `AGENTS.md` "완료와 보고".
- 로컬 `npm run preview`는 끝에 `/`가 없는 주소(`/posts/x`)에 미리 만든 HTML 대신 홈 HTML을 돌려준다. 로컬에서 글 페이지를 확인할 때는 `/posts/x/`처럼 `/`를 붙인다. Vercel은 `/`가 없어도 미리 만든 HTML을 준다 (2026-11-23 미리보기 배포의 `/retrospect` 소스로 확인).

## 구조

- `src/root.tsx`(html 뼈대) · `src/routes.ts`(경로 목록) · `src/routes/`(라우트 모듈, `meta`) — React Router 프레임워크 모드. `react-router.config.ts`의 `prerender`에 넣은 경로만 빌드 때 HTML이 만들어진다. Vercel은 `vercel.json`의 `build/client`를 배포한다.
- `content/posts/<slug>.md` — 블로그 글. 형식은 `_template.md`(frontmatter: title, date, category, summary, pinned, draft). `draft: true`는 `npm run dev`에서만 보인다. 읽는 코드는 `src/utils/posts.server.ts`(빌드 때만 실행, 브라우저 번들에 안 들어감), 분류와 홈 섹션 개수는 `src/constants/Posts.ts`
- `src/pages/blog/` — 글 목록, 글 상세, 분류별 목록 화면 (`/posts/:slug`, `/study`, `/retrospect`, `/algorithm`)
- `src/App.tsx` — 홈 한 페이지. Title, Profile, Posts, Skills, Projects, Contact 순서로 섹션을 쌓는다. Title과 Contact는 어두운 면, 가운데 섹션은 밝은 면이다(DESIGN.md §2.3).
- `src/pages/main/<Section>/` — 섹션별 컴포넌트 (Profile · Skills · Projects · Posts · Contact). `index.tsx`가 컨테이너, 나머지는 프레젠터. 첫 화면 제목은 `Title.tsx`, 화면에 고정된 요소 묶음은 `ScrollFixedComponents.tsx` 한 파일씩이다.
- `src/components/common/` — 공용 (Gnb, Quickmenu, SideText, ScrollFadeIn, AnimatedLetters, ScrollPinAnimation, LottieIcon)
- `src/constants/` — 데이터·문구. **`Text.ts`의 `MESSAGE`가 모든 사용자 노출 문구**, 그 외 `Projects.ts` `Skills.ts` `Experience.ts` `Posts.ts` `HyperLink.ts` `ImageInfo.ts`
- `src/hooks/` — `useSmoothScroll`(lenis), `useNavCategories`(위쪽 메뉴의 글 분류) · `src/utils/` — `posts.server.ts`, `staggerContainer.ts`(글자 등장 모션 값) · `src/assets/lottie/` — 섹션 아이콘 애니메이션 데이터
- `src/styles/App.css` — 전역 CSS, 폰트(@font-face), `@theme` 토큰
- `src/tests/` — vitest + React Testing Library (jsdom, IntersectionObserver 모킹은 `setup.ts`)
- Tailwind 설정 파일은 없다(`tailwind.config.js`는 2026-08-21에 지웠다). 토큰은 `App.css`의 `@theme`에만 둔다.
- `.agents/` — 하네스 정본(`rules/` 00~60, `skills/` 3종). `.claude/`는 그 미러와 `settings.json`(권한, 편집 직후 훅)이다. `.claude/`의 rules·skills는 직접 고치지 않는다.
- `scripts/` — 토큰·하네스 검사(`check-tokens.cjs`, `token-allowlist.json`, `check-harness.cjs`, `sync-harness.cjs`, `hooks/post-edit-check.cjs`)

## 디자인 규칙 — 상세·단일 소스는 `docs/DESIGN.md`

- 색 · 글자 크기 · 간격 · 라디우스 · 모션 값은 `@theme` 토큰만 사용. Tailwind 기본 팔레트(`slate-*` `indigo-*` `gray-*` 등), 임의 hex, 임의 px 금지.
- 새 값이 필요하면 **DESIGN.md에 먼저 추가 → `@theme` → 컴포넌트**. 순서를 거꾸로 하지 않는다.
- DESIGN.md의 `___`는 아직 미결정 값. 그 값이 필요하면 **추측해서 채우지 말고 사용자에게 묻는다.**
- 토큰이 아직 없는 영역은 새 색·크기를 추가하지 말고 기존 클래스를 재사용한다.
- `src`의 raw 색 클래스는 0곳이다(2026-08-25 교체 완료). `npm run tokens:check`와 편집 직후 훅이 이 상태를 지킨다. 예외는 `scripts/token-allowlist.json`의 2곳뿐이다.
- 반응형은 `md:` `lg:` 두 단계만.
- 모션은 DESIGN.md §5 값만. `prefers-reduced-motion`은 아직 대응하지 않았다(§5·§10 미결). 대응 방식이 필요하면 정하지 말고 묻는다.

## 콘텐츠 규칙

- 사용자 노출 문구는 전부 `src/constants/Text.ts`. 컴포넌트 하드코딩 금지. 이미지 대체 텍스트는 `ImageInfo.ts`. 지금 컴포넌트에 직접 적힌 것은 영문 섹션 제목 3개와 로고 대체 텍스트뿐이다(DESIGN.md §6). 새 문구는 여기에 더하지 않는다.
- 톤 · 한영 혼용 · 이모지 규칙은 DESIGN.md §6.
- 문구를 바꾸면 `src/tests/**`가 그 문구를 직접 비교하는지 확인하고 같이 갱신.

## 작업 관례

- 커밋: `feat:` `fix:` `refactor:` `docs:` `chore:` `test:` + 한국어 요약 (기존 관례). 커밋·푸시는 요청 시에만.
- 테스트가 깨지면 스펙을 테스트에 맞춰 바꾸지 말고 원인(셀렉터 / 문구 / 구조)을 보고한다.
- 작업 중 새로 합의된 디자인 규칙은 DESIGN.md §9에 `[날짜] 규칙 — 왜` 형식으로 추가한다.

## 다른 PC에서 이어서 작업하기

Claude Code의 대화 기록·메모리는 PC별이라 따라오지 않는다. git에 없는 세 가지를 맞춘 뒤, **이 파일 → `docs/DESIGN.md` §2.2 진행 현황** 순으로 읽고 시작한다.

1. 환경: `git clone https://github.com/dfizae/MyPortfolio.git && npm ci` (Node 24 기준). 레포 로컬 author 설정: `git config user.name dfizae` (email `gaza1268@naver.com`).
2. 레퍼런스 레포 clone — `docs/DESIGN.md` §1은 저장소 주소로 적혀 있다. 받아 둘 위치는 PC마다 자유:
   - `git clone https://github.com/uxjoseph/supanova-design-skill.git`
   - `git clone https://github.com/Leonxlnx/taste-skill.git`
3. IDE에서 `docs/DESIGN.md`를 열어 둔 채 Claude가 편집하면 오래된 버퍼 저장으로 덮어쓸 수 있다 — Claude가 고친 직후엔 파일을 다시 연다.
