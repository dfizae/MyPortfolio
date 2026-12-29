-- 초안은 제목과 요약을 비운 채 저장할 수 있게 한다. 공개하는 글은 전과 같이 둘 다 있어야 한다.
-- 본문을 쓰다가 제목과 요약을 정하기 전에 /write에서 임시저장하려는 것이다. 초안은 주인만 읽는다(권한 규칙은 그대로다).
alter table public.posts
  drop constraint posts_title_check,
  drop constraint posts_summary_check;
alter table public.posts
  add constraint posts_title_check check (draft or btrim(title) <> ''),
  add constraint posts_summary_check check (draft or btrim(summary) <> '');
