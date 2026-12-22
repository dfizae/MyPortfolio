# Design Spec — 김재영 포트폴리오

> 이 문서가 스타일·콘텐츠 결정의 **단일 소스(source of truth)** 입니다.
> 코드 토큰(`src/styles/App.css`의 `@theme`)은 이 문서를 그대로 옮긴 것이어야 합니다.
>
> - `___` = 아직 결정하지 않은 빈칸
> - `현재:` = 2026-08-21 기준 코드에 실제로 쓰이고 있는 값 (채우기용 참고. 토큰을 정하면 지워도 됨)

## 0. 이 문서 쓰는 법

- 새 색 / 크기 / 모션 값이 필요하면 **여기 먼저 추가 → `@theme` → 컴포넌트** 순서. 거꾸로 하지 않는다.
- 작업하다 "이건 이렇게 하지 말아 달라"고 느낀 건 §9에 한 줄씩 적는다. 규칙마다 **"왜"** 를 붙인다.
- 완벽하게 채우려 하지 말 것. 빈칸은 빈칸인 채로 두고 쓰면서 채운다.
- "하지 말 것" 목록이 "해라"보다 효과가 크다.

---

## 1. 방향

- 한 줄 정의: 밝고 경쾌하지만 또렷한, 텍스트 중심의 프론트엔드 개발자 포트폴리오
- 형용사 3개: 경쾌한 / 밝은 / 뚜렷한
- 레퍼런스 (무엇을 가져올지 한 줄씩):
  - C:\Users\SSAFY\refs\supanova-design-skill
  - C:\Users\SSAFY\refs\taste-skill
- 절대 하지 않을 것:
  - 계속 움직이는 것은 첫 화면의 네 가지와 Profile 핵심 역량 카드의 점선 테두리(2026-12-16 사용자 결정)만 둔다. 첫 화면은 로고 원의 점선 테두리(천천히 돈다), 로고 글자의 깜빡임(가끔 짧게), 부제목 글자의 반짝임(3초마다), 아래 띠(옆으로 흐른다). 그 밖의 무한 반복 애니메이션(펄스·파티클·배경 영상)은 금지 — 움직이는 것이 늘면 이름과 직무가 묻힌다. Profile 도입의 깜빡이는 커서는 타이핑하는 몇 초 동안만 있어 여기에 넣지 않는다(2026-12-16, §5). `prefers-reduced-motion`에서는 모두 멈춘다 (2026-11-30 사용자 결정으로 "마키 금지"를 고침, §9)
  - 글로우·네온 그림자·그라데이션으로 강조 금지 — 강조는 브랜드색 1개 + 글자 굵기로만 ("밝은"은 색 면적이 아니라 대비로 만든다) 예외: 첫 화면 로고 원 안의 글자는 로고 그대로 빛 번짐을 둔다 (§9 2026-11-30). Profile 도입의 건너뛰기 버튼은 hover와 키보드 포커스에서만 초록 네온 그림자를 쓴다 (2026-12-16 사용자 결정)
  - 섹션마다 다른 등장 방향 금지 — 현재 up/left/down 혼용. 방향은 한 가지, 리듬은 stagger로
  - 사용자에게 환경을 요구하는 안내 문구 금지 — 예: "데스크탑: 전체 화면으로 봐주세요:)"(2026-10-12 삭제). 레이아웃이 적응해야지 사용자가 맞추면 안 됨
  - "열정적인 / 최선을 다하는 / 끊임없이" 금지 — 사실(숫자·프로젝트명)로 대체
  - 정보 라벨에 이모지 금지 — 2026-10-12 확정, Profile 라벨에서 제거 (§6 이모지)
- Figma 원본: README의 "피그마 작업물 링크" 참고

---

## 2. 색

### 2.1 역할 토큰 (2026-11-26 팔레트 교체 — 밝은 면과 어두운 면을 섞는다)

검정 2 · 초록 4 · 밝은 무채색 4에서 고른다. 초록은 2026-12-16에 빨강 4를 대신했다: Figma의 "팔레트 밖 색" 3색(`#15803d` · `#399b59` · `#89e4a7`)과 hover용 `#127136`. 시안은 Figma "색 시안 2026-11 (섞기)" 페이지. 2026-08-21 확정값(slate + indigo)은 git 기록에 있다.

**밝은 면** (Profile · Posts · Projects, 블로그 화면)

| 역할 | 토큰 | 값 | 용도 |
|---|---|---|---|
| 페이지 배경 | `--color-canvas` | `#ffffff` | body·밝은 섹션 바닥 (2026-12-16, 그 전은 `#f5f3f4`) |
| 서피스 | `--color-surface` | `#ffffff` | 카드 / 배지 배경 |
| 본문 글자 | `--color-ink` | `#161a1d` | 제목·본문 모두. 위계는 굵기로. 어두운 면에서는 카드 배경으로도 쓴다 |
| 보조 글자 | `--color-ink-muted` | `#161a1db3` | 설명, 캡션, 기간. ink를 70% 불투명도로 — 팔레트의 회색(`#b1a7a6`)은 밝은 바닥에서 대비 2.1이라 글자로 못 쓴다 |
| 브랜드 | `--color-brand` | `#15803d` | 버튼, pill, 선택된 탭, 분류 라벨 같은 작은 강조 글자 |
| 브랜드 hover | `--color-brand-hover` | `#127136` | brand 버튼의 hover. 빨강일 때와 같은 비율(0.88)로 brand를 어둡게 한 값 |
| 브랜드 위 글자 | `--color-brand-ink` | `#ffffff` | brand 배경 위 텍스트 |
| 선 | `--color-line` | `#d3d3d3` | 보더, 구분선 (장식선이라 대비 기준 없음) |
| 성공 | `--color-success` | `#15803d` | Contact 전송 완료. brand와 같은 값이지만 역할이 달라 토큰을 따로 둔다. surface 카드 위에서만 쓴다 |

**어두운 면** (Title · Contact 섹션, 글 본문의 코드 블록)

| 역할 | 토큰 | 값 | 용도 |
|---|---|---|---|
| 어두운 바닥 | `--color-night` | `#0b090a` | 어두운 섹션 바닥, 어두운 카드 안의 입력칸 |
| 어두운 면 글자 | `--color-night-ink` | `#f5f3f4` | night · ink 배경 위 제목·본문 |
| 어두운 면 보조 글자 | `--color-night-muted` | `#b1a7a6` | night · ink 배경 위 라벨, 기간. 테두리는 `/40`, 구분선은 `/30` |
| 강조 | `--color-accent` | `#399b59` | night 바닥 위 강조 글자(첫 화면 부제목의 낱말), 어두운 면의 포커스 링 |
| 로고 글자 | `--color-code` | `#89e4a7` | 첫 화면 로고 원 안의 픽셀 글자. 로고(`MainLogo.svg`)의 글자색. Profile 핵심 역량 카드의 점선 테두리와 구분선(2026-12-16). 윗줄은 `/70` (2026-11-30) |
| 로고 테두리 | `--color-code-line` | `#399b59` | 첫 화면 로고 원의 점선 테두리. 로고의 점선색. Profile 핵심 역량 카드의 번호와 빗금 장식(2026-12-16) (2026-11-30) |

- 어두운 면의 카드는 새 토큰 없이 `bg-ink`(`#161a1d`)를 쓴다 — night 바닥 위에 한 단계 밝은 면.
- 빨강 4색(`#660708` · `#a4161a` · `#ba181b` · `#e5383b`)은 2026-12-16에 초록으로 바꾸며 더 쓰지 않는다.
- 토큰 이름은 `--color-bg` 대신 `--color-canvas` — Tailwind v4 유틸리티가 `bg-canvas` / `bg-surface` / `text-ink` / `text-ink-muted` / `bg-brand` / `text-brand-ink` / `border-line` / `text-success` 로 생김.
- 대비 검사 (WCAG, 2026-11-26 계산). 밝은 면(2026-12-16부터 canvas도 surface와 같은 흰색): ink/surface **17.5** · ink-muted/surface **6.5** · brand-ink/brand **5.0** · brand-ink/brand-hover **6.1** · brand/surface **5.0** · success/surface **5.0**. 어두운 면: night-ink/night **18.0** · night-ink/ink **15.8** · night-muted/night **8.5** · night-muted/ink **7.5** · accent/night **5.7** · accent/ink **5.0** · brand-ink/brand **5.0** — 본문 4.5:1 통과.
- 쓰면 안 되는 조합: accent · code-line 글자를 흰 바닥에 (**3.5**, 24px 이상 큰 글자만 가능) · code 글자를 흰 바닥에 (**1.5**) · accent 배경에 흰 글자 (**3.5**) · brand 글자를 어두운 면에 (**4.0**) · success를 어두운 면 위에 (**4.0**) · night-muted를 밝은 면에 (**2.1**).
- 현재 코드 → 토큰 매핑: `bg-slate-200`→`bg-canvas` · `bg-white`→`bg-surface` · `text-slate-900`/`text-slate-700`/`text-black`→`text-ink` · `text-slate-600`/`text-gray-700`→`text-ink-muted` · `bg-indigo-800`/`bg-indigo-900`/`text-indigo-900`/`before:bg-indigo-900`→`brand` · `text-slate-50`/`text-white`(인디고 위)→`text-brand-ink` · `border-slate-300`/`border-slate-700`→`border-line` · `text-green-600`→`text-success`. 그 외(`bg-slate-900/600`, `bg-indigo-200`, `bg-gray-400`, `text-slate-100/300`, `border-slate-50`)는 교체 시 역할을 보고 위 8개 중 하나로 — 새 토큰 추가는 여기 먼저.
- 밝은 틴트가 필요하면 `bg-brand/10`처럼 토큰에 투명도 수식자(color-mix)로. 흰 면 안의 들어간 면(프로젝트 화면 자리, 색 없는 기술 칩, 인라인 코드)은 `bg-ink/5` (2026-12-16)

**기술 칩 색** (Projects와 Skills의 기술 칩 바탕, 2026-12-01. Skills는 2026-12-17에 타일에서 칩으로 바꿨다. Skills 타일에만 쓰는 9개는 2026-12-13에 지웠다가 같은 날 되살렸고 java를 더했다)

| 토큰 | 값 | 쓰는 기술 |
|---|---|---|
| `--color-tech-react` | `#61dafb` | React, React Native |
| `--color-tech-typescript` | `#3178c6` | TypeScript |
| `--color-tech-javascript` | `#f7df1e` | JavaScript |
| `--color-tech-html` | `#e34f26` | HTML |
| `--color-tech-css` | `#1572b6` | CSS |
| `--color-tech-vue` | `#4fc08d` | Vue 3 |
| `--color-tech-pinia` | `#ffd859` | Pinia |
| `--color-tech-tailwind` | `#44a8b3` | Tailwind, NativeWind |
| `--color-tech-tanstack` | `#ff4154` | TanStack Query |
| `--color-tech-swiper` | `#6332f6` | Swiper |
| `--color-tech-kakao` | `#fee500` | Kakao Map |
| `--color-tech-docker` | `#2496ed` | Docker (아이콘 없음) |
| `--color-tech-jenkins` | `#d24939` | Jenkins (아이콘 없음) |
| `--color-tech-vite` | `#8877fe` | Vite (보라와 노랑이 비슷하게 섞여 보라를 골랐다) |
| `--color-tech-framer` | `#6706ff` | Framer Motion |
| `--color-tech-jest` | `#c63d14` | JEST |
| `--color-tech-testing-library` | `#fb4444` | RTL (React Testing Library) |
| `--color-tech-vitest` | `#00ff74` | Vitest |
| `--color-tech-figma` | `#a259ff` | Figma (다섯 색 중 보라를 골랐다) |
| `--color-tech-photoshop` | `#31a8ff` | Photoshop (남색 바탕이 아니라 글자색) |
| `--color-tech-spring` | `#6db33f` | Spring Boot |
| `--color-tech-java` | `#ed8b00` | Java (아이콘 파일의 주황, 2026-12-13 사용자 선택) |

- 값은 그 기술 아이콘의 색이다(아이콘 파일에서 읽었고, PNG 아이콘과 아이콘이 없는 기술은 그 기술의 대표색. 2026-12-01 프로필 카드용으로 더한 9개는 아이콘을 그려 가장 많이 쓰인 색을 셌다). 칩 바탕에는 `/30`(30% 불투명도)으로 연하게 쓴다: `bg-tech-react/30`.
- 대비(2026-12-13 계산, canvas 위 30% 바탕과 `ink` 글자, 프로필 묶음의 타일 23개): 가장 낮은 것이 framer **9.0**, 가장 높은 것이 javascript **14.7**, spring **12.5**, `ink/10`은 **13.0** — 모두 본문 4.5:1 통과. 프로필 묶음이 흰 카드 없이 canvas에 놓이면서 다시 쟀다. 같은 날 Skills 타일을 흰 면(`bg-surface`)과 선 테두리로 바꿔 이 색 바탕은 프로젝트 칩에만 남았다. 타일의 글자는 `ink`와 `ink-muted`를 surface 위에 쓰는 기존 조합이고, 고른 필터는 `ink` 바탕에 `canvas` 글자(값이 `night-ink`와 같다)다
- 아이콘이 검정 계열인 기술(Expo, Zustand, WebRTC, Vercel, Github)은 새 토큰 없이 `bg-ink/10`을 쓴다. 표에 없는 기술(WebSocket 등)은 `bg-ink/5`.
- 대비(2026-12-01 계산, surface 위 30% 바탕과 `ink` 글자): 가장 낮은 것이 css · jenkins **11.5**, 가장 높은 것이 kakao **16.0** — 모두 본문 4.5:1 통과. 같은 날 더한 9개와 swiper: 가장 낮은 것이 framer **9.7**, 가장 높은 것이 vitest **15.2**, swiper **10.7**. `ink/10`은 **14.3**

### 2.2 현재 코드에서 쓰이는 색 (매핑용)

- 배경: `bg-white` ×14, `bg-indigo-800` ×8, `bg-slate-200` ×6, `bg-indigo-900` ×3, `bg-slate-900`, `bg-slate-600`, `bg-indigo-200`, `bg-gray-400`
- 글자: `text-slate-700` ×13, `text-slate-900` ×7, `text-white` ×4, `text-gray-700` ×4, `text-slate-100/50/300/600`, `text-indigo-900`, `text-black`, `text-green-600`
- 선: `border-slate-700/300/50`, `border-indigo-900`
- 전역: `body { color: #fff }` (App.css) — 대부분의 섹션이 자체 색으로 덮어쓰고 있어 실질 효과는 거의 없음

→ 관찰: 팔레트는 사실상 **slate + indigo + white**. slate / gray 혼용 있음 (ContactForm 라벨).

**교체 진행 (배치 단위, 배치마다 커밋 1개)**
- ✅ 2026-08-21 `5822462` — `@theme` 도입 + 공용 UI (Title · Gnb · SideText · Quickmenu), `tailwind.config.js` 제거
- ✅ 2026-08-21 `103f90b` — Projects (index · ProjectCard) · Contact (index · ContactForm)
- ✅ 2026-08-21 `dfeeac2` — Profile (Comment · ProfileCard · ProfileInfo · ProfileBack · ProfileBackInfo · ScrollPinAnimation) + `body { color }` → `ink` 전환. 뒷면 어두운 면은 `bg-ink`/`text-surface` 재사용
- ✅ 2026-08-25 — Skills (index · SkillBadge · SkillCategory · SkillInfo) + `SkillCategory.test` / `SkillInfo.test` 단언 갱신(`bg-indigo-800`→`bg-brand`, `bg-white text-slate-700`→`bg-surface text-ink`). 배지 배경은 `bg-canvas`, SkillInfo 카드의 `border-4 border-slate-700`은 §7 카드 패턴에 맞춰 **제거**
- 남은 raw 색 클래스: 약 77곳 → 40곳 → 14곳 → **0곳 (`src/**` 전체, `@theme` 토큰 정의 제외)** (2026-08-25 확인)
- 2026-11-24 — `pnpm run tokens:check`와 편집 직후 훅이 0곳을 유지한다(테스트 파일 제외). 임의 px 2곳(Profile 이름 밑줄, ScrollPinAnimation 원근 거리)은 `scripts/token-allowlist.json`에 이유와 함께 둔다(2026-12-01 ScrollPinAnimation을 지워 이름 밑줄 1곳만 남았다). `@theme` 값이 이 문서와 다르면 같은 검사가 잡는다

