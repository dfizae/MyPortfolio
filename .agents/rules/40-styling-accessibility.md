---
paths:
  - "src/App.tsx"
  - "src/pages/**"
  - "src/components/**"
  - "src/styles/**"
---

# 스타일, 모션, 접근성

## 토큰과 값

- 값과 의도의 단일 소스는 `docs/DESIGN.md`다. 이 규칙에는 값을 적지 않는다. UI를 만들거나 고치기 전에 DESIGN.md에서 해당 절(§2 색, §3 글자, §4 간격, §5 모션, §7 컴포넌트, §9 쌓인 규칙)을 읽는다.
- 금지 대상과 값을 더하는 순서는 `CLAUDE.md` "디자인 규칙"을 따른다. DESIGN.md의 `___` 빈칸이 필요하면 채우지 말고 묻는다.
- `pnpm run tokens:check`가 Tailwind 기본 팔레트, white·black 색 유틸리티, 대괄호 임의 값 안의 색(hex, `rgb()` 등)과 단위가 붙은 수(px, rem, %, vh, ms 등), 문자열로 쓴 색, 인라인 `style={{ }}`의 고정 크기를 잡는다. 편집 직후 훅이 같은 검사를 그 파일에 돌린다.
- `scripts/token-allowlist.json`은 하네스를 들일 때 이미 있던 예외와, 토큰을 쓸 수 없는 자리라 사용자가 확인한 예외(`theme-color` 값, `src/constants/Theme.ts`)만 이유와 함께 담는다. 새 위반을 목록에 넣어 통과시키지 않는다. 예외가 필요해 보이면 넣지 말고 묻는다.
- `pnpm run design:check`는 빌드된 페이지(`pnpm run build` 뒤)에서 겹친 카드, 좁은 패딩, 낮은 대비 같은 디자인 안티패턴을 찾는다. `scripts/design-baseline.json`은 검사기를 들일 때 이미 나오던 발견만 담는다. 새 발견을 목록에 넣어 통과시키지 않는다. DESIGN.md에 이유와 함께 정한 것과 부딪히는 발견, 검사기가 잘못 짚는 유형(`docs/harness.md` "자동 검사"의 디자인 검사 항목: `py-*` 여백, `mix-blend-difference` 글자, 압축된 js·css)에 해당하는 발견은 고치지 말고 근거와 함께 보고한다. 사용자가 확인하면 원인을 적어 기준 목록에 넣는다.
- `@theme`을 바꾸려면 DESIGN.md에 같은 이름과 값을 먼저 적는다. `tokens:check`가 두 파일이 맞는지 본다.
- 인라인 `style`은 측정값, 애니메이션 값처럼 클래스로 나타낼 수 없는 동적 값에만 쓴다.
- 반응형은 `md:` `lg:` 두 단계만 쓴다(DESIGN.md §4).
- 같은 클래스 조합이 반복된다는 이유만으로 컴포넌트를 뽑지 않는다. 의미 있는 UI 단위일 때만 뽑는다.

## 모션

- 등장 효과는 `src/components/common/`의 `ScrollFadeIn`, `AnimatedLetters`를 다시 쓴다. 뷰포트보다 긴 영역은 래퍼가 아니라 카드나 항목 단위로 건다(DESIGN.md §9 2026-08-21).
- DESIGN.md §1의 금지 목록(무한 반복 장식, 글로우·그라데이션 강조, 섹션마다 다른 등장 방향)을 따른다.
- 모션 값은 §5에 있는 것만 쓴다. `prefers-reduced-motion` 대응 방식은 §5·§10에 미결로 남아 있으니 필요하면 정하지 말고 묻는다.

## 아이콘

- 새 화면 아이콘은 `lucide-react`에서 가져온다. 만들거나 고치는 요소에 아이콘이 필요하면 뜻이 맞는 것을 직접 골라 넣고, 무엇을 골랐는지 보고에 적는다. 묻지 않아도 된다.
- 필요한 자리는 동작 버튼, 메뉴와 화살표, 상태 표시처럼 뜻을 빨리 알리는 곳이다. 장식으로 늘리거나, 요청받지 않은 기존 화면에 새로 붙이지 않는다.
- `import { SkipForward } from "lucide-react"`처럼 쓰는 것만 이름으로 가져온다. 이름으로 아이콘을 찾는 `lucide-react/dynamic`이나 `icons` 전체 가져오기는 쓰지 않는다. 받는 파일이 커진다.
- 크기는 `size-*`, 색은 글자색(`currentColor`)을 따른다. `size`, `color` 속성에 값을 직접 넣지 않는다. 크기 기준은 DESIGN.md §7 아이콘 행.
- 글자와 함께 쓰는 아이콘은 `aria-hidden="true"`, 아이콘만 있는 버튼은 버튼에 `aria-label`(문구는 `Text.ts`)을 둔다.
- 예외: 회사와 기술 로고(GitHub, velog, 기술 칩)는 `public/images/icons/`의 파일을, 사용자가 Figma에 그린 장식은 그 SVG를 쓴다. 손으로 그린 기존 `<svg>` 아이콘은 그 파일을 고칠 때만 바꾼다.

