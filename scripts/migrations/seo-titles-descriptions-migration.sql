-- =============================================================
-- Migration: Custom SEO Titles & Descriptions for
-- Categories (Galleries), Models/Pornstars, Celebrities, & Creators
--
-- Safe to re-run: uses IF NOT EXISTS
-- =============================================================

-- 1. Categories (Galleries)
ALTER TABLE public.categories 
ADD COLUMN IF NOT EXISTS seo_title text,
ADD COLUMN IF NOT EXISTS seo_description text;

-- 2. Models (Pornstars)
ALTER TABLE public.models 
ADD COLUMN IF NOT EXISTS seo_title text,
ADD COLUMN IF NOT EXISTS seo_description text;

-- 3. Celebrities
ALTER TABLE public.celebrities 
ADD COLUMN IF NOT EXISTS seo_title text,
ADD COLUMN IF NOT EXISTS seo_description text;

-- 4. Creators
ALTER TABLE public.creators 
ADD COLUMN IF NOT EXISTS seo_title text,
ADD COLUMN IF NOT EXISTS seo_description text;
