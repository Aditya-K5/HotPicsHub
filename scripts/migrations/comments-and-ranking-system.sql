-- ============================================================================
-- MIGRATION: Comments & Reputation Ranking System
-- Run this in your Supabase SQL Editor
-- ============================================================================

-- 1. Create comments table
CREATE TABLE IF NOT EXISTS public.comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    image_id UUID NOT NULL REFERENCES public.images(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL CHECK (char_length(trim(content)) > 0 AND char_length(content) <= 1000),
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Performance indexes for comments
CREATE INDEX IF NOT EXISTS idx_comments_image_created ON public.comments(image_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_user_created ON public.comments(user_id, created_at DESC);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies
-- Anyone (including guests) can view comments on published images
DROP POLICY IF EXISTS "Anyone can view comments on published images" ON public.comments;
CREATE POLICY "Anyone can view comments on published images"
    ON public.comments FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.images
            WHERE images.id = comments.image_id
            AND (images.is_published = true OR images.creator_id = auth.uid())
        )
    );

-- Authenticated users can insert their own comments
DROP POLICY IF EXISTS "Authenticated users can insert comments" ON public.comments;
CREATE POLICY "Authenticated users can insert comments"
    ON public.comments FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

-- Users can delete their own comments, or admins can delete any comment
DROP POLICY IF EXISTS "Users can delete own comments or admins can delete any" ON public.comments;
CREATE POLICY "Users can delete own comments or admins can delete any"
    ON public.comments FOR DELETE
    TO authenticated
    USING (
        auth.uid() = user_id
        OR EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
        )
    );

-- 5. Helper function to count comments for an image
CREATE OR REPLACE FUNCTION public.get_image_comment_count(p_image_id UUID)
RETURNS INTEGER
LANGUAGE sql
STABLE
AS $$
    SELECT count(*)::integer FROM public.comments WHERE image_id = p_image_id;
$$;
