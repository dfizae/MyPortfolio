-- Vercel은 배포를 만든 뒤에 답해서 5초로는 성공해도 시간 초과로 남았다(2026-12-17). 글 저장은 이 시간을 기다리지 않는다.
create or replace function private.redeploy_home() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  hook text;
begin
  select decrypted_secret into hook from vault.decrypted_secrets where name = 'home_deploy_hook';
  if hook is not null then
    perform net.http_post(url := hook, timeout_milliseconds := 30000);
  end if;
  return null;
end $$;
