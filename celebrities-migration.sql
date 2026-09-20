-- =============================================================
-- Celebrities System Migration
-- Safe to re-run: uses IF NOT EXISTS and DO blocks
-- =============================================================

-- ============================================
-- CELEBRITIES TABLE
-- ============================================
create table if not exists public.celebrities (
    id              uuid primary key default uuid_generate_v4(),
    name            text not null,
    slug            text not null unique,
    thumbnail_url   text,
    thumbnail_public_id text,
    description     text,
    created_at      timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at      timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Constraints
alter table public.celebrities
    drop constraint if exists celebrities_name_not_empty;

alter table public.celebrities
    add constraint celebrities_name_not_empty
    check (char_length(trim(name)) > 0);

-- Indexes
create index if not exists celebrities_slug_idx   on public.celebrities (slug);
create index if not exists celebrities_name_lower_idx on public.celebrities (lower(name));

-- updated_at trigger (reuse existing helper public.handle_updated_at())
drop trigger if exists celebrities_updated_at on public.celebrities;
create trigger celebrities_updated_at
    before update on public.celebrities
    for each row execute function public.handle_updated_at();

-- ============================================
-- RLS FOR CELEBRITIES
-- ============================================
alter table public.celebrities enable row level security;

-- Drop policies if they already exist so the script is idempotent
drop policy if exists "Anyone can view celebrities"           on public.celebrities;
drop policy if exists "Admins can insert celebrities"         on public.celebrities;
drop policy if exists "Admins can update celebrities"         on public.celebrities;
drop policy if exists "Admins can delete celebrities"         on public.celebrities;

create policy "Anyone can view celebrities"
    on public.celebrities for select
    using (true);

create policy "Admins can insert celebrities"
    on public.celebrities for insert
    with check (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can update celebrities"
    on public.celebrities for update
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can delete celebrities"
    on public.celebrities for delete
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- ============================================
-- ADD celebrity_id TO images TABLE
-- ============================================
do $$
begin
    if not exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'images'
          and column_name  = 'celebrity_id'
    ) then
        alter table public.images
            add column celebrity_id uuid references public.celebrities(id)
            on delete set null;
    end if;
end;
$$;

-- Index on images.celebrity_id for fast celebrity page queries
create index if not exists images_celebrity_id_idx on public.images (celebrity_id);

-- ============================================
-- HELPER: count images per celebrity
-- ============================================
create or replace function public.count_images_for_celebrity(p_celebrity_id uuid)
returns bigint
language sql
security definer
set search_path = public
as $$
    select count(*)
    from public.images
    where celebrity_id = p_celebrity_id
      and is_published = true;
$$;
