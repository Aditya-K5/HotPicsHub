-- =============================================================
-- Alt Text Migration for SEO Ranking
-- Adds alt_text column to public.images for search engine optimization
-- Safe to re-run: uses IF NOT EXISTS
-- =============================================================

do $$
begin
    if not exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'images'
          and column_name  = 'alt_text'
    ) then
        alter table public.images
            add column alt_text text;
    end if;
end;
$$;
