-- Add thumbnail_url to categories
ALTER TABLE public.categories 
ADD COLUMN IF NOT EXISTS thumbnail_url text;

-- Add a column to store cloudinary public ID for proper deletion if needed
ALTER TABLE public.categories 
ADD COLUMN IF NOT EXISTS cloudinary_public_id text;

-- Add is_top_category boolean
ALTER TABLE public.categories 
ADD COLUMN IF NOT EXISTS is_top_category boolean default false not null;
