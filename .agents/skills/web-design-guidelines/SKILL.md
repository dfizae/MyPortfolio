---
name: web-design-guidelines
description: UI 코드를 Vercel Web Interface Guidelines(접근성, 포커스, 폼, 모션, 이미지, 성능, 상호작용)에 비춰 점검하고 파일과 줄 번호로 보고한다. "UI 점검해줘", "접근성 확인해줘", "배포 전에 화면 리뷰해줘" 같은 요청과, 화면을 만들거나 고친 뒤의 마무리 점검에 사용한다. 규칙 원문은 스킬 폴더에 고정해 두었고, 이 프로젝트에서 건너뛰는 항목과 DESIGN.md와 겹칠 때의 처리를 정한다.
metadata:
  author: vercel-labs (규칙 원문) + project (적용 지침)
  version: "1.0.0"
---

# web-design-guidelines

Vercel의 Web Interface Guidelines로 UI 코드를 점검한다. 값과 의도는 `docs/DESIGN.md`가 정한다. 이 스킬은 그 값으로 만든 화면이 접근성과 상호작용의 기본을 지키는지만 본다.

- 규칙 원문: `.agents/skills/web-design-guidelines/references/command.md` (영문, 고치지 않는다)
- 함께 적용하는 규칙: `.agents/rules/40-styling-accessibility.md`

## 순서

1. 규칙 원문을 읽는다. 네트워크에서 규칙을 다시 받지 않는다.
2. 점검할 파일을 읽는다. 대상을 받지 못했으면 이번 작업에서 바꾼 UI 파일(`git diff --name-only` 결과 중 `src/pages/`, `src/components/`, `src/styles/` 아래와 `src/root.tsx`)을 본다. 바꾼 파일도 없으면 어느 파일을 볼지 묻는다.
3. 아래 "이 프로젝트에서의 적용"에 따라 건너뛸 항목을 빼고 점검한다.
4. "보고 형식"대로 보고한다.

## 이 프로젝트에서의 적용

| 원문 영역 | 처리 |
| --- | --- |
| Accessibility, Focus States, Forms, Animation, Content Handling, Images, Navigation & State, Touch & Interaction, Safe Areas & Layout, Hydration Safety, Hover & Interactive States, Anti-patterns | 그대로 적용한다 |
| Performance | 적용한다. 긴 목록 가상화는 50개가 넘는 목록이 실제로 있을 때만 본다 |
| Typography | `text-wrap`, `tabular-nums` 항목은 적용한다. 문장 부호 항목(말줄임표, 둥근 따옴표, 줄바꿈 없는 공백)은 위반으로 세지 않고 "참고"로만 적는다. DESIGN.md §6에 아직 정한 규칙이 없다 |
| Content & Copy | 건너뛴다. 영어 문구 기준(Title Case, 2인칭)이다. 문구는 DESIGN.md §6과 `src/constants/Text.ts`가 정한다 |
| Dark Mode & Theming | `color-scheme` 항목은 건너뛴다(다크모드를 지원하지 않는다, DESIGN.md §2.3). `theme-color`와 `<select>` 항목만 본다 |
| Locale & i18n | 언어 감지 항목은 건너뛴다(한국어 한 가지). 날짜와 숫자 형식 항목만 본다 |

원문이 가정하는 도구는 이 프로젝트의 것으로 바꿔 읽는다.

- `<Link>`는 React Router의 `Link`, `NavLink`다.
- 이미지의 `priority`는 `fetchpriority="high"`로 읽는다. Next.js Image 컴포넌트가 없다.
- `nuqs`는 React Router의 주소 상태(검색 파라미터)로 읽는다. 상태 분류는 `.agents/rules/10-react-state.md`를 따른다.
- 원문이 이름을 든 라이브러리(`virtua` 등)를 새로 들이자고 권하지 않는다. 필요하면 `.agents/rules/60-dependencies-tests.md`대로 먼저 묻는다.

DESIGN.md와 겹칠 때는 이렇게 한다.

- 값은 DESIGN.md가 우선한다. 지침이 요구하는 것이 DESIGN.md의 빈칸(`___`)이나 §10 미결 질문(포커스 표시, `prefers-reduced-motion` 등)에 걸리면 위반으로 적되, 값을 정해서 고치지 않고 "결정 필요"로 분류한다.
- DESIGN.md §9에 이유와 함께 정해 둔 것(예: 프로젝트 책에서 넘길 수 없는 쪽 버튼을 없애지 않고 흐리게 둔다)은 위반으로 적지 않는다.

## 고칠 범위

- "점검해줘"로 받은 요청은 보고만 한다.
- 화면 작업의 마무리 점검으로 쓸 때는 이번에 바꾼 파일에서 나온 위반 중 값을 정할 필요가 없는 것(빠진 `aria-label`, `alt`, `rel`, `<div onClick>` 등)만 고친다. 나머지는 보고한다.

## 보고 형식

원문의 형식을 따른다. 파일별로 묶고 `파일:줄 - 내용`으로 짧게 쓴다. 문제가 없는 파일은 `✓ pass`로 적는다. 끝에 아래 세 묶음을 붙인다.

- 결정 필요: DESIGN.md의 빈칸이나 §10에 걸려 고치지 않은 항목과 걸린 절
- 참고: 위반으로 세지 않은 문장 부호 항목
- 건너뛴 영역: 위 표에서 건너뛴 영역 이름

## 원문 갱신

- 출처: https://github.com/vercel-labs/web-interface-guidelines 의 `command.md`, 커밋 `4ecfb9fb8d1d3b7009674869b3aaee2f904042e1`(2026-10-05), MIT 라이선스(`.agents/skills/web-design-guidelines/references/LICENSE`)
- SHA-256: `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`
- 갱신할 때는 새 커밋의 `command.md`를 받아 바뀐 내용을 읽은 뒤 교체한다. 위 표가 여전히 맞는지 확인하고, 이 절과 `skills-lock.json`의 커밋과 해시를 함께 고친다.
- 원문 파일은 고치지 않는다. 프로젝트에 맞춘 내용은 이 파일에만 쓴다.
