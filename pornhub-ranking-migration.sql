-- =============================================================
-- Pornhub Ranking Migration
-- Adds columns to track Pornhub performer rankings & view counts
-- =============================================================

ALTER TABLE public.models
    ADD COLUMN IF NOT EXISTS pornhub_rank integer,
    ADD COLUMN IF NOT EXISTS pornhub_views bigint,
    ADD COLUMN IF NOT EXISTS pornhub_slug text,
    ADD COLUMN IF NOT EXISTS rank_updated_at timestamp with time zone;

-- Index for ordering models by rank (ranked models first, then unranked)
CREATE INDEX IF NOT EXISTS models_pornhub_rank_idx 
    ON public.models (pornhub_rank ASC NULLS LAST);
