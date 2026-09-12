-- =============================================================
-- Models System Migration
-- Run this in your Supabase SQL Editor
-- Safe to re-run: uses IF NOT EXISTS and DO blocks
-- =============================================================

-- ============================================
-- MODELS TABLE
-- ============================================
create table if not exists public.models (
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
alter table public.models
    drop constraint if exists models_name_not_empty;

alter table public.models
    add constraint models_name_not_empty
    check (char_length(trim(name)) > 0);

-- Indexes
create index if not exists models_slug_idx   on public.models (slug);
create index if not exists models_name_lower_idx on public.models (lower(name));

-- updated_at trigger (reuse existing helper)
drop trigger if exists models_updated_at on public.models;
create trigger models_updated_at
    before update on public.models
    for each row execute function public.handle_updated_at();

-- ============================================
-- RLS FOR MODELS
-- ============================================
alter table public.models enable row level security;

-- Drop policies if they already exist so the script is idempotent
drop policy if exists "Anyone can view models"           on public.models;
drop policy if exists "Admins can insert models"         on public.models;
drop policy if exists "Admins can update models"         on public.models;
drop policy if exists "Admins can delete models"         on public.models;

create policy "Anyone can view models"
    on public.models for select
    using (true);

create policy "Admins can insert models"
    on public.models for insert
    with check (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can update models"
    on public.models for update
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can delete models"
    on public.models for delete
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- ============================================
-- ADD model_id TO images TABLE
-- ============================================
do $$
begin
    if not exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'images'
          and column_name  = 'model_id'
    ) then
        alter table public.images
            add column model_id uuid references public.models(id)
            on delete set null;
    end if;
end;
$$;

-- Index on images.model_id for fast model page queries
create index if not exists images_model_id_idx on public.images (model_id);

-- ============================================
-- HELPER: count images per model
-- ============================================
create or replace function public.count_images_for_model(p_model_id uuid)
returns bigint
language sql
security definer
set search_path = public
as $$
    select count(*)
    from public.images
    where model_id = p_model_id
      and is_published = true;
$$;