### 2.3 규칙

- 위 토큰 외의 색 사용 금지 — Tailwind 팔레트 직접 사용(`slate-*`, `indigo-*`, `gray-*`), 임의 hex 모두 포함.
- 브랜드색 면적: **버튼 · pill · 선택된 탭 · 작은 강조 글자(분류 라벨, 사례 제목)만.** 섹션·카드 같은 큰 면의 배경으로 쓰지 않는다 (2026-08-21 확정, 2026-11-26 빨강으로 바뀐 뒤에도 유지, 2026-12-16 초록으로 바뀐 뒤에도 유지 — 면적이 커지면 작은 강조가 묻힌다)
- `accent`는 night 바닥 위의 강조 글자와 어두운 면의 포커스 링에만 쓴다. 배경으로 쓰지 않는다 (2026-11-26)
- `tech-*`는 Projects와 Skills의 기술 칩 바탕(`/30`)에만 쓴다. 글자색이나 다른 면에는 쓰지 않는다 (2026-12-01, Skills는 2026-12-17)
- `code` · `code-line`(초록)은 첫 화면 로고 원과 Profile 핵심 역량 카드에서만 쓴다(카드는 2026-12-16 사용자 디자인). 흰 바닥에서는 장식과 큰 번호에만 쓴다. 대비(2026-11-30 계산): code/ink **11.4** · code/night **13.0** · code-line/ink **5.0**(장식선) (2026-11-30)
- 어두운 면은 정해진 자리에만: Title · Contact 섹션, 글 본문의 코드 블록. 바닥 `night` → 카드 `ink` 순서로 쌓고 글자는 `night-ink`, 보조는 `night-muted` (2026-11-26)
- 브라우저 테두리 색(`<meta name="theme-color">`, 모바일 주소창 주변과 Safari 탭 줄)은 `night`(`#0b090a`)다. 모든 페이지 위쪽에 고정된 헤더가 `bg-night`라 주소창과 헤더가 이어져 보인다. `<meta>`는 CSS 변수를 읽지 못해 값을 `src/constants/Theme.ts`의 `THEME_COLOR`에 문자열로 한 번만 쓰고, `tokens:check` 허용 목록에 그 한 줄을 예외로 둔다. `--color-night`를 바꾸면 이 값도 함께 바꾼다(테스트가 두 값이 같은지 본다) (2026-12-21, 사용자 결정)
- 다크모드: **지원 안 함** (2026-08-21 확정). 어두운 섹션은 사용자 설정에 따라 바뀌는 다크모드가 아니라 고정된 배치다 (2026-11-26)

---

## 3. 타이포그래피

### 3.1 폰트

- 현재: **Paperlogy** (`'Paperozi'`로 등록, 100~900 웨이트 9개 선언). 화면에서 쓰는 400~800은 사이트 문구의 글자만 담은 파일(`src/assets/fonts`, 굵기당 약 24 KB)을 먼저 쓰고, 문구 밖의 글자가 나올 때만 jsDelivr CDN의 전체 파일(굵기당 약 160 KB)을 받는다 (2026-12-22, §9). 선언은 `scripts/build-fonts.cjs`가 만드는 `src/styles/fonts.css`에 있다
- 결정: 유지 / 교체 → ___
- 로드할 웨이트만 남기기: 현재 실제 사용은 bold(700) ×15, normal(400) ×3, medium(500) ×3, semibold(600) ×1, extrabold(800) ×1 → 9개 중 ___개만 로드
- 영문 / 숫자 폰트 별도 지정: ___ (안 함이면 비워둘 것)
- 폰트를 다시 정할 때 써 볼 도구: fontinlogo.com (브랜드 로고에 쓰인 폰트 조회). 2026-11-30 사용자 메모, 아직 써 보지 않았다

### 3.2 스케일 (현재 11단계 → 5단계로 수렴)

| 단계 | 토큰 | 모바일 | 데스크톱(md+) | weight | line-height | 용도 / 현재 |
|---|---|---|---|---|---|---|
| display | `--text-display` | ___ | ___ | ___ | ___ | Title 히어로. 2026-11-30부터 제목은 로고 원 안의 픽셀 글자(SVG, 원 너비의 2/3)라 글자 크기 토큰을 쓰지 않는다. 부제목은 `text-lg` / `lg:text-2xl`, medium |
| h1 | `--text-h1` | ___ | ___ | ___ | ___ | 섹션 제목 (현재 4xl ~ 6xl 혼용) |
| h2 | `--text-h2` | ___ | ___ | ___ | ___ | 카드 제목 (현재 2xl ×8) |
| body | `--text-body` | ___ | ___ | ___ | ___ | 본문 (현재 base / lg 혼용) |
| caption | `--text-caption` | ___ | ___ | ___ | ___ | 라벨·배지·보조 (현재 sm ×6) |

- 현재 사용 빈도: sm 6 · base 4 · lg 3 · xl 3 · 2xl 8 · 3xl 1 · 4xl 4 · 5xl 1 · 6xl 3 · 7xl 1 · 8xl 1
- 자간(letter-spacing) 규칙: ___ (예: display만 -0.02em, 나머지 0)
- 본문 최대 줄 길이(measure): ___ ch (권장 60~75)

### 3.3 블로그 글 본문 (2026-11-23 결정)

글 상세 페이지에서 md로 만든 본문(`.post-body`)에만 쓴다. 사이트 전체의 `body` 토큰(§3.2)은 아직 빈칸이다.

| 요소 | 값 | 근거 |
|---|---|---|
| 본문 | 모바일 16px(`text-base`) / md 이상 18px(`text-lg`), weight 400, 줄 간격 1.8(`--leading-article`), 색 `ink` | 사용자 선택. 레퍼런스 본문 기준(`text-base md:text-lg`)과 같은 크기. 한글 긴 글이라 줄 간격은 relaxed(1.625)보다 넓게 |
| 줄 길이 | 65ch(`--container-article`) | 사용자 선택. 레퍼런스 두 곳이 모두 65ch |
| 글 안 h2 | 24px(`text-2xl`) bold | 사용자 선택. 카드 제목과 같은 크기라 단계가 늘지 않는다 |
| 글 안 h3 | 20px(`text-xl`) bold | 사용자 선택 |
| 코드 블록 | `bg-ink` + `text-surface`, 14px(`text-sm`) 시스템 고정폭 글꼴(`--font-mono`, 추가 다운로드 없음), `rounded-2xl`, 문법 색 강조 없음 | 사용자 선택. §2.1 어두운 면 규칙을 그대로 써서 새 색 토큰이 없다 |
| 인라인 코드 | `bg-ink/5`, 0.875em, 고정폭, `rounded`, 안 여백 0.15em 0.35em | 코드 블록과 같은 글꼴 |

파생 값. 본문 글자 크기 기준 em이고, 2026-11-23에 정한 제안값이라 글을 올려 보며 조정한다.

- 문단 사이 1.25em. h2는 위 2em, 아래 0.75em. h3는 위 1.6em, 아래 0.5em
- 목록: 들여쓰기 1.5em, ul은 점, ol은 숫자, 항목 사이 0.5em
- 링크: `text-brand` + 밑줄
- 인용: 왼쪽 `border-l-4 border-line`, 글자 `ink-muted`, 안쪽 여백 1em
- 표: 칸 테두리 `border-line`, 칸 안 여백 0.5em 0.75em, 머리 행 bold에 왼쪽 정렬. 줄 길이보다 넓으면 가로 스크롤
- 코드 블록 안 여백 1em 1.25em. 넓으면 가로 스크롤
- 구분선(hr): `border-line`, 위아래 2em
- 이미지: 줄 길이를 넘지 않게(max-width 100%), `rounded-2xl`

글 상세와 분류별 목록 페이지의 틀 (2026-11-23 결정, 사용자 선택). 홈 섹션 여백은 그대로다.

- 글 제목(h1): 모바일 30px(`text-3xl`) / md 이상 36px(`text-4xl`), bold, 줄 간격 `leading-snug` — h2(24px)와 단계가 분명하고 두 줄짜리 한글 제목도 답답하지 않게
- 모바일 좌우 여백: 한쪽 16px. md 이상은 전과 같은 한쪽 48px — 390px 화면에서 본문 칸이 294px로 좁았다
- 글 상세는 '홈으로' 링크, 분류와 날짜, 제목, 구분선, 본문을 모두 본문 칸(65ch) 너비에 맞추고 데스크톱에서 가운데에 둔다 — 구분선이 본문보다 길게 이어지고, 왼쪽 정렬이면 1440px에서 오른쪽 약 480px이 비었다
- 글 목록(`/blog`과 분류별 목록)은 768px 칸(`max-w-3xl`)에 맞추고 가운데에 둔다 (2026-12-20 사용자 결정) — 넓은 칸(`max-w-6xl`)에서는 제목과 요약 한 줄짜리 항목이 1152px로 늘어나 비어 보였다

---

## 4. 레이아웃 & 간격

- 컨테이너 최대폭: ___ (현재 `max-w-6xl` ×2, 폼은 `max-w-lg` / `max-w-md`)
- 섹션 상하 패딩: 모바일 ___ / 데스크톱 ___ (현재 `py-24` ×3)
- 섹션 좌우 패딩: 모바일 ___ / 데스크톱 ___ (현재 `px-4`, `px-8`, `px-16` 혼용)
- 브레이크포인트: **md(768) / lg(1024) 두 단계만** (현재 md: 31회, lg: 20회, 그 외 0회) — 추가 시 사유를 §9에 적을 것
- 화면 비율(2026-12-13): 기준 글자 크기(`html`의 `font-size`)를 lg 이상은 100%, lg 미만은 110%로 둔다. 글자 크기, 간격, 라디우스, 컨테이너 폭이 모두 rem이라 화면 전체가 같은 비율로 커진다. 이 문서의 px 값은 기준 글자 크기 16px일 때의 값이라 lg 이상에서는 그대로, lg 미만에서는 1.1배로 그려진다. 브레이크포인트가 걸리는 화면 너비는 바뀌지 않는다. 2026-12-01의 90% / 100%를 대체한다 (§9 2026-12-13)
- 간격 스케일 허용 단계: ___ (현재 gap-4/6/8/12/16, p-4/6/8, py-1/3)
- 라디우스: sm ___ / md ___ / lg(카드) ___ / full(배지·아바타) — (현재 `rounded-2xl` ×8, `rounded-full` ×5, `rounded-lg` ×3, `rounded` ×3)
- 네온 그림자 `--shadow-neon` = `0 0 0.75rem var(--color-code), 0 0 2rem var(--color-accent)`. 건너뛰기 버튼의 hover와 포커스에서만 쓴다 (2026-12-16)
- 그림자 허용 단계: ___ (현재 `shadow-lg` ×9, `shadow` ×3)
- z-index 레이어: 고정 UI(Gnb / Quickmenu / SideText) ___ (현재 `z-10`), 모달/오버레이 ___

---

## 5. 모션

- 원칙 한 줄: ___ (예: "등장은 한 번만, 짧고 부드럽게. 장식용 반복 애니메이션 없음")
- Duration: fast ___ / base ___ / slow ___
  - 현재: hover 전환 `duration-200`, ScrollFadeIn 기본 0.7s, Lenis 1.2s
- Easing: ___
  - 현재: framer `easeOut`, Lenis `1.001 - 2^(-10t)`, 글자 등장은 spring(damping 12, stiffness 100)
- 스크롤 등장 `ScrollFadeIn` 기본값: direction `up`, distance 20px, triggerOnce, **threshold 0.15 + rootMargin `0px 0px -10% 0px`** (2026-08-21 `19bf5d9`로 0.5에서 변경, 이유는 §9) → duration·distance·방향은 유지 / 변경: ___
  - 섹션별 현재: Title 등장 효과 없음(2026-12-22, §9) · Projects down(100px) · Contact down (Skills left는 2026-12-01 Skills 섹션을 Profile로 합치며 없어졌다. Profile은 등장 효과 없음) → 방향 통일 여부: ___
- 글자 단위 stagger(`AnimatedLetters`): 0.03s 간격, 0.3s 딜레이 → 유지 / 변경: ___
- 핵심 역량 카드의 점선 테두리 (2026-12-16, §1): `--animate-dash` = `dash-turn 24s linear infinite`. 점선이 카드 둘레를 시계 방향으로 24초에 한 바퀴 흐른다(로고 원과 같은 주기). 카드와 글자는 움직이지 않는다. `motion-safe:`로만 걸어 `prefers-reduced-motion`에서는 멈춘 점선으로 보인다
- Profile 도입 (2026-12-16, 사용자 요청): 페이지를 열고 Profile에 처음 내려왔을 때 한 번만 재생한다. 새로고침하면 다시 재생하고, 글을 보고 홈으로 돌아왔을 때는 재생하지 않는다. 시작부터 소개 글이 나오기까지 약 9초
  - 내려가기: 첫 화면에서 아래로 스크롤하면 Profile까지 한 번에 내려간다(Lenis 1.2s와 같은 easing). 내려가는 동안과 도착 뒤 0.4초는 스크롤을 잠가 남은 휠 관성이 화면을 밀지 않게 한다
  - 타이핑: 빈 화면 가운데에 `text-6xl font-bold` 글자와 `brand` 커서. 재영 → 영, 재 순서로 지움 → jae0 → zaero → zae → Dfizae. 글자마다 110~140ms, 낱말이 완성되면 350~850ms 머문다. 순서와 시간은 `constants/ProfileIntro.ts`. jae0 → zaero는 글자가 0.3초 동안 위아래로 엇갈리며 바뀌고, zae → Dfizae는 D, f, i가 0.16초 간격으로 앞에 떠오른다. 커서는 언제나 글자의 오른쪽 끝에 있다
  - 커서 `--animate-caret` = `caret-blink 1s steps(1) infinite`: 치는 동안에는 켜져 있고 멈추면 0.5초마다 깜빡인다. 타이핑이 끝나면 사라진다
  - 닉네임의 뜻: Dfizae가 완성되면 아래에 "Definition + zae = 나(김재영)를 정의하다."가 0.3초 동안 나타나고 1.6초 머문다. 그 뒤 닉네임에 쓰인 글자(D, f, i, zae)만 `brand`로 바뀌며 0.6초 동안 모여 "Dfizae = 나(김재영)를 정의하다."가 되고, 사원증이 내려온 뒤 Dfizae의 마지막 글자와 함께 학력 위 자리로 옮겨 간다(0.5초). 글자는 다른 섹션의 h3와 같은 `text-2xl font-bold`
  - 사원증: 위에서 줄에 매달려 내려온다(spring damping 12, stiffness 100, 기울기 -6°에서 0°). 사진, 이름이 0.2초 간격으로 나타나고, 0.7초 뒤 Dfizae가 한 글자씩(0.08초 간격, 0.5초) 사원증의 자리로 옮겨 가며 `ink`에서 `brand`로 바뀐다
  - 소개: 학력부터 핵심 역량까지 위에서부터 0.1초 간격으로, 20px 아래에서 0.5초 `easeOut`으로 나타난다
  - 건너뛰기: 재생 중에 오른쪽 아래의 건너뛰기 버튼(§7)을 누르거나 다른 섹션으로 스크롤하면 바로 끝 장면이 된다. `prefers-reduced-motion`이거나 Profile을 지나친 자리에서 열리면 재생하지 않고, 한 번에 내려가는 스크롤도 `prefers-reduced-motion`에서는 끈다
