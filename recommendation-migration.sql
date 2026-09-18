-- =============================================================================
-- RECOMMENDATION SYSTEM MIGRATION
-- Run this in your Supabase SQL Editor.
-- Safe to re-run: uses IF NOT EXISTS, CREATE OR REPLACE, and DO blocks.
-- =============================================================================

-- ============================================
-- 1. USER_EVENTS TABLE
-- ============================================
create table if not exists public.user_events (
    id          uuid primary key default uuid_generate_v4(),
    user_id     uuid not null references public.profiles(id) on delete cascade,
    image_id    uuid not null references public.images(id)   on delete cascade,
    event_type  text not null check (event_type in (
        'view', 'dwell', 'favorite', 'unfavorite',
        'download', 'share', 'search_click', 'skip'
    )),
    payload     jsonb default '{}'::jsonb,
    created_at  timestamptz default now() not null,
    -- UTC calendar day of the event. Generated column (immutable expression)
    -- so a plain UNIQUE constraint below can be targeted by PostgREST's
    -- ON CONFLICT — an expression index like (created_at::date) cannot be.
    event_date  date generated always as ((created_at at time zone 'utc')::date) stored,
    constraint user_events_dedup_unique
        unique (user_id, image_id, event_type, event_date)
);

create index if not exists user_events_user_idx
    on public.user_events (user_id, created_at desc);
create index if not exists user_events_image_idx
    on public.user_events (image_id);
create index if not exists user_events_type_idx
    on public.user_events (user_id, event_type);

-- Idempotent upgrade for databases created before the event_date column:
-- drop the old expression-based dedup index and install the plain UNIQUE
-- constraint that PostgREST's upsert(ignoreDuplicates) can target.
do $$
begin
    drop index if exists public.user_events_dedup_idx;

    if not exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'user_events'
          and column_name  = 'event_date'
    ) then
        alter table public.user_events
            add column event_date date
            generated always as ((created_at at time zone 'utc')::date) stored;
    end if;

    if not exists (
        select 1 from pg_constraint
        where conname = 'user_events_dedup_unique'
          and conrelid = 'public.user_events'::regclass
    ) then
        -- Remove any same-day duplicates (keep the earliest) so the
        -- constraint can be added even on pre-existing data.
        delete from public.user_events a
        using public.user_events b
        where a.user_id = b.user_id
          and a.image_id = b.image_id
          and a.event_type = b.event_type
          and a.event_date = b.event_date
          and a.created_at > b.created_at;

        alter table public.user_events
            add constraint user_events_dedup_unique
            unique (user_id, image_id, event_type, event_date);
    end if;
exception
    when others then
        raise warning 'user_events dedup upgrade skipped: %', sqlerrm;
end;
$$;

alter table public.user_events enable row level security;

drop policy if exists "Users insert own events" on public.user_events;
create policy "Users insert own events"
    on public.user_events for insert
    with check (auth.uid() = user_id);

drop policy if exists "Users read own events" on public.user_events;
create policy "Users read own events"
    on public.user_events for select
    using (auth.uid() = user_id);

-- Service role needs full access for the batch events API
drop policy if exists "Service role full access to user_events" on public.user_events;
create policy "Service role full access to user_events"
    on public.user_events for all
    using (true)
    with check (true);

-- ============================================
-- 2. SEARCH_EVENTS TABLE
-- ============================================
create table if not exists public.search_events (
    id          uuid primary key default uuid_generate_v4(),
    user_id     uuid not null references public.profiles(id) on delete cascade,
    query       text not null,
    image_id    uuid references public.images(id) on delete set null,
    clicked     boolean not null default false,
    created_at  timestamptz default now() not null
);

create index if not exists search_events_user_idx
    on public.search_events (user_id, created_at desc);

alter table public.search_events enable row level security;

drop policy if exists "Users insert own searches" on public.search_events;
create policy "Users insert own searches"
    on public.search_events for insert
    with check (auth.uid() = user_id);

drop policy if exists "Users read own searches" on public.search_events;
create policy "Users read own searches"
    on public.search_events for select
    using (auth.uid() = user_id);

-- ============================================
-- 3. RANKING_CONFIG TABLE (singleton)
-- ============================================
create table if not exists public.ranking_config (
    id          int primary key default 1 check (id = 1),
    weights     jsonb not null default '{
        "category_weight":  0.25,
        "tag_weight":       0.20,
        "model_weight":     0.30,
        "collab_weight":    0.15,
        "popularity_weight": 0.05,
        "recency_weight":   0.05
    }'::jsonb,
    updated_at  timestamptz default now()
);

