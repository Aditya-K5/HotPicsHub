-- ============================================================
-- SEARCH TAGS MIGRATION
-- Run once in your Supabase SQL Editor to normalize existing
-- tags for the hidden search-tag system and add search indexes.
-- ============================================================

-- 1. Merge duplicate tags that normalize to the same canonical form
--    (case-insensitive, trimmed, single-spaced). The oldest tag is kept and
--    all image associations are re-pointed to it.
create temp table dups_temp as
with normalized as (
    select
        id,
        created_at,
        regexp_replace(
            regexp_replace(
                lower(trim(regexp_replace(name, '\s+', ' ', 'g'))),
                '[^a-z0-9]+', '-', 'g'
            ),
            '^-+|-+$', '', 'g'
        ) as new_slug
    from public.tags
),
ranked as (
    select
        id,
        new_slug,
        row_number() over (partition by new_slug order by created_at, id) as rn,
        first_value(id) over (partition by new_slug order by created_at, id) as keep_id
    from normalized
),
dups as (
    select id, keep_id from ranked where rn > 1
)
select id, keep_id from dups;

-- Move duplicate associations onto the kept tag (skip pairs that already exist)
insert into public.image_tags (image_id, tag_id)
select it.image_id, d.keep_id
from public.image_tags it
join dups_temp d on d.id = it.tag_id
on conflict do nothing;

-- Remove the now-merged duplicate associations and tags
delete from public.image_tags
where tag_id in (select id from dups_temp);

delete from public.tags
where id in (select id from dups_temp);

drop table dups_temp;

-- Drop empty tags (names with no letters/numbers after normalization)
delete from public.tags
where trim(regexp_replace(name, '[^a-z0-9]', '', 'gi')) = '';

-- 2. Normalize remaining tag names and slugs:
--    lowercase, trimmed, internal whitespace collapsed to one space
update public.tags
set
    name = lower(trim(regexp_replace(name, '\s+', ' ', 'g'))),
    slug = regexp_replace(
        regexp_replace(
            lower(trim(regexp_replace(name, '\s+', ' ', 'g'))),
            '[^a-z0-9]+', '-', 'g'
        ),
        '^-+|-+$', '', 'g'
    );

-- 3. Search performance indexes
create index if not exists image_tags_tag_id_idx on public.image_tags(tag_id);
create index if not exists tags_name_lower_idx on public.tags (lower(name));
create index if not exists images_title_lower_idx on public.images (lower(title));
create index if not exists images_description_lower_idx on public.images (lower(description));

-- 4. Optional: trigram indexes for faster substring (ILIKE '%term%') search
--    on large libraries. Requires the pg_trgm extension.
-- create extension if not exists pg_trgm;
-- create index if not exists images_title_trgm_idx on public.images using gin (title gin_trgm_ops);
-- create index if not exists images_description_trgm_idx on public.images using gin (description gin_trgm_ops);
-- create index if not exists tags_name_trgm_idx on public.tags using gin (name gin_trgm_ops);