- 계속 움직이는 두 가지 (2026-11-30, §1): 로고 원의 점선 테두리 `--animate-ring` = `ring-turn 24s linear infinite`(글자는 돌지 않는다), 첫 화면 아래 띠 `--animate-marquee` = `marquee-slide 28s linear infinite`(같은 묶음 둘을 이어 붙이고 절반만 옮긴다). 로고 글자의 깜빡임 `--animate-flicker` = `neon-flicker 5s linear infinite`(제목) · `--animate-flicker-alt` = `neon-flicker 7s linear infinite`(윗줄): 대부분 켜져 있다가 한 주기에 세 번 0.1초쯤 어두워진다(불투명도 0.35~0.6까지). 1초 안에 두 번까지만 어두워지게 두어 번쩍임 기준(1초에 3번)을 넘지 않는다. 부제목 글자의 반짝임 `--animate-glint` = `letter-glint 3s linear infinite`: 3초마다 글자가 왼쪽부터 0.03초 간격으로 `night-ink`로 밝아져 1초쯤 머물다 원래 색으로 돌아온다. 강조 낱말은 밝아지지 않고 `accent` 그대로다. `AnimatedLetters`의 `glint`로 켠다. 모두 `motion-safe:`로만 걸어 `prefers-reduced-motion`에서는 멈춘다
- 첫 화면 점 격자(`TitleDotGrid`, 2026-11-30): 평소에는 멈춰 있고 마우스 커서가 움직일 때만 다시 그린다. 커서에서 120px 안의 점이 가까울수록 커지고(반지름 1.5px → 최대 4.5px) 밝아진다. 터치 입력과 `prefers-reduced-motion`에서는 반응하지 않는다
- 프로젝트 책 넘기기(`ProjectBook`, 2026-12-11): 책의 좌우 버튼을 누르면 펼침이 바로 바뀌고, 새 펼침의 내용은 0.2초 `easeOut`으로 불투명해진다(hover 전환과 같은 길이). 장(종이)과 책등 선은 그대로 있고 장 안의 내용만 나타난다. 처음 그릴 때는 효과 없이 바로 보인다. 진행 막대의 칸은 200ms 동안 색이 바뀐다. `prefers-reduced-motion`에서는 전환 없이 바로 바뀐다. 2026-11-30의 책장 벗기기와 아래 모서리를 대체한다 (§9 2026-12-11)
- 프로젝트 책의 오른쪽 칸(2026-12-06): 소개 면과 사례 면을 같은 자리에 겹쳐 두고 보이는 면만 불투명하게 둔다. 바뀔 때는 200ms 동안 불투명도가 서로 엇갈린다(hover 전환과 같은 값). 마우스 커서를 올리면 사례 면으로 바뀌고 벗어나면 소개 면으로 돌아온다. 칸을 누르면 사례 면을 고정하고 다시 누르면 푼다. `prefers-reduced-motion`에서는 전환 없이 바로 바뀐다
- 섹션 비즈(`SectionBeads`, 2026-12-18): 섹션이 바뀌면 초록 원이 세로선을 타고 다음 구슬까지 0.5초 `easeOut`으로 움직인다(Profile 소개의 등장과 같은 값). 구슬과 선의 색, 이름의 불투명도는 200ms 동안 바뀐다(hover 전환과 같은 값). `prefers-reduced-motion`에서는 초록 원이 바로 옮겨진다
- 여닫는 창(`ui/sheet.tsx`, 2026-12-17): 판은 오른쪽 밖에서 밀려 들어오고 뒤 화면 덮개는 불투명해진다. 여닫기 모두 200ms(hover 전환과 같은 값) `ease-out`. `motion-safe:`로만 걸어 `prefers-reduced-motion`에서는 바로 열리고 닫힌다
- `prefers-reduced-motion`: ___ (현재 미대응. 대응 시 Lenis 비활성 + framer 등장 생략)
- 하지 않을 것: ___

---

## 6. 콘텐츠 & 톤

- 단일 소스: 모든 문구는 `src/constants/Text.ts`의 `MESSAGE`. 컴포넌트 하드코딩 금지. (현재 잘 지켜지고 있음)
- 말투: ___ (현재 "…입니다" / "…싶어요" 혼용)
- 문장 길이: 한 문장 ___자 이하, 한 문단 ___문장 이하
- 한·영 혼용:
  - 메뉴 / 섹션 라벨: 영문 (현재 Profile · Skill · Project · Contact, 2026-12-18에 Skill을 더했다) → 단수/복수 통일: ___
  - 글 분류 메뉴: 영문 Study, Retrospective, Algorithm (2026-11-24, 사용자 선택). 글 목록 화면의 제목은 전체 목록과 분류별 목록 모두 한글 "블로그"이고, 어느 분류인지는 제목 아래 분류 탭이 알린다(2026-12-20. 그 전에는 분류별 목록의 제목이 분류 이름이었다). 탭 이름은 한글(전체, 공부, 프로젝트 회고, 알고리즘)이고 브라우저 탭 제목(`<title>`)은 분류 이름 그대로다. 글이 1편 이상인 분류만 메뉴와 탭에 보인다
  - 본문: 국문
  - 기술명: 영문 원어 (React, TypeScript …)
- 이모지: 쓰지 않음 (2026-10-12 결정. Profile 정보 라벨의 이모지 제거)
- 숫자 / 날짜 표기: ___ (예시였던 생년월일 줄은 2026-10-12 삭제)
- 섹션별 한 줄 목적 — 읽는 사람이 이 섹션에서 가져갈 것:
  - Title: ___
  - Profile: ___
  - Skills: ___ (2026-12-01 Profile로 합쳤다가 2026-12-13에 다시 섹션으로 꺼냄)
  - Projects: ___
  - Contact: ___
- 금지 표현 / 피할 상투어: ___ (예: "열정적인", "최선을 다하는")
- 메타 (2026-10-12 결정. 처음엔 React 밖이라 `index.html`에 뒀고, 2026-11-23부터 `src/routes/home.tsx`의 `meta`와 `src/root.tsx`에 둔다. 문구는 `Text.ts`의 `META_*`, 주소는 `HyperLink.ts`의 `LINK_SITE`): `<title>` "김재영 | 프론트엔드 개발자" · `lang` "ko" · 파비콘 `public/favicon.png`(96px) · `public/apple-touch-icon.png`(180px) — 로고(`MainLogo.svg`)를 그대로 그린 것. 원본 SVG는 코드 화면이 박혀 있어 350KB라 PNG로 줄여 쓴다 (2026-11-30, 그 전의 brand 바탕 + 흰 "김"을 대신한다) · OG `og:type` · `og:title`(= `<title>`) · `og:url` · `og:locale` · OG 설명(`description` · `og:description`) = 첫 화면 부제목과 같은 문장 "사용자가 불편한 곳을 꼼꼼히 찾는 신입 프론트엔드 개발자 김재영" (2026-12-13 사용자 결정. 그 전에는 소개 첫 문장 "웹에서는 되던 기능이 React Native 앱에서는 동작하지 않는 부분을 찾습니다.", 2026-10-12) · OG 이미지 ___

---

## 7. 컴포넌트 패턴

각 항목의 기본 / hover / focus-visible / disabled 상태를 §2 토큰으로 정의.

