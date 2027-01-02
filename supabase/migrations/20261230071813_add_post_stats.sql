-- 글의 조회수와 좋아요 수. 글마다 숫자 두 개만 두고 누가 봤는지, 누가 눌렀는지는 저장하지 않는다.
-- 글 상세 화면이 브라우저에서 아래 함수를 불러 읽고 올린다(글 상세의 응답은 CDN에 저장돼 서버에서는 셀 수 없다).
create table public.post_stats (
  post_id uuid primary key references public.posts (id) on delete cascade,
  views bigint not null default 0 check (views >= 0),
  likes bigint not null default 0 check (likes >= 0)
);

-- 권한 규칙을 하나도 두지 않아 표를 직접 읽거나 고칠 수 없다. 아래 함수로만 읽고 올린다.
alter table public.post_stats enable row level security;
revoke all on public.post_stats from anon, authenticated;

-- 공개한 글의 숫자를 읽는다. 없는 글과 초안은 줄을 돌려주지 않는다.
create function public.get_post_stats(post_slug text) returns table (views bigint, likes bigint)
language sql stable security definer set search_path = ''
as $$
  select coalesce(s.views, 0), coalesce(s.likes, 0)
  from public.posts p
  left join public.post_stats s on s.post_id = p.id
  where p.slug = post_slug and not p.draft
$$;

-- 공개한 글의 조회수를 1 올리고 올린 뒤의 숫자를 돌려준다.
create function public.record_post_view(post_slug text) returns table (views bigint, likes bigint)
language sql volatile security definer set search_path = ''
as $$
  insert into public.post_stats as s (post_id, views)
  select p.id, 1 from public.posts p where p.slug = post_slug and not p.draft
  on conflict (post_id) do update set views = s.views + 1
  returning s.views, s.likes
$$;

-- 공개한 글의 좋아요를 1 올리거나(liked: true) 1 내리고(false) 바꾼 뒤의 숫자를 돌려준다. 0 아래로는 내려가지 않는다.
create function public.like_post(post_slug text, liked boolean) returns table (views bigint, likes bigint)
language sql volatile security definer set search_path = ''
as $$
  insert into public.post_stats as s (post_id, likes)
  select p.id, case when liked then 1 else 0 end from public.posts p where p.slug = post_slug and not p.draft
  on conflict (post_id) do update set likes = greatest(s.likes + case when liked then 1 else -1 end, 0)
  returning s.views, s.likes
$$;

-- 로그인하지 않은 방문자도 부른다.
revoke all on function public.get_post_stats(text) from public;
revoke all on function public.record_post_view(text) from public;
revoke all on function public.like_post(text, boolean) from public;
grant execute on function public.get_post_stats(text) to anon, authenticated;
grant execute on function public.record_post_view(text) to anon, authenticated;
grant execute on function public.like_post(text, boolean) to anon, authenticated;