insert into public.ranking_config (id) values (1) on conflict do nothing;

alter table public.ranking_config enable row level security;

drop policy if exists "Anyone can read ranking config" on public.ranking_config;
create policy "Anyone can read ranking config"
    on public.ranking_config for select using (true);

drop policy if exists "Admins can manage ranking config" on public.ranking_config;
create policy "Admins can manage ranking config"
    on public.ranking_config for all
    using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));

-- ============================================
-- 4. RECOMMENDATION_IMPRESSIONS TABLE
-- ============================================
create table if not exists public.recommendation_impressions (
    id              uuid primary key default uuid_generate_v4(),
    user_id         uuid not null references public.profiles(id) on delete cascade,
    image_id        uuid not null references public.images(id)   on delete cascade,
    surface         text not null check (surface in ('for_you', 'more_like_this', 'trending')),
    position        int,
    was_clicked     boolean default false,
    was_favorited   boolean default false,
    was_downloaded  boolean default false,
    dwell_ms        int,
    created_at      timestamptz default now()
);

create index if not exists rec_impressions_user_idx
    on public.recommendation_impressions (user_id, created_at desc);

alter table public.recommendation_impressions enable row level security;

drop policy if exists "Users insert own impressions" on public.recommendation_impressions;
create policy "Users insert own impressions"
    on public.recommendation_impressions for insert
    with check (auth.uid() = user_id);

drop policy if exists "Users read own impressions" on public.recommendation_impressions;
create policy "Users read own impressions"
    on public.recommendation_impressions for select
    using (auth.uid() = user_id);

-- ============================================
-- 5. ADD recommendation_profile TO profiles
-- ============================================
do $$
begin
    if not exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'profiles'
          and column_name  = 'recommendation_profile'
    ) then
        alter table public.profiles
            add column recommendation_profile jsonb default '{}'::jsonb;
    end if;

    if not exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'profiles'
          and column_name  = 'profile_updated_at'
    ) then
        alter table public.profiles
            add column profile_updated_at timestamptz;
    end if;
end;
$$;

-- ============================================
-- 6. RPC: rebuild_user_profile
-- ============================================
create or replace function public.rebuild_user_profile(p_user_id uuid)
returns void
language plpgsql security definer set search_path = public as $$
declare
    v_profile jsonb;
