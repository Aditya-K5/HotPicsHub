-- ============================================
-- REDDIT-STYLE COMMUNITY POSTS, TEXT & REDGIFS MIGRATION
-- Run this after collections-migration.sql & collections-community-migration.sql
-- ============================================

-- 1. Extend public.collections with Reddit-style post metadata
ALTER TABLE public.collections
  ADD COLUMN IF NOT EXISTS post_type text NOT NULL DEFAULT 'collection',
  ADD COLUMN IF NOT EXISTS body text,
  ADD COLUMN IF NOT EXISTS primary_url text,
  ADD COLUMN IF NOT EXISTS redgifs_id text,
  ADD COLUMN IF NOT EXISTS comments_count integer NOT NULL DEFAULT 0;

ALTER TABLE public.collections
  DROP CONSTRAINT IF EXISTS collections_post_type_check;

ALTER TABLE public.collections
  ADD CONSTRAINT collections_post_type_check
  CHECK (post_type IN ('collection', 'text', 'link', 'photo', 'redgif'));

ALTER TABLE public.collections
  DROP CONSTRAINT IF EXISTS collections_body_length_check;

ALTER TABLE public.collections
  ADD CONSTRAINT collections_body_length_check
  CHECK (body IS NULL OR char_length(body) <= 5000);

-- 2. Extend public.collection_items to support text blocks and RedGIFs embeds
ALTER TABLE public.collection_items
  ADD COLUMN IF NOT EXISTS redgifs_id text;

ALTER TABLE public.collection_items
  DROP CONSTRAINT IF EXISTS collection_items_item_type_check;

ALTER TABLE public.collection_items
  ADD CONSTRAINT collection_items_item_type_check
  CHECK (item_type IN ('link', 'photo', 'text', 'redgif'));

ALTER TABLE public.collection_items
  DROP CONSTRAINT IF EXISTS collection_items_payload_check;

ALTER TABLE public.collection_items
  ADD CONSTRAINT collection_items_payload_check CHECK (
    (item_type IN ('link', 'redgif') AND url IS NOT NULL AND char_length(trim(url)) > 0)
    OR
    (item_type = 'photo' AND photo_url IS NOT NULL AND char_length(trim(photo_url)) > 0)
    OR
    (item_type = 'text' AND (
      (note IS NOT NULL AND char_length(trim(note)) > 0)
      OR (title IS NOT NULL AND char_length(trim(title)) > 0)
    ))
  );

-- 3. Keep collections.comments_count in sync with public.collection_comments
CREATE OR REPLACE FUNCTION public.sync_collection_comments_count()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.collections
    SET comments_count = comments_count + 1
    WHERE id = NEW.collection_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.collections
    SET comments_count = GREATEST(0, comments_count - 1)
    WHERE id = OLD.collection_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_collection_comments_count ON public.collection_comments;
CREATE TRIGGER trg_sync_collection_comments_count
  AFTER INSERT OR DELETE ON public.collection_comments
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_collection_comments_count();

-- Backfill comments_count for any existing rows
UPDATE public.collections c
SET comments_count = sub.cnt
FROM (
  SELECT collection_id, COUNT(*)::integer AS cnt
  FROM public.collection_comments
  GROUP BY collection_id
) sub
WHERE c.id = sub.collection_id;
