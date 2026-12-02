-- ============================================
-- COLLECTIONS COMMUNITY FEATURES MIGRATION
-- Run this after collections-migration.sql in Supabase SQL Editor
-- ============================================

-- 1. Add tags and likes_count to public.collections
ALTER TABLE public.collections
  ADD COLUMN IF NOT EXISTS tags text[] NOT NULL DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS likes_count integer NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS collections_tags_gin_idx
  ON public.collections USING gin (tags);

CREATE INDEX IF NOT EXISTS collections_likes_idx
  ON public.collections(visibility, likes_count DESC, updated_at DESC);

-- 2. Add link preview metadata columns to public.collection_items
ALTER TABLE public.collection_items
  ADD COLUMN IF NOT EXISTS preview_image_url text,
  ADD COLUMN IF NOT EXISTS domain text;

-- 3. Collection likes table
CREATE TABLE IF NOT EXISTS public.collection_likes (
  collection_id uuid NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (collection_id, user_id)
);

CREATE INDEX IF NOT EXISTS collection_likes_user_idx
  ON public.collection_likes(user_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.sync_collection_likes_count()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.collections
    SET likes_count = likes_count + 1
    WHERE id = NEW.collection_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.collections
    SET likes_count = GREATEST(0, likes_count - 1)
    WHERE id = OLD.collection_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_collection_likes_count ON public.collection_likes;
CREATE TRIGGER trg_sync_collection_likes_count
  AFTER INSERT OR DELETE ON public.collection_likes
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_collection_likes_count();

ALTER TABLE public.collection_likes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Collection likes are readable" ON public.collection_likes;
CREATE POLICY "Collection likes are readable"
  ON public.collection_likes FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Users can manage their own collection likes" ON public.collection_likes;
CREATE POLICY "Users can manage their own collection likes"
  ON public.collection_likes FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 4. Collection comments table
CREATE TABLE IF NOT EXISTS public.collection_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content text NOT NULL CHECK (char_length(trim(content)) BETWEEN 1 AND 500),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS collection_comments_col_idx
  ON public.collection_comments(collection_id, created_at DESC);

ALTER TABLE public.collection_comments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Collection comments readable based on collection visibility" ON public.collection_comments;
CREATE POLICY "Collection comments readable based on collection visibility"
  ON public.collection_comments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.collections c
      WHERE c.id = collection_id
        AND (c.visibility IN ('public', 'unlisted') OR c.user_id = auth.uid())
    )
  );

DROP POLICY IF EXISTS "Authenticated users can comment on visible collections" ON public.collection_comments;
CREATE POLICY "Authenticated users can comment on visible collections"
  ON public.collection_comments FOR INSERT
  WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (
      SELECT 1 FROM public.collections c
      WHERE c.id = collection_id
        AND (c.visibility IN ('public', 'unlisted') OR c.user_id = auth.uid())
    )
  );

DROP POLICY IF EXISTS "Users can delete their own collection comments" ON public.collection_comments;
CREATE POLICY "Users can delete their own collection comments"
  ON public.collection_comments FOR DELETE
  USING (auth.uid() = user_id);

-- 5. User follows table
CREATE TABLE IF NOT EXISTS public.user_follows (
  follower_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  following_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (follower_id, following_id),
  CONSTRAINT user_follows_no_self CHECK (follower_id <> following_id)
);

CREATE INDEX IF NOT EXISTS user_follows_following_idx
  ON public.user_follows(following_id, created_at DESC);

ALTER TABLE public.user_follows ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Follows are readable" ON public.user_follows;
CREATE POLICY "Follows are readable"
  ON public.user_follows FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Users can manage their own follows" ON public.user_follows;
CREATE POLICY "Users can manage their own follows"
  ON public.user_follows FOR ALL
  USING (auth.uid() = follower_id)
  WITH CHECK (auth.uid() = follower_id);

-- 6. Collection moderation reports table
CREATE TABLE IF NOT EXISTS public.collection_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE,
  item_id uuid REFERENCES public.collection_items(id) ON DELETE CASCADE,
  reporter_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  reason text NOT NULL CHECK (reason IN ('broken_link', 'spam', 'non_consensual', 'underage', 'copyright', 'other')),
  details text CHECK (details IS NULL OR char_length(details) <= 500),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'resolved')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS collection_reports_status_idx
  ON public.collection_reports(status, created_at DESC);

ALTER TABLE public.collection_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can submit collection reports" ON public.collection_reports;
CREATE POLICY "Authenticated users can submit collection reports"
  ON public.collection_reports FOR INSERT
  WITH CHECK (reporter_id IS NULL OR auth.uid() = reporter_id);
