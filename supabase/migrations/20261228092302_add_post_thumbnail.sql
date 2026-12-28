-- 글 목록의 썸네일. 그림은 Storage의 공개 버킷에 올리고 posts에는 파일 이름만 적는다(주소는 src/constants/Posts.ts가 만든다).
-- 파일 이름은 /write가 정한다: 겹치지 않는 이름에 확장자 webp나 jpg.
alter table public.posts
  add column thumbnail text check (thumbnail ~ '^[a-z0-9][a-z0-9-]*\.(webp|jpg)$');

-- 누구나 주소로 그림을 받는다(공개 버킷). 한 장은 1 MB까지이고 /write가 올리기 전에 줄인다.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('post-images', 'post-images', true, 1048576, array['image/webp', 'image/jpeg']);

-- 올리기와 지우기는 주인만 한다. 지우려면 목록을 읽을 수 있어야 해서 읽기도 주인에게만 준다(주소로 받는 것은 이 규칙을 거치지 않는다).
create policy "주인만 글 이미지를 올린다" on storage.objects
  for insert to authenticated with check (bucket_id = 'post-images' and (select private.is_owner()));
create policy "주인만 글 이미지 목록을 본다" on storage.objects
  for select to authenticated using (bucket_id = 'post-images' and (select private.is_owner()));
create policy "주인만 글 이미지를 지운다" on storage.objects
  for delete to authenticated using (bucket_id = 'post-images' and (select private.is_owner()));

-- 홈의 최근 글에 썸네일이 보이므로 썸네일이 바뀔 때도 홈을 다시 배포한다.
drop trigger posts_redeploy_home_update on public.posts;
create trigger posts_redeploy_home_update after update on public.posts
for each row when (
  (not old.draft or not new.draft)
  and (old.draft, old.pinned, old.slug, old.title, old.date, old.category, old.summary, old.thumbnail)
    is distinct from (new.draft, new.pinned, new.slug, new.title, new.date, new.category, new.summary, new.thumbnail)
) execute function private.redeploy_home();
