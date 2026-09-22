-- Supabase Database Schema for Luma Image Gallery
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- ============================================
create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    email text not null,
    role text not null default 'user' check (role in ('user', 'admin')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for profiles
alter table public.profiles enable row level security;

create policy "Users can view their own profile"
    on public.profiles for select
    using (auth.uid() = id);

-- Profiles contain authorization and recommendation state. Mutations go
-- through trusted server paths; a blanket self-update policy would let a user
-- promote their own `role` to admin.
drop policy if exists "Users can update their own profile" on public.profiles;

create policy "Admins can view all profiles"
    on public.profiles for select
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- Trigger to create profile on user signup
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
-- CATEGORIES TABLE
-- ============================================
create table if not exists public.categories (
    id uuid primary key default uuid_generate_v4(),
    name text not null unique,
    slug text not null unique,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for categories
alter table public.categories enable row level security;

create policy "Anyone can view published categories"
    on public.categories for select
    using (true);

create policy "Admins can insert categories"
    on public.categories for insert
    with check (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can update categories"
    on public.categories for update
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can delete categories"
    on public.categories for delete
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- ============================================
-- TAGS TABLE
-- ============================================
create table if not exists public.tags (
    id uuid primary key default uuid_generate_v4(),
    name text not null unique,
    slug text not null unique,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Tags are internal search metadata only (never rendered in the public UI).
-- Names are stored normalized: lowercase, trimmed, single-spaced. The
-- application layer (createTag) enforces this on every write.
create index if not exists tags_name_lower_idx on public.tags (lower(name));

-- RLS for tags
alter table public.tags enable row level security;

create policy "Anyone can view tags"
    on public.tags for select
    using (true);

create policy "Admins can insert tags"
    on public.tags for insert
    with check (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can update tags"
    on public.tags for update
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can delete tags"
    on public.tags for delete
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- ============================================
-- IMAGES TABLE
-- ============================================
create table if not exists public.images (
    id uuid primary key default uuid_generate_v4(),
    title text not null,
    description text,
    image_url text not null,
    cloudinary_public_id text not null unique,
    width integer,
    height integer,
    category_id uuid references public.categories(id) on delete set null,
    creator_id uuid not null references public.profiles(id) on delete cascade,
    is_published boolean not null default false,
    views integer default 0 not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indexes for images
create index if not exists images_category_id_idx on public.images(category_id);
create index if not exists images_creator_id_idx on public.images(creator_id);
create index if not exists images_is_published_idx on public.images(is_published);
create index if not exists images_created_at_idx on public.images(created_at desc);

-- Search indexes (case-insensitive matching on title/description)
create index if not exists images_title_lower_idx on public.images (lower(title));
create index if not exists images_description_lower_idx on public.images (lower(description));

-- RLS for images
alter table public.images enable row level security;

-- Public can view published images
create policy "Anyone can view published images"
    on public.images for select
    using (is_published = true);

-- Authenticated users can view published images (for favorites, etc.)
create policy "Authenticated users can view published images"
    on public.images for select
    using (auth.role() = 'authenticated' and is_published = true);

-- Admins can view all images
create policy "Admins can view all images"
    on public.images for select
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- Admins can insert images
create policy "Admins can insert images"
    on public.images for insert
    with check (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- Admins can update images
create policy "Admins can update images"
    on public.images for update
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- Admins can delete images
create policy "Admins can delete images"
    on public.images for delete
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- ============================================
-- IMAGE_TAGS JUNCTION TABLE
-- ============================================
create table if not exists public.image_tags (
    image_id uuid not null references public.images(id) on delete cascade,
    tag_id uuid not null references public.tags(id) on delete cascade,
    primary key (image_id, tag_id)
);

-- Reverse lookup index so tag-based search does not scan the whole table
create index if not exists image_tags_tag_id_idx on public.image_tags(tag_id);

-- RLS for image_tags
alter table public.image_tags enable row level security;

create policy "Anyone can view image_tags for published images"
    on public.image_tags for select
    using (
        exists (
            select 1 from public.images
            where id = image_tags.image_id and is_published = true
        )
    );

create policy "Authenticated users can view image_tags for published images"
    on public.image_tags for select
    using (
        auth.role() = 'authenticated' and
        exists (
            select 1 from public.images
            where id = image_tags.image_id and is_published = true
        )
    );

create policy "Admins can manage image_tags"
    on public.image_tags for all
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- ============================================
-- FAVORITES TABLE
-- ============================================
create table if not exists public.favorites (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    image_id uuid not null references public.images(id) on delete cascade,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique (user_id, image_id)
);

-- Index for favorites
create index if not exists favorites_user_id_idx on public.favorites(user_id);
create index if not exists favorites_image_id_idx on public.favorites(image_id);

-- RLS for favorites
alter table public.favorites enable row level security;

create policy "Users can view their own favorites"
    on public.favorites for select
    using (auth.uid() = user_id);

create policy "Users can insert their own favorites"
    on public.favorites for insert
    with check (auth.uid() = user_id);

create policy "Users can delete their own favorites"
    on public.favorites for delete
    using (auth.uid() = user_id);

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Function to check if user is admin
create or replace function public.is_admin(user_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
    return exists (
        select 1 from public.profiles
        where id = user_id and role = 'admin'
    );
end;
$$;

-- Function to get user's favorite image IDs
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

-- Atomic view counter (avoids lost updates under concurrency)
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

-- Function to toggle favorite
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

-- Trigger to update updated_at on images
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

-- ============================================
-- SEED DATA (Optional - run after tables created)
-- ============================================

-- Insert default categories
insert into public.categories (name, slug) values
    ('Nature', 'nature'),
    ('Photography', 'photography'),
    ('Architecture', 'architecture'),
    ('Art', 'art'),
    ('Wallpapers', 'wallpapers'),
    ('Technology', 'technology'),
    ('Abstract', 'abstract'),
    ('Animals', 'animals'),
    ('Cars', 'cars'),
    ('Games', 'games'),
    ('Movies', 'movies'),
    ('People', 'people')
on conflict (slug) do nothing;

-- Insert default search tags (normalized: lowercase, trimmed)
insert into public.tags (name, slug) values
    ('anime', 'anime'),
    ('naruto', 'naruto'),
    ('character', 'character'),
    ('action', 'action'),
    ('red', 'red'),
    ('black', 'black'),
    ('landscape', 'landscape'),
    ('sunset', 'sunset'),
    ('night', 'night'),
    ('fantasy', 'fantasy'),
    ('minimal', 'minimal'),
    ('dark', 'dark'),
    ('colorful', 'colorful'),
    ('4k', '4k'),
    ('wallpaper', 'wallpaper'),
    ('illustration', 'illustration'),
    ('digital art', 'digital-art'),
    ('photography', 'photography'),
    ('portrait', 'portrait')
on conflict (slug) do nothing;
