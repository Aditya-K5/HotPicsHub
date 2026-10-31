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

-- Security Hardening: Never allow direct client UPDATE on public.profiles via RLS.
-- Because PostgreSQL RLS applies row-wide, a blanket UPDATE policy allows any
-- authenticated user to set `role = 'admin'` via the Supabase REST API.
-- Profile edits (name, bio, avatar) must go through the trusted server action
-- `updateUserProfile` which validates input and updates fields safely.
DROP POLICY IF EXISTS "Users can update their own profile fields" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
