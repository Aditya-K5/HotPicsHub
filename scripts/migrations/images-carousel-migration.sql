-- ============================================
-- MULTI-PHOTO CAROUSEL FOR GALLERY & MODEL IMAGES
-- Run this in your Supabase SQL Editor
-- ============================================

ALTER TABLE public.images
  ADD COLUMN IF NOT EXISTS extra_images jsonb NOT NULL DEFAULT '[]'::jsonb;
