# Engineering & Code Conventions

## 1. Next.js 16 Framework Conventions
- **App Router**: Use React Server Components (RSC) by default. Add `'use client'` only when state, effects, or browser event listeners are required.
- **Proxy Layer over Middleware**: Next.js 16 deprecates legacy `middleware.ts` patterns in favor of `proxy.ts` where applicable. Route protection and cookie refresh logic resides in `proxy.ts`.
- **Secret Isolation with `server-only`**:
  All files handling database credentials, Upstash Redis keys, or Cloudinary secrets must import:
  ```typescript
  import 'server-only'
  ```
  This guarantees that server logic is never inadvertently leaked into client bundles.

---

## 2. Database & Schema Conventions
- **Relational Integrity over Strings**:
  Never store tags or categories as comma-separated or JSON strings on the `images` table. Always use normalized junction tables:
  ```
  images (id, title, url, is_published, ...)
    └── image_tags (image_id, tag_id)
          └── tags (id, name, slug)
  ```
- **Naming**:
  - Tables and database columns: `snake_case` (e.g. `is_published`, `favorites_count`).
  - TypeScript types and interfaces: `PascalCase` (e.g. `GalleryImage`, `Tag`).
  - TypeScript functions, variables, and route files: `camelCase` or `kebab-case`.
- **Foreign Keys**: Always define explicit `ON DELETE CASCADE` or `RESTRICT` constraints to prevent orphaned relational records.

---

## 3. Security Rules
- **Never Expose Critical Secrets**:
  - Never prefix sensitive environment variables with `NEXT_PUBLIC_`.
  - Specifically forbidden: `NEXT_PUBLIC_ADMIN_USER_ID`, `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_REDIS_TOKEN`, `NEXT_PUBLIC_CLOUDINARY_API_SECRET`.
- **Admin Verification**:
  Admin status must always be verified on the server side using the authenticated user session from Supabase Auth (`auth.uid() == process.env.ADMIN_USER_ID`), never trusted from client-submitted payload headers or cookies.

---

## 4. UI & Styling Conventions
- **Styling**: Vanilla CSS and Tailwind CSS v4. Use `cn()` (`clsx` + `tailwind-merge`) for conditional class combinations.
- **Design Principles**:
  - Dark mode by default (`next-themes`).
  - High performance transitions, responsive image aspect ratios, skeleton loaders for image feeds.
- **Notifications**: Use `sonner` for toast notifications:
  ```typescript
  import { toast } from 'sonner'
  toast.success('Image saved successfully')
  ```
- **Icons**: Use `lucide-react` icons.

---

## 5. Development Philosophy
1. **Inspect before modifying**: Read existing files, schemas, and types before making changes.
2. **Reuse existing code**: Leverage existing utilities in `lib/` and components in `components/`.
3. **Smallest correct implementation**: Avoid speculative abstractions, bloated helpers, or unnecessary third-party libraries.
4. **Preserve comments and docstrings**: Maintain existing code integrity and documentation unless specifically instructed to refactor.
