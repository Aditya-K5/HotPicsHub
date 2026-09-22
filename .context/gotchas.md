# Known Gotchas & Common Pitfalls

## 1. Next.js 16 Routing: `proxy.ts` vs. `middleware.ts`
> [!WARNING]
> In Next.js 16, do NOT create or rely on `middleware.ts`. The project architecture uses `proxy.ts` for edge request proxying and session refreshes. Introducing a legacy `middleware.ts` can cause double-wrapping of incoming requests and corrupt cookie synchronization.

---

## 2. Server Secret Leakage & Bundle Bleed
> [!CAUTION]
> Never import server libraries (such as `@upstash/redis` or `@supabase/supabase-js` with `service_role`) inside components marked `'use client'`.

- Always add `import 'server-only'` at the top of utility files that touch secret environment variables (`SUPABASE_SERVICE_ROLE_KEY`, `UPSTASH_REDIS_REST_TOKEN`, `CLOUDINARY_API_SECRET`).
- If a client component needs data from a secret-dependent service, fetch it via a Server Action or Route Handler.

---

## 3. The Comma-Separated Tag Anti-Pattern
Never store tags as comma-separated strings (e.g. `"blonde, outdoor, sunny"`) inside `images.tags`.
- **Consequence**: Defeats indexing, prevents full-text search optimization, makes renaming or deleting tags an expensive full-table scan, and breaks relational referential integrity.
- **Rule**: Always insert tags into `tags` (with unique slugs) and link them through `image_tags(image_id, tag_id)`.

---

## 4. Public Caching of User-Specific State
- **The Pitfall**: Caching public feed responses that embed user-specific properties (such as `is_favorited = true`).
- **Consequence**: The first user's favorite status gets cached in Redis and served to all subsequent visitors.
- **Solution**:
  - Keep public feed cached in Redis as pure content data (image URLs, dimensions, tag arrays, total favorite counts).
  - Resolve `is_favorited` on the client via React Query or a separate authenticated query (`/api/user/favorites`).

---

## 5. Orphaned Assets in Cloudinary (Missing Rollbacks)
- **The Pitfall**: Uploading a file to Cloudinary and assuming the database insert will succeed.
- **Consequence**: If validation fails or the database is temporarily unreachable, the file remains in Cloudinary, wasting storage quota and creating unreferenced "ghost" media.
- **Solution**: Always catch database errors during uploads and call `cloudinary.uploader.destroy(public_id)` before returning an error response.

---

## 6. Supabase Client Selection Confusion
Using the wrong client type can result in silent security holes or unexpected RLS errors:
- **`createPublicClient()`** (`lib/supabase/public.ts`):
  - Uses `anon` role. No request cookies.
  - Only returns `is_published = true` rows.
  - Ideal for static public endpoints and Redis-cached queries.
- **`createClient()`** (`lib/supabase/server.ts`):
  - Cookie-aware. Uses the requesting user's JWT.
  - RLS policies apply (`auth.uid() = user_id`).
  - Required for user profile changes, personal favorites, and checking auth.
- **`createAdminClient()`** (`lib/supabase/admin.ts`):
  - Uses `service_role`. Bypasses all RLS policies.
  - Reserved strictly for administrative routes, batch jobs, and server-to-server syncs.

---

## 7. Mobile Scrolling & Virtual Grid Re-renders
- When working on infinite scrolling image grids (see `diagnose-mobile-scroll.ts`), avoid passing inline object or array literals to memoized gallery item cards.
- Ensure images provide explicit width/height or `aspectRatio` styles to prevent Layout Shift (CLS) and scroll-jank on mobile devices.

---

## 8. Model Description Stats & SEO Parsing
- `models.description` stores key-value stats (`Height:`, `Weight:`, `Body Measurements:`) alongside bio text.
- Any line matching `statKeys` is extracted into structured data for JSON-LD and profile stat cards; remaining text forms the bio for Google search snippets.
- When adding new stats, update `statKeys` in `parseDescription` so they don't leak into the bio text.