| 컴포넌트 | 위치 | 기본 | hover | focus-visible | 비고 |
|---|---|---|---|---|---|
| 헤더 | `common/Gnb.tsx` | `sticky top-0 bg-night border-b border-night-muted/30`, 높이 `h-16`. 왼쪽에 로고 글자(`text-xl font-extrabold text-night-ink`, 홈으로)와 외부 링크(`gap-4 lg:gap-6`), 오른쪽 끝에 여닫는 창 버튼(`PanelRight` 아이콘 `size-6`) | 창 버튼 `text-accent` | 버튼 · 로고 `focus-visible:ring-2 ring-accent` | 모든 너비와 모든 페이지가 같은 헤더를 쓴다. 홈 섹션에는 헤더 높이만큼 `scroll-mt-16` (2026-12-18. 2026-11-30의 가운데 메뉴를 대신한다) |
| 본문으로 건너뛰는 링크 | `common/SkipLink.tsx` (`root.tsx`의 `Layout`) | 모든 페이지에서 Tab을 처음 누르면 닿는 링크. 평소에는 화면 위쪽 밖에 있고(`fixed left-4 top-2 z-40 -translate-y-20`) 보이지 않는다. 모양은 버튼(primary)과 같은 `bg-brand text-brand-ink rounded-lg font-bold py-3 px-6` | — | 포커스를 받으면 헤더 왼쪽 위로 내려온다(`translate-y-0`). `focus-visible:ring-2 ring-accent ring-offset-2 ring-offset-night` | 문구 "본문으로 건너뛰기". 누르면 헤더의 로고, 외부 링크, 창 버튼을 건너뛰어 그 페이지의 `<main id="main">`으로 포커스가 간다. 화면의 틀(`App.tsx`, `BlogLayout.tsx`)마다 `main`을 하나 두고 헤더에 가리지 않게 `scroll-mt-16`을 준다 (2026-12-21, 사용자 요청) |
| 여닫는 창 | `common/MenuPanel.tsx` `ui/sheet.tsx` | shadcn/ui Sheet. 화면 오른쪽에 붙는 `bg-ink` 판(`w-3/4 max-w-sm`, `px-5 pb-5`)에 묶음을 `gap-6`으로 쌓는다: 홈 섹션(비즈가 없는 화면에서만), 대표 글, 최근 글, 글 분류, 맨 아래 "블로그 가기"(`bg-brand rounded-lg px-6 py-3 font-bold`). 묶음 제목은 `text-sm text-night-muted`, 항목은 `rounded-lg px-3 py-2`, 글 제목은 한 줄로 자른다. 뒤 화면은 `bg-night/60`으로 덮는다 | 항목 `bg-night-ink/10`, 버튼 `bg-brand-hover` | `focus-visible:ring-2 ring-accent` | 공개한 글이 없으면 글 자리에 "아직 글이 없습니다."를 보인다. 글 목록을 받지 못했으면(등록하지 않은 주소, DB 읽기 실패) 그 문구 없이 글 자리를 비운다(2026-12-21). 닫기 버튼, 뒤 화면 누르기, Esc, 항목 고르기로 닫힌다. 열려 있는 동안 뒤 화면은 스크롤되지 않고 포커스는 창 안에 머문다. 닫으면 포커스가 창 버튼으로 돌아간다. 모션은 §5 (2026-12-18. 2026-12-17의 모바일 메뉴를 대신한다) |
| 섹션 비즈 | `common/SectionBeads.tsx` | 홈의 오른쪽 가운데에 고정(`fixed right-2 z-10`). Hero, Profile, Skill, Project, Contact 구슬 다섯(`size-2.5`, 누르는 자리 `h-10 w-6`)을 1px 세로선으로 잇는다. 밝은 면에서는 `ink-muted`, 어두운 면(첫 화면, Contact)에서는 `night-muted`. 지금 보는 섹션의 구슬 위에는 `size-4`의 초록 원(`brand`, 어두운 면은 `accent`)이 놓이고 왼쪽에 이름(`bg-ink text-night-ink text-sm rounded-full px-2 py-1`)이 붙는다(xl 이상) | 구슬이 진해지고 이름이 나타난다 | 누르는 자리에 `rounded ring-2 ring-accent`, 이름이 나타난다 | lg 이상의 홈에서만. 지금 섹션은 화면 가운데에 걸친 섹션이고 `aria-current="location"`이 붙는다. 구슬이 없는 글 섹션에서는 초록 원이 Profile과 Skill의 가운데에 선다 (2026-12-18) |
| 버튼(primary) | `Contact/ContactForm.tsx` | `bg-brand text-brand-ink rounded-lg font-bold py-3 px-6` | `bg-brand-hover` | `focus-visible:ring-2 ring-accent ring-offset-2 ring-offset-ink` | disabled `opacity-60 cursor-not-allowed` (`103f90b`). 2026-11-26 어두운 폼 카드 위로 옮기며 hover·링 색 변경 |
| 텍스트 인풋 | `Contact/ContactForm.tsx` | `bg-night border border-night-muted/40 text-night-ink rounded py-3 px-4` | — | `focus-visible:ring-2 ring-accent` | 라벨 `text-night-muted text-sm font-bold`, 입력 오류 문구 `text-night-ink text-sm` (`FIELD_CLASS`/`LABEL_CLASS` 상수). 2026-11-26 어두운 면으로 |
| 카드 | `Projects/ProjectCard.tsx`, `main/Posts/PostCard.tsx` | `bg-surface border border-line rounded-2xl shadow-lg text-ink` | 프로젝트 카드 ___ (현재 없음). 글 카드는 제목이 `text-brand` (200ms) | 글 카드 `focus-visible:ring-2 ring-brand` | 구분선 `border-line`, 보조 텍스트 `text-ink-muted` (`103f90b`). 글 카드의 분류 이름은 `font-medium text-brand` (2026-11-26). 글 카드는 홈의 대표 글에만 쓰고 lg 이상에서 세 칸(`gap-4`)으로 놓는다 (2026-12-20) |
| 글 목록 행 | `blog/PostList.tsx` `blog/PostListItem.tsx` | 면과 그림자 없이 `border-line` 1px 선으로 나눈 행(목록 맨 아래에도 선. 맨 위는 분류 탭의 선이나 묶음 제목이 맡는다). 행은 `py-6`, 왼쪽에 제목 `text-xl font-bold text-ink`과 요약 `text-ink-muted`(`gap-1`), 오른쪽에 분류 `text-sm font-medium text-brand`과 날짜 `text-sm text-ink-muted tabular-nums`(행마다 날짜의 자리가 맞게). md 미만은 분류와 날짜를 요약 아래에 둔다 | 제목이 `text-brand` (200ms) | 행에 `focus-visible:ring-2 ring-brand` | 행 전체가 글 상세로 가는 링크다. 글 목록 화면과 홈의 최근 글이 함께 쓴다 (2026-12-20) |
| 분류 탭 | `blog/CategoryTabs.tsx` | 글 목록 화면의 제목 아래. 아래에 `border-b border-line`을 긋고 그 위에 탭을 `gap-4 md:gap-6`으로 놓는다. 탭은 `py-3 font-medium text-ink-muted`, 지금 탭은 `text-brand`에 2px 밑줄 `border-brand` | `text-ink` | `focus-visible:ring-2 ring-brand` | 전체(`/blog`)와 글이 있는 분류의 주소로 가는 링크(`NavLink`)라 지금 탭에 `aria-current="page"`가 붙는다. 공개한 글이 없으면 탭을 그리지 않는다 (2026-12-20) |
| 없는 주소와 오류 화면 | `error/ErrorPage.tsx` (`root.tsx`의 `ErrorBoundary`) | 글 목록과 같은 틀(헤더, 목록 칸 `max-w-3xl`). 제목(h1) `text-3xl md:text-4xl font-bold leading-snug text-ink`(글 상세의 제목과 같은 크기, 두 줄이 되면 길이가 비슷하게 `text-balance`)과 안내 `text-ink-muted`를 `gap-4`로, 그 아래(`gap-8`)에 링크 둘을 `gap-3`으로 놓는다. 링크는 글쓰기 버튼의 저장과 보조 모양 | 글쓰기 버튼과 같다 | 글쓰기 버튼과 같다 | 없는 주소(404)는 "홈으로"와 "블로그 가기", 그 밖의 오류는 `RotateCw` 아이콘 `size-5`가 붙은 "다시 시도"(같은 주소를 서버에서 다시 받는다)와 "홈으로". 오류의 내용은 화면에 보이지 않는다. 브라우저 탭 제목은 화면 제목과 같고 검색에서 뺀다(`noindex`) (2026-12-21) |
| 문의 폼 카드 (어두운 면) | `Contact/ContactForm.tsx` | `bg-ink rounded-2xl shadow-lg` | — | — | night 섹션 위의 카드. 전송에 실패하면 보내기 버튼 바로 위에 `text-sm text-night-ink` 가운데 정렬로 알리고 쓴 내용은 그대로 둔다(2026-12-18). 전송 완료 문구는 `bg-surface` 카드에 `text-success` 제목 + `text-ink-muted` 본문 (2026-11-26) |
| 기술 칩 | `common/SkillChip.tsx` | 칩 하나에 기술 하나: `text-ink rounded-lg`, 바탕은 그 기술의 색 `bg-tech-*/30`(§2.1 기술 칩 색, 검정 아이콘은 `bg-ink/10`, 없으면 `bg-ink/5`) + 앞에 기술 아이콘(있는 기술만). 크기 둘: Projects는 `sm`(`text-sm px-3 py-1 gap-1.5`, 아이콘 `size-4`), Skills는 `md`(`text-base px-4 py-2 gap-2`, 아이콘 `size-5`) | — | — | 두 섹션이 같은 컴포넌트를 쓴다(2026-12-17). 누를 수 없는 요소라 hover가 없다. 자동 번역이 이름을 바꾸지 않게 `translate="no"`를 둔다 |
| 문제 해결 사례 | `Projects/ProjectCard.tsx` | 제목 `text-sm font-bold text-brand` · 문제 `text-sm text-ink-muted` · 해결 `font-semibold text-ink` · 항목 사이 `border-t border-line` | — | — | 앱 프로젝트 카드만. 제출 PDF 2쪽 「문제 해결 사례」 목차와 같은 문장 (2026-10-12) |
| 외부 링크 (헤더) | `common/Gnb.tsx` | `bg-surface rounded-full size-9`, 아이콘 `size-5` | `ring-2 ring-accent` | `focus-visible:ring-2 ring-accent` | GitHub · velog · Naver 블로그. 새 탭, `rel="noopener noreferrer"`. 2026-11-30 왼쪽 아래 Quickmenu를 없애고 헤더로 옮겼고, 2026-12-18부터 로고 바로 오른쪽에 둔다 |
| 핵심 역량 카드 | `Profile/ProfileStrengths.tsx` | 사용자가 Figma에 그린 카드("색 시안 2026-11 (섞기)" 페이지의 "SSAFY 15기-2", 300:76). `bg-surface rounded-2xl`, 점선 테두리는 SVG `rect`(`stroke-code`, 보이는 두께 3px, 선과 간격이 같은 길이로 둘레에 160쌍이라 한 쌍이 약 6px, `motion-safe:animate-dash`), 안 여백 `p-5.75`(테두리 3px + 20px), 안 간격 `gap-3` · 머리: 번호 원 `size-11`(열린 검정 원과 점, 카드 안 여백보다 `-ml-2` 왼쪽) 안에 번호 `text-4xl font-bold text-code-line`, 그 옆에 소제목 `text-lg font-bold text-ink`을 `<소제목 />` 모양으로 · 구분선 `h-0.5 bg-code` · 설명 `text-base text-ink` · 빗금 장식 `w-10`을 위쪽 테두리의 오른쪽(`right-16.75`)과 아래쪽 테두리의 왼쪽(`left-18.75`, 180도 돌림)에 붙인다(카드 밖으로 약 12px 나온다). 그림은 `public/images/icons/strength/`의 SVG 3개 | — | — | lg 이상은 네 칸 한 줄, md는 두 칸씩, 그 아래는 세로로 쌓는다. 사이는 가로 `gap-x-4`, 세로 `gap-y-8`(빗금이 옆 카드에 닿지 않게). 번호, 꺾쇠, 원, 빗금은 장식이라 읽지 않게 한다(`aria-hidden`, 빈 `alt`). 누르는 요소가 없어 hover와 포커스가 없다. 항목이 없으면 칸 제목까지 그리지 않는다 (2026-12-16) |
| 마크다운 복사 버튼 | `blog/CopyMarkdownButton.tsx` | 글 상세의 분류·날짜 줄 오른쪽 끝. 바탕 없는 글자 버튼 `text-sm text-ink-muted` 앞에 `Copy` 아이콘 `size-5` | `text-brand` | `focus-visible:ring-2 ring-brand` | frontmatter를 뺀 md 원문을 복사하고 결과를 토스트로 알린다 (2026-12-17) |
| 토스트 | `ui/sonner.tsx` | shadcn/ui Sonner. 화면 아래 가운데에 `bg-ink text-night-ink rounded-lg shadow-lg px-4 py-3 text-base`, 앞에 아이콘 `size-5`(성공 `CircleCheck`, 실패 `CircleX`) | — | — | 짧은 결과 알림에만 쓴다. 색으로만 알리지 않고 문구와 아이콘을 함께 둔다. 같은 알림은 겹쳐 쌓지 않고 바꿔 보인다. 나타나고 사라지는 모션과 시간은 Sonner 기본값이고 `prefers-reduced-motion`에서는 전환이 없다 (2026-12-17) |
| 글쓰기 입력칸 | `write/PostEditor.tsx` `write/styles.ts` | 밝은 면: `bg-surface border border-line rounded text-ink px-4 py-3`, 라벨 `text-sm font-bold text-ink`, 안내 `text-sm text-ink-muted`. 본문 칸만 `font-mono` | — | `focus-visible:ring-2 ring-brand` | 오류 문구는 칸 아래에 `text-sm font-bold text-ink`로 쓰고, 저장이 막히면 그 칸으로 포커스를 옮긴다. 체크박스는 `size-5 accent-brand` (2026-12-17) |
| 선택 상자 | `ui/select.tsx` | shadcn/ui Select. 칸은 글쓰기 입력칸과 같고 오른쪽에 `ChevronDown`. 목록은 `bg-surface border border-line rounded-lg shadow-lg`, 고른 항목에 `Check` `text-brand` | 항목 `bg-ink/5` | 칸 `focus-visible:ring-2 ring-brand` | 여닫기는 200ms 불투명도, `motion-safe:`로만 (2026-12-17) |
| 확인 창 | `ui/alert-dialog.tsx` | shadcn/ui Alert Dialog. 덮개 `bg-night/60` 가운데에 `bg-surface border border-line rounded-2xl shadow-lg p-6 max-w-md`. 제목 `text-xl font-bold`, 설명 `text-ink-muted`, 버튼은 오른쪽 아래 | — | 버튼의 포커스 표시를 따른다 | 되돌릴 수 없는 동작에만 쓴다(글 삭제, 저장하지 않고 나가기). 바깥을 눌러도 닫히지 않고 Esc와 취소로 닫힌다. 여닫기는 200ms 불투명도, `motion-safe:`로만 (2026-12-17) |
| 글쓰기 버튼 | `write/styles.ts` | 크기는 버튼(primary)과 같다. 저장 `bg-brand text-brand-ink`, 보조 `bg-surface border border-line text-ink`, 삭제 확정 `bg-ink text-night-ink` | `bg-brand-hover` · `bg-ink/5` · `bg-night` | `focus-visible:ring-2 ring-brand ring-offset-2 ring-offset-canvas` | 처리하는 동안 `disabled`, `opacity-60`. 빨강 토큰이 없어 삭제는 ink로 구분한다 (2026-12-17) |
| 아이콘 | `lucide-react` | 글자 옆 `size-5`, 아이콘만 있는 버튼 `size-5`~`size-6`, 색은 글자색을 따른다. 선 두께는 기본값(2) | 글자색과 함께 바뀐다 | 버튼의 포커스 표시를 따른다 | 회사와 기술 로고, Figma 장식은 예외. 고르는 기준은 `.agents/rules/40` "아이콘" (2026-12-16) |
| 건너뛰기 버튼 | `Profile/ProfileIntroSkip.tsx` | 동그라미 `size-12 rounded-full border border-line bg-surface text-ink` 안에 `SkipForward` 아이콘 | `border-brand text-brand`에 초록 네온 그림자 `shadow-neon`, 왼쪽에 글자 "Skip"(`text-base font-bold text-brand`). 모두 0.5초 동안 서서히 나타난다 | hover와 같고 `ring-2 ring-brand`를 더한다 | 터치 화면은 hover가 없어 아이콘만 보인다. 도입을 재생하는 동안에만 화면 오른쪽 아래에 보인다 (2026-12-16) |
| 사원증 | `Profile/ProfileBadge.tsx` `Profile/ProfileImage.tsx` | `w-56 lg:w-48 rounded-2xl border border-line bg-surface p-4 shadow-lg`, 세로로 사진(`h-52 w-48 lg:h-44 lg:w-40 rounded-lg`, lg에서 줄인 이유는 §9 2026-12-17), 이름(`text-2xl font-bold`), 닉네임(`text-xl font-bold text-brand`) | — | — | 위 가운데에 목걸이 줄(`w-5 bg-brand`)과 집게(`h-4 w-8 bg-ink`)를 두고 줄은 섹션 위 끝에서 잘린다. 나타나는 모션은 §5 Profile 도입 (2026-12-16) |
| 프로필 묶음 | `Profile/ProfileCard.tsx` `Profile/ProfileInfo.tsx` `Profile/ProfileStrengths.tsx` (도입 무대 `Profile/ProfileIntro.tsx`) | 바깥 면 없음: 섹션 바닥(`bg-canvas`)에 바로 놓는다. `max-w-6xl text-ink`, 좌우 여백 `px-4 md:px-8 lg:px-6` | — | — | 위에 소개, 그 아래(`gap-10 lg:gap-8`) 전체 폭으로 핵심 역량(2026-12-16). 소개는 사원증(위 행) 옆에 닉네임의 뜻(`text-2xl font-bold`, Dfizae만 `text-brand`, 좁으면 = 앞에서 줄을 바꾼다), 학력, 이메일(`text-base`), 구분선(`h-px bg-line`), 소개 글(`text-lg font-medium`, 문장마다 한 줄, 제목 없음)을 두고 세로 가운데로 맞춘다. md 미만은 사원증 아래로 쌓는다. 칸 제목 "핵심 역량"은 `text-xl md:text-2xl font-bold`이고 아래(`gap-4`)에 핵심 역량 카드 넷을 놓는다. 섹션 위아래 여백은 `py-16 md:py-24`, lg 이상은 `lg:min-h-screen`에 가운데 정렬하고 `lg:pt-8 lg:pb-24`(아래가 헤더 높이만큼 더 길다). 한마디 줄, 연락처, 방향 제목, 교육·협업 경험은 없고 기술 스택은 Skills 섹션에 있다 |
| Skills 섹션 | `Skills/index.tsx` | 안쪽 칸 `max-w-6xl md:px-8 lg:px-6`(Profile과 같은 폭), 제목은 왼쪽에 Lottie 아이콘(`skills-icon.json`, 크기는 Projects보다 4px 큰 `size-21 md:size-25 lg:size-13`, 2026-12-17 사용자 결정)과 `AnimatedLetters` `text-4xl lg:text-5xl font-bold`(`gap-4`). 그 아래 Frontend, Backend, Tool을 한 줄씩 두고 줄 위마다 구분선(`h-px bg-line`)을 긋는다. 선과 칩 사이, 칩과 다음 선 사이는 모두 32px(`gap-4`와 `mb-4`, 줄 사이 `gap-8`). 줄마다 왼쪽 한 칸에 분류 이름(`text-2xl leading-10 font-bold`), 오른쪽 세 칸에 기술 칩(md, `gap-3`). md 미만은 분류 이름 아래에 칩을 쌓는다. lg 이상은 `lg:min-h-screen`에 가운데 정렬(`lg:pt-6 lg:pb-22`, Projects와 같다) | — | — | 기술과 순서는 `Skills.ts`. 필터, 번호, 타일은 없다 (2026-12-17) |
| 외부 링크 | `ProjectCard`, `Quickmenu` | ___ | ___ | ___ | `rel="noopener noreferrer"`: ProjectCard · Quickmenu 있음. ProjectCard는 값이 있는 링크(GitHub · Figma · 웹 · 블로그)만 그린다 (2026-10-12) |
| 로고 원 | `main/Title.tsx` | 원 `size-70 lg:size-90 rounded-full bg-ink overflow-hidden` · 배경 `public/images/pics/logo-code.webp`(로고의 코드 화면) `opacity-30` · 점선 테두리 `border-2 border-dashed border-code-line` + `motion-safe:animate-ring` · 글자 `fill-code` (h1, 로고의 좌표 그대로) | 원에 커서를 올리면 배경이 `opacity-100` (200ms) | — | 로고(`MainLogo.svg`)를 그대로 옮긴 것. 윤곽선은 `constants/Logo.ts`. 테두리만 돌고 글자는 돌지 않는다. 글자의 빛 번짐은 로고 그대로 SVG 필터로 둔다. 글자는 네온 사인처럼 가끔 깜빡인다(`motion-safe:animate-flicker`, 윗줄은 `-alt`) (2026-11-30) |
| 점 격자 | `main/TitleDotGrid.tsx` | canvas. 간격 32px, 점 반지름 1.5px, `night-muted` 35% | 커서 근처만 `night-ink`로 커진다 (§5) | — | 장식이라 `aria-hidden`, `pointer-events-none`. 색은 CSS 변수에서 읽는다 (2026-11-30) |
| 특징 띠 | `main/Title.tsx` | `bg-ink border-t border-night-muted/30 py-1.5` · 글자 `text-sm lg:text-base font-extrabold uppercase text-night-ink`(2026-11-30 사용자 요청으로 띠 높이를 절반으로 줄임) · 구분 기호 `⛦` `text-accent`(2026-12-11, 그 전에는 `*`) | — | — | `motion-safe:animate-marquee`. 문구는 `Text.ts`의 `TITLE_TRAITS`. 흐르는 되풀이는 `aria-hidden`, 읽는 내용은 `sr-only`로 한 번 (2026-11-30) |
| 첫 화면 버튼 | `main/Title.tsx` | 버튼(primary)과 같은 `bg-brand text-brand-ink rounded-lg font-bold py-3 px-6` | `bg-brand-hover` | `focus-visible:ring-2 ring-accent ring-offset-2 ring-offset-night` | 전체 글 목록(`/blog`)으로 가는 링크(`Link`), 문구 "블로그 가기" (2026-12-12. 그 전에는 Projects 섹션 `#project`로 가는 "프로젝트 보기", 2026-11-30) |
| 프로젝트 책 | `Projects/ProjectBook.tsx` | lg 이상에서만. 섹션은 `lg:min-h-screen`에 가운데 정렬, 섹션 제목은 lg에서 `text-5xl` · 아이콘 `size-12`, 제목과 책 사이 40px(`lg:gap-10`). 책 `h-116 max-w-5xl rounded-2xl shadow-lg overflow-hidden` · 장 `bg-surface text-ink p-6` · 책 테두리 `rounded-2xl border border-line`(내용 위에 얹는 장식 선, 2026-12-16) · 책등 선 `w-px bg-line` · 쪽수 `text-ink-muted tabular-nums`(책 오른쪽 위, 섹션 제목과 같은 줄) · 진행 막대(쪽수 바로 왼쪽, `gap-4`): 펼침 수만큼 칸 `h-1.5 w-8 rounded-full`을 `gap-1.5`로 놓고 지금 펼침은 `bg-brand`, 지나온 펼침은 `bg-ink`, 나머지는 `bg-line`. 칸마다 버튼(누르는 영역 높이 `h-6`, 이름은 그 펼침의 프로젝트 이름, 지금 펼침에 `aria-current`)이라 누르면 그 펼침으로 간다 · 넘기는 버튼: 책의 좌우 가장자리 가운데에 반씩 걸친 `size-10 rounded-full border border-line bg-surface text-ink shadow-lg`, 화살표 `size-5` (2026-12-11) | 넘기는 버튼 `text-brand` · 진행 막대의 칸 `bg-brand` | 넘기는 버튼 · 진행 막대의 칸 `focus-visible:ring-2 ring-brand` | 펼침 하나에 프로젝트 하나. 왼쪽 장은 화면을 놓는 자리(`bg-ink/5 rounded-2xl p-6`, `Projects.ts`의 `screens` 이미지를 나란히 놓고, 가로로 긴 화면은 `screenLayout: "stack"`으로 위아래로 쌓는다. 없으면 로고 `size-24 rounded-2xl`). 오른쪽 장은 칸 하나: 위에 이름·로고, 그 아래 줄에 기간과 링크, 그 아래에 소개 면(한 줄 소개·맡은 일·기술)과 사례 면(문제 해결 사례)을 겹쳐 두고 커서를 올리거나 칸을 누르면 사례 면으로 바뀐다(§5). 칸 전체가 버튼(`aria-pressed`는 눌러서 고정했는지, 포커스 `focus-visible:ring-2 ring-inset ring-brand`)이고 링크만 그 위에서 따로 눌린다. 링크는 면이 바뀌어도 보이도록 기간 줄 오른쪽에 둔다. 장을 넘기면 칸은 소개 면으로 돌아간다 (2026-12-06). 마지막 펼침은 퍼블리싱 4종(양쪽 장에 두 건씩, 같은 줄에 맞춘다). 첫 프로젝트가 펼쳐진 채로 시작한다. 지금 펼침만 그린다. 좌우 버튼과 좌우 화살표 키로 넘기고, 진행 막대의 칸을 누르면 그 펼침으로 바로 간다(§5). 넘길 수 없는 쪽 버튼은 `aria-disabled`에 `opacity-60 cursor-not-allowed`로 둔다 (2026-12-11). lg 미만은 기존 세로 카드 목록 그대로 (2026-11-30) |
| 섹션 제목 | 각 `pages/main/*/index.tsx` | `text-ink font-bold` (전 섹션 교체 완료, 크기는 §3.2에서) | — | — | |

