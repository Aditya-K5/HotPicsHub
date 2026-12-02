-- ============================================
-- USER COLLECTIONS (LINKS & PHOTOS ONLY) MIGRATION
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. Collections table
CREATE TABLE IF NOT EXISTS public.collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 120),
  description text CHECK (description IS NULL OR char_length(description) <= 600),
  slug text NOT NULL UNIQUE,
  visibility text NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'unlisted', 'private')),
  cover_image_url text,
  items_count integer NOT NULL DEFAULT 0,
  views integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Collection items table (links & photos ONLY)
CREATE TABLE IF NOT EXISTS public.collection_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id uuid NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  item_type text NOT NULL CHECK (item_type IN ('link', 'photo')),
  title text CHECK (title IS NULL OR char_length(title) <= 160),
  note text CHECK (note IS NULL OR char_length(note) <= 400),
  -- For 'link' items
  url text,
  -- For 'photo' items (uploaded via Cloudinary or linked to public.images)
  image_id uuid REFERENCES public.images(id) ON DELETE SET NULL,
  photo_url text,
  cloudinary_public_id text,
  width integer,
  height integer,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT collection_items_payload_check CHECK (
    (item_type = 'link' AND url IS NOT NULL AND char_length(trim(url)) > 0)
    OR
    (item_type = 'photo' AND photo_url IS NOT NULL AND char_length(trim(photo_url)) > 0)
  )
);

-- 3. Indexes
CREATE INDEX IF NOT EXISTS collections_user_updated_idx
  ON public.collections(user_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS collections_visibility_updated_idx
  ON public.collections(visibility, updated_at DESC);

CREATE INDEX IF NOT EXISTS collections_slug_idx
  ON public.collections(slug);

CREATE INDEX IF NOT EXISTS collection_items_collection_pos_idx
  ON public.collection_items(collection_id, position ASC, created_at DESC);

-- 4. Keep collections.items_count and updated_at in sync
CREATE OR REPLACE FUNCTION public.sync_collection_items_count()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.collections
    SET items_count = items_count + 1,
        updated_at = now(),
        cover_image_url = COALESCE(
          cover_image_url,
          CASE WHEN NEW.item_type = 'photo' THEN NEW.photo_url ELSE NULL END
        )
    WHERE id = NEW.collection_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.collections
    SET items_count = GREATEST(0, items_count - 1),
        updated_at = now()
    WHERE id = OLD.collection_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_collection_items_count ON public.collection_items;
CREATE TRIGGER trg_sync_collection_items_count
  AFTER INSERT OR DELETE ON public.collection_items
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_collection_items_count();

-- 5. Row Level Security
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collection_items ENABLE ROW LEVEL SECURITY;

-- Collections SELECT: public & unlisted are readable by anyone; private only by owner
DROP POLICY IF EXISTS "Collections are readable based on visibility" ON public.collections;
CREATE POLICY "Collections are readable based on visibility"
  ON public.collections FOR SELECT
  USING (visibility IN ('public', 'unlisted') OR auth.uid() = user_id);

-- Collections INSERT/UPDATE/DELETE: owner only
DROP POLICY IF EXISTS "Users can create their own collections" ON public.collections;
CREATE POLICY "Users can create their own collections"
  ON public.collections FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own collections" ON public.collections;
CREATE POLICY "Users can update their own collections"
  ON public.collections FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own collections" ON public.collections;
CREATE POLICY "Users can delete their own collections"
  ON public.collections FOR DELETE
  USING (auth.uid() = user_id);

-- Collection items SELECT: follows parent collection visibility
DROP POLICY IF EXISTS "Collection items readable based on collection visibility" ON public.collection_items;
CREATE POLICY "Collection items readable based on collection visibility"
  ON public.collection_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.collections c
      WHERE c.id = collection_id
        AND (c.visibility IN ('public', 'unlisted') OR c.user_id = auth.uid())
    )
  );

-- Collection items INSERT/UPDATE/DELETE: owner of the collection
DROP POLICY IF EXISTS "Users can manage items in their own collections" ON public.collection_items;
CREATE POLICY "Users can manage items in their own collections"
  ON public.collection_items FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (
      SELECT 1 FROM public.collections c
      WHERE c.id = collection_id AND c.user_id = auth.uid()
    )
  );
