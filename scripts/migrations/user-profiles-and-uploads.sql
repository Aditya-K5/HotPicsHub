-- ============================================
-- USER PROFILES & COMMUNITY UPLOADS MIGRATION
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. Ensure profiles has name, avatar_url, and bio
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS bio text;

-- 2. Performance indexes for user uploads and moderation
CREATE INDEX IF NOT EXISTS images_creator_published_idx ON public.images(creator_id, is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS images_published_created_idx ON public.images(is_published, created_at DESC);

-- 3. RLS Policies for user image uploads & moderation
-- Enable RLS on images (if not already enabled)
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;

-- Authenticated users can view their own images even if unpublished/taken down
DROP POLICY IF EXISTS "Users can view their own images" ON public.images;
CREATE POLICY "Users can view their own images"
    ON public.images FOR SELECT
    USING (auth.uid() = creator_id);

-- Authenticated users can insert their own images
DROP POLICY IF EXISTS "Authenticated users can insert images" ON public.images;
CREATE POLICY "Authenticated users can insert images"
    ON public.images FOR INSERT
    WITH CHECK (auth.uid() = creator_id);

-- Authenticated users can update their own images (title, description, category, etc.)
DROP POLICY IF EXISTS "Users can update their own images" ON public.images;
CREATE POLICY "Users can update their own images"
    ON public.images FOR UPDATE
    USING (auth.uid() = creator_id)
    WITH CHECK (auth.uid() = creator_id);

-- Authenticated users can delete their own uploaded images
DROP POLICY IF EXISTS "Users can delete their own images" ON public.images;
CREATE POLICY "Users can delete their own images"
    ON public.images FOR DELETE
    USING (auth.uid() = creator_id);

-- Authenticated users can update their own profile name and bio (non-admin fields)
DROP POLICY IF EXISTS "Users can update their own profile fields" ON public.profiles;
CREATE POLICY "Users can update their own profile fields"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);