---

## 8. 접근성 최소선

- 대비: 본문 4.5:1, 큰 글자 3:1 — §2.1 토큰 조합은 2026-08-21 검사 통과(수치는 §2.1). 새 조합(예: `ink-muted` on `brand`)을 쓰려면 먼저 계산할 것
- 키보드: 모든 링크 / 버튼에 `focus-visible` 스타일 → ___
- 이미지 alt: 로고 / 아이콘 alt 규칙 → ___
- reduced-motion: §5

---

## 9. 작업하며 쌓인 규칙 (append-only)

> 형식: `- [YYYY-MM-DD] 규칙 — 왜`

- [2026-08-21] slate / gray 혼용 금지 — 같은 역할(폼 라벨)에 두 팔레트가 섞여 미세하게 톤이 다름
- [2026-08-21] 스크롤 등장 트리거는 섹션 높이에 의존하면 안 된다 (IntersectionObserver `threshold` ≤ 0.2 + `rootMargin`, 뷰포트보다 긴 섹션은 래퍼가 아니라 카드·항목 단위로 등장) — `threshold 0.5`가 모바일 1열 Projects 섹션을 9개월간 투명하게 만든 원인이었음 (`19bf5d9`)
- [2026-08-21] 색은 §2.1 역할 토큰 8개만, 상태색이 필요하면 대비 계산 후 여기 먼저 추가 — `success`를 green-600으로 두려다 본문 대비 3.3:1로 탈락해 green-700으로 올린 사례
- [2026-08-21] 어두운 면은 새 토큰 없이 `bg-ink` + `text-surface`(보조 `/70`), 틴트는 토큰 + 투명도 수식자(`bg-brand/10`) — 관리할 색을 8개로 유지. Profile 뒷면 경험 카드에서 `slate-600/900` 두 단계를 ink 한 단계로 (`dfeeac2`)
- [2026-08-25] 면의 깊이는 canvas → surface → canvas 순서로 번갈아 쌓는다 — 같은 토큰을 겹치면(흰 카드 위 흰 배지) 경계가 그림자에만 의존해 사라짐. SkillBadge를 `bg-surface` 아닌 `bg-canvas`로 둔 이유
- [2026-08-25] 카드에 테두리를 두르지 않는다. 면 구분은 배경색 + `shadow-lg`로 — 진회색 4px 테두리(SkillInfo)를 `border-line`으로 옮기면 §7 카드 패턴(Projects·Contact·Profile은 전부 테두리 없음)만 어긋난 채 남음
- [2026-10-12] 공개 사이트에는 생년월일·거주지를 싣지 않는다. 연락처 번호는 지금처럼 가린 채로 둔다 — 누구나 여는 페이지라 개인정보가 그대로 노출됨
- [2026-10-12] 정보 라벨은 글자만 쓴다(이모지 없음) — §1 금지 원칙 확정. 라벨 이름만으로 뜻이 충분하고 OS마다 이모지 모양이 달라 톤이 흔들림
- [2026-10-12] 화면 상태(카드 뒤집기 등)에 따라 문구를 사용 안내로 바꾸지 않는다 — Profile 코멘트가 뒤집힐 때 "전체 화면으로 봐주세요"로 바뀌던 것을 없애고 같은 문장 유지 (§1)
- [2026-10-12] 프로젝트 카드의 기술은 칩 여러 개(`bg-canvas`)로 보여 주고 brand 면은 쓰지 않는다 — 앱 프로젝트는 기술이 7개라 brand pill을 늘어놓으면 §2.3 브랜드 면적 규칙을 넘음. surface 카드 안이라 canvas (면 깊이 규칙)
- [2026-10-12] 링크는 값이 있는 것만 그린다(빈 `href` 금지) — 앱 프로젝트에는 웹 · 블로그 링크가 없고, 죽은 링크는 검토자가 페이지를 닫는 이유가 됨
- [2026-10-12] Projects는 앱·웹 프로젝트 카드(문제 → 해결 사례)를 먼저, 퍼블리싱 4종은 그 아래 묶음으로 둔다 — 제출 PDF와 같은 순서. 최신이고 직무와 가까운 경험을 앞에
- [2026-10-12] 한글은 단어 단위로 줄바꿈한다(`body { word-break: keep-all }`) — 모바일 390px에서 학력 줄이 "소프트웨/어"처럼 단어 중간에서 끊김
- [2026-10-12] 첫 화면 제목은 데스크톱 `text-4xl`(md) · `lg:text-6xl`, 모바일 `text-5xl` 그대로 — 제출 PDF 머리말(5줄)을 `text-8xl`로 두면 1024px에서 메뉴와 겹치고 끝줄이 첫 화면 밖으로 나감. AnimatedLetters는 글자마다 inline-block이라 자동 줄바꿈이 단어 중간에서 일어나므로, 줄은 `\n`으로 직접 나눈다 (사용자 선택)
- [2026-11-23] 페이지 메타(title, description, OG)는 라우트 모듈의 `meta`에 두고 문구는 `Text.ts`에서 가져온다 — React Router 프레임워크 모드로 옮기며 `index.html`이 없어졌고, 블로그 글은 빌드 때 HTML을 미리 만들면서 글마다 제목과 OG를 따로 넣어야 한다
- [2026-11-23] 홈의 대표 글, 최근 글 섹션은 Profile 바로 아래(Skills 앞)에 둔다 — 소개 바로 다음에 글이 보이게 (사용자 선택)
- [2026-11-23] 글 본문 스타일은 `App.css`의 `.post-body` 아래 요소 선택자(h2, p, pre 등)로 둔다 — md에서 만든 HTML에는 클래스를 붙일 수 없다. 값은 §3.3과 `@theme`에서만 가져온다
- [2026-11-23] 위쪽 메뉴는 홈, 글 상세, 분류 목록이 같은 것을 같은 자리(오른쪽 위, lg 이상)에 쓴다. 글 분류 링크는 섹션 메뉴 뒤 구분선 다음 — 홈 안 이동과 다른 페이지 이동을 나누고, 어느 페이지에서든 다른 분류로 바로 간다 (사용자 선택)
- [2026-11-24] 글 분류는 공부, 회고, 알고리즘 순서로 두고 CS 정리는 공부에 합친다. 기술 고찰(`/thoughts`)은 없앤다 (사용자 선택). 첫 공개 구성의 공부 글이 1편이라 메뉴 기준도 모든 분류 1편으로 맞춘다
- [2026-11-26] 팔레트를 검정 2 · 빨강 4 · 밝은 무채색 4로 바꾸고, 첫 화면(Title)과 Contact는 어두운 면, 가운데 섹션은 밝은 면으로 섞는다 (사용자 선택, Figma "색 시안 2026-11 (섞기)"). 어두운 면용 토큰 `night` · `night-ink` · `night-muted` · `accent`와 `brand-hover`를 더했다 — 2026-08-21의 "토큰 8개만", "어두운 면은 새 토큰 없이"를 대체한다. `ink` 하나로는 어두운 바닥과 그 위 카드를 나눌 수 없다
- [2026-11-26] 화면에 고정된 메뉴와 모서리 문구(Gnb, SideText)는 흰 글자 + `mix-blend-difference`로 둔다 — 스크롤하면 어두운 섹션과 밝은 섹션 위를 번갈아 지나가서, 한 가지 글자색으로는 한쪽에서 안 보인다. 이 방식에서는 hover에 색을 쓸 수 없어(색이 뒤집힌다) 굵기와 밑줄로만 표시한다
- [2026-11-26] 첫 화면 제목에서 강조할 낱말은 `Text.ts`의 `TITLE_HIGHLIGHTS`에 두고 `accent`로 칠한다 — 모바일 문구는 "프론트엔드"와 "개발자" 사이에서 줄이 바뀌어 낱말 단위로 지정해야 양쪽 문구에 같이 걸린다
- [2026-11-26] 밝은 면의 보조 글자는 팔레트 밖 회색을 더하지 않고 `ink`의 70% 불투명도(`#161a1db3`)로 둔다 — 팔레트의 회색 두 개는 밝은 바닥에서 대비가 2.1 이하다
- [2026-11-30] 첫 화면은 제목 "Dfizae"와 부제목 한 문장으로 둔다. 강조 낱말(`TITLE_HIGHLIGHTS`)은 부제목에 건다 — 인사말 5줄을 대신한다(사용자 결정). 이력서의 이름과 이어지도록 부제목 끝에 이름을 두고, 직무는 "FE" 대신 "프론트엔드"로 풀어 쓴다. 2026-10-12의 제목 크기 규칙과 2026-11-26의 제목 강조 규칙을 대체한다
- [2026-11-30] 커서에 반응할 때만 움직이는 효과는 허용한다(첫 화면 렌즈). 커서가 멈추면 같이 멈춰야 하고, 효과가 없어도 화면이 완성돼 있어야 한다 — §1의 무한 반복 금지는 그대로다(사용자 결정). 모바일처럼 커서가 없는 화면에서는 렌즈를 정해진 자리에 고정한다(사용자 결정). `prefers-reduced-motion`에서도 고정하는 것은 구현하며 정했다(확인 필요)
- [2026-11-30] 초록(`code` · `code-line`)은 첫 화면 렌즈 안에서만 쓴다 — 로고(`MainLogo.svg`)의 색이다(사용자 결정). 팔레트(검정 · 빨강 · 무채색) 밖이라 다른 곳에 퍼지면 강조색이 둘이 된다. 로고 글자의 빛 번짐은 §1 글로우 금지에 따라 옮기지 않는다
- [2026-11-30] 첫 화면을 다시 바꾼다(사용자 결정): 렌즈는 없앤다 — 너무 크고 어수선하다. 제목 "Dfizae"는 로고처럼 점선 원 안에 두고, 점선 테두리만 천천히 돌린다(글자는 돌리지 않는다). 바탕은 커서가 지나갈 때만 반응하는 점 격자, 아래에는 특징을 적은 띠가 흐른다. 헤더는 로고 · 메뉴 · 링크(GitHub, velog, Naver 블로그) 순서로 위에 고정하고 왼쪽 아래 링크 버튼(Quickmenu)과 오른쪽 아래 글자(SideText)는 없앤다. 구조는 okojins.com을 참고하되 색 · 글꼴 · 문구는 가져오지 않는다. 같은 날의 렌즈 관련 내용(§2.1 · §5 · §7 · 아래 항목들)은 시안 확인 뒤 코드와 함께 고친다
- [2026-11-30] 제목 크기는 `text-display-sm`(100px, lg 미만) · `text-display`(220px, lg 이상)로 일단 둔다 — Figma 시안의 px 값을 그대로 써 보기로 했다(사용자 결정). md 구간은 220px 제목이 화면 너비를 거의 다 써서 100px을 쓴다
- [2026-11-30] 위의 "첫 화면을 다시 바꾼다"를 코드에 반영했다. 렌즈(`usePointerLens`)와 제목 크기 토큰(`text-display` · `text-display-sm`)은 지웠다 — 같은 날의 렌즈 규칙과 제목 크기 규칙은 더 이상 쓰지 않는다. 초록(`code` · `code-line`)은 로고 원에서만 쓴다. 커서에 반응할 때만 움직이는 효과는 점 격자에 적용한다
- [2026-11-30] 헤더는 스크롤해도 어두운 면 그대로 둔다(`mix-blend-difference`를 쓰지 않는다) — 바탕이 고정이라 hover와 포커스에 색을 쓸 수 있다. 2026-11-26의 고정 메뉴 규칙을 대체한다
- [2026-11-30] 로고 원 안은 로고(`MainLogo.svg`)를 그대로 옮긴다: 코드 화면 배경, 별표가 붙은 글자, 글자의 빛 번짐까지 (사용자 요청 — 글자만 있으니 비어 보였다). 배경은 평소에 흐리게 두고 원에 커서를 올리면 또렷해진다. 같은 날의 "로고 글자의 빛 번짐은 옮기지 않는다"를 대체한다. 빛 번짐은 로고 원 안에서만 쓴다
- [2026-11-30] 로고 글자는 네온 사인처럼 가끔 깜빡인다(사용자 요청). 계속 움직이는 것이 세 가지가 됐다(§1). 깜빡임은 짧고 드물게, 완전히 꺼지지는 않게 둔다 — 자주 번쩍이면 읽기를 방해하고 광과민 기준에도 걸린다
- [2026-11-30] 첫 화면 부제목은 `text-night-muted`로 두고, 3초마다 글자가 왼쪽부터 차례로 밝아졌다(`night-ink`) 돌아오게 한다. 강조 낱말은 빨강을 유지한다(사용자 결정) — 점 격자 위에서 `night-muted`가 흐리게 읽힌다는 지적에 대한 답으로, 색을 통째로 밝히는 안 대신 이쪽을 골랐다. 계속 움직이는 것이 네 가지가 됐다(§1)
- [2026-11-30] Projects는 lg 이상에서 넘겨 보는 책으로 보여 준다(사용자 결정, scrolltide의 Quarto를 참고해 직접 만듦). 표지 없이 첫 프로젝트가 펼쳐진 채로 시작하고 지금 몇 장째인지 보여 준다 — 넘기지 않으면 첫 프로젝트만 보고 지나갈 수 있어서다. lg 미만은 세로 카드 목록을 그대로 둔다 — 펼친 책이 좁은 화면에 들어가지 않는다. 순서는 2026-10-12 규칙대로 앱·웹 프로젝트가 먼저, 퍼블리싱 4종이 마지막 펼침이다
- [2026-11-30] 프로젝트의 기술 칩에는 기술 아이콘을 붙이고, 칩 바탕은 기술마다 바꾸지 않고 `bg-canvas` 그대로 둔다(사용자 결정) — 기술의 색은 아이콘 안에 이미 있다. 바탕까지 기술별로 칠하면 팔레트 밖 색이 열 가지 넘게 늘고 빨간 "문제 해결 사례"가 묻힌다. Kakao Map은 카카오 아이콘(Simple Icons의 KakaoTalk 그림), WebRTC는 모니터 그림을 쓴다. 아이콘이 없는 Skia, React Navigation, Axios는 기술 목록에서 뺐다(사용자 결정)
- [2026-11-30] 프로젝트 책의 "이전 장", "다음 장" 버튼을 없애고 넘길 수 있는 쪽의 아래 모서리를 접어 둔다(사용자 결정). 접힌 모서리가 살짝 들렸다 내려가며 넘길 수 있다는 것을 알리고, 누르면 넘어간다. 넘길 수 없는 쪽에는 모서리가 없다. 쪽수는 책 오른쪽 위, 섹션 제목과 같은 줄로 옮겼다. 좌우 화살표 키는 그대로다
- [2026-11-30] 프로젝트 책은 장을 돌려 넘기는 대신 모서리에서 벗겨 내고, 모서리는 커서를 올렸을 때만 살짝 벗겨진다(사용자 결정). 바로 위 항목의 "접어 둔 모서리가 들렸다 내려간다"를 대체한다. 섹션 제목과 책 사이는 40px로 넓혔고, 퍼블리싱 펼침은 양쪽 장의 프로젝트가 같은 줄에 놓이게 책 높이를 464px로 맞췄다(사용자 요청)
- [2026-12-01] 프로젝트의 기술 칩 바탕을 그 기술의 아이콘 색으로 연하게 칠한다(사용자 결정). 2026-10-12의 "칩은 `bg-canvas`"와 2026-11-30의 "칩 바탕은 기술마다 바꾸지 않는다"를 대체한다. 색은 `tech-*` 토큰으로 두고 칩 바탕에만 `/30`으로 쓴다 — 팔레트(검정 · 빨강 · 무채색) 밖 색이 칩 밖으로 퍼지지 않게 한다
- [2026-12-01] Projects 맨 앞에 여기록을 더한다(사용자 결정) — 가장 최근 프로젝트다. 2026-10-12의 "제출 PDF와 같은 순서"에서 벗어난다. 여기록은 PDF에 없다. 아이콘이 없는 기술(WebSocket, Docker, Jenkins)도 글자 칩으로 싣는다 — 인프라를 맡은 프로젝트라 빼면 맡은 일이 칩에 드러나지 않는다
- [2026-12-01] lg 이상에서는 화면 전체를 90% 비율로 그린다(`html`의 `font-size: 90%`, §4) — 브라우저 100%에서 글자와 카드가 너무 커서 부담스럽고, 브라우저를 90%로 줄였을 때의 크기가 알맞았다(사용자 요청). lg 미만은 본문이 16px 아래로 내려가지 않게 그대로 둔다. 요소마다 크기 클래스를 줄이는 대신 기준 글자 크기 하나만 바꿨다
- [2026-12-01] Profile에서 스크롤 애니메이션(섹션을 화면에 고정하고 한마디 카드와 프로필 카드를 옆에서 밀어 넣은 뒤 카드를 뒤집기)을 걷어 냈다(사용자 요청). 섹션 높이가 화면의 4배였고, 뒷면의 방향과 교육·협업 경험은 끝까지 스크롤해 카드가 뒤집혀야 보였다. 이제 두 카드가 그대로 놓이고, 뒷면 내용은 프로필 카드 안 구분선 아래에 펼친다. `ScrollPinAnimation`은 Profile만 쓰고 있어 함께 지웠다
- [2026-12-01] 홈의 Skills 섹션을 Profile의 프로필 카드로 합쳤다(사용자 결정). 바로 위 항목의 카드 배치(사진과 기본 정보 아래에 방향과 경험)를 대체한다. 카드 안에서 md 이상은 왼쪽에 사진과 기본 정보, 오른쪽에 방향과 기술 스택, 구분선 아래에 교육·협업 경험을 둔다. 기술은 분류 탭 대신 분류마다 한 줄씩 아이콘 칩으로 한꺼번에 보인다 — 탭은 한 번에 한 분류(기술 2~8개)만 보여 줘서 화면 하나를 쓰고도 담긴 것이 적었다. 헤더 메뉴에서 Skill을 뺐다. 기술 칩은 칠하지 않는다: 2026-12-01의 기술 색은 프로젝트 칩에만 쓴다(그 항목의 "팔레트 밖 색이 칩 밖으로 퍼지지 않게")
- [2026-12-01] 프로필 카드의 기술 칩도 프로젝트 칩처럼 그 기술의 아이콘 색으로 연하게 칠한다(사용자 요청). 바로 위 항목의 "기술 칩은 칠하지 않는다"를 대체한다. 프로젝트 칩에 이미 있는 색은 같은 토큰을 쓰고, 처음 나온 11개 기술은 `tech-*` 토큰을 더했다(§2.1). 기술 색은 여전히 칩 바탕에만 쓴다
- [2026-12-01] 기술 스택에서 formspree와 dothome을 뺐다(사용자 요청). 그 두 칩에만 쓰던 `tech-formspree` · `tech-dothome` 토큰도 지웠다. 바로 위 항목의 "11개"는 9개가 됐다. Deployment 분류에는 Vercel만 남는다
- [2026-12-06] 프로젝트 책의 펼침을 왼쪽 장은 화면 자리, 오른쪽 장은 칸 하나로 바꿨다(사용자 요청) — 양쪽 장이 글자뿐이라 밋밋했다. 오른쪽 칸은 소개와 기술로 시작하고 누르면 문제 해결 사례로 바뀐다. 커서를 올리면 소개가 흐려지며 사례가 비쳐, 누르면 사례가 나온다는 것을 알린다. 문구와 데이터는 그대로 두고 배치만 바꿨다. 2026-11-30의 "왼쪽: 이름·기간·소개·기술·링크, 오른쪽: 문제 해결 사례"를 대체한다. 퍼블리싱 펼침과 lg 미만의 카드 목록은 그대로다. 화면 이미지는 아직 없어 그 자리에 로고를 둔다
- [2026-12-06] 프로젝트 책의 오른쪽 칸은 커서를 올리면 사례가 비치는 대신 사례 면으로 바로 바뀐다(사용자 결정, 화면을 직접 본 뒤). 바로 위 항목의 "소개가 흐려지며 사례가 비쳐"를 대체한다. 누르기는 사례 면을 고정하는 동작으로 남긴다 — 키보드와 터치에는 hover가 없다. 링크는 소개 면에서 기간 줄로 옮겼다 — 소개 면에 두면 커서를 칸에 올리는 순간 사례 면으로 바뀌어 마우스로 누를 수 없다
- [2026-12-11] 프로젝트 책은 모서리를 벗겨 넘기는 대신 책의 좌우 버튼으로 넘긴다(사용자 요청 — 벗겨 넘기는 방식이 별로였다). 2026-11-30의 "버튼을 없애고 아래 모서리를 접어 둔다"와 "모서리에서 벗겨 낸다"를 대체한다. 쪽수는 책 오른쪽 위에 그대로 두고, 왼쪽 위에 펼침 수만큼 칸을 나눈 진행 막대를 둬서 넘길 때마다 한 칸씩 채운다(사용자 요청). 넘길 수 없는 쪽 버튼은 없애지 않고 흐리게 둔다 — 누른 버튼이 사라지면 키보드 포커스도 함께 사라져 화살표 키가 듣지 않는다. 막대는 `bg-ink`로 채운다 — §2.3의 brand 허용 면적에 막대가 없다
- [2026-12-11] 프로젝트 책의 왼쪽 장에 제출 PDF(Figma)의 화면 캡처를 프로젝트마다 두 장씩 놓는다(Claude 제안, 사용자 확인 전). 앱의 세로 화면은 나란히, 방방봐의 가로 웹 화면은 위아래로 쌓는다 — 가로 화면 두 장을 나란히 놓으면 장의 높이를 절반도 못 쓴다. 사람이 나오는 캡처(화상 투어, 채팅)는 싣지 않는다 — 누구나 여는 페이지다(2026-10-12). 파일은 `public/images/screens/`에 WebP로 두고, 캡처의 둥근 모서리 바깥은 투명하게 한다 — 화면 자리가 `bg-canvas`라 흰 모서리가 비친다
- [2026-12-11] 프로젝트 책의 진행 막대를 책 왼쪽 위에서 쪽수 바로 왼쪽으로 옮기고, 칸을 누르면 그 펼침으로 바로 가게 한다(사용자 요청). 같은 날의 "왼쪽 위에 진행 막대"를 대체한다. 칸은 6px 높이라 누르기 어려워서 누르는 영역만 24px로 키운다. 커서를 올린 칸은 `bg-brand`로 바뀐다 — 넘기는 버튼의 hover와 같은 색이고, 칸이 버튼이 됐으니 §2.3의 허용 면적(버튼)에 든다. 채운 색은 `bg-ink` 그대로다
- [2026-12-11] 프로젝트 책 진행 막대에서 지금 펼침의 칸은 `bg-brand`로 칠한다(사용자 요청). 지나온 칸은 `bg-ink`, 남은 칸은 `bg-line` 그대로다. 같은 날의 "막대는 `bg-ink`로 채운다"를 지금 칸에 한해 대체한다 — §2.3의 "선택된 탭"과 같은 쓰임이고 칸 하나(32×6px)라 면적이 작다
- [2026-12-11] 링크 아이콘 묶음(`ProjectLinks`)은 자리가 모자라도 줄어들지 않게 한다(`shrink-0`) — 퍼블리싱 펼침에서 기술 칩이 두 줄로 넘어가면 아이콘 칸이 좁아져 GitHub 아이콘이 가로로 찌그러졌다. GitHub 아이콘 파일에는 `viewBox`가 없어 칸이 좁아지면 비율을 지키지 못한다
- [2026-12-11] 첫 화면 특징 띠의 구분 기호를 `*`에서 `⛦`로 바꾼다(사용자 요청). 사이트 글꼴(Paperozi)에 없는 글자라 기기의 기호 글꼴로 그려진다 — 그 글자가 없는 기기에서는 빈 네모로 보일 수 있다. 띠는 장식(`aria-hidden`)이라 읽는 내용은 달라지지 않는다
- [2026-12-12] 방방봐의 왼쪽 장은 화상 투어와 매물 지도를 놓는다(사용자 결정 — WebRTC가 이 프로젝트의 핵심이라 실시간 1:1 화상 화면을 보여 준다). 랜딩 캡처를 화상 투어로 바꿨다. 2026-12-11의 "사람이 나오는 캡처(화상 투어, 채팅)는 싣지 않는다"를 화상 투어에 한해 대체한다 — 싣는 캡처는 얼굴을 흐리게 가린 것이다. 채팅 캡처는 그대로 싣지 않는다. 나머지 세 프로젝트의 화면은 2026-12-11 그대로다
- [2026-12-12] Profile 섹션은 lg 이상에서 한 화면에 들어오게 한다(사용자 요청, 세 가지 배치안 중 "세 칸 한 줄"을 고름). 따로 놓던 한마디 카드를 프로필 카드 맨 위 줄로 옮기고, 그 아래에 사진·기본 정보 / 방향·기술 스택 / 교육·협업 경험을 세 칸으로 나란히 놓는다. 2026-12-01의 "구분선 아래에 교육·협업 경험"을 lg 이상에서 대체한다(md는 그대로). 내용은 하나도 숨기지 않는다 — 탭이나 전환으로 줄이는 안은 2026-12-01에 탭을 없앤 이유(한 번에 하나만 보인다)와 부딪혀 고르지 않았다. 경험 카드는 오른쪽 칸에 얇게 세로로 쌓고, 제목 pill을 왼쪽에 붙이고 링크 아이콘을 기간 줄로 옮겼다. 고치기 전 섹션 높이는 1024×647 창에서 1,241px였다. 고친 뒤 카드 높이는 화면 너비 1100px 이상에서 534px, 1024px에서 566px이고, 헤더(59px) 아래 높이가 588px(창 높이 647px)이면 섹션 위 여백 22px까지 들어간다
- [2026-12-12] 첫 화면 버튼을 "프로젝트 보기"(`#project`)에서 "블로그 가기"(`/blog`)로 바꾼다(사용자 결정). `/blog`는 분류를 가리지 않고 모든 글을 최근 날짜 순으로 보여 주는 새 주소이고, 분류 목록 화면(`CategoryPage`)을 그대로 쓴다. 분류 탭과 태그 필터는 넣지 않았다. 헤더 메뉴에는 더하지 않았다. 프로젝트로 가는 길은 헤더의 Project 메뉴다
- [2026-12-13] Profile 섹션에서 흰 카드 면(`bg-surface rounded-2xl shadow-lg`)을 걷고 내용을 섹션 바닥(canvas)에 바로 놓는다(사용자 요청, 같은 날 사용자가 그린 와이어프레임도 면이 없다). 어두운 경험 카드(`bg-ink`)와 기술 타일은 canvas 위에 바로 놓인다 — 글자 대비는 §2.1에 다시 계산했다
- [2026-12-13] Profile 섹션을 사용자가 고친 와이어프레임(Figma 와이어프레임 페이지의 "와이어프레임 2026-12 (지금 사이트)" 틀)대로 두 칸으로 바꾼다(사용자 결정). 2026-12-12의 "세 칸 한 줄"을 대체한다. 왼쪽은 사진 옆에 이름, 학력, 이메일, 방향 글, 오른쪽은 교육·협업 경험이다. 한마디 줄, 이름 앞 라벨, 연락처, "개발자로서의 방향" 제목, 우아한테크코스 프리코스 카드를 뺐다. 학력 줄은 졸업 연월 없이 "학사 졸업"으로 쓴다. 방향 글은 줄 수가 늘어나는 대로 둔다. 경험 카드는 2026-12-12 이전의 큰 카드(카드 너비 pill, 링크는 오른쪽 아래)로 되돌린다
- [2026-12-13] 기술 스택을 Profile에서 꺼내 Skills 섹션으로 다시 둔다(사용자 결정: "다른 섹션에 크게"). 2026-12-01의 "Skills 섹션을 프로필 카드로 합쳤다"를 대체한다. 자리는 글 섹션 다음, Projects 앞이다(2026-11-23의 순서). 헤더 메뉴에는 더하지 않았다(요청에 없음). 분류별 줄과 분류 이름 없이 큰 아이콘 타일을 한 줄에 여섯 개씩 놓고, 제목 아래에 All / Frontend / Backend 탭을 둔다 — 2026-12-01의 "탭 없이 한꺼번에"를 대체하지만 처음 상태인 All은 모든 기술을 보인다. Lottie 타일을 빼고 Backend에 Spring Boot를 더했다(`tech-spring` 토큰, §2.1). 이 섹션에서만 React와 React Native를 한 타일로 합친다 — 프로젝트 칩은 2026-10-12의 "기술 하나에 칩 하나" 그대로다. Github은 공통으로 두어 어느 탭에서나 보이고, Vercel · Figma · Photoshop은 Frontend에 넣었다(Claude가 정함, 사용자 확인 전). 섹션 제목 옆 Lottie 아이콘은 두지 않았다 — 예전 `skills-icon.json`이 2026-12-01에 지워졌다
- [2026-12-13] 모든 화면을 1.1배로 키운다(사용자 결정): 기준 글자 크기를 lg 이상 90% → 100%, lg 미만 100% → 110%로 올렸다(§4). 2026-12-01의 "lg 이상 90%"를 대체한다. 요소마다 크기 클래스를 바꾸지 않고 기준 글자 크기만 바꿨다. 1440×900 창에서는 첫 화면, Profile, Skills, Projects, Contact가 모두 한 화면(900px)에 들어온다. 1024×647 창에서는 섹션 높이가 첫 화면 665px, Profile 680px, Skills 832px, Projects 664px, Contact 864px이라 한 화면에 들어오지 않는다. 390 · 768 · 1024 · 1440 너비에서 가로로 넘치는 요소는 없다
- [2026-12-13] Profile 섹션의 위아래 여백을 늘린다(사용자 요청: "너무 붙어있어"). `py-16 md:py-24`, lg 이상은 `lg:pt-24 lg:pb-40` — 화면이 낮아 가운데 정렬의 여유가 없을 때도 첫 화면과 다음 섹션에서 떨어진다
- [2026-12-13] Skills 섹션의 배치와 타일 모양을 okojins.com의 기술 영역대로 바꾼다(사용자 요청: "스킬 창 디자인을 그대로 참고"). 윗줄 왼쪽에 제목, 오른쪽에 상자형 필터, 그 아래 밑줄을 긋고, 타일은 흰 면에 선 테두리를 두른 각진 카드로 둔다(위에 로고와 번호, 아래에 이름과 분류). 커서를 올리면 타일이 뜨고 테두리와 아래 띠가 그 기술의 색으로 바뀌며 회색 로고가 제 색을 낸다. 같은 날의 색 타일과 둥근 탭, "분류 이름 없이"를 대체한다. 이 섹션에 한해 2026-08-25의 "카드에 테두리를 두르지 않는다"와 2026-11-30의 "okojins.com은 구조만 참고"에서 벗어난다. 색, 글꼴, 문구는 가져오지 않았다: 주황 강조색 대신 기술 색과 `ink`, 고정폭 글꼴 없이 Paperlogy, 제목은 "Skills" 그대로다. 토큰에 없는 값은 가까운 기존 값으로 옮겼다 — 10px 글자는 `text-xs`, 자간 0.2em은 `tracking-widest`, 타일 높이 140px은 `min-h-36`, hover 0.28초는 200ms(§5). 가져오지 않은 것: 섹션 번호 줄("03 — Tech Stack"), Tool 필터, 타일이 차례로 나타나는 등장 효과(35ms 간격은 §5에 없는 값이다), 타일의 포커스(누를 수 없는 요소다). 공통 기술의 분류 이름 "Common"과 터치 화면에서 로고를 처음부터 제 색으로 두는 것은 Claude가 정했다(사용자 확인 전). 섹션 높이(빌드 미리보기에서 잰 값): 1440×900에서 900px(한 화면), 1024×647에서 909px, 768 너비에서 1,388px, 390 너비에서 2,301px(두 칸 열두 줄). 네 너비 모두 가로로 넘치는 요소와 잘리는 기술 이름은 없다
- [2026-12-13] Skills 타일의 hover 색을 기술마다 다른 색에서 `brand` 하나로 바꾼다(사용자 결정, 화면을 본 뒤). 바로 위 항목의 "테두리와 아래 띠가 그 기술의 색"을 대체한다. 로고가 회색에서 제 색으로 바뀌는 것은 그대로다. 필터에 Tool을 더하고 Vercel, Figma, Photoshop을 Tool로 옮겼다(사용자 결정). Github도 Tool로 옮기고 공통 묶음과 "Common" 이름은 없앴다(Github은 Claude가 정하고 사용자가 확인함) — 같은 날의 "Github은 공통, Vercel · Figma · Photoshop은 Frontend"를 대체한다. Vite, JEST, RTL, Vitest는 Frontend 그대로다. Backend에 Java를 더했다(사용자 요청). 아이콘은 simple-icons의 OpenJDK를 주황(`#ED8B00`, 사용자 선택)으로 받은 파일이다. hover가 brand라서 `tech-java` 토큰은 만들지 않았다. All일 때 한 화면에 들어오게 한다(사용자 요청): 안쪽 칸을 `max-w-7xl`로 넓히고 칸 수를 너비에 맞춰 채워 24개를 여덟 칸 세 줄로 놓았다. 타일은 `min-h-32`, lg 이상 안 여백 `p-3`, 이름 `text-base`로 줄였다. 칸 수를 `md:` `lg:`로 나누지 않은 것은 여덟 칸이 1024 너비에서는 기술 이름보다 좁아지기 때문이다. 빌드 미리보기에서 잰 값(섹션 맨 위에서 마지막 타일 아래까지 / 헤더 아래 보이는 높이): 1440×900에서 678 / 835px, 1309×655에서 556 / 590px로 들어온다. 1024×647은 여섯 칸 네 줄이라 692 / 582px로 들어오지 않는다. 768 너비는 네 칸(섹션 1,335px), 390 너비는 두 칸(2,180px)이다. 다섯 너비 모두 가로로 넘치는 요소와 잘리는 기술 이름은 없다
- [2026-12-13] 쓰는 곳이 없어진 기술 색 토큰 10개(`tech-vite` · `tech-framer` · `tech-lenis` · `tech-lottie` · `tech-jest` · `tech-testing-library` · `tech-vitest` · `tech-figma` · `tech-photoshop` · `tech-spring`)를 `@theme`과 §2.1에서 지웠다(사용자 결정) — Skills 타일이 색 바탕 대신 흰 면과 brand hover를 쓰면서 프로젝트 칩에 없는 기술의 색은 쓰이지 않는다. 남은 `tech-*` 13개는 프로젝트 칩이 쓴다. 다시 필요해지면 §2.1에 먼저 적는다
- [2026-12-13] Profile의 소개 글을 React Native에서 고쳐 온 일에서 개발을 시작한 계기로 바꾸고, 검색 설명과 OG 설명은 첫 화면 부제목과 같은 문장으로 바꾼다(사용자 결정). 2026-10-12의 "OG 설명 = 소개 첫 문장"을 대체한다 — 새 소개 글의 첫 문장은 수업에서 본 앱 이야기라 링크 미리보기만으로는 누구인지 알 수 없다. 부제목을 고치면 `META_DESCRIPTION`도 같이 고친다
- [2026-12-13] Profile의 소개 아래에 핵심 역량 세 가지를 목록으로 더한다(사용자 요청, 자리는 사용자가 정함: 사진 아래 남는 공간). 역량마다 제목 한 줄과 근거 한 줄이고, 근거의 숫자와 프로젝트 이름은 사용자가 준 그대로다. 새 토큰, 버튼, 아이콘, 애니메이션 없이 문제 해결 사례 목록의 모양을 다시 썼다. 옆으로 세 칸을 고르지 않은 것은 칸 하나가 약 213px이 되어 근거 문장이 네댓 줄로 쪼개지기 때문이다. 소개 글의 마지막 문장("지금은 만든 화면을 실제 기기에서 끝까지 확인합니다.")은 첫 역량의 제목과 같은 말이라 뺐다. 빌드 미리보기에서 잰 Profile 섹션 높이(더하기 전 → 뒤): 1440×900에서 900 → 900px(한 화면 그대로, 왼쪽 칸 457px이 오른쪽 경험 칸 424px보다 길어졌다), 1309×655에서 680 → 713px, 1024×647에서 680 → 822px, 768 너비에서 862 → 1,119px, 390 너비에서 1,363 → 1,709px. 근거는 1440 너비에서 한 줄, 두 줄, 한 줄이고 390 너비에서는 세 줄씩이다. 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-13] 핵심 역량을 가로 세 칸으로 놓고 칸 제목 "핵심 역량"을 교육·협업 경험과 같은 모양으로 붙인다(사용자 결정, 세로 목록을 화면에서 본 뒤). 바로 위 항목의 "세로로 쌓는다", "보이는 제목은 없다"를 대체한다. md 미만은 세로 그대로다. 빌드 미리보기에서 잰 Profile 섹션 높이: 1440×900에서 900px(한 화면, 왼쪽 칸 439px · 오른쪽 칸 424px), 1309×655에서 695px, 1024×647에서 804px, 768 너비에서 1,100px, 390 너비에서 1,757px. 칸 폭은 1440 너비에서 213px(근거 3 · 4 · 4줄), 1024 너비에서 155px(5 · 6 · 5줄), 768 너비에서 199px(4 · 5 · 4줄)이다 — 좁은 칸에서 근거가 여러 줄로 나뉘는 것은 가로 배치를 고르며 받아들였다. 다섯 너비 모두 가로로 넘치는 요소는 없다. SSAFY 15기의 기간을 "2026.01 - 현재"에서 "2026.01 - 2026.12"로 고쳤다(사용자가 알려 준 값)
- [2026-12-13] Skills 타일의 hover 색을 `brand`에서 다시 기술마다 다른 색으로 되돌리고, 핵심 역량은 Skills 타일처럼 테두리 칸에 담아 hover에 `brand`를 쓴다(사용자 결정). 같은 날의 "hover 색을 `brand` 하나로"와 "토큰 10개 삭제"를 대체한다: Skills 타일에만 쓰는 토큰 9개(`tech-vite` · `tech-framer` · `tech-lenis` · `tech-jest` · `tech-testing-library` · `tech-vitest` · `tech-figma` · `tech-photoshop` · `tech-spring`)를 같은 값으로 되살렸고, Java 타일용 `tech-java`(`#ed8b00`, 아이콘의 주황)를 더했다. 쓰는 타일이 없는 `tech-lottie`는 되살리지 않았다. 핵심 역량의 "항목마다 위쪽 선"도 대체한다 — 칸으로 감싸면서 칸 사이를 `gap-3`으로 두었다. 빌드 미리보기에서 잰 값: Profile 섹션 높이는 1440×900에서 900px(한 화면, 왼쪽 칸 468px · 오른쪽 칸 424px), 1309×655에서 724px, 1024×647에서 837px, 768 너비에서 1,141px, 390 너비에서 1,888px. 역량 칸은 1440 너비에서 221×178px(제목 두 줄씩, 근거 4 · 5 · 4줄), 1024 너비에서 163×222px(근거 5 · 7 · 6줄)이다. Skills의 높이는 그대로다(1440×900에서 678 / 835px). 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-16] Profile 핵심 역량의 문구는 역량마다 소제목 한 줄과 설명 한두 문장("~합니다")으로 쓰고, 설명에 프로젝트 이름과 수치를 넣지 않는다(사용자 결정). 2026-12-13의 "근거의 숫자와 프로젝트 이름은 사용자가 준 그대로다"를 대체한다 — 근거는 Projects 섹션의 문제 해결 사례가 맡고, Profile은 무엇을 잘 다루는지만 말한다. 설명에 쓰는 기술 용어는 사용자가 직접 설명할 수 있는 것만 쓴다. 소개 글과 역량 설명에서는 가운뎃점으로 낱말을 잇지 않고, "A가 아니라 B" 식의 대비 문장과 다짐으로 끝나는 선언문, 근거 없는 수식어를 쓰지 않는다(사용자가 자기 글에 두는 기준). 절차는 `.agents/rules/70-profile-copy.md`
- [2026-12-16] Profile 핵심 역량을 넷(실기기 확인, 기준과 측정, 디자인 토큰, AI 도구와 기준)으로 늘리고 md 이상은 두 칸씩 두 줄로 놓는다. 소제목은 한글로 쓰고 번호를 붙이지 않는다(사용자 결정). 2026-12-13의 "가로 세 칸"을 대체한다 — 칸이 넓어져 두 문장 설명이 덜 쪼개지고, 역량 사이에 순서가 없어 번호가 전하는 것이 없다. 빌드 미리보기에서 같은 방법으로 잰 Profile 섹션 높이(바꾸기 전 → 뒤): 1440×900에서 900 → 900px(한 화면 그대로, 왼쪽 칸 468 → 510px · 오른쪽 칸 424px), 1309×655에서 724 → 766px, 1024×647에서 838 → 876px, 768 너비에서 1,119 → 1,218px, 390 너비에서 1,899 → 2,019px. 칸 폭은 1440 너비에서 221 → 338px(설명 3 · 3 · 2 · 2줄), 1024 너비에서 168 → 258px(4 · 4 · 3 · 3줄), 768 너비에서 212 → 325px이다. 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-16] 밝은 바닥(`canvas`)을 `#f5f3f4`에서 흰색(`#ffffff`)으로 바꾼다(사용자 결정: "너무 어둡고 칙칙해 보인다"). 첫 화면, 헤더, Contact의 어두운 면은 그대로다. canvas와 surface가 같은 색이 되어 2026-08-25의 "canvas → surface → canvas로 번갈아 쌓는다"와 "카드에 테두리를 두르지 않는다"를 대체한다: 바닥 위의 흰 카드(프로젝트 책과 넘기는 버튼, 프로젝트 카드, 글 항목)는 `border-line` 1px 선을 두르고, 흰 카드 안의 들어간 면(프로젝트 화면 자리, 색 없는 기술 칩)과 인라인 코드는 `bg-ink/5`로 둔다. 새 토큰은 없다
- [2026-12-16] Profile에서 교육·협업 경험을 빼고(사용자 결정), 그 카드의 모양을 핵심 역량에 쓴다. 핵심 역량은 사진과 소개 아래에 네 칸 한 줄로 놓는다(사용자 결정). 같은 날의 "두 칸씩 두 줄"과 2026-12-13의 두 칸 배치, 테두리 칸과 brand hover를 대체한다. md에서 두 칸씩 놓는 것은 네 칸이면 카드가 너무 좁아지기 때문이다(Claude가 정함). 빌드 미리보기에서 잰 Profile 섹션 높이: 1440×900에서 900px(한 화면), 1309×655와 1024×647에서 784px, 768 너비에서 1,014px, 390 너비에서 1,691px. 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-16] 브랜드 톤을 빨강에서 초록으로 바꾼다(사용자 결정, Figma "팔레트 밖 색"). 빨강 4색이 맡던 자리를 같은 역할끼리 옮겼다: `brand` `#ba181b` → `#15803d`, `accent` `#e5383b` → `#399b59`, `brand-hover` `#a4161a` → `#127136`. 2026-11-26의 "빨강 4"와 2026-11-30의 "초록은 첫 화면 렌즈 안에서만", "강조 낱말은 빨강"을 대체한다. `#399b59`를 brand로 쓰지 않은 것은 흰 글자와의 대비가 3.5라 버튼 글자 기준(4.5)에 못 미치기 때문이다. hover는 팔레트 밖 색에 맞는 값이 없어 Claude가 정했다(사용자 확인 전)
- [2026-12-16] Profile 핵심 역량 카드를 사용자가 Figma에 직접 그린 카드로 바꾼다(사용자 결정). 흰 면, 초록 점선 테두리, 번호 원, `<소제목 />`, 모서리 장식을 쓴다. 같은 날의 "교육·협업 경험 카드의 모양을 쓴다"와 "번호를 붙이지 않는다"를 대체한다. 설명의 줄바꿈(`\n`)은 화면에 그대로 보인다(`whitespace-pre-line`). 모서리 SVG는 내보낸 파일의 display-p3 색이 번호보다 진하게 보여 sRGB 값만 남겼다. 빌드 미리보기에서 잰 Profile 섹션 높이: 1440×900에서 900px(한 화면), 1309×655에서 764px, 1024×647에서 788px, 768 너비에서 1,048px, 390 너비에서 1,759px. 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-16] 핵심 역량 카드의 점선 테두리를 첫 화면 로고 원의 점선처럼 계속 흐르게 한다(사용자 결정). §1의 "계속 움직이는 것은 첫 화면의 네 가지만"에 하나를 더한다. CSS `border-dashed`는 점선을 움직일 수 없고 카드를 통째로 돌릴 수도 없어 SVG 선의 `stroke-dashoffset`을 옮긴다. 둘레를 `pathLength`로 1에 맞추고 점선 쌍의 수를 정수로 두어, 카드 크기가 달라도 시작점에서 점선이 끊기지 않는다. 점선 간격은 시안대로 선과 빈칸을 같은 길이로 맞췄다
- [2026-12-16] 핵심 역량 카드의 장식을 모서리 두 곳에서 위아래 테두리의 빗금 두 곳으로 바꾼다(사용자 결정, Figma "SSAFY 15기-2"). 같은 날의 "모서리 장식"을 대체한다. 점선이 흐르는 것과 나머지 모양은 그대로다. 빗금이 카드 밖으로 나와, 카드가 위아래로 쌓이는 너비에서는 세로 간격을 16px에서 32px로 넓혔다(Claude가 정함). 빌드 미리보기에서 잰 Profile 섹션 높이: 1440×900에서 900px(한 화면), 1309×655에서 764px, 1024×647에서 788px, 768 너비에서 1,067px, 390 너비에서 1,814px. 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-16] Profile에 처음 내려오면 이름이 닉네임으로 바뀌는 타이핑, 사원증, 소개 순서로 나타나는 도입을 둔다(사용자 요청과 순서). 값은 §5. 소개의 사진과 이름은 사원증 안으로 옮기고 이름 밑줄은 없앴다. 내용은 처음부터 HTML에 모두 있고 자바스크립트가 숨겼다가 보인다 — 검색 로봇과 자바스크립트가 꺼진 화면에서도 읽히게 하기 위해서다. 사원증의 모양(초록 줄, 집게), 글자 크기, 시간, 건너뛰는 조건은 Claude가 정했다. 빌드 미리보기에서 잰 Profile 섹션 높이: 1440×900에서 900px(한 화면), 1309×655에서 886px, 1024×647에서 910px, 768 너비에서 1,146px, 390 너비에서 1,987px. 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-16] Profile 도입을 고친다(사용자 결정): 닉네임 아래에 그 뜻을 보이고 학력 위로 옮긴다, 새로고침하면 다시 재생한다, 건너뛰기 버튼을 둔다. 버튼이 생겨 "화면 아무 곳이나 누르면 건너뛰기"는 없앴다 — 모바일에서 스크롤하려고 화면을 짚기만 해도 끝나 버린다. 새로고침 때 완성된 화면이 먼저 비치지 않도록 재생 전에는 CSS로 내용을 가린다. 자바스크립트가 꺼져 있으면 가리지 않고, 실행되지 않으면 5초 뒤에 보인다. 닉네임의 뜻이 늘어 Profile 섹션 높이는 768 너비에서 1,180px, 390 너비에서 2,079px가 됐고 나머지 세 너비는 그대로다
- [2026-12-16] 닉네임의 뜻은 Definition + zae에서 Dfizae로 줄어들고 크기는 다른 섹션의 h3와 같게 한다. 화면에 보이는 닉네임은 모두 첫 글자를 대문자로 쓴다(사용자 결정). Definition의 첫 글자도 대문자로 둔 것은 D가 그대로 남아 닉네임이 되게 하려는 것으로 Claude가 정했다
- [2026-12-16] 건너뛰기 버튼은 동그라미에 아이콘만 두고, hover하면 글자 "Skip"과 초록 네온 그림자가 서서히 나타난다(사용자 결정). §1의 네온 그림자 금지에 이 버튼만 예외로 둔다. 다른 버튼에는 쓰지 않는다
- [2026-12-16] 화면 아이콘은 `lucide-react`로 통일하고, 아이콘이 필요한 자리는 에이전트가 골라 채운다(사용자 결정) — 아이콘마다 SVG를 손으로 그리면 선 두께와 모양이 제각각이 된다. 로고와 Figma 장식은 예외다
-
- [2026-12-17] Skills 섹션을 타일 격자에서 Projects의 기술 칩으로 바꾼다(사용자 제안). 2026-12-13의 타일, 번호, All / Frontend / Backend / Tool 필터를 대체한다. 같은 기술이 두 섹션에서 같은 모양으로 보이고, 칩은 타일보다 작아 25개가 분류별로 한눈에 들어온다. 그래서 필터를 두지 않았다(Claude가 정함). Vercel 아이콘은 글자를 빼고 삼각형만 남겼고, Zustand는 로고가 글자뿐이라 Skills에서는 아이콘 없이 이름만 쓴다(Claude가 정함). 빌드 미리보기에서 잰 섹션 높이: 1440×900에서 900px, 1309×655에서 655px, 1024×647에서 667px로 세 크기 모두 제목부터 마지막 줄까지 한 화면에 보이고, 768 너비에서 1,103px, 390 너비에서 1,371px(아래 두 항목까지 넣고 잰 값). 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-17] Skills 제목 왼쪽에 예전 Lottie 아이콘(원 안의 공구 그림, 커밋 `d4e5a5c`의 `skills-icon.json`)을 다시 둔다(사용자 요청). 2026-12-13의 "섹션 제목 옆 Lottie 아이콘은 두지 않았다"를 대체한다. 크기와 간격은 Projects 제목의 아이콘과 같게 맞췄다
- [2026-12-17] Skills에 Next.js와 shadcn/ui를 더하고 Lenis를 뺀다(사용자 결정). 두 로고는 검정이라 칩 바탕은 `bg-ink/10`이고, 쓰는 곳이 없어진 `tech-lenis` 토큰은 지웠다. 스무스 스크롤은 그대로 lenis 패키지가 맡는다
- [2026-12-17] 모달, 드롭다운처럼 포커스와 키보드 조작이 까다로운 부품은 shadcn/ui에서 가져오고, 모양은 이 문서의 토큰으로 바꿔 쓴다(사용자 결정) — 접근성을 직접 구현하다 빠뜨리는 일을 줄이면서 색 체계는 하나로 둔다. 이미 있는 칩, 버튼, 카드는 그대로 쓴다. 쓸 부품이 생길 때 설치한다. 기준은 `.agents/rules/40` "shadcn/ui"
- [2026-12-17] shadcn/ui를 설치하고 모바일 메뉴를 Sheet로, 글 상세의 마크다운 복사 알림을 Sonner로 만든다(사용자 결정) — 전의 펼침 메뉴는 Esc나 바깥을 눌러 닫을 수 없었고 열린 채로 뒤 화면이 스크롤됐다. 색 변수 묶음은 넣지 않고 클래스를 이 문서의 토큰으로 바꿨다. 다크모드가 없어 `next-themes`는 넣지 않는다. 모바일 메뉴의 `z-30`은 헤더와 같은 값이고, 문서 끝에 그려져 헤더 위에 놓인다. 홈이 첫 로드에 받는 js·css는 gzip 202.6KB에서 218.6KB가 됐다(빌드 결과에서 계산). 클래스를 합치는 `cn`은 쓸 곳이 없어 뺐다
- [2026-12-17] 글쓰기 화면(`/write`)을 만든다(사용자 결정). 본인만 쓰는 화면이라 메뉴에 넣지 않고 검색에서 뺀다(`noindex`). 밝은 면의 입력칸, 선택 상자, 확인 창은 새 토큰 없이 기존 토큰으로 정했다(Claude가 정함)
- [2026-12-17] Lenis는 스크롤 잠금을 모르므로 화면을 덮는 부품(덮개와 판)에는 `data-lenis-prevent`를 둔다 — 없으면 메뉴가 열려 있어도 휠로 뒤 화면이 움직인다
- [2026-12-17] Zustand 칩에 곰 아이콘을 넣는다(사용자가 준 그림). 같은 날의 "Skills에서는 아이콘 없이 이름만 쓴다"를 대체한다. Projects의 글자 로고도 같은 그림으로 바꿨다. 바깥 흰 바탕을 지우고 72px WebP로 줄였다
- [2026-12-17] Profile 핵심 역량 넷을 "웹과 앱", "디자인 토큰", "서버 상태", "렌더링과 비동기"로 바꾼다(사용자가 쓴 문안 그대로). 2026-12-16의 항목(실기기 확인, 기준과 측정, 디자인 토큰, AI 도구와 기준)을 대체하고 형식과 배치는 그대로 둔다. 설명 길이가 비슷해져 네 카드의 글이 1440 너비에서 모두 4줄이다. 빌드 미리보기에서 같은 방법으로 잰 Profile 섹션 높이(바꾸기 전 → 뒤): 1440×900에서 900 → 900px, 1309×655에서 886 → 886px, 1024×647에서 929 → 953px, 768 너비에서 1,351 → 1,378px, 390 너비에서 2,251 → 2,330px. 다섯 너비 모두 가로로 넘치는 요소는 없다
- [2026-12-17] Profile을 노트북 브라우저의 한 화면에 맞춘다(사용자 요청: 맥북에서 세로가 잘린다). 14인치 맥북의 크롬 창은 높이가 720~780px인데 섹션의 최소 높이가 886px였다. lg 이상에서만 사원증의 사진(`h-44 w-40`), 소개와 역량 사이(`gap-8`), 소개 안 간격(`gap-4`, 문장 사이 `gap-1.5`), 위아래 여백(`lg:pt-8 lg:pb-24`)을 줄여 2026-12-13의 여백을 대체한다. 글자 크기는 그대로다. 화면이 더 높으면 가운데 정렬이 여백을 채운다. 빌드 미리보기에서 잰 섹션 높이: 1512×780, 1440×765, 1372×777, 1372×721에서 모두 창 높이와 같다(한 화면). 1309×655에서 886 → 721px, 1024×647에서 953 → 797px로 줄었지만 한 화면보다 길다
- [2026-12-18] Contact 폼의 전송 실패는 토스트가 아니라 버튼 위의 글로 알린다 — 토스트는 몇 초 뒤 사라져 놓칠 수 있고, 홈이 받는 파일도 커진다. 글쓰기 화면은 저장하지 않은 내용이 있을 때만 나가기 전에 확인 창을 띄운다(사용자 결정)
- [2026-12-18] 헤더 가운데의 메뉴를 없애고 홈 안 이동과 블로그를 나눈다(사용자 결정). 섹션 메뉴는 홈 오른쪽의 세로선으로 이은 구슬(섹션 비즈)로, 블로그는 헤더 오른쪽 버튼으로 여닫는 창으로 옮기고, 외부 링크는 로고 옆에 둔다 — 한 줄에 페이지 안 이동과 다른 페이지로 가는 링크가 섞여 있었다. 섹션 메뉴에 Skill을 더했다. 비즈 맨 위에는 첫 화면으로 가는 Hero를 두고, 지금 위치의 초록 원이 선을 타고 움직인다(사용자 요청). 인기 글은 조회수를 모으지 않아 대표 글로 대신한다. 2026-11-23의 "분류 링크는 섹션 메뉴 뒤 구분선 다음"과 2026-11-30의 헤더 구성을 대체한다. 지금 섹션의 이름을 늘 보이는 것에만 세 번째 너비 단계 `xl`(1280px)을 쓴다 — 1024px에서는 본문 오른쪽 여백이 40px이라 이름이 프로젝트 책과 핵심 역량을 가린다. 그 아래 너비에서는 구슬의 색과 크기로 알리고 이름은 hover와 포커스에서 보인다
- [2026-12-20] 글 목록을 큰 카드에서 선으로 나눈 행 목록으로 바꾸고 칸을 768px(`max-w-3xl`)로 좁힌다(사용자 결정, 너비도 사용자가 정함). 제목 아래에 전체와 분류로 가는 탭을 둔다 — 2026-12-12의 "분류 탭은 넣지 않았다"를 대체한다. 탭은 이미 있는 주소로 가는 링크라 주소가 늘지 않고 고른 분류가 주소에 남는다. 목록 화면의 제목은 "블로그" 하나로 두었다 — 분류 이름을 제목에 두면 바로 아래 고른 탭과 같은 말이 두 번 보인다(Claude가 정함, 사용자 확인 전). 글 목록 화면의 "홈으로" 링크는 뺐다 — 헤더의 로고가 같은 일을 한다. 글 상세에는 그대로 있다. 홈의 대표 글은 카드로 남겨 lg 이상에서 세 칸으로 놓고 최근 글은 같은 행 목록을 쓴다. 행과 글 카드의 hover는 제목만 `brand`로 바꾼다(Claude 제안)
- [2026-12-21] `theme-color`는 헤더와 같은 `night` 값으로 둔다. 색을 문자열로 쓰는 예외는 `src/constants/Theme.ts` 한 곳뿐이다(사용자 결정) — 값이 없으면 모바일에서 밝은 주소창 아래에 검은 헤더가 붙어 경계가 보인다. `<meta>`가 CSS 변수를 읽지 못해 토큰을 직접 쓸 수 없다