## shadcn/ui

- 모달, 드롭다운, 선택 상자, 콤보박스, 토스트처럼 포커스 이동과 키보드 조작을 직접 만들기 까다로운 부품이 필요하면 shadcn/ui에서 맞는 것을 골라 쓰고, 무엇을 골랐는지 보고에 적는다.
- 칩, 버튼, 카드, 입력칸처럼 DESIGN.md §7에 이미 있는 요소는 기존 것을 쓴다. shadcn/ui 것으로 바꾸지 않는다.
- 설치돼 있다(`components.json`, 2026-12-17). 부품은 `src/components/ui/`에 두고 지금은 `sheet`(여닫는 창), `sonner`(토스트), `select`(선택 상자), `alert-dialog`(확인 창)가 있다. 더할 때는 `pnpm dlx shadcn@latest add <이름> --dry-run`으로 바뀔 파일과 패키지를 먼저 본다. 이미 있는 패키지로 되는 부품은 묻지 않고 더하고, 새 패키지가 들어오면 먼저 묻는다(규칙 60).
- 사용법은 기억에 기대지 말고 공식 문서(https://ui.shadcn.com/docs/components)를 확인한다. 다크모드가 없으니 `next-themes`가 따라 들어오면 지운다.
- 가져온 파일에서 쓰지 않는 하위 부품은 지운다. 클래스를 밖에서 덮어쓸 일이 없으면 `cn`도 뺀다(모든 페이지가 받는 파일이 gzip 12KB 커진다, 2026-12-17 측정). 화면을 덮는 부품에는 `data-lenis-prevent`를 둔다(DESIGN.md §9 2026-12-17).
- 가져온 코드는 이 프로젝트의 코드로 본다. 색, 모서리, 그림자, 모션 클래스(`bg-primary`, `text-muted-foreground` 등)를 `@theme` 토큰으로 바꾸고, `dark:`와 `md:` `lg:` 밖의 반응형 클래스는 지운다. shadcn/ui의 색 변수 묶음을 `App.css`에 남기지 않는다. 설치 명령이 `App.css`를 고치면 diff를 보고 되돌린다.
- 새로 들인 부품은 DESIGN.md §7에 행을 더하고 `pnpm run tokens:check`를 통과시킨다. 문구는 `Text.ts`에 둔다.

## 마크업과 접근성

- 누르는 요소는 동작이면 `<button>`, 이동이면 `<a>`나 `Link`·`NavLink`로 만든다. `<li>`나 `<div>`에 `onClick`만 붙이지 않는다(키보드로 닿지 않고 무엇을 하는 요소인지도 읽히지 않는다).
- 링크와 버튼에는 키보드 포커스 표시를 둔다. §7에 있는 포커스 패턴을 쓰고, 빈칸인 컴포넌트는 묻는다.
- 새 탭으로 여는 외부 링크에는 `rel="noopener noreferrer"`를 붙인다. 값이 있는 링크만 그린다(빈 `href` 금지, DESIGN.md §9 2026-10-12).
- 아이콘만 있는 링크와 버튼은 이미지 `alt`나 `aria-label`로 목적을 알린다. 장식용 이미지는 `alt=""`로 둔다.
- 현재 페이지 링크에는 `aria-current`가 붙어야 한다(`NavLink`가 붙인다).
- 화면의 틀에는 `<main id={MAIN_ID} tabIndex={-1}>`을 하나 둔다(`src/constants/Anchor.ts`, 예: `src/pages/blog/BlogLayout.tsx`). 본문으로 건너뛰는 링크(`SkipLink`)가 그 자리로 포커스를 보낸다. `BlogLayout`을 쓰는 화면은 따로 둘 필요가 없다.
- 성공과 오류를 색만으로 알리지 않고 문구를 함께 둔다.
- 새 색 조합은 대비를 먼저 계산한다(DESIGN.md §8).
- 화면을 만들거나 고친 뒤의 마무리 점검은 `web-design-guidelines` 스킬로 한다.