begin
    with time_decayed_events as (
        select
            e.image_id,
            e.event_type,
            e.payload,
            e.created_at,
            case e.event_type
                when 'favorite'      then 1.0
                when 'download'      then 0.8
                when 'share'         then 0.6
                when 'search_click'  then 0.3
                when 'skip'          then -0.1
                when 'dwell'         then
                    case
                        when (e.payload->>'dwell_ms')::int >= 15000 then 0.5
                        when (e.payload->>'dwell_ms')::int >= 5000  then 0.3
                        when (e.payload->>'dwell_ms')::int >= 2000  then 0.1
                        else 0.0
                    end
                when 'view'          then 0.1
                else 0.0
            end
            * exp(
                -extract(epoch from (now() - e.created_at)) / (
                    case e.event_type
                        when 'favorite'     then 90.0 * 86400.0
                        when 'download'     then 60.0 * 86400.0
                        when 'share'        then 60.0 * 86400.0
                        when 'dwell'        then 14.0 * 86400.0
                        when 'view'         then 14.0 * 86400.0
                        when 'search_click' then  7.0 * 86400.0
                        when 'skip'         then  7.0 * 86400.0
                        else 30.0 * 86400.0
                    end
                )
            ) as decayed_weight
        from user_events e
        where e.user_id = p_user_id
          and e.created_at > now() - interval '90 days'
    ),
    -- Aggregate by category (cap per-image contribution to prevent inflation)
    category_raw as (
        select i.category_id as id,
               sum(least(d.decayed_weight, 1.5)) as raw_score
        from time_decayed_events d
        join images i on i.id = d.image_id
        where i.category_id is not null
        group by i.category_id
    ),
    category_max as (select greatest(max(raw_score), 0.001) as m from category_raw),
    categories_norm as (
        select c.id, least(c.raw_score / cm.m, 1.0) as score
        from category_raw c, category_max cm
    ),
    -- Aggregate by tag
    tag_raw as (
        select it.tag_id as id,
               sum(least(d.decayed_weight, 1.5)) as raw_score
        from time_decayed_events d
        join image_tags it on it.image_id = d.image_id
        group by it.tag_id
    ),
    tag_max as (select greatest(max(raw_score), 0.001) as m from tag_raw),
    tags_norm as (
        select t.id, least(t.raw_score / tm.m, 1.0) as score
        from tag_raw t, tag_max tm
        order by score desc limit 50
    ),
    -- Aggregate by model
    model_raw as (
        select i.model_id as id,
               sum(least(d.decayed_weight, 1.5)) as raw_score
        from time_decayed_events d
        join images i on i.id = d.image_id
        where i.model_id is not null
        group by i.model_id
    ),
    model_max as (select greatest(max(raw_score), 0.001) as m from model_raw),
    models_norm as (
        select m.id, least(m.raw_score / mm.m, 1.0) as score
        from model_raw m, model_max mm
    ),
    -- Short-term search intent (7-day window)
    search_tag_raw as (
        select it.tag_id as id, count(*) as cnt
        from search_events se
        join image_tags it on it.image_id = se.image_id
        where se.user_id = p_user_id
          and se.clicked
          and se.created_at > now() - interval '7 days'
        group by it.tag_id
    ),
    search_total as (
        select greatest(sum(cnt), 1)::float as total from search_tag_raw
    ),
    search_tags as (
        select s.id, least(s.cnt::float / st.total, 1.0) as score
        from search_tag_raw s, search_total st
    ),
    -- Recent seen images (last 200)
    recent_seen as (
        select distinct on (image_id) image_id
        from user_events
        where user_id = p_user_id and event_type in ('view', 'dwell')
        order by image_id, created_at desc
        limit 200
    )
    select jsonb_build_object(
        'categories',      coalesce((select jsonb_object_agg(id::text, round(score::numeric, 3)) from categories_norm), '{}'::jsonb),
        'tags',            coalesce((select jsonb_object_agg(id::text, round(score::numeric, 3)) from tags_norm), '{}'::jsonb),
        'models',          coalesce((select jsonb_object_agg(id::text, round(score::numeric, 3)) from models_norm), '{}'::jsonb),
        'short_term_tags', coalesce((select jsonb_object_agg(id::text, round(score::numeric, 3)) from search_tags), '{}'::jsonb),
        'seen_images',     coalesce((select jsonb_agg(image_id) from recent_seen), '[]'::jsonb),
        'computed_at',     now()
    ) into v_profile;

    update profiles
    set recommendation_profile = v_profile,
        profile_updated_at = now()
    where id = p_user_id;
end;
$$;