---
- [2026-12-22] 첫 화면(Title)에는 스크롤 등장 효과(`ScrollFadeIn`)를 걸지 않는다. 처음 받은 HTML에서 바로 보여야 한다 — 래퍼가 `opacity: 0`으로 내려와 스크립트가 돌 때까지 첫 화면 전체가 보이지 않았고, 가장 큰 요소(로고 원의 코드 화면)가 그려지는 시점이 스크립트와 글꼴 내려받기에 묶여 측정마다 크게 흔들렸다. 스크롤해야 보이는 섹션의 등장 효과는 그대로 둔다. 효과를 빼는 것은 Claude가 정했다(사용자 요청: 홈 LCP가 흔들리는 원인을 찾아 고치기, 사용자 확인 전)
- [2026-12-22] 글꼴은 굵기마다 사이트 문구의 글자만 담은 작은 파일을 먼저 쓰고, 문구 밖의 글자(글 본문 등)가 나올 때만 전체 파일을 받는다(`unicode-range`, 뒤에 선언한 작은 파일이 먼저 쓰인다). 선언(`src/styles/fonts.css`)과 작은 파일(`src/assets/fonts`)은 `scripts/build-fonts.cjs`가 만들고 손으로 고치지 않는다. 문구(`src/constants`)를 바꾸면 `pnpm run fonts:build`로 다시 만든다 — 글꼴 파일 하나에 한글 11,172자가 다 들어 있어 홈이 다섯 굵기로 약 803 KB를 받았는데, 화면 문구는 그중 수백 자만 쓴다. 굵기 수를 줄이는 일(§3.1의 빈칸)은 화면이 달라지는 결정이라 건드리지 않았다 (사용자 결정: 방법, `subset-font` 설치)

