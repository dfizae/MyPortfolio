---
name: post-check
description: 사용자가 /write에서 쓴 블로그 글(Supabase posts)을 공개하기 전에 점검한다. 주소, 제목과 요약, 제목 단계, 이미지·링크, 공개 사이트 개인정보, 공개한 뒤의 응답 HTML을 확인하고 결과만 보고한다. "글 점검해줘", "이 글 올려도 돼?", 초안을 공개로 바꾸기 전에 사용한다.
metadata:
  author: project
  version: "1.0.0"
---

# post-check

글 본문은 사용자가 쓴다. 이 스킬은 **점검만 하고 본문을 고치지 않는다.** 찾은 문제는 위치와 이유를 보고하고, 사용자가 고쳐 달라고 한 부분만 고친다.

세부 규칙은 `.agents/rules/20-routing-content.md`, 형식의 기준은 `src/utils/postForm.ts`와 `supabase/migrations/`다.

초안은 방문자 권한으로 읽을 수 없다. Supabase 커넥터가 있으면 `select`로만 읽고, 없으면 사용자에게 글을 붙여 달라고 한다. 이 스킬에서 글을 고치거나 공개로 바꾸지 않는다.

## 점검 항목

1. **주소(slug)**: 영문 소문자, 숫자, 하이픈만. 글 내용을 알 수 있는 이름이다. 공개한 뒤에 바꾸면 예전 링크가 404가 된다.
2. **제목, 요약, 날짜, 분류**
   - `summary`는 목록 카드와 링크 미리보기(description, og:description)에 그대로 쓰이므로 한두 문장으로 끝난다.
   - `pinned`가 켜져 있으면 홈 대표 글 후보다(최근 날짜 순 상한은 `PINNED_POST_COUNT`).
3. **제목 단계**: 글 제목이 h1로 그려지므로 본문 제목은 `##`(h2)부터 쓴다. 글 본문 스타일은 h2, h3까지 정해져 있다(DESIGN.md §3.3).
4. **이미지와 링크**
   - 이미지 경로가 `public/` 아래에 실제로 있고, 대체 텍스트가 있다.
   - 외부 링크는 주소 형식만 확인한다. 열어서 확인하지 못했으면 `TBD`로 적는다.
5. **공개 사이트 개인정보**: 생년월일, 거주지, 가리지 않은 연락처 번호가 없다(DESIGN.md §9 2026-10-12). 토큰, 키, 내부 주소가 코드 블록에 남아 있지 않다.
6. **응답 HTML** — 공개한 글만 확인한다. 초안은 404가 정상이다. 저장한 뒤 1분쯤 지나서 본다.

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://pf-flax-mu.vercel.app/posts/<주소>
curl -s https://pf-flax-mu.vercel.app/posts/<주소> | grep -o '<title>[^<]*</title>'
curl -s https://pf-flax-mu.vercel.app/posts/<주소> | grep -o '<meta name="description" content="[^"]*"'
```

   - `<title>`이 `<글 제목> | <이름>`, description이 요약과 같다.
7. **메뉴 변화**: 이 글로 분류의 글 수가 `minPostsForNav`에 닿으면 여닫는 창에 그 분류가 새로 보인다. 그 사실을 알린다.

## 보고 형식

| 항목 | 결과 | 위치·내용 |
| --- | --- | --- |
| 주소 | 통과 / 문제 / TBD | |
| 제목·요약 | | |
| 제목 단계 | | |
| 이미지·링크 | | |
| 개인정보 | | |
| 응답 HTML | | |
| 메뉴 변화 | | |

- 맞춤법이나 문장 다듬기는 요청받았을 때만 제안으로 따로 적는다. 본문에 직접 반영하지 않는다.
