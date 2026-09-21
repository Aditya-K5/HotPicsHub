-- Migration: Add Creators Table and Creator Image Foreign Key

-- 1. Create creators table
create table if not exists public.creators (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  thumbnail_url text,
  thumbnail_public_id text,
  description text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. Indexes for creators
create index if not exists idx_creators_slug on public.creators(slug);
create index if not exists idx_creators_name on public.creators(name);

-- 3. Add creator_id foreign key column to images table
alter table public.images
  add column if not exists creator_id uuid references public.creators(id) on delete set null;

create index if not exists idx_images_creator_id on public.images(creator_id);

-- 4. Enable RLS on creators table
alter table public.creators enable row level security;

-- 5. RLS Policies: Public read access, Admin write access
drop policy if exists "Creators are viewable by everyone" on public.creators;
create policy "Creators are viewable by everyone"
  on public.creators
  for select
  using (true);

drop policy if exists "Admins can insert creators" on public.creators;
create policy "Admins can insert creators"
  on public.creators
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

drop policy if exists "Admins can update creators" on public.creators;
create policy "Admins can update creators"
  on public.creators
  for update
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

drop policy if exists "Admins can delete creators" on public.creators;
create policy "Admins can delete creators"
  on public.creators
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- 6. Trigger for updated_at
create or replace function public.handle_updated_at_creators()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_creators_updated_at on public.creators;
create trigger set_creators_updated_at
  before update on public.creators
  for each row
  execute function public.handle_updated_at_creators();

-- 7. Helper function to count published images for a creator
create or replace function public.count_images_for_creator(p_creator_id uuid)
returns integer as $$
  select count(*)::integer
  from public.images
  where creator_id = p_creator_id
  and is_published = true;
$$ language sql stable security definer;
