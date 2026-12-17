-- 블로그 글 테이블과 권한 규칙.
-- 공개한 글은 누구나 읽고, 초안 읽기와 쓰기, 수정, 삭제는 사이트 주인만 할 수 있다.

-- API로 노출되지 않는 스키마. 주인이 누구인지는 여기에만 둔다.
create schema if not exists private;

-- 사이트 주인의 계정 id. 저장소가 공개라 값은 여기에 적지 않고, 첫 로그인 뒤 대시보드에서 한 줄 넣는다.
create table private.site_owner (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- 지금 로그인한 사람이 주인인지 본다. GitHub 계정만 있으면 누구나 로그인할 수 있어 로그인 여부만으로는 막지 못한다.
create function private.is_owner() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from private.site_owner where user_id = (select auth.uid())) $$;

revoke all on function private.is_owner() from public;
grant usage on schema private to authenticated;
grant execute on function private.is_owner() to authenticated;

-- 검증 기준은 src/utils/posts.server.ts의 md frontmatter와 같다.
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (btrim(title) <> ''),
  date date not null,
  category text not null check (category in ('study', 'retrospect', 'algorithm')),
  summary text not null check (btrim(summary) <> ''),
  body text not null default '',
  pinned boolean not null default false,
  draft boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create function private.touch_updated_at() returns trigger
language plpgsql set search_path = ''
as $$ begin new.updated_at = now(); return new; end $$;

create trigger posts_touch_updated_at before update on public.posts
for each row execute function private.touch_updated_at();

alter table public.posts enable row level security;

revoke all on public.posts from anon, authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;

create policy "공개한 글은 누구나 읽는다" on public.posts
  for select to anon, authenticated using (not draft);
create policy "주인은 초안도 읽는다" on public.posts
  for select to authenticated using ((select private.is_owner()));
create policy "주인만 쓴다" on public.posts
  for insert to authenticated with check ((select private.is_owner()));
create policy "주인만 고친다" on public.posts
  for update to authenticated using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "주인만 지운다" on public.posts
  for delete to authenticated using ((select private.is_owner()));
