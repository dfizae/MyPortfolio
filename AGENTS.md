# 에이전트 공통 지침 — MyPortfolio

프론트엔드 개발자 포트폴리오 겸 블로그다(React 19 + React Router 8 프레임워크 모드 + Vite + Tailwind v4, Vercel 배포: 홈은 미리 만든 정적 파일, 글 목록과 글 상세는 요청 때 서버 렌더링).

- 프로젝트 기본 정보, 명령, 구조, 디자인 규칙, 콘텐츠 규칙, 작업 관례는 `CLAUDE.md`에 있다. Claude Code는 `CLAUDE.md`를 먼저 읽고 이 파일을 함께 불러온다. 다른 에이전트는 `CLAUDE.md`를 먼저 읽는다.
- 이 파일은 그 위에 얹는 하네스 지침이다: 규칙과 스킬을 어떻게 적용하는지, 무엇을 먼저 물어야 하는지, 언제 끝났다고 말할 수 있는지.

## 규칙과 문서 적용

- 세부 규칙은 `.agents/rules/`에 있다. 작업 대상 경로에 걸리는 규칙(frontmatter `paths`)을 먼저 읽고 함께 적용한다. 번호가 클수록 좁은 주제이고, 충돌하면 큰 번호가 우선한다.

  | 규칙 | 다루는 것 |
  | --- | --- |
  | 00 | 범위, 기존 구조 우선, 코드 품질 4기준 |
  | 10 | 상태 분류(loader 데이터, 주소, 폼, 로컬 UI, 파생)와 Hook 선택 |
  | 20 | 라우트 등록, 서버 렌더링과 빌드 때 HTML 생성, 캐시, `posts.server.ts` 경계, 글과 DB(Supabase) |
  | 30 | TypeScript, 컨테이너·프레젠터, 파일 배치, 주석은 역할 한 줄과 "왜" |
  | 40 | 토큰·모션·접근성, `tokens:check`와 허용 목록 |
  | 50 | 오류 처리, 공개 사이트 개인정보, 환경 변수와 HTML 주입 |
  | 60 | pnpm, 설정 변경 승인, Vitest 테스트 범위, E2E(Playwright), CI |
  | 70 | Profile 소개 글과 핵심 역량 문구: 사실만 쓰기, 형식, 고치는 순서 |

- `.claude/`의 `rules/`, `skills/`는 Claude Code용 미러다. `.agents/`를 고치고 `pnpm run harness:sync`로 미러를 갱신한다. `.claude/rules`, `.claude/skills`를 직접 고치지 않는다(편집 직후 훅이 `.agents/` 변경을 자동으로 동기화한다).
- 디자인 값과 의도의 단일 소스는 `docs/DESIGN.md`다. 규칙·스킬·이 파일에 디자인 값을 옮겨 적지 않는다.
- 사용자 요청과 문서가 충돌하면 사용자 요청을 우선한다. 단, 공개 사이트 개인정보 규칙(DESIGN.md §9 2026-10-12)을 완화하는 요청은 위험을 먼저 알린 뒤 진행한다. 문서끼리 충돌하거나 필요한 문서를 읽을 수 없으면 임의로 판단하지 말고 그 사실을 보고한다.

## 스킬

스킬은 `.agents/skills/`에 있다(출처 기록 `skills-lock.json`).

| 스킬 | 언제 |
| --- | --- |
| `portfolio-ui-patterns` | 홈 섹션, 카드·칩, 위쪽 메뉴, 글 목록·상세, Contact 폼을 만들거나 고칠 때 |
| `new-page-route` | 새 주소(페이지)나 글 분류를 더할 때 |
| `post-check` | 사용자가 쓴 글을 배포 전에 점검할 때 (본문은 고치지 않는다) |
| `web-design-guidelines` | UI 코드를 접근성·포커스·폼·모션 지침으로 점검할 때, 화면을 만들거나 고친 뒤 마무리 점검 |

## 작업 범위와 승인

