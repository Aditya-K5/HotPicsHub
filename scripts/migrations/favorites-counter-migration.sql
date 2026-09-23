-- ============================================================================
-- FAVORITE COUNTER MIGRATION
-- Shows how many users favorited each image (Instagram-style like counter).
--
-- Run this once in the Supabase SQL Editor. It:
--   1. Adds a denormalized `favorites_count` column to `public.images`.
--   2. Backfills it from the existing `favorites` rows.
--   3. Installs a trigger so the count stays correct no matter how a
--      favorite row is added/removed (toggle RPC, direct insert/delete, etc.)
--      — the trigger is SECURITY DEFINER so regular users can update the
--      counter even though RLS prevents them from writing to `images`.
--   4. Adds `public.images` to the `supabase_realtime` publication so every
--      connected client receives UPDATE events with the new count in
--      real time (RLS still applies: only published images are broadcast).
-- ============================================================================

-- 1) Add the counter column
alter table public.images
  add column if not exists favorites_count integer not null default 0;

-- 2) Backfill from the favorites table (idempotent)
update public.images i
set favorites_count = coalesce(sub.cnt, 0)
from (
  select image_id, count(*)::int as cnt
  from public.favorites
  group by image_id
) sub
where sub.image_id = i.id
  and i.favorites_count <> coalesce(sub.cnt, 0);

-- 3) Trigger: keep favorites_count in sync on every insert/delete
create or replace function public.sync_favorites_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.images
  set favorites_count = (
    select count(*)::int
    from public.favorites
    where image_id = coalesce(new.image_id, old.image_id)
  )
  where id = coalesce(new.image_id, old.image_id);
  return null; -- AFTER trigger, return value ignored
end;
$$;

drop trigger if exists favorites_count_sync on public.favorites;
create trigger favorites_count_sync
  after insert or delete on public.favorites
  for each row
  execute function public.sync_favorites_count();

-- 4) Realtime: broadcast images UPDATE events (carries the new count)
do $$
begin
  alter publication supabase_realtime add table public.images;
exception
  when duplicate_object then null; -- table already in the publication
  when undefined_object then null; -- realtime publication not present (self-hosted)
end $$;
