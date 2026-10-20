-- ============================================================================
-- LIKES, DISLIKES & TOTAL VIEWS MIGRATION
-- Adds support for interactive Likes, Dislikes, and View counters
--
-- Run this in your Supabase SQL Editor.
-- ============================================================================

-- 1. Ensure columns exist on public.images
ALTER TABLE public.images
    ADD COLUMN IF NOT EXISTS views integer NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS favorites_count integer NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS dislikes_count integer NOT NULL DEFAULT 0;

-- 2. Performance indexes
CREATE INDEX IF NOT EXISTS images_views_idx ON public.images (views DESC);
CREATE INDEX IF NOT EXISTS images_favorites_count_idx ON public.images (favorites_count DESC);
CREATE INDEX IF NOT EXISTS images_dislikes_count_idx ON public.images (dislikes_count DESC);

-- 3. Reactions table (persists user like / dislike choices)
CREATE TABLE IF NOT EXISTS public.image_reactions (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
    image_id uuid NOT NULL REFERENCES public.images(id) ON DELETE CASCADE,
    reaction text NOT NULL CHECK (reaction IN ('like', 'dislike')),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_user_image_reaction UNIQUE (user_id, image_id)
);

CREATE INDEX IF NOT EXISTS image_reactions_image_id_idx ON public.image_reactions(image_id);
CREATE INDEX IF NOT EXISTS image_reactions_user_id_idx ON public.image_reactions(user_id);

-- 4. RLS for image_reactions
ALTER TABLE public.image_reactions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view image_reactions" ON public.image_reactions;
CREATE POLICY "Anyone can view image_reactions"
    ON public.image_reactions FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Authenticated users can insert image_reactions" ON public.image_reactions;
CREATE POLICY "Authenticated users can insert image_reactions"
    ON public.image_reactions FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Authenticated users can update their own image_reactions" ON public.image_reactions;
CREATE POLICY "Authenticated users can update their own image_reactions"
    ON public.image_reactions FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Authenticated users can delete their own image_reactions" ON public.image_reactions;
CREATE POLICY "Authenticated users can delete their own image_reactions"
    ON public.image_reactions FOR DELETE
    USING (auth.uid() = user_id);

-- 5. Atomic RPC for toggling reactions (like / dislike)
CREATE OR REPLACE FUNCTION public.toggle_image_reaction(
    p_image_id uuid,
    p_reaction text,
    p_user_id uuid DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_user_id uuid;
    v_existing_reaction text;
    v_new_reaction text;
    v_likes_count integer;
    v_dislikes_count integer;
BEGIN
    v_user_id := coalesce(p_user_id, auth.uid());

    IF v_user_id IS NOT NULL THEN
        -- Check if reaction already exists
        SELECT reaction INTO v_existing_reaction
        FROM public.image_reactions
        WHERE user_id = v_user_id AND image_id = p_image_id;

        IF v_existing_reaction IS NULL THEN
            -- No previous reaction: insert new reaction
            INSERT INTO public.image_reactions (user_id, image_id, reaction)
            VALUES (v_user_id, p_image_id, p_reaction);
            v_new_reaction := p_reaction;

            IF p_reaction = 'like' THEN
                UPDATE public.images SET favorites_count = favorites_count + 1 WHERE id = p_image_id;
            ELSE
                UPDATE public.images SET dislikes_count = dislikes_count + 1 WHERE id = p_image_id;
            END IF;
        ELSIF v_existing_reaction = p_reaction THEN
            -- Same reaction clicked: toggle off (remove)
            DELETE FROM public.image_reactions
            WHERE user_id = v_user_id AND image_id = p_image_id;
            v_new_reaction := NULL;

            IF p_reaction = 'like' THEN
                UPDATE public.images SET favorites_count = greatest(0, favorites_count - 1) WHERE id = p_image_id;
            ELSE
                UPDATE public.images SET dislikes_count = greatest(0, dislikes_count - 1) WHERE id = p_image_id;
            END IF;
        ELSE
            -- Switching reaction (e.g. like -> dislike or vice-versa)
            UPDATE public.image_reactions
            SET reaction = p_reaction, created_at = timezone('utc'::text, now())
            WHERE user_id = v_user_id AND image_id = p_image_id;
            v_new_reaction := p_reaction;

            IF p_reaction = 'like' THEN
                UPDATE public.images
                SET favorites_count = favorites_count + 1,
                    dislikes_count = greatest(0, dislikes_count - 1)
                WHERE id = p_image_id;
            ELSE
                UPDATE public.images
                SET dislikes_count = dislikes_count + 1,
                    favorites_count = greatest(0, favorites_count - 1)
                WHERE id = p_image_id;
            END IF;
        END IF;
    ELSE
        -- Guest reaction (no user account, increment/decrement directly)
        v_new_reaction := p_reaction;
        IF p_reaction = 'like' THEN
            UPDATE public.images SET favorites_count = favorites_count + 1 WHERE id = p_image_id;
        ELSE
            UPDATE public.images SET dislikes_count = dislikes_count + 1 WHERE id = p_image_id;
        END IF;
    END IF;

    -- Return updated counts
    SELECT favorites_count, dislikes_count INTO v_likes_count, v_dislikes_count
    FROM public.images
    WHERE id = p_image_id;

    RETURN jsonb_build_object(
        'success', true,
        'reaction', v_new_reaction,
        'likes_count', coalesce(v_likes_count, 0),
        'dislikes_count', coalesce(v_dislikes_count, 0)
    );
END;
$$;

GRANT EXECUTE ON FUNCTION public.toggle_image_reaction(uuid, text, uuid) TO anon, authenticated, service_role;

-- 6. Add table to realtime publication for live multi-user sync
DO $$
BEGIN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.images;
EXCEPTION
    WHEN duplicate_object THEN NULL;
    WHEN undefined_object THEN NULL;
END $$;
