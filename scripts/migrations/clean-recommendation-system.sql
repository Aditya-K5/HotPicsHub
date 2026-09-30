-- =============================================================================
-- CLEANUP: Remove Recommendation System from Supabase
--
-- Run this in your Supabase Dashboard:
-- Supabase Dashboard -> SQL Editor -> New Query -> Paste & Run
--
-- This script removes all tables, functions, columns, and policies created
-- specifically for the recommendation engine, and updates get_related_images
-- to be purely content-based, leaving all other features
-- (Images, Categories, Models, Celebrities, Creators, Favorites, Search, Admin)
-- 100% intact.
-- =============================================================================

-- =============================================================================
-- 1. DROP RECOMMENDATION-SPECIFIC FUNCTIONS
-- =============================================================================
drop function if exists public.rank_candidates(uuid, uuid, int);
drop function if exists public.generate_collab_candidates(uuid, uuid[], int);
drop function if exists public.generate_candidates(uuid, int);
drop function if exists public.rebuild_user_profile(uuid);
drop function if exists public.cleanup_old_events();

-- =============================================================================
-- 2. DROP RECOMMENDATION-SPECIFIC TABLES & POLICIES
-- =============================================================================
-- Raw interaction events used only for building recommendation user profiles
drop table if exists public.recommendation_impressions cascade;
drop table if exists public.ranking_config cascade;
drop table if exists public.user_events cascade;

-- Note on search_events:
-- search_events is preserved to power the search box recent queries dropdown.

-- =============================================================================
-- 3. REMOVE RECOMMENDATION COLUMNS FROM PROFILES
-- =============================================================================
do $$
begin
    if exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'profiles'
          and column_name  = 'recommendation_profile'
    ) then
        alter table public.profiles drop column recommendation_profile;
    end if;

    if exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'profiles'
          and column_name  = 'profile_updated_at'
    ) then
        alter table public.profiles drop column profile_updated_at;
    end if;
end;
$$;

-- =============================================================================
-- 4. UPDATE get_related_images TO BE PURE CONTENT SIMILARITY
-- (Removes the dependency on the dropped recommendation_profile column)
-- =============================================================================
create or replace function public.get_related_images(
    p_image_id uuid,
    p_user_id  uuid default null,
    p_limit    int  default 48
)
returns table(
    image_id uuid,
    similarity_score float,
    title text,
    image_url text,
    width int,
    height int,
    category_name text,
    category_slug text,
    model_name text,
    model_slug text,
    favorites_count int
)
language sql security definer set search_path = public as $$
    with anchor as (
        select id, category_id, model_id,
               width::float / nullif(height, 0) as aspect
        from images where id = p_image_id
    ),
    anchor_tags as (
        select tag_id from image_tags where image_id = p_image_id
    ),
    anchor_tag_count as (
        select greatest(count(*), 1)::float as cnt from anchor_tags
    ),
    scored as (
        select
            i.id as image_id,
            i.title,
            i.image_url,
            i.width,
            i.height,
            cat.name as category_name,
            cat.slug as category_slug,
            mdl.name as model_name,
            mdl.slug as model_slug,
            i.favorites_count,
            -- Same model: strongest similarity signal
            case when i.model_id = a.model_id and a.model_id is not null
                 then 0.40 else 0 end
            -- Same category
          + case when i.category_id = a.category_id and a.category_id is not null
                 then 0.25 else 0 end
            -- Shared tags: fraction of anchor's tags that overlap (continuous)
          + least(coalesce(ts.shared::float / atc.cnt, 0), 1.0) * 0.25
            -- Aspect ratio: continuous similarity
          + (1.0 - least(
                abs(coalesce(i.width::float / nullif(i.height, 0), 1.0) - coalesce(a.aspect, 1.0)) / 0.5,
                1.0
            )) * 0.05
            -- Popularity: small tie-breaker
          + least(ln(greatest(i.favorites_count, 0) + 1) / ln(1000.0), 1.0) * 0.05
            as sim_score
        from images i
        cross join anchor a
        cross join anchor_tag_count atc
        left join categories cat on cat.id = i.category_id
        left join models mdl on mdl.id = i.model_id
        left join lateral (
            select count(*) as shared
            from image_tags it
            where it.image_id = i.id
              and it.tag_id in (select tag_id from anchor_tags)
        ) ts on true
        where i.id != p_image_id
          and i.is_published = true
    )
    select
        s.image_id,
        s.sim_score as similarity_score,
        s.title,
        s.image_url,
        s.width,
        s.height,
        s.category_name,
        s.category_slug,
        s.model_name,
        s.model_slug,
        s.favorites_count
    from scored s
    order by s.sim_score desc
    limit p_limit;
$$;

-- =============================================================================
-- 5. CLEAN UP RECOMMENDATION-SPECIFIC INDEXES
-- =============================================================================
drop index if exists public.user_events_user_idx;
drop index if exists public.user_events_image_idx;
drop index if exists public.user_events_type_idx;
drop index if exists public.user_events_exposure_idx;
drop index if exists public.rec_impressions_user_idx;
