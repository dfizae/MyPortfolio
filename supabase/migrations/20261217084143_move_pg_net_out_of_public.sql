-- 확장을 API로 노출되는 public 스키마 밖에 둔다(Supabase 보안 검사 0014).
drop extension pg_net;
create extension pg_net with schema extensions;
