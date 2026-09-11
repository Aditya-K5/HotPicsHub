-- ============================================================
-- PRODUCTION SEARCH INDEXES MIGRATION
-- Run once in your Supabase SQL Editor (Dashboard → SQL Editor → New query → Run)
-- This file is idempotent — safe to run multiple times.
--
-- These indexes dramatically speed up ILIKE '%term%' substring searches
-- on large image libraries using PostgreSQL's pg_trgm (trigram) extension.
-- pg_trgm is enabled by default on all Supabase projects.
-- ============================================================

-- 1. Enable pg_trgm extension (no-op if already enabled)
create extension if not exists pg_trgm;

-- 2. GIN trigram index on image titles
--    Speeds up:  WHERE title ILIKE '%pink hair%'
create index if not exists images_title_trgm_idx
    on public.images using gin (title gin_trgm_ops);

-- 3. GIN trigram index on image descriptions
--    Speeds up:  WHERE description ILIKE '%curvy%'
create index if not exists images_description_trgm_idx
    on public.images using gin (description gin_trgm_ops);

-- 4. GIN trigram index on tag names
--    Speeds up:  WHERE name ILIKE '%gal gadot%'  in the tags table
create index if not exists tags_name_trgm_idx
    on public.tags using gin (name gin_trgm_ops);

-- 5. Ensure the existing btree indexes are present (from supabase-schema.sql)
--    These cover equality checks and ordered scans.
create index if not exists images_title_lower_idx
    on public.images (lower(title));
create index if not exists images_description_lower_idx
    on public.images (lower(description));
create index if not exists tags_name_lower_idx
    on public.tags (lower(name));
create index if not exists image_tags_tag_id_idx
    on public.image_tags (tag_id);

-- ============================================================
-- OPTIONAL: PostgreSQL full-text search vectors
-- (Only needed for very large libraries >100k rows.
--  The pg_trgm GIN indexes above are sufficient for most deployments.)
--
-- create index if not exists images_title_fts_idx
--     on public.images using gin (to_tsvector('english', coalesce(title, '')));
-- create index if not exists images_description_fts_idx
--     on public.images using gin (to_tsvector('english', coalesce(description, '')));
-- ============================================================
