# Project Instructions

This project is a Next.js 16 application using:

- React
- Supabase Auth/PostgreSQL
- Cloudinary
- Redis
- Tailwind/shadcn where already installed

Follow the repository `AGENTS.md` as the primary engineering ruleset.

Before changing Next.js code:
- Inspect the installed Next.js version.
- Read the relevant documentation in `node_modules/next/dist/docs/`.
- Follow current Next.js 16 conventions.
- Do not use deprecated `middleware.ts`; use the current `proxy.ts` convention where applicable.

Architecture:

- Supabase = source of truth
- Cloudinary = image storage/CDN
- Redis = application cache
- Next.js = application/server layer
- Browser = client/cache layer

Security:

- Never expose SUPABASE_SERVICE_ROLE_KEY.
- Never expose CLOUDINARY_API_SECRET.
- Never expose ADMIN_USER_ID.
- Never create NEXT_PUBLIC_ADMIN_USER_ID.
- Admin authorization must be verified server-side using the authenticated Supabase user ID.

Database:

- Do not store tags as comma-separated strings.
- Use images → image_tags → tags.
- Preserve foreign keys and relational integrity.

Caching:

- Use Redis for appropriate read-heavy server-side caching.
- Use cache-aside where appropriate.
- Use versioned cache keys.
- Invalidate/revalidate affected caches after mutations.
- Never expose Redis credentials to the browser.
- Never publicly cache user-specific authentication or favorite state.

Coding philosophy:

- Inspect before modifying.
- Reuse existing code.
- Prefer the smallest correct production-ready implementation.
- Do not add dependencies without a clear reason.
- Do not rewrite unrelated code.
- Security, correctness, accessibility, and error handling are never sacrificed for fewer lines.

Before major changes, read the Obsidian project documentation. After major changes, update it.

When implementing a feature or solving bugs:
1. Reference relevant `.context/` files (e.g. `api-patterns.md`, `gotchas.md`, `caching.md`) before planning or coding.
2. Understand the existing architecture and identify the smallest correct change.
3. Implement and verify the change.
4. Curate `.context/`: When solving a tricky bug or making an architectural decision, add 2–3 concise lines to `.context/gotchas.md` or `.context/decisions/`.
5. Report files changed and verification performed.