## 10. 미결 질문

- ~~`focus:shadow-outline` 무효 → 폼 포커스 표시 없음~~ — **닫힘 (`103f90b`)**: `focus-visible:ring-2 ring-brand`(버튼은 `ring-offset-2`)로 복구. 나머지 링크·버튼(Gnb · Quickmenu · ProjectCard 아이콘 링크)의 focus-visible은 §7에 빈칸으로 남아 있음 → §8 키보드 항목 정할 때 일괄.
- ~~`body { color: #fff }` 전역값~~ — **닫힘 (`dfeeac2`)**: `color: var(--color-ink)`로 전환. 흰색 상속에 기대는 텍스트가 없음을 Profile·Skills 전부 확인(ProfileBack은 ProfileCard 뒷면의 `text-ink`를 상속). 어두운 면은 명시적으로 `text-surface`.
- 섹션 `id`(profile / skill / project / contact)와 메뉴 라벨 단·복수 통일 여부 (§6)
- ~~모바일에서 Projects 섹션이 안 나타나는 이슈~~ — **닫힘 (2025-11-18 ~ 2026-08-21).** 원인은 `ScrollFadeIn`의 `useInView threshold 0.5`(뷰포트 2배 길이 섹션에서 영원히 불충족). `threshold 0.15` + `rootMargin`으로 수정(`19bf5d9`), 실제 폰에서 표시 확인. 규칙은 §9로 이관.
- `h-screen`/`min-h-screen`의 모바일 주소창 100vh 문제 → `100dvh` 전환 여부 (Title·Contact 2곳. ScrollPinAnimation과 Skills 섹션은 2026-12-01 지움). §4 레이아웃 토큰 정할 때 결정.
- `prefers-reduced-motion` 미대응 (§5). 등장 애니메이션을 래퍼 단위에서 카드 단위로 바꿀 때 같이.
- Tailwind v4 자동 소스 스캔이 `docs/*.md`·`README.md`의 클래스 문자열까지 읽어 `bg-slate-900/600`, `text-slate-100/300` 같은 **쓰이지 않는 유틸리티를 빌드 CSS에 생성**(2026-08-21 발견). 해롭진 않지만 "토큰 외 색 금지" 감사 때 노이즈 → `App.css`에 `@source not "../../docs"` 추가 검토. **선행 조건(Skills 배치 완료 + `src/**` raw 색 클래스 0)은 2026-08-25에 충족** — 이제 넣기만 하면 됨. 단 테스트 파일(`src/tests/**`)에도 클래스 문자열이 남아 있으므로 감사 스크립트를 만든다면 그쪽도 제외 대상.
- ~~`Skills/SkillCategory.tsx`의 탭이 `<li onClick>` — 키보드 포커스·엔터가 안 되고 role도 없음~~ — **닫힘 (2026-12-01)**: Skills 섹션을 Profile로 합치면서 탭을 없애고 모든 분류를 한꺼번에 보인다. 누르는 요소가 남지 않았다.
- ~~1024px 미만에는 위쪽 메뉴가 없다~~ — **닫힘 (2026-11-30)**: 헤더를 위에 고정하고 lg 미만에서는 메뉴 버튼으로 펼치는 메뉴를 뒀다 (§7 헤더).
- ~~Profile 핵심 역량의 항목 수, 번호 표기, 소제목 언어~~ — **닫힘 (2026-12-16)**: 넷을 가로 한 줄로(md는 두 칸씩), 번호를 붙이고 한글 소제목으로 쓴다 (§7 프로필 묶음, §9).
-
