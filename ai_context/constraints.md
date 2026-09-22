# Constraints

<!-- Human-curated. The agent-context server reads this file and never writes it. -->

## Hard rules

1. **Secret Isolation**: Never expose `SUPABASE_SERVICE_ROLE_KEY`, `CLOUDINARY_API_SECRET`, or `ADMIN_USER_ID` to the browser. Never create `NEXT_PUBLIC_ADMIN_USER_ID`.
2. **Server-Only Containment**: Any file using private server keys/tokens MUST import `'server-only'`.
3. **No Legacy Middleware**: Do not create or edit `middleware.ts`. Next.js 16 uses `proxy.ts`.
4. **Normalized Tags**: Never store tags as comma-separated strings on the `images` table. Always use `images` → `image_tags` → `tags`.
5. **Admin RBAC Verification**: Admin privileges must be validated server-side using the authenticated user session (`auth.uid() === ADMIN_USER_ID`).
6. **Compensating Rollbacks**: Always destroy Cloudinary uploads if the subsequent Supabase record insertion fails.
7. **Cache Privacy**: Never store user-specific state (`is_favorited`, auth state) in public Redis cache keys.

## Good practices

1. **Keyset Pagination**: Use cursor-based pagination `(created_at, id)` instead of `OFFSET` for gallery feeds.
2. **Versioned Cache Keys**: Prefix Redis cache keys with schema versions (e.g. `v1:feed:...`).
3. **Smallest Correct Change**: Inspect before modifying, reuse existing utilities in `lib/`, and avoid adding third-party dependencies without explicit user request.
