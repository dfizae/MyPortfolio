-- 글쓰기 화면이 지금 로그인한 사람이 주인인지 묻는 함수. 화면을 고르는 데만 쓰고, 실제 차단은 posts의 권한 규칙이 한다.
create function public.is_owner() returns boolean
language sql stable set search_path = ''
as $$ select private.is_owner() $$;

revoke all on function public.is_owner() from public, anon;
grant execute on function public.is_owner() to authenticated;