- 요청에 없는 기능, 화면, 메뉴, 버튼, 설정을 임의로 추가하지 않는다. 요청 범위와 관계없는 리팩터링, 파일 이동, 이름 변경, 포맷 변경을 함께 하지 않는다.
- 다음은 기능 완성에 필요한 기본으로 본다: 데이터가 없을 때의 모습, 키보드 접근과 포커스 표시, `md`·`lg` 너비 대응, 보내는 중 중복 실행 방지, 공개 범위와 개인정보 보호.
- 전체 구현을 요청받으면 단위별로 구현하고 검증하되, 중간 승인을 기다리지 않고 요청 범위까지 끝낸다. 사용자가 단계별 검토를 요청한 경우에만 단계마다 확인을 기다린다.
- 다음은 시작 전에 확인을 요청한다.
  - 파일 삭제, 대규모 파일 이동, export 구조 변경
  - 설정 파일(`vite.config.ts`, `react-router.config.ts`, `vercel.json`, `tsconfig*.json`, `eslint.config.js`)의 넓은 변경
  - 새 패키지 설치·제거, 주요 버전 변경
  - DESIGN.md의 빈칸(`___`)을 정하는 일, 새 토큰 추가, §9 항목 수 한도(`scripts/check-harness.cjs`)를 올리는 일
  - 글(Supabase `posts`)을 새로 쓰거나 본문을 고치는 일, DB의 테이블과 권한 규칙을 바꾸는 일
- 커밋과 푸시는 요청받았을 때만 한다(`CLAUDE.md` "작업 관례"). main에는 직접 푸시하지 않고 PR로 합친다.

## 완료와 보고

- 코드를 바꾼 뒤에는 검증 명령을 실행한다. 무엇을 바꿨을 때 무엇을 돌리는지는 이 목록 한 곳에만 적는다(규칙과 스킬은 여기를 가리킨다). 해당하는 항목을 모두 돌린다.
  - 스타일이나 문구를 바꿨을 때(기본): `pnpm run lint`, `pnpm exec vitest run`
  - 레이아웃이나 의존성을 바꿨을 때: 위에 더해 `pnpm run build`
  - UI 코드나 `App.css`를 바꿨을 때: `pnpm run tokens:check`
  - `src/constants`의 문구를 바꿨을 때: `pnpm run fonts:build` 뒤 단위 테스트(새 글자가 있으면 `src/assets/fonts`와 `src/styles/fonts.css`가 바뀐다. 함께 커밋한다. 빠뜨리면 `src/tests/styles/fonts.test.ts`가 실패한다)
  - 화면의 마크업이나 레이아웃을 바꿨을 때: `pnpm run build` 뒤 `pnpm run design:check`
  - 라우트, 빌드 설정을 바꿨을 때: `pnpm run build` 뒤 `pnpm run preview`로 띄워 해당 주소의 응답 HTML 확인(미리 만드는 홈은 `build/client/index.html`)
  - 헤더, 여닫는 창, 건너뛰는 링크, 오류 화면, 페이지 사이의 이동처럼 여러 화면에 걸친 것을 바꿨을 때: `pnpm run build` 뒤 `pnpm run e2e`
  - `.agents/`, `AGENTS.md`, `CLAUDE.md`, `scripts/`, `.claude/settings.json`, DESIGN.md §9를 바꿨을 때: `pnpm run harness:check`
- 검증 출력은 요약만 본다(`| tail`, 결과 줄). `tokens:check`, `design:check`, `harness:check`는 통과하면 한 줄만 출력하고, 실패했을 때만 위반을 출력한다. 같은 문제를 두 번 고쳐도 풀리지 않으면 멈추고 보고한다.
- 푸시하면 CI(`.github/workflows/ci.yml`)가 같은 검증과 E2E를 다시 돌린다. 푸시한 뒤에는 그 커밋의 CI 결과를 확인하고, 실패하면 원인을 보고한다. CI가 통과하지 않은 PR은 합치지 않는다.
- 검증 명령을 실행하지 못했으면 성공했다고 쓰지 않고, 실행하지 못한 항목과 이유를 적는다.
- 오류를 없애려고 ESLint, TypeScript, 테스트, 토큰 검사, 디자인 검사를 끄거나 완화하지 않는다. 테스트를 지우거나 검증 수준을 낮추지 않는다.
- 보고에는 코드나 실행 결과로 확인한 사실만 쓴다. 확인하지 못한 수치나 결과는 추정하지 않고 `TBD`로 둔다. UI 작업 보고에는 참조한 DESIGN.md 절과 `tokens:check` 결과를 넣는다.
