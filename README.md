# Dfizae's blog & portfolio

신입 프론트엔드 개발자 김재영의 포트폴리오 겸 블로그. 소개, 프로젝트, 문제 해결 기록을 링크 하나로 전달하는 사이트.

[![CI](https://img.shields.io/github/actions/workflow/status/dfizae/MyPortfolio/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/dfizae/MyPortfolio/actions/workflows/ci.yml)
![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![React Router 8](https://img.shields.io/badge/React_Router-8-ca4245?style=flat-square&logo=reactrouter&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-3fcf8e?style=flat-square&logo=supabase&logoColor=white)

| 구분 | 링크 |
| :-- | :-- |
| 배포 | [pf-flax-mu.vercel.app](https://pf-flax-mu.vercel.app/) (로그인 없이 열람) |
| 회고 | [프리코스 오픈 미션 회고 (velog)](https://velog.io/@dfizae/%ED%94%84%EB%A6%AC%EC%BD%94%EC%8A%A4-4-5%EC%A3%BC%EC%B0%A8-%EC%98%A4%ED%94%88-%EB%AF%B8%EC%85%98-%ED%9A%8C%EA%B3%A0%EB%A1%9D) |
| 디자인 | [Figma 작업 파일](https://www.figma.com/design/7xNMlfJ2XTmViY1xzcIreq/%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4-%EA%B9%80%EC%9E%AC%EC%98%81?node-id=3-5) |

- **무엇**: 홈 한 페이지(소개, 기술, 프로젝트, 문의)와 직접 만든 블로그(글 목록, 글 상세, 글쓰기 화면)
- **역할**: 1인 개발 (기획, 디자인, 개발, 배포)
- **성과**
  - [홈 LCP 추정값의 흔들림 2.5 ~ 7.1초 → 2.2 ~ 2.4초](#case-1) (10회 측정의 범위)
  - [글 상세를 CDN 캐시에 둔 채 조회수와 좋아요를 집계하는 구조](#case-2) (JS 파일 16개 그대로, 요청 2개 추가)
  - [한글 글꼴 파일 800 KB → 121 KB](#case-3) (약 85% 감소)
  - 단위 테스트 171개, E2E 24개, 푸시마다 CI 7단계

## 스크린샷

<p>
  <img src=".github/readme/home-1440.png" alt="1440 너비의 홈 첫 화면. 가운데에 Dfizae 로고 원, 그 아래 한 줄 소개와 블로그 가기 버튼" width="72%">
  <img src=".github/readme/home-390.png" alt="390 너비의 홈 첫 화면. 로고 원, 두 줄 소개, 블로그 가기 버튼이 세로로 배치" width="21%">
</p>
<p>
  <img src=".github/readme/projects-1440.png" alt="1440 너비의 홈 Projects 섹션. 프로젝트 카드 한 장에 앱 화면 두 장, 프로젝트 이름과 기간, 한 줄 설명, 역할, 기술 칩이 있고 좌우 버튼으로 다섯 프로젝트를 넘김" width="72%">
</p>

## 내 역할

1인 개발. 기획부터 배포와 운영까지 전 과정 담당.

- **기획**: 화면 구성, 글 분류(공부, 회고, 알고리즘), 경로별 렌더링 방식 결정
- **디자인**: Figma 와이어프레임, 색과 글자와 간격 토큰 정의
- **개발**: 화면, 글 DB와 권한 규칙, 글쓰기 화면, 단위 테스트와 E2E
- **배포**: Vercel 배포, GitHub Actions CI 구성, CI를 통과한 PR 24건을 main에 병합

## 핵심 기능

- **홈 한 페이지**: Title, Profile, Posts, Skills, Projects, Contact 섹션. 섹션 이동 메뉴, 스크롤 등장 효과, Contact 폼(Formspree)
- **블로그**: 글 목록과 분류 탭, 글 상세(마크다운, 코드 하이라이트, 마크다운 복사, 썸네일 바탕 머리말)
- **글쓰기 화면**: GitHub 로그인한 주인만 사용. 초안 저장, 편집과 미리보기 탭, 썸네일을 브라우저에서 줄여 업로드. 권한은 DB 규칙(RLS)으로 제한
- **조회수와 좋아요**: 글 상세에만 표시. 글마다 숫자 두 개만 저장하고 방문자를 알아볼 값은 저장하지 않음
- **경로별 렌더링**: 화면의 성격에 맞춰 세 방식으로 분리

| 경로 | 방식 | 캐시 |
| :-- | :-- | :-- |
| `/` | 빌드 때 HTML 생성 | 정적 파일 |
| `/blog`, `/study`, `/retrospect`, `/algorithm`, `/posts/:slug` | 요청 때 서버 렌더링 | CDN 60초, 만료 뒤 600초 동안 이전 응답 제공 |
| `/write` | 브라우저 렌더링 | 없음 |

그 밖: 없는 주소와 오류 화면, 본문으로 건너뛰는 링크, `sitemap.xml`, OG 태그, 방문 통계(Vercel Web Analytics)

## 기술 스택과 선택 이유

| 기술 | 선택 이유 |
| :-- | :-- |
| React 19, TypeScript 5 | 컴포넌트 단위 설계, strict 설정의 타입 검사 |
| React Router 8 (프레임워크 모드), Vite 7 | 기존 Vite 설정과 테스트를 유지한 채 경로별 렌더링 방식 분리 |
| Tailwind CSS 4 | 색과 간격을 `@theme` 토큰 한 곳에서 관리, 토큰 밖 값은 검사 스크립트로 차단 |
| Supabase (Postgres, Auth, Storage) | 별도 서버 없이 글 DB, GitHub 로그인, 썸네일 저장. 권한을 DB 규칙(RLS)으로 제한 |
| Vercel | 홈은 정적 파일, 글은 함수 렌더링과 CDN 캐시로 응답 |
| unified (remark, rehype) | 글 상세와 글쓰기 미리보기가 같은 마크다운 변환 함수 사용 |
| shadcn/ui (Radix) | 포커스 이동과 키보드 조작이 필요한 부품(여닫는 창, 확인 창, 탭, 선택 상자, 토스트)에만 사용 |
| framer-motion, Lenis, Lottie | 등장 효과, 부드러운 스크롤, 섹션 아이콘 |
| Vitest, React Testing Library, Playwright | Vite 설정을 공유하는 단위 테스트, 두 화면 너비의 E2E |

## 문제 해결 사례

### <a id="case-1"></a>1. 홈 LCP 추정값 흔들림 ([PR #5](https://github.com/dfizae/MyPortfolio/pull/5), 커밋 `c8e7cf2`)

> 측정마다 2.5 ~ 7.1초로 흔들리던 홈 LCP 추정값의 원인을 측정 원본의 요청 시각으로 찾고, 첫 화면의 등장 효과 래퍼를 빼 10회 모두 2.2 ~ 2.4초로 모음

- **문제**: 같은 배포의 운영 홈을 10회 재면 LCP 추정값(Lighthouse simulate)이 2,462 ~ 7,095 ms로 흔들려 다른 변경의 전후 비교가 어려움. 스크립트를 끈 브라우저에서는 첫 화면이 빈 상태
- **원인**: 첫 화면을 감싼 등장 효과 래퍼가 HTML에 `opacity:0`으로 내려와 스크립트 실행 뒤에야 표시. 그 사이 글꼴이 받아지고, LCP 전에 끝난 글꼴 수만큼 추정 모델이 내려받기 시간을 더함
  - 확인 방법: 측정 원본 10개에서 LCP 전에 끝난 글꼴 수(0 ~ 5개)와 추정값의 순서가 일치 (0개 2,462 ms, 5개 7,095 ms)
- **해결**: 첫 화면의 등장 효과 래퍼 제거. 스크롤해야 보이는 섹션의 등장 효과는 유지
- **결과**
  - 추정 LCP 2,462 ~ 7,095 ms → 2,189 ~ 2,386 ms. 두 범위가 겹치지 않고 폭은 4,633 ms → 197 ms
  - 스크립트를 꺼도 첫 화면의 로고 원과 버튼이 보임

<details>
<summary>측정 조건과 한계</summary>

- 측정 조건: 운영 주소, Lighthouse 13.6.0 모바일(simulate), 전후 10회씩
- 한계: 추정값의 개선. 관측 LCP는 380 ~ 579 ms → 291 ~ 796 ms로 범위가 겹쳐 개선되지 않음. 실제 휴대폰에서는 재지 않음

</details>

### <a id="case-2"></a>2. CDN 캐시를 유지한 채 조회수와 좋아요 집계 ([PR #24](https://github.com/dfizae/MyPortfolio/pull/24), 커밋 `25e9935` `969d509`)

> CDN이 모두에게 같은 응답을 돌려주는 글 상세에서, 브라우저가 DB 함수를 `fetch`로 호출해 조회수를 세고 표는 RLS로 막아 익명 방문자가 함수로만 1씩 올리도록 제한

- **문제**: 글 상세 응답은 CDN이 모두에게 같은 HTML로 전달. 서버에서 세면 CDN이 대신 응답한 방문이 빠지고, 좋아요를 눌렀는지 같은 방문자별 값을 응답에 실으면 다른 방문자에게 노출
- **원인**: 집계를 서버 렌더링에 묶으면 캐시와 집계 중 하나를 포기해야 하는 구조. 기존 DB 연결 코드(supabase-js)가 든 파일은 229 KB라 방문자 모두에게 받게 하기 어려움
- **해결**
  - 숫자를 응답 HTML에서 빼고, 화면이 뜬 뒤 브라우저가 DB 함수를 `fetch`로 직접 호출
  - 표는 RLS로 직접 접근을 막고, 함수 3개로만 읽기와 1씩 증감
  - 조회수는 운영 주소에서 탭마다 한 번만 증가. 테스트와 로컬 실행은 DB에 쓰지 않음
- **결과**
  - 캐시 유지: 운영 글 상세의 첫 요청 `x-vercel-cache: MISS`, 다음 요청 `HIT`. 응답 HTML에 조회수 없음
  - 집계 경로: 익명, 로그인한 타인, 주인 세 권한 모두 표 직접 접근 거부, 함수 호출로만 1씩 증감
  - 비용: 요청 29 → 31개, JS 파일 16 → 16개, JS 전송량 192 KB → 194 KB

<details>
<summary>측정 조건과 한계</summary>

- 측정 조건: 로컬 미리보기 서버, Lighthouse 13.6.0 모바일, 전후 5회씩 모두 같은 값
- 한계: 함수를 반복 호출하면 숫자를 부풀릴 수 있음

</details>

### <a id="case-3"></a>3. 한글 글꼴 파일 85% 줄이기 ([PR #6](https://github.com/dfizae/MyPortfolio/pull/6), 커밋 `41b782b` `d214e50`)

> 파일마다 한글 11,172자가 든 글꼴로 홈이 803 KB를 받던 것을, 사이트 문구의 글자만 담은 파일을 `unicode-range`로 먼저 쓰게 해 121 KB로 줄임

- **문제**: 홈이 글꼴만 굵기 5개로 803 KB를 받아 홈 전체 전송량의 3분의 2를 차지
- **원인**: 굵기마다 전체 파일을 통째로 선언. 파일당 한글 11,172자가 들어 있으나 홈이 쓰는 글자는 391자
- **해결**
  - 빌드 스크립트가 문구 상수 파일의 글자만 남긴 글꼴 파일을 굵기마다 생성
  - `unicode-range`로 작은 파일이 문구의 글자를 맡고, 그 밖의 글자가 화면에 나올 때만 전체 파일 요청
  - 문구를 바꾸고 글꼴 파일을 다시 만들지 않으면 단위 테스트와 E2E 실패
  - 버린 시도: CDN의 기성 분할본(굵기당 120조각). 홈이 46개 파일 402 KB를 받고 선언 CSS가 약 430 KB 늘어 제외
- **결과**
  - 글꼴 파일 5개 합계 800 KB → 121 KB (약 85% 감소). 운영 홈 측정에서는 글꼴 전송량 803 KB → 121 KB, 홈 전체 전송량 1,190 KB → 509 KB
  - 추정 LCP(simulate)는 사례 1의 수정 뒤 값인 2,189 ~ 2,386 ms에서 2,280 ~ 3,072 ms로 상승. 네트워크를 실제로 늦춘 측정에서는 LCP 1,925 ~ 1,946 ms → 1,936 ~ 1,947 ms로 같아 추정 모델의 특성으로 구분
  - 마지막 글꼴이 받아지는 시점은 7,066 ~ 7,213 ms → 3,062 ~ 3,077 ms (네트워크를 실제로 늦춘 측정)

<details>
<summary>측정 조건과 한계</summary>

- 측정 조건: 전송량과 추정 LCP는 운영 주소, Lighthouse 13.6.0 모바일, 전후 10회씩(전송량의 회차 간 차이 1 KB 미만). 실제로 늦춘 측정은 로컬 미리보기 서버, 전후 5회씩
- 한계: 글 제목처럼 문구 밖의 글자가 있는 화면은 그 굵기의 전체 파일을 추가로 받음. 공개 글이 있는 홈의 글꼴 전송량은 285 KB (로컬 미리보기 서버, Lighthouse 13.6.0 모바일, 5회)

</details>

## 품질 관리

| 검사 | 도구와 범위 | 결과 |
| :-- | :-- | :-- |
| 단위 테스트 | Vitest, React Testing Library | 30개 파일, 171개 통과 |
| E2E | Playwright. 1440과 390 너비에서 페이지 이동, 키보드 포커스, 없는 주소 | 24개 통과 |
| 정적 검사 | ESLint, TypeScript(빌드에 포함) | 통과 |
| 디자인 토큰 검사 | 토큰 밖의 색과 임의 크기 값 차단 | 통과 |
| 디자인 검사 | 빌드된 페이지의 겹친 카드, 좁은 여백, 낮은 대비 탐지 | 통과 |
| 문서·규칙 정합성 검사 | 작업 규칙 문서와 저장소 구성의 일치 확인 | 통과 |

- **CI**: GitHub Actions가 푸시마다 7단계 실행 (lint → 단위 테스트 → 디자인 토큰 검사 → 문서·규칙 정합성 검사 → 빌드 → 디자인 검사 → E2E)
- **병합 절차**: 작업 브랜치에서 PR 생성, CI 통과 뒤 병합 커밋으로 main에 병합
- **테스트 원칙**: 테스트와 측정은 운영 DB에 쓰지 않음

## 실행 방법

요구 사항: Node.js 22.22 이상, pnpm 11. 환경 변수 없이 실행 가능(공개 글은 저장소에 있는 공개 키로 읽음).

```bash
pnpm install
pnpm run dev            # 개발 서버
pnpm run build          # 타입 검사와 빌드 (build/client, build/server)
pnpm run preview        # 빌드 결과를 서버 렌더링까지 확인
pnpm exec vitest run    # 단위 테스트
pnpm run e2e            # E2E (build 뒤에 실행)
```

<details>
<summary>폴더 구조</summary>

```
src/
├── routes.ts, routes/   경로 목록과 라우트 모듈(loader, meta)
├── pages/               main(홈 섹션), blog, write, error
├── components/          common(헤더, 메뉴), ui(shadcn/ui 부품)
├── constants/           문구와 데이터
├── hooks/, utils/       훅, DB 읽기와 마크다운 변환
├── styles/              전역 CSS와 @theme 토큰, 글꼴 선언
└── tests/               단위 테스트
e2e/                     Playwright E2E
supabase/migrations/     표, 함수, 권한 규칙 SQL
scripts/                 토큰, 디자인, 정합성 검사와 글꼴 생성
.github/workflows/       CI
```

</details>

## 프로젝트 배경

- 기간: 2025.11 ~ 진행 중
- 우아한테크코스 프리코스 오픈 미션에서 "테스트 프레임워크를 접목시킨 포트폴리오 웹사이트"를 주제로 시작
- 미션 뒤 블로그, 서버 렌더링, 글쓰기 화면, E2E와 CI를 더해 포트폴리오 겸 블로그로 확장
- 시작 당시의 목표와 과정: [프리코스 오픈 미션 회고 (velog)](https://velog.io/@dfizae/%ED%94%84%EB%A6%AC%EC%BD%94%EC%8A%A4-4-5%EC%A3%BC%EC%B0%A8-%EC%98%A4%ED%94%88-%EB%AF%B8%EC%85%98-%ED%9A%8C%EA%B3%A0%EB%A1%9D)