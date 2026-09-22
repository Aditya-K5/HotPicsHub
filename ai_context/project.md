# Project: GoonerHub

<!-- Human-curated. The agent-context server reads this file and never writes it. -->

A media browsing, curation, and community platform built with Next.js 16 (React 19), Supabase (PostgreSQL, Auth, Realtime), Upstash Redis (Cache-Aside), and Cloudinary (Media Storage & Transformations).

## Architecture

- **Frontend**: Next.js 16 App Router, React 19, Tailwind CSS v4, Base UI / Radix.
- **Routing & Guarding**: `proxy.ts` handles cookie refreshes and admin route authorization.
- **Database & Auth**: Supabase PostgreSQL with strict Row Level Security (RLS), stored procedures (`toggle_favorite`, `sync_favorites_count`), and trigger-based count synchronization.
- **Cache Layer**: Upstash Redis cache-aside caching with versioned keys (`v1:feed:...`) for public gallery and metadata.
- **Storage**: Cloudinary for responsive image optimization, CDN delivery, and transformations.

## Glossary

- **Public Client (`createPublicClient`)**: Supabase client using anon key without cookies; deterministic, cacheable queries.
- **Server Client (`createClient`)**: Supabase client using user session cookies for authenticated user actions.
- **Admin Client (`createAdminClient`)**: Supabase client with service_role key; bypasses RLS for system tasks.
- **Compensating Rollback**: Cleanup of Cloudinary assets if the corresponding Supabase insert fails during upload.
