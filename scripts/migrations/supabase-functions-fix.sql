-- ============================================================
-- FIX: Missing RPC functions for Luma Image Gallery
--
-- The tables exist in the live database, but the HELPER FUNCTIONS
-- section of supabase-schema.sql was never executed. This caused:
--   "Could not find the function public.toggle_favorite(p_image_id, p_user_id)
--    in the schema cache"
--
-- Run this in: Supabase Dashboard → SQL Editor → New query → Run
-- It is idempotent (safe to run multiple times) and copied verbatim
-- from supabase-schema.sql so the live DB matches the schema file.
-- ============================================================
-- ============================================
-- 0. COLUMN NAME MISMATCH FIX (required!)
--    The live favorites table was created with profile_id instead
--    of user_id. Everything else (app code, schema, functions below)
--    expects user_id. Table is empty, so the rename is instant/safe.
--    Postgres updates FKs, indexes and RLS policies automatically.
-- ============================================
alter table public.favorites rename column profile_id to user_id;

-- ============================================

-- ============================================
-- 1. PROFILE CREATION ON SIGNUP (trigger)
--    Ensures every new auth user gets a profiles row
--    (required by images.creator_id foreign key)
-- ============================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
    insert into public.profiles (id, email, role)
    values (new.id, new.email, 'user');
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();

-- ============================================
-- 2. ADMIN CHECK HELPER
-- ============================================
create or replace function public.is_admin(user_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
    return exists (
        select 1 from public.profiles
        where id = user_id and role = 'admin'
    );
end;
$$;

-- ============================================
-- 3. GET USER'S FAVORITE IMAGE IDS
-- ============================================
create or replace function public.get_user_favorites(user_id uuid)
returns setof uuid language plpgsql security definer set search_path = public as $$
begin
    if auth.uid() is distinct from get_user_favorites.user_id
       and auth.role() <> 'service_role' then
        raise exception 'Not authorized' using errcode = '42501';
    end if;

    return query
    select image_id from public.favorites
    where user_id = get_user_favorites.user_id;
end;
$$;

-- ============================================
-- 4. ATOMIC VIEW COUNTER
--    (used by incrementViewCount in lib/actions/image-actions.ts;
--    avoids lost updates under concurrency)
-- ============================================
create or replace function public.increment_image_views(p_image_id uuid)
returns integer language plpgsql security definer set search_path = public as $$
declare
    v_views integer;
begin
    update public.images
    set views = views + 1
    where id = p_image_id
    returning views into v_views;

    if v_views is null then
        raise exception 'Image not found';
    end if;

    return v_views;
end;
$$;

-- ============================================
-- 5. TOGGLE FAVORITE  (fixes the reported error)
--    (used by toggleFavorite in lib/actions/image-actions.ts)
--    Returns true = added, false = removed
-- ============================================
create or replace function public.toggle_favorite(p_user_id uuid, p_image_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare
    v_exists boolean;
begin
    if auth.uid() is distinct from p_user_id
       and auth.role() <> 'service_role' then
        raise exception 'Not authorized' using errcode = '42501';
    end if;

    select exists (
        select 1 from public.favorites
        where user_id = p_user_id and image_id = p_image_id
    ) into v_exists;

    if v_exists then
        delete from public.favorites
        where user_id = p_user_id and image_id = p_image_id;
        return false; -- removed
    else
        insert into public.favorites (user_id, image_id)
        values (p_user_id, p_image_id);
        return true; -- added
    end if;
end;
$$;

revoke execute on function public.get_user_favorites(uuid) from public, anon;
grant execute on function public.get_user_favorites(uuid) to authenticated, service_role;
revoke execute on function public.toggle_favorite(uuid, uuid) from public, anon;
grant execute on function public.toggle_favorite(uuid, uuid) to authenticated, service_role;
revoke execute on function public.increment_image_views(uuid) from public, anon, authenticated;
grant execute on function public.increment_image_views(uuid) to service_role;

-- ============================================
-- 6. UPDATED_AT MAINTENANCE TRIGGER ON IMAGES
-- ============================================
create or replace function public.handle_updated_at()
returns trigger language plpgsql security definer set search_path = public as $$
begin
    new.updated_at = timezone('utc'::text, now());
    return new;
end;
$$;

drop trigger if exists images_updated_at on public.images;
create trigger images_updated_at
    before update on public.images
    for each row execute function public.handle_updated_at();
