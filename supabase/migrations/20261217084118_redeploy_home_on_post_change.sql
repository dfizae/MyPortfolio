-- 홈(/)은 빌드 때 미리 만들어 두므로, 홈에 보이는 글이 바뀌면 Vercel에 다시 배포해 달라고 요청한다.
create extension if not exists pg_net;

-- 요청할 주소는 비밀 보관함(vault)의 home_deploy_hook에 있다. 주소를 아는 사람은 누구나 배포를 일으킬 수 있어 여기에 적지 않는다.
-- 요청은 저장이 끝난 뒤 따로 나가므로(pg_net), 실패해도 글 저장은 막지 않는다.
create function private.redeploy_home() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  hook text;
begin
  select decrypted_secret into hook from vault.decrypted_secrets where name = 'home_deploy_hook';
  if hook is not null then
    perform net.http_post(url := hook, timeout_milliseconds := 5000);
  end if;
  return null;
end $$;

revoke all on function private.redeploy_home() from public;

-- 초안만 바뀌거나 본문만 고치면 홈은 그대로라 요청하지 않는다.
create trigger posts_redeploy_home_insert after insert on public.posts
for each row when (not new.draft) execute function private.redeploy_home();

create trigger posts_redeploy_home_delete after delete on public.posts
for each row when (not old.draft) execute function private.redeploy_home();

create trigger posts_redeploy_home_update after update on public.posts
for each row when (
  (not old.draft or not new.draft)
  and (old.draft, old.pinned, old.slug, old.title, old.date, old.category, old.summary)
    is distinct from (new.draft, new.pinned, new.slug, new.title, new.date, new.category, new.summary)
) execute function private.redeploy_home();