-- ============================================
-- 7. RPC: get_related_images
-- ============================================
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
    user_profile as (
        select recommendation_profile as prefs
        from profiles
        where id = p_user_id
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
                 then 0.35 else 0 end
            -- Same category
          + case when i.category_id = a.category_id and a.category_id is not null
                 then 0.20 else 0 end
            -- Shared tags: fraction of anchor's tags that overlap (continuous)
          + least(coalesce(ts.shared::float / atc.cnt, 0), 1.0) * 0.25
            -- Aspect ratio: continuous similarity
          + (1.0 - least(
                abs(coalesce(i.width::float / nullif(i.height, 0), 1.0) - coalesce(a.aspect, 1.0)) / 0.5,
                1.0
            )) * 0.05
            -- Popularity: small tie-breaker
          + least(ln(greatest(i.favorites_count, 0) + 1) / ln(1000.0), 1.0) * 0.05
            -- User affinity (if logged in)
          + case when p_user_id is not null then
                coalesce(
                    (select
                        coalesce((up.prefs->'models'->>i.model_id::text)::float, 0) * 0.05
                      + coalesce((up.prefs->'categories'->>i.category_id::text)::float, 0) * 0.05
                     from user_profile up
                    ), 0)
            else 0 end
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

-- ============================================
-- 8. RPC: generate_candidates
-- ============================================
create or replace function public.generate_candidates(
    p_user_id   uuid,
    p_pool_size int default 500
)
returns table(image_id uuid, source text)
language sql security definer set search_path = public as $$
    with profile as (
        select recommendation_profile as prefs
        from profiles where id = p_user_id
    ),
    seen as (
        select (jsonb_array_elements_text(prefs->'seen_images'))::uuid as id
        from profile
        where jsonb_typeof(prefs->'seen_images') = 'array'
    ),
    -- Source 1: preferred models (top models by score)
    model_candidates as (
        select i.id as image_id, 'model'::text as source
        from images i, profile p,
             jsonb_each_text(p.prefs->'models') as m(model_id, score)
        where i.model_id = m.model_id::uuid
          and i.is_published = true
          and i.id not in (select id from seen)
        order by m.score::float desc, i.created_at desc
        limit 150
    ),
    -- Source 2: matching tags
    tag_candidates as (
        select distinct on (it.image_id) it.image_id, 'tag'::text as source
        from image_tags it, profile p,
             jsonb_each_text(p.prefs->'tags') as t(tag_id, score)
        where it.tag_id = t.tag_id::uuid
          and exists (select 1 from images i2 where i2.id = it.image_id and i2.is_published)
          and it.image_id not in (select id from seen)
        limit 150
    ),
    -- Source 3: preferred categories
    category_candidates as (
        select i.id as image_id, 'category'::text as source
        from images i, profile p,
             jsonb_each_text(p.prefs->'categories') as c(cat_id, score)
        where i.category_id = c.cat_id::uuid
          and i.is_published = true
          and i.id not in (select id from seen)
        order by c.score::float desc, i.created_at desc
        limit 100
    ),
    -- Source 4: trending (last 30 days)
    trending_candidates as (
        select i.id as image_id, 'trending'::text as source
        from images i
        where i.is_published = true
          and i.created_at > now() - interval '30 days'
          and i.id not in (select id from seen)
        order by i.favorites_count desc
        limit 50
    ),
    -- Source 5: new images (exploration)
    new_candidates as (
        select i.id as image_id, 'new'::text as source
        from images i
        where i.is_published = true
          and i.created_at > now() - interval '7 days'
          and i.id not in (select id from seen)
        order by i.created_at desc
        limit 50
    ),
    all_candidates as (
        select distinct on (image_id) image_id, source
        from (
            select * from model_candidates
            union all select * from tag_candidates
            union all select * from category_candidates
            union all select * from trending_candidates
            union all select * from new_candidates
        ) combined
    )
    select image_id, source from all_candidates limit p_pool_size;
$$;

-- ============================================
-- 9. RPC: generate_collab_candidates
-- ============================================
create or replace function public.generate_collab_candidates(
    p_user_id uuid,
    p_limit   int default 50
)
returns table(image_id uuid, collab_score float)
language sql security definer set search_path = public as $$
    with my_favorites as (
        select image_id from favorites where user_id = p_user_id
    ),
    my_fav_count as (
        select greatest(count(*), 1)::float as cnt from my_favorites
    ),
    similar_users as (
        select
            f.user_id,
            count(*)::float as shared,
            count(*)::float / (
                (select cnt from my_fav_count)
                + (select count(*) from favorites where user_id = f.user_id)::float
                - count(*)::float
            ) as jaccard
        from favorites f
        where f.image_id in (select image_id from my_favorites)
          and f.user_id != p_user_id
        group by f.user_id
        having count(*) >= 3
        order by jaccard desc
        limit 30
    ),
    candidate_images as (
        select f.image_id,
               least(sum(su.jaccard), 1.0) as collab_score
        from favorites f
        join similar_users su on su.user_id = f.user_id
        where f.image_id not in (select image_id from my_favorites)
          and exists (select 1 from images i where i.id = f.image_id and i.is_published)
        group by f.image_id
    )
    select image_id, collab_score
    from candidate_images
    order by collab_score desc
    limit p_limit;
$$;

-- ============================================
-- 10. RPC: rank_candidates
-- ============================================
create or replace function public.rank_candidates(
    p_user_id uuid,
    p_cursor  uuid default null,  -- keyset pagination cursor = last image_id (Issue #13, #14)
    p_limit   int default 60
)
returns table(
    image_id uuid,
    final_score float,
    category_id uuid,
    model_id uuid,
    title text,
    image_url text,
    width int,
    height int,
    category_name text,
    category_slug text,
    model_name_out text,
    model_slug text,
    favorites_count int
)
language plpgsql security definer set search_path = public as $$
declare
    v_profile jsonb;
    v_weights jsonb;
begin
    select recommendation_profile into v_profile
    from profiles where id = p_user_id;

    select weights into v_weights
    from ranking_config where id = 1;

    -- If no profile or empty, return empty (caller handles cold-start)
    if v_profile is null or v_profile = '{}'::jsonb then
        return;
    end if;

    return query
    with candidates as (
        select gc.image_id, gc.source
        from generate_candidates(p_user_id, 500) gc
    ),
    collab as (
        select cc.image_id, cc.collab_score
        from generate_collab_candidates(p_user_id, 50) cc
    ),
    scored as (
        select
            c.image_id,
            i.category_id,
            i.model_id,
            i.title,
            i.image_url,
            i.width,
            i.height,
            cat.name as category_name,
            cat.slug as category_slug,
            mdl.name as model_name_out,
            mdl.slug as model_slug,
            i.favorites_count,

            -- Category match (0–1)
            coalesce((v_profile->'categories'->>i.category_id::text)::float, 0)
              * coalesce((v_weights->>'category_weight')::float, 0.25)

            -- Tag overlap (fraction of image's tags the user likes, 0–1)
          + coalesce(tag_match.score, 0)
              * coalesce((v_weights->>'tag_weight')::float, 0.20)

            -- Model match (0–1)
          + coalesce((v_profile->'models'->>i.model_id::text)::float, 0)
              * coalesce((v_weights->>'model_weight')::float, 0.30)

            -- Collaborative (0–1, capped by Jaccard)
          + coalesce(cl.collab_score, 0)
              * coalesce((v_weights->>'collab_weight')::float, 0.15)

            -- Popularity (log-scaled, capped)
          + least(ln(greatest(i.favorites_count, 0) + 1) / ln(1000.0), 1.0)
              * coalesce((v_weights->>'popularity_weight')::float, 0.05)

            -- Recency: upload freshness (30-day half-life)
          + exp(-extract(epoch from (now() - i.created_at)) / (30.0 * 86400.0))
              * coalesce((v_weights->>'recency_weight')::float, 0.05)

            as final_score

        from candidates c
        join images i on i.id = c.image_id
        left join categories cat on cat.id = i.category_id
        left join models mdl on mdl.id = i.model_id
        left join collab cl on cl.image_id = c.image_id
        left join lateral (
            select case when total_tags > 0
                then least(matched_tags::float / total_tags::float, 1.0)
                else 0.0 end as score
            from (
                select
                    count(*) as total_tags,
                    count(*) filter (
                        where v_profile->'tags' ? it.tag_id::text
                    ) as matched_tags
                from image_tags it
                where it.image_id = c.image_id
            ) tag_calc
        ) tag_match on true
        where i.is_published = true
    ),
    -- Keyset pagination: resolve the cursor image's score within the current
    -- scored set. Empty when p_cursor is null or the cursor is stale.
    cursor_row as (
        select s.final_score as cursor_score
        from scored s
        where s.image_id = p_cursor
    )
    select
        s.image_id,
        s.final_score,
        s.category_id,
        s.model_id,
        s.title,
        s.image_url,
        s.width,
        s.height,
        s.category_name,
        s.category_slug,
        s.model_name_out,
        s.model_slug,
        s.favorites_count
    from scored s
    where (select count(*) from cursor_row) = 0
          -- Cursor image no longer in the scored set (e.g. profile rebuilt
          -- mid-scroll) → restart from the top rather than returning nothing.
       or s.final_score < (select cr.cursor_score from cursor_row cr)
       or (
            s.final_score = (select cr.cursor_score from cursor_row cr)
            and s.image_id > p_cursor
       )
    order by s.final_score desc, s.image_id asc  -- deterministic tie-break for stable pagination
    limit p_limit;
end;
$$;

-- ============================================
-- 11. SECURITY: Lock RPC execution down to the server
-- ============================================
-- These RPCs should only be called by the server (service_role),
-- never directly by anon or authenticated clients.
-- NOTE: Postgres grants EXECUTE to PUBLIC by default at function creation,
-- so revoking from anon/authenticated alone is NOT enough (Issue #26/#27).
-- We must revoke from PUBLIC as well, then grant explicitly to service_role.
do $$
begin
    revoke execute on function public.rebuild_user_profile(uuid) from anon, authenticated, public;
    revoke execute on function public.generate_candidates(uuid, int) from anon, authenticated, public;
    revoke execute on function public.generate_collab_candidates(uuid, int) from anon, authenticated, public;
    revoke execute on function public.rank_candidates(uuid, uuid, int) from anon, authenticated, public;

    grant execute on function public.rebuild_user_profile(uuid) to service_role;
    grant execute on function public.generate_candidates(uuid, int) to service_role;
    grant execute on function public.generate_collab_candidates(uuid, int) to service_role;
    grant execute on function public.rank_candidates(uuid, uuid, int) to service_role;
    -- get_related_images is safe to call (read-only, no sensitive data)
exception
    when undefined_function then null;
    when undefined_object then null;
end;
$$;

-- ============================================
-- 12. RETENTION: cleanup function (run via cron)
-- ============================================
create or replace function public.cleanup_old_events()
returns void
language plpgsql security definer set search_path = public as $$
begin
    delete from public.user_events
    where created_at < now() - interval '90 days';

    delete from public.search_events
    where created_at < now() - interval '30 days';

    delete from public.recommendation_impressions
    where created_at < now() - interval '60 days';
end;
$$;
