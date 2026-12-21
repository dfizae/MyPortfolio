---
paths:
  - "package.json"
  - "pnpm-lock.yaml"
  - "pnpm-workspace.yaml"
  - "eslint.config.js"
  - "tsconfig.json"
  - "tsconfig.*.json"
  - "vite.config.ts"
  - "react-router.config.ts"
  - "vercel.json"
  - "src/tests/**"
  - "**/*.test.ts"
  - "**/*.test.tsx"
  - "e2e/**"
  - "playwright.config.ts"
  - ".github/workflows/**"
---

# 의존성, 설정, 테스트

## 의존성과 설정

- 패키지는 pnpm으로만 다룬다(`pnpm-lock.yaml`, 2026-11-30 npm에서 전환). lockfile을 직접 고치지 않고, `package-lock.json`을 다시 만들지 않는다(`npm install` 금지).
- pnpm은 `package.json`에 적은 패키지만 import할 수 있다. 다른 패키지가 끌고 온 패키지를 직접 import해야 하면 먼저 의존성에 더한다(승인 대상).
- 설치 때 빌드 스크립트를 실행할 패키지는 `pnpm-workspace.yaml`의 `allowBuilds`가 정한다. 값을 바꾸기 전에 확인을 요청한다.
- 이미 있는 라이브러리로 풀리는 문제에 같은 목적의 새 라이브러리를 들이지 않는다. 애니메이션은 framer-motion, 스무스 스크롤은 lenis, md 변환은 unified 계열, 폼 전송은 @formspree/react다.
- 새 패키지 설치, 기존 패키지 제거, 주요 버전 변경 전에는 확인을 요청한다. 버전 사이의 요구 조건(예: react-router가 요구하는 React 버전)은 기억에 기대지 말고 공식 문서나 패키지 메타데이터로 확인한다.
- 설정 파일(`vite.config.ts`, `react-router.config.ts`, `vercel.json`, `tsconfig*.json`, `eslint.config.js`)을 넓게 바꾸기 전에는 확인을 요청한다.
- 오류를 없애려고 ESLint나 TypeScript 규칙을 끄거나 완화하지 않는다.

## 테스트

- 단위·컴포넌트 테스트 도구는 Vitest + React Testing Library + jest-dom(jsdom)이다. 설정은 `vite.config.ts`의 `test`, 공통 준비는 `src/tests/setup.ts`(IntersectionObserver 모킹)에 있다. E2E 도구는 Playwright다(아래 "E2E"). 승인 없이 다른 테스트 도구를 들이지 않는다.
- 에이전트는 한 번만 도는 `pnpm exec vitest run`을 쓴다(`pnpm test`는 감시 모드).
- 위치는 `src/tests/` 아래 원본과 같은 갈래다. 형식은 기존 파일처럼 `describe`·`it`에 한국어 설명을 쓰고 Given / When / Then 주석으로 나눈다.
- 새 순수 함수(`src/utils/`)와 데이터 변환에는 단위 테스트를 함께 쓴다(예: `src/tests/utils/posts.test.ts`). 새 컴포넌트에는 props를 받아 그리는 결과를 보는 렌더링 테스트를 기본으로 둔다(`src/tests/pages/**` 방식).
- 화면 문구는 가능하면 `MESSAGE` 상수로 비교한다. 문구를 바꾸면 그 문구를 비교하는 테스트도 함께 고친다(`CLAUDE.md` "콘텐츠 규칙").
- 겉으로 보이는 결과(역할, 접근 가능한 이름, 문구, 링크 주소)를 먼저 검증한다. 클래스 단언은 디자인 결정 자체를 지키는지 볼 때만 쓴다(예: `src/tests/components/AnimatedLetters.test.tsx`의 강조 글자 색).
- 테스트가 깨지면 스펙을 테스트에 맞춰 바꾸지 않고 원인을 보고한다(`CLAUDE.md` "작업 관례"). 통과시키려고 테스트를 지우거나 검증을 약하게 만들지 않는다.
- 응답 HTML만 보면 되는 확인은 `pnpm run build` 뒤 `pnpm run preview`의 응답(미리 만드는 홈은 `build/client/index.html`)으로 한다.

## E2E

- 도구는 Playwright(`@playwright/test`, 2026-12-21 사용자 승인)다. 설정은 `playwright.config.ts`, 테스트는 `e2e/` 아래 `*.e2e.ts`다. `*.test.ts`, `*.spec.ts`로 짓지 않는다(Vitest가 함께 집어 간다).
- `pnpm run build` 뒤 `pnpm run e2e`로 돌린다. 설정이 미리보기 서버를 따로 띄우고 1440과 390 두 너비로 본다. 로컬은 설치된 Chrome을 쓰고 브라우저를 따로 받지 않는다.
- 여러 화면에 걸친 흐름(이동, 키보드 포커스, 여닫는 창, 응답 상태 코드, 가로 넘침, 콘솔 오류)을 본다. 컴포넌트 하나의 그리기 결과는 Vitest로 본다.
- 글은 운영 DB에서 읽는다. 특정 글의 제목이나 편수에 기대지 않고, 글이 없을 때도 통과하게 쓴다(`e2e/blog.e2e.ts`). 글을 쓰거나 고치는 흐름, 로그인이 필요한 `/write`는 E2E로 돌리지 않는다.
- 형식은 Vitest와 같다: 한국어 설명, Given / When / Then 주석, 문구는 `MESSAGE` 상수, 요소는 역할과 접근 가능한 이름으로 찾는다.

## CI

- `.github/workflows/ci.yml`이 푸시마다 lint, 단위 테스트, 토큰 검사, 하네스 검사, 빌드, 디자인 검사, E2E를 돌린다. 로컬 전용 문서가 없는 깨끗한 체크아웃에서 돌므로, 커밋하는 문서와 검사가 로컬 전용 파일에 기대면 CI에서만 실패한다.
- 단계를 빼거나 실패를 무시하게(`continue-on-error`, `|| true`) 바꾸지 않는다. 액션은 커밋으로 고정돼 있다. 버전을 올릴 때는 공식 저장소의 릴리스에서 태그와 커밋을 확인한다.
- main에는 PR로만 합친다(`CLAUDE.md` "작업 관례"). Vercel 배포는 CI 결과를 기다리지 않으므로, PR의 마지막 커밋에서 CI가 통과한 것을 확인한 뒤에 합친다. 급하다는 이유로 CI를 건너뛰어 합치지 않는다.
