<!-- TokenCap v1.6 Savings: baseline 327,779 tok → actual 62,836 tok (80.8% saved) -->
# AI ENTRY POINT

This repository has been indexed by TokenCap.

Before analyzing files, read:

.tokencap/agent/START_HERE.md

Use:

- .tokencap/agent/agent-pack.md
- .tokencap/agent/allowed-context.json
- .tokencap/agent/context-manifest.json

Do not rediscover the repository from scratch.

---

# TokenCap Snapshot

| Field | Value |
| --- | --- |
| Generated | 2026-09-21T17:54:51.266Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed(1) - Copy |
| Profile | balanced |
| Selected files | 83 |
| Source bytes | 219993 |
| Estimated source tokens | 55098 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | AGENTS.md > CLAUDE.md > next.config.mjs > package.json > tsconfig.json |
| Primary anchors | AGENTS.md, CLAUDE.md, next.config.mjs |
| Changed files | 2 |
| TODO notes | 0 |
| File budget used | 92% |
| Source budget used | 100% |
| Token estimate | 55098 |
| Contents mode | enabled |

## Handoff Guidelines

- Preserve user changes; avoid reverting unrelated work.
- Start with changed files and files marked `high-signal` in the manifest.
- Treat the Git diff as intent and verify changes in source files.
- Update this snapshot after meaningful edits or before handing off.

## Git Snapshot

| Field | Value |
| --- | --- |
| Branch | main |
| Git root | C:/Users/ap106/Downloads/V0-fixed(1) - Copy |

Recent commits:
```text
704b85c feat: add creator management pages, admin upload tools, and related components
8b5dede feat: add public directory pages for celebrities and pornstars
9a008f1 feat: add admin dashboard management panels, public celebrity pages, and backend data queries
c347116 feat: add pornstar directory page, model grid, and model card components
5a8eaae feat: add automated weekly Pornhub rank synchronization service and cron jobs
d9d4b94 feat: add pornstar directory page, model components, and Pornhub ranking synchronization tools
34d8c96 feat: add model and pornstar directory pages, layout components, and sitemap
8686838 feat: add photo exploration app, image viewer modal, and gallery components
```

Status:
```text
 M AGENTS.md
 M CLAUDE.md
```

## Project Map

```text
.agents/
.agents/rules/
.github/
.github/workflows/
.vercel/
.vscode/
app/
app/(public)/
app/(public)/categories/
app/(public)/categories/[slug]/
app/(public)/celebrities/
app/(public)/celebrity/
app/(public)/celebrity/[slug]/
app/(public)/creator/
app/(public)/creator/[slug]/
app/(public)/creators/
app/(public)/favorites/
app/(public)/login/
app/(public)/models/
app/(public)/models/[slug]/
app/(public)/photo/
app/(public)/photo/[id]/
app/(public)/pornstar/
app/(public)/register/
app/(public)/tags/
app/(public)/tags/[slug]/
app/admin/
app/admin/bulk-upload/
app/admin/categories/
app/admin/celebrities/
app/admin/creators/
app/admin/images/
app/admin/models/
app/admin/pornstars/
app/admin/tags/
app/admin/upload/
app/api/
app/api/admin/
app/api/admin/celebrities/
app/api/admin/celebrities/[id]/
app/api/admin/creators/
app/api/admin/creators/[id]/
app/api/admin/indexnow/
app/api/admin/models/
app/api/admin/models/[id]/
app/api/admin/upload/
app/api/auth/
app/api/auth/login/
app/api/auth/logout/
app/api/auth/register/
app/api/cron/
app/api/cron/sync-pornhub-ranks/
app/api/events/
app/api/images/
app/api/images/related/
app/api/models/
app/api/models/[slug]/
app/api/recommendations/
app/api/search/
app/api/search/suggestions/
components/
components/providers/
components/seo/
components/ui/
lib/
lib/actions/
lib/cache/
lib/data/
lib/hooks/
lib/queries/
lib/recommendation/
lib/seo/
lib/services/
lib/supabase/
public/
scripts/
test/
test-results/
.agents/rules/ponytail.md
.github/workflows/sync-pornhub-ranks.yml
.vercel/README.txt
.vercel/project.json
.vscode/settings.json
AGENTS.md
CLAUDE.md
PRD.md
app/(public)/categories/[slug]/loading.tsx
app/(public)/categories/[slug]/page.tsx
app/(public)/categories/loading.tsx
app/(public)/categories/page.tsx
app/(public)/celebrities/page.tsx
app/(public)/celebrity/[slug]/loading.tsx
app/(public)/celebrity/[slug]/page.tsx
app/(public)/celebrity/loading.tsx
app/(public)/celebrity/page.tsx
app/(public)/creator/[slug]/loading.tsx
app/(public)/creator/[slug]/page.tsx
app/(public)/creator/loading.tsx
app/(public)/creator/page.tsx
app/(public)/creators/page.tsx
app/(public)/favorites/loading.tsx
app/(public)/favorites/page.tsx
app/(public)/loading.tsx
app/(public)/login/page.tsx
app/(public)/models/[slug]/loading.tsx
app/(public)/models/[slug]/page.tsx
app/(public)/models/loading.tsx
app/(public)/models/page.tsx
app/(public)/page.tsx
app/(public)/photo/[id]/page.tsx
app/(public)/pornstar/loading.tsx
app/(public)/pornstar/page.tsx
app/(public)/register/page.tsx
app/(public)/tags/[slug]/page.tsx
app/(public)/tags/page.tsx
app/admin/bulk-upload/page.tsx
app/admin/categories/page.tsx
app/admin/celebrities/page.tsx
app/admin/creators/page.tsx
app/admin/images/page.tsx
app/admin/layout.tsx
app/admin/models/page.tsx
app/admin/page.tsx
app/admin/pornstars/page.tsx
app/admin/tags/page.tsx
app/admin/upload/page.tsx
app/api/admin/celebrities/[id]/route.ts
app/api/admin/celebrities/route.ts
app/api/admin/creators/[id]/route.ts
app/api/admin/creators/route.ts
app/api/admin/indexnow/route.ts
app/api/admin/models/[id]/route.ts
app/api/admin/models/route.ts
app/api/admin/upload/route.ts
app/api/auth/login/route.ts
app/api/auth/logout/route.ts
app/api/auth/register/route.ts
app/api/cron/sync-pornhub-ranks/route.ts
app/api/events/route.ts
app/api/images/related/route.ts
app/api/images/route.ts
app/api/models/[slug]/route.ts
app/api/models/route.ts
app/api/recommendations/route.ts
app/api/search/suggestions/route.ts
app/globals.css
app/layout.tsx
app/manifest.ts
app/not-found.tsx
app/robots.ts
app/sitemap.ts
category-thumbnail-migration.sql
celebrities-migration.sql
check-users.ts
components.json
components/add-celebrity-modal.tsx
components/add-creator-modal.tsx
components/add-model-modal.tsx
components/admin-categories.tsx
components/admin-images.tsx
components/admin-tags.tsx
components/age-gate.tsx
components/auth-form.tsx
components/bulk-uploader.tsx
components/celebrity-card.tsx
components/celebrity-form.tsx
components/celebrity-grid.tsx
components/celebrity-management.tsx
components/celebrity-selector.tsx
components/cloudinary-uploader.tsx
components/creator-card.tsx
components/creator-form.tsx
components/creator-grid.tsx
components/creator-management.tsx
components/creator-selector.tsx
components/dots-ring.tsx
components/explore-app.tsx
components/favorite-count-badge.tsx
components/footer.tsx
components/image-skeleton.tsx
components/image-viewer-modal.tsx
components/model-card.tsx
components/model-form.tsx
components/model-gallery.tsx
components/model-grid.tsx
components/model-management.tsx
components/model-selector.tsx
components/providers/query-provider.tsx
components/seo/breadcrumbs.tsx
components/seo/faq-section.tsx
components/seo/indexnow-admin-card.tsx
components/seo/json-ld.tsx
components/sidebar.tsx
components/tag-combobox.tsx
components/theme-provider.tsx
components/ui/button.tsx
components/ui/cld-image.tsx
components/user-icon.tsx
creators-migration.sql
favorites-counter-migration.sql
lib/actions/auth-actions.ts
lib/actions/image-actions.ts
lib/actions/model-actions.ts
lib/actions/taxonomy-actions.ts
lib/auth-admin.ts
lib/cache/http.ts
lib/cache/index.ts
lib/cache/invalidate.ts
lib/cache/keys.ts
lib/cache/logger.ts
lib/cache/policy.ts
lib/cache/redis.ts
lib/cache/store.ts
lib/data/gallery-queries.ts
lib/data/pornhub-top100-seed.json
lib/data/public-gallery.ts
lib/event-buffer.ts
lib/hooks/use-dwell-tracker.ts
lib/hooks/use-favorite-counts.ts
lib/normalize.ts
... 49 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| AGENTS.md | 785 | 120 | changed |
| CLAUDE.md | 2083 | 120 | changed |
| next.config.mjs | 2012 | 70 | project-metadata |
| package.json | 1191 | 70 | project-metadata |
| tsconfig.json | 647 | 70 | project-metadata |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| test/admin-invalidation-wiring.test.ts | 4462 | 18 | test |
| test/cache-invalidation.test.ts | 3318 | 18 | test |
| test/cache-keys.test.ts | 4325 | 18 | test |
| test/cache-policy.test.ts | 3491 | 18 | test |
| test/cache-store.test.ts | 8091 | 18 | test |
| test/react-query.test.ts | 1929 | 18 | test |
| .agents/rules/ponytail.md | 2525 | 0 | context |
| .github/workflows/sync-pornhub-ranks.yml | 1647 | 0 | context |
| .vercel/project.json | 120 | 0 | context |
| .vscode/settings.json | 122 | 0 | context |
| app/(public)/categories/[slug]/loading.tsx | 602 | 0 | context |
| app/(public)/categories/[slug]/page.tsx | 9698 | 0 | context |
| app/(public)/categories/loading.tsx | 834 | 0 | context |
| app/(public)/categories/page.tsx | 7773 | 0 | context |
| app/(public)/celebrities/page.tsx | 119 | 0 | context |
| app/(public)/celebrity/[slug]/loading.tsx | 376 | 0 | context |
| app/(public)/celebrity/loading.tsx | 372 | 0 | context |
| app/(public)/celebrity/page.tsx | 4709 | 0 | context |
| app/(public)/creator/[slug]/loading.tsx | 374 | 0 | context |
| app/(public)/creator/loading.tsx | 370 | 0 | context |
| app/(public)/creator/page.tsx | 4698 | 0 | context |
| app/(public)/creators/page.tsx | 114 | 0 | context |
| app/(public)/favorites/loading.tsx | 494 | 0 | context |
| app/(public)/favorites/page.tsx | 2644 | 0 | context |
| app/(public)/loading.tsx | 319 | 0 | context |
| app/(public)/login/page.tsx | 320 | 0 | context |
| app/(public)/models/[slug]/loading.tsx | 372 | 0 | context |
| app/(public)/models/loading.tsx | 369 | 0 | context |
| app/(public)/models/page.tsx | 145 | 0 | context |
| app/(public)/page.tsx | 3953 | 0 | context |
| app/(public)/pornstar/loading.tsx | 371 | 0 | context |
| app/(public)/pornstar/page.tsx | 5831 | 0 | context |
| app/(public)/register/page.tsx | 335 | 0 | context |
| app/(public)/tags/[slug]/page.tsx | 9258 | 0 | context |
| app/(public)/tags/page.tsx | 6695 | 0 | context |
| app/admin/bulk-upload/page.tsx | 471 | 0 | context |
| app/admin/categories/page.tsx | 377 | 0 | context |
| app/admin/celebrities/page.tsx | 1321 | 0 | context |
| app/admin/creators/page.tsx | 1312 | 0 | context |
| app/admin/images/page.tsx | 747 | 0 | context |
| app/admin/layout.tsx | 402 | 0 | context |
| app/admin/models/page.tsx | 1232 | 0 | context |
| app/admin/page.tsx | 5682 | 0 | context |
| app/admin/pornstars/page.tsx | 126 | 0 | context |
| app/admin/tags/page.tsx | 457 | 0 | context |
| app/admin/upload/page.tsx | 475 | 0 | context |
| app/api/admin/celebrities/[id]/route.ts | 6716 | 0 | context |
| app/api/admin/celebrities/route.ts | 4362 | 0 | context |
| app/api/admin/creators/[id]/route.ts | 6721 | 0 | context |
| app/api/admin/creators/route.ts | 4352 | 0 | context |
| app/api/admin/indexnow/route.ts | 2692 | 0 | context |
| app/api/admin/models/[id]/route.ts | 6414 | 0 | context |
| app/api/admin/models/route.ts | 4114 | 0 | context |
| app/api/admin/upload/route.ts | 7938 | 0 | context |
| app/api/auth/login/route.ts | 624 | 0 | context |
| app/api/auth/logout/route.ts | 358 | 0 | context |
| app/api/auth/register/route.ts | 846 | 0 | context |
| app/api/cron/sync-pornhub-ranks/route.ts | 2833 | 0 | context |
| app/api/events/route.ts | 5025 | 0 | context |
| app/api/images/related/route.ts | 8710 | 0 | context |
| app/api/images/route.ts | 2294 | 0 | context |
| app/api/models/[slug]/route.ts | 1676 | 0 | context |
| app/api/models/route.ts | 864 | 0 | context |
| app/api/recommendations/route.ts | 9995 | 0 | context |
| app/api/search/suggestions/route.ts | 1637 | 0 | context |
| app/globals.css | 5816 | 0 | context |
| app/layout.tsx | 4614 | 0 | context |
| app/manifest.ts | 806 | 0 | context |
| app/not-found.tsx | 4937 | 0 | context |
| app/robots.ts | 355 | 0 | context |
| app/sitemap.ts | 7325 | 0 | context |
| category-thumbnail-migration.sql | 407 | 0 | context |
| celebrities-migration.sql | 3913 | 0 | context |
| check-users.ts | 2400 | 0 | context |
| components/ui/cld-image.tsx | 185 | 0 | context |
| pnpm-workspace.yaml | 49 | 0 | context |
| search-logic-test.mjs | 0 | 0 | context |

## Changed Files

-  M AGENTS.md
-  M CLAUDE.md

## Git Diff Snippets

### Unstaged Changes Diff

```diff
diff --git a/AGENTS.md b/AGENTS.md
index 643577d..5e87e02 100644
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -7,3 +7,6 @@ This version has breaking changes — APIs, conventions, and file structure may
 This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.
 
 <!-- END:nextjs-agent-rules -->
+
+
+Before major changes, read the Obsidian project documentation. After major changes, update it.
\ No newline at end of file
diff --git a/CLAUDE.md b/CLAUDE.md
index 2694cbb..4d7daac 100644
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -56,6 +56,8 @@ Coding philosophy:
 - Do not rewrite unrelated code.
 - Security, correctness, accessibility, and error handling are never sacrificed for fewer lines.
 
+Before major changes, read the Obsidian project documentation. After major changes, update it.
+
 When implementing a feature:
 1. Understand the existing architecture.
 2. Identify the smallest correct change.
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### AGENTS.md

| Field | Value |
| --- | --- |
| Bytes | 785 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


Before major changes, read the Obsidian project documentation. After major changes, update it.
```

### CLAUDE.md

| Field | Value |
| --- | --- |
| Bytes | 2083 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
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

When implementing a feature:
1. Understand the existing architecture.
2. Identify the smallest correct change.
3. Implement it.
4. Verify it.
5. Report files changed and verification performed.
```

### next.config.mjs

| Field | Value |
| --- | --- |
| Bytes | 2012 |
| Score | 70 |
| Why | project-metadata |
| Status | Full content |


```mjs
/** @type {import('next').NextConfig} */

// Fail fast at build time when required environment variables are missing.
// NEXT_PUBLIC_* values are inlined into the bundle during the build, so a
// missing value here would otherwise surface later as a runtime 500
// ("Your project's URL and Key are required to create a Supabase client!")
// on every request that passes through the proxy.
const REQUIRED_ENV_VARS = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
]

const missingRequired = REQUIRED_ENV_VARS.filter((name) => !process.env[name])
if (missingRequired.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingRequired.join(', ')}\n` +
      'Set them in .env.local for local development, or in your Vercel project\n' +
      'under Settings → Environment Variables, then redeploy.',
  )
}

// Admin/upload features break silently without these — warn but don't block
// the build, since the public site works without them.
const ADMIN_ENV_VARS = [
  'SUPABASE_SERVICE_ROLE_KEY',
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET',
  'ADMIN_USER_ID',
]
const missingAdmin = ADMIN_ENV_VARS.filter((name) => !process.env[name])
if (missingAdmin.length > 0) {
  console.warn(
    `[next.config] Warning: admin/upload env vars missing: ${missingAdmin.join(', ')}\n` +
      'Public pages will work, but /admin uploads and the service-role client will not.',
  )
}

const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '15mb',
    },
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/models',
        destination: '/pornstar',
        permanent: true,
      },
      {
        source: '/pornstars',
        destination: '/pornstar',
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/pornstar/:slug',
        destination: '/models/:slug',
      },
    ]
  },
}

export default nextConfig
```

### package.json

| Field | Value |
| --- | --- |
| Bytes | 1191 |
| Score | 70 |
| Why | project-metadata |
| Status | Full content |


```json
{
  "name": "my-project",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "sync:ranks": "tsx scripts/sync-pornhub-ranks.ts",
    "sync:ranks:daemon": "tsx scripts/cron-weekly-sync.ts"
  },
  "dependencies": {
    "@base-ui/react": "^1.5.0",
    "@supabase/ssr": "^0.12.6",
    "@supabase/supabase-js": "^2.115.0",
    "@tanstack/react-query": "^5.103.1",
    "@upstash/redis": "^1.38.4",
    "@vercel/analytics": "1.6.1",
    "class-variance-authority": "^0.7.1",
    "cloudinary": "^2.11.0",
    "clsx": "^2.1.1",
    "lucide-react": "^1.16.0",
    "next": "16.3.3",
    "next-cloudinary": "^6.19.2",
    "next-themes": "^0.4.6",
    "react": "^19",
    "react-dom": "^19",
    "server-only": "^0.0.1",
    "shadcn": "^4.11.0",
    "sonner": "^2.0.8",
    "tailwind-merge": "^3.3.1",
    "tw-animate-css": "^1.4.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.3",
    "@types/node": "^24",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "playwright": "^1.63.0",
    "postcss": "^8.5",
    "tailwindcss": "^4.3.3",
    "tsx": "^4.23.13",
    "typescript": "5.7.3"
  }
}
```

### tsconfig.json

| Field | Value |
| --- | --- |
| Bytes | 647 |
| Score | 70 |
| Why | project-metadata |
| Status | Full content |


```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "target": "ES6",
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

### .vercel/README.txt

| Field | Value |
| --- | --- |
| Bytes | 520 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```txt
> Why do I have a folder named ".vercel" in my project?
The ".vercel" folder is created when you link a directory to a Vercel project.

> What does the "project.json" file contain?
The "project.json" file contains:
- The ID of the Vercel project that you linked ("projectId")
- The ID of the user or team your Vercel project is owned by ("orgId")

> Should I commit the ".vercel" folder?
No, you should not share the ".vercel" folder with anyone.
Upon creation, it will be automatically added to your ".gitignore" file.
```

### test/admin-invalidation-wiring.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4462 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  CACHE_TAG,
  imageChangeTags,
  modelChangeTags,
  categoryChangeTags,
  taxonomyChangeTags,
  shouldBumpSearchVersion,
} from '@/lib/cache/keys'

describe('admin mutation invalidation wiring (Phase 14)', () => {
  test('image upload: invalidates images, category, model, and bumps search', () => {
    const context = {
      categorySlugs: ['curvy'],
      modelSlugs: ['elena-k'],
      relatedChanged: false,
      searchChanged: true,
    }
    const tags = imageChangeTags(context)
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
    assert.ok(tags.includes(CACHE_TAG.model('elena-k')))
    assert.equal(tags.includes(CACHE_TAG.related), false)
    assert.equal(shouldBumpSearchVersion(context), true)
  })

  test('image edit: changing category invalidates both old and new category tags and related', () => {
    const context = {
      categorySlugs: ['blonde', 'brunette'],
      modelSlugs: ['elena-k', 'elena-k'],
      relatedChanged: true,
      searchChanged: true,
    }
    const tags = imageChangeTags(context)
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('blonde')))
    assert.ok(tags.includes(CACHE_TAG.category('brunette')))
    assert.ok(tags.includes(CACHE_TAG.model('elena-k')))
    assert.ok(tags.includes(CACHE_TAG.related))
    assert.equal(shouldBumpSearchVersion(context), true)
  })

  test('image edit: metadata-only edit does not invalidate related images', () => {
    const context = {
      categorySlugs: ['blonde', 'blonde'],
      modelSlugs: ['elena-k', 'elena-k'],
      relatedChanged: false,
      searchChanged: true,
    }
    const tags = imageChangeTags(context)
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.equal(tags.includes(CACHE_TAG.related), false)
    assert.equal(shouldBumpSearchVersion(context), true)
  })

  test('image deletion: invalidates images, category, model, and related images', () => {
    const context = {
      categorySlugs: ['petite'],
      modelSlugs: ['sara-j'],
      relatedChanged: true,
      searchChanged: true,
    }
    const tags = imageChangeTags(context)
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('petite')))
    assert.ok(tags.includes(CACHE_TAG.model('sara-j')))
    assert.ok(tags.includes(CACHE_TAG.related))
  })

  test('model create: invalidates models list, images, and model slug', () => {
    const tags = modelChangeTags(['new-model'])
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.model('new-model')))
  })

  test('model update/rename: invalidates old and new model slugs and related', () => {
    const tags = modelChangeTags(['old-slug', 'new-slug'], { relatedChanged: true })
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.model('old-slug')))
    assert.ok(tags.includes(CACHE_TAG.model('new-slug')))
    assert.ok(tags.includes(CACHE_TAG.related))
  })

  test('model delete: invalidates models list, images, and model slug', () => {
    const tags = modelChangeTags(['deleted-model'], { relatedChanged: true })
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.model('deleted-model')))
    assert.ok(tags.includes(CACHE_TAG.related))
  })

  test('category create/rename/delete: invalidates categories, images, and category slugs', () => {
    const tags = categoryChangeTags(['curvy', 'voluptuous'])
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
    assert.ok(tags.includes(CACHE_TAG.category('voluptuous')))
  })

  test('category thumbnail update: invalidates categories list', () => {
    const tags = categoryChangeTags([])
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
  })

  test('tag create/delete: invalidates search taxonomy and images', () => {
    const tags = taxonomyChangeTags()
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.equal(tags.includes(CACHE_TAG.related), false)
  })
})
```

### test/cache-invalidation.test.ts

| Field | Value |
| --- | --- |
| Bytes | 3318 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  CACHE_TAG,
  categoryChangeTags,
  imageChangeTags,
  modelChangeTags,
  shouldBumpSearchVersion,
  taxonomyChangeTags,
} from '@/lib/cache/keys'

describe('image mutations invalidate the right caches', () => {
  test('a new image drops image lists and both scoped pages', () => {
    const tags = new Set(
      imageChangeTags({
        categorySlugs: ['curvy'],
        modelSlugs: ['gal-gadot'],
        relatedChanged: false,
        searchChanged: true,
      })
    )

    assert.equal(tags.has(CACHE_TAG.images), true)
    assert.equal(tags.has(CACHE_TAG.category('curvy')), true)
    assert.equal(tags.has(CACHE_TAG.model('gal-gadot')), true)
    assert.equal(tags.has(CACHE_TAG.related), false, 'similarity graph did not change')
    assert.equal(shouldBumpSearchVersion({ searchChanged: true }), true)
  })

  test('changing an image category drops BOTH categories', () => {
    const tags = imageChangeTags({
      categorySlugs: ['curvy', 'petite'],
      modelSlugs: [null, undefined, ''],
      relatedChanged: true,
      searchChanged: true,
    })

    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
    assert.ok(tags.includes(CACHE_TAG.category('petite')))
    assert.ok(tags.includes(CACHE_TAG.related))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.equal(tags.some((tag) => tag.startsWith('model:')), false)
  })

  test('metadata-only edits do not churn related-image caches', () => {
    const tags = imageChangeTags({ searchChanged: true })
    assert.deepEqual(tags, [CACHE_TAG.images])
    assert.equal(shouldBumpSearchVersion({ searchChanged: true }), true)
    assert.equal(shouldBumpSearchVersion({ searchChanged: false }), false)
    assert.equal(shouldBumpSearchVersion({}), false)
  })

  test('publishing or unpublishing invalidates the list cache', () => {
    assert.deepEqual(imageChangeTags({}), [CACHE_TAG.images])
  })
})

describe('taxonomy and model mutations', () => {
  test('renaming a model drops the models, images and both model memo keys', () => {
    const tags = modelChangeTags(['old-slug', 'new-slug'], { relatedChanged: true })
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.related))
    assert.ok(tags.includes(CACHE_TAG.model('old-slug')))
    assert.ok(tags.includes(CACHE_TAG.model('new-slug')))
  })

  test('renaming a category drops the categories list and the category pages', () => {
    const tags = categoryChangeTags(['curvy'])
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
  })

  test('tag changes only affect search-visible payloads', () => {
    const tags = taxonomyChangeTags()
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.equal(tags.includes(CACHE_TAG.related), false)
  })

  test('empty slug values are never turned into tags', () => {
    const tags = imageChangeTags({ categorySlugs: [null, '', undefined] })
    assert.deepEqual(tags, [CACHE_TAG.images])
  })
})
```

### test/cache-keys.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4325 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  CACHE_NAMESPACE,
  CACHE_TAG,
  categoryChangeTags,
  cacheKeys,
  hashFilters,
  imageChangeTags,
  modelChangeTags,
  shouldBumpSearchVersion,
  stableStringify,
  taxonomyChangeTags,
} from '@/lib/cache/keys'
import { isCacheLoggingEnabled, maskKeyForLog } from '@/lib/cache/logger'
import { normalizeSearchTerm } from '@/lib/normalize'

describe('cache keys — namespace', () => {
  test('every key lives under the versioned namespace', () => {
    const keys = [
      cacheKeys.modelsList(),
      cacheKeys.modelDetail('gal-gadot'),
      cacheKeys.modelImages('gal-gadot', 2, 24),
      cacheKeys.categoriesList(),
      cacheKeys.categoriesWithCounts(),
      cacheKeys.imagesHome(),
      cacheKeys.imagesForModel('model-id'),
      cacheKeys.imagesForCategory('category-id'),
      cacheKeys.imagesBrowse({ page: 1, limit: 20 }),
      cacheKeys.searchImages(3, { q: 'pink hair', page: 1 }),
      cacheKeys.searchSuggestions(3, 'pink hair'),
      cacheKeys.relatedImages('image-id', 48),
      cacheKeys.searchVersion(),
      cacheKeys.tagSet(CACHE_TAG.images),
    ]

    for (const key of keys) {
      assert.ok(
        key.startsWith(`${CACHE_NAMESPACE}:`),
        `expected ${key} to start with the cache namespace`
      )
    }
  })

  test('a namespace bump invalidates everything by construction', () => {
    assert.equal(CACHE_NAMESPACE, 'gallery:v1')
    assert.match(cacheKeys.searchImages(7, { page: 1 }), /:search:v7:images:/)
  })
})

describe('cache keys — deterministic filters', () => {
  test('property order does not change the hash', () => {
    const a = hashFilters({ page: 1, category: 'curvy', limit: 20 })
    const b = hashFilters({ limit: 20, category: 'curvy', page: 1 })
    assert.equal(a, b)
  })

  test('empty and undefined values are ignored', () => {
    const withEmpty = hashFilters({ page: 1, category: undefined, q: '', limit: 20 })
    const withoutThem = hashFilters({ page: 1, limit: 20 })
    assert.equal(withEmpty, withoutThem)
    assert.equal(stableStringify({ page: 1, q: null }), 'page=1')
  })

  test('different filters produce different hashes', () => {
    assert.notEqual(
      hashFilters({ page: 1, limit: 20 }),
      hashFilters({ page: 2, limit: 20 })
    )
    assert.notEqual(
      hashFilters({ category: 'curvy' }),
      hashFilters({ category: 'petite' })
    )
  })

  test('a query string parses to the same key regardless of parameter order', () => {
    const first = new URLSearchParams('page=1&category=curvy&limit=20')
    const second = new URLSearchParams('limit=20&category=curvy&page=1')
    const toFilters = (params: URLSearchParams) => ({
      page: params.get('page'),
      category: params.get('category'),
      limit: params.get('limit'),
    })
    assert.equal(hashFilters(toFilters(first)), hashFilters(toFilters(second)))
  })
})

describe('search term normalisation', () => {
  test('trim, case and repeated whitespace collapse to one key', () => {
    const expected = normalizeSearchTerm('pink hair')
    for (const variant of [' Pink Hair ', 'pink hair', 'PINK   HAIR', 'pink\thair']) {
      assert.equal(normalizeSearchTerm(variant), expected)
    }
  })

  test('empty input normalises to an empty key', () => {
    assert.equal(normalizeSearchTerm('   '), '')
    assert.equal(normalizeSearchTerm(null), '')
  })

  test('meaningful multi-word phrases are preserved', () => {
    assert.equal(normalizeSearchTerm('Gal Gadot'), 'gal gadot')
    assert.equal(normalizeSearchTerm('curvy'), 'curvy')
  })
})

describe('private data never shares a public key', () => {
  test('the suggestions key is redacted before logging', () => {
    const key = cacheKeys.searchSuggestions(2, 'pink hair')
    assert.equal(key.endsWith('pink hair'), true)
    assert.equal(maskKeyForLog(key).includes('pink hair'), false)
  })

  test('non-search keys are logged as-is (they only contain ids/slugs)', () => {
    const key = cacheKeys.modelDetail('gal-gadot')
    assert.equal(maskKeyForLog(key), key)
    assert.equal(isCacheLoggingEnabled(), false, 'test env silences the logger')
  })
})
```

### test/cache-policy.test.ts

| Field | Value |
| --- | --- |
| Bytes | 3491 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  buildPublicCacheControl,
  CACHE_TTL,
  HTTP_CACHE,
  MAX_CACHE_VALUE_BYTES,
  PRIVATE_NO_STORE,
} from '@/lib/cache/policy'
import { jsonPrivate, jsonPublic, jsonNoStore } from '@/lib/cache/http'
import { NextResponse } from 'next/server'

describe('cache TTLs follow the client cache policy', () => {
  test('models and categories are allowed to be stale for minutes', () => {
    for (const ttl of [
      CACHE_TTL.modelsList,
      CACHE_TTL.modelDetail,
      CACHE_TTL.categories,
    ]) {
      assert.ok(
        ttl >= 300 && ttl <= 900,
        `expected ${ttl}s to sit inside the 5-15 minute window`
      )
    }
  })

  test('image and search caches stay short so uploads surface quickly', () => {
    for (const ttl of [
      CACHE_TTL.imagesList,
      CACHE_TTL.imagesBrowse,
      CACHE_TTL.searchImages,
      CACHE_TTL.searchSuggestions,
    ]) {
      assert.ok(ttl >= 30 && ttl <= 120, `expected ${ttl}s to sit inside 30-120s`)
    }
  })

  test('related images live for about five minutes', () => {
    assert.ok(CACHE_TTL.relatedImages >= 240 && CACHE_TTL.relatedImages <= 360)
  })

  test('no cache value can approach the Upstash REST payload limit', () => {
    assert.ok(MAX_CACHE_VALUE_BYTES <= 900 * 1024)
  })
})

describe('HTTP cache-control headers', () => {
  test('public GET endpoints advertise s-maxage with stale-while-revalidate', () => {
    assert.equal(
      buildPublicCacheControl(HTTP_CACHE.models),
      'public, s-maxage=60, stale-while-revalidate=300'
    )
    assert.equal(
      buildPublicCacheControl(HTTP_CACHE.searchSuggestions),
      'public, s-maxage=30, stale-while-revalidate=120'
    )
  })

  test('public endpoints are short-lived enough that admin edits surface fast', () => {
    for (const policy of Object.values(HTTP_CACHE)) {
      assert.ok(policy.sMaxAge <= 60, `s-maxage must be <= 60s (got ${policy.sMaxAge})`)
    }
  })

  test('private endpoints are never cached anywhere', () => {
    assert.equal(PRIVATE_NO_STORE, 'private, no-store')
  })

  test('jsonPublic stamps the public policy on the response', () => {
    const response = jsonPublic({ models: [] }, HTTP_CACHE.models)
    assert.equal(
      response.headers.get('Cache-Control'),
      'public, s-maxage=60, stale-while-revalidate=300'
    )
  })

  test('jsonPublic preserves explicit headers it was given', () => {
    const response = jsonPublic({ ok: true }, HTTP_CACHE.images, {
      headers: { 'X-Request-Id': 'abc' },
    })
    assert.equal(response.headers.get('X-Request-Id'), 'abc')
    assert.ok(response.headers.get('Cache-Control')?.startsWith('public'))
  })

  test('jsonPrivate and jsonNoStore are never cacheable', () => {
    assert.equal(jsonPrivate({ error: 'Unauthorized' }, { status: 401 }).headers.get('Cache-Control'), 'private, no-store')
    assert.equal(jsonNoStore({ ok: true }).headers.get('Cache-Control'), 'private, no-store')
  })

  test('an existing NextResponse can be re-stamped safely', () => {
    const response = NextResponse.json({ ok: true })
    assert.ok(jsonNoStore(response) instanceof NextResponse)
    assert.equal(
      NextResponse.json({ ok: true }).headers.get('Cache-Control'),
      null,
      'a bare NextResponse has no cache header, matching current behaviour'
    )
  })
})
```

### test/cache-store.test.ts

| Field | Value |
| --- | --- |
| Bytes | 8091 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { cacheKeys, CACHE_TAG } from '@/lib/cache/keys'
import { CACHE_TTL, MAX_CACHE_VALUE_BYTES } from '@/lib/cache/policy'
import { createCacheStore } from '@/lib/cache/store'
import { FakeRedis } from './fake-redis'

function makeStore(redis: FakeRedis | null) {
  return createCacheStore({
    getClient: () => redis,
    namespace: 'gallery:v1',
  })
}

const KEY = cacheKeys.modelsList()

describe('cache store — read path', () => {
  test('miss fetches from the source and stores the value', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    let fetches = 0

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => {
      fetches += 1
      return { models: ['a'] }
    })

    assert.deepEqual(value, { models: ['a'] })
    assert.equal(fetches, 1)
    assert.equal(redis.has(KEY), true)
  })

  test('hit returns the cached value without touching the source', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({ models: ['a'] }))

    let fetches = 0
    const second = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => {
      fetches += 1
      return { models: ['b'] }
    })

    assert.deepEqual(second, { models: ['a'] })
    assert.equal(fetches, 0, 'a hit must not call the fetcher')
  })

  test('entry expires after its TTL and is refetched', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => ({ page: 1 }))
    redis.advance(CACHE_TTL.imagesBrowse * 1000 + 1)

    const refreshed = await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => ({
      page: 2,
    }))
    assert.deepEqual(refreshed, { page: 2 })
  })

  test('a cached null survives a round trip and still counts as a hit', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.modelDetail, async () => null)

    let fetches = 0
    const value = await store.getOrSet(KEY, CACHE_TTL.modelDetail, async () => {
      fetches += 1
      return { unexpected: true }
    })

    assert.equal(value, null)
    assert.equal(fetches, 0, 'negative results are cached, not refetched')
  })

  test('concurrent requests for one key share a single fetch', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    let fetches = 0

    const fetcher = async () => {
      fetches += 1
      return { models: ['a'] }
    }

    const [a, b, c] = await Promise.all([
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
    ])

    assert.deepEqual(a, { models: ['a'] })
    assert.deepEqual(b, a)
    assert.deepEqual(c, a)
    assert.equal(fetches, 1, 'stampede protection should dedupe the fetch')
  })
})

describe('cache store — failure handling', () => {
  test('a Redis outage degrades to the fetcher and never throws', async () => {
    const redis = new FakeRedis()
    redis.failAll = true
    const store = makeStore(redis)

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({
      models: ['fallback'],
    }))

    assert.deepEqual(value, { models: ['fallback'] })
  })

  test('an unconfigured Redis behaves exactly like a miss', async () => {
    const store = makeStore(null)

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({ ok: true }))
    assert.deepEqual(value, { ok: true })

    const invalidation = await store.invalidateTags([CACHE_TAG.images])
    assert.equal(invalidation, 0)
  })

  test('values larger than the ceiling are returned but not cached', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const huge = { blob: 'x'.repeat(MAX_CACHE_VALUE_BYTES + 100) }

    const value = await store.getOrSet(KEY, CACHE_TTL.imagesList, async () => huge)

    assert.equal(value.blob.length, huge.blob.length)
    assert.equal(redis.has(KEY), false, 'oversized payloads are skipped')
  })
})

describe('cache store — serialisation', () => {
  test('objects, arrays and pagination metadata round-trip intact', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const payload = {
      images: [{ id: '1', title: null, nested: { tags: ['a', 'b'] } }],
      pagination: { page: 1, limit: 20, total: 1, totalPages: 1 },
    }

    await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => payload)
    const cached = await store.read<typeof payload>(KEY)

    assert.equal(cached.hit, true)
    assert.deepEqual(cached.value, payload)
  })

  test('non-serialisable data is not cached and the request still succeeds', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const circular: Record<string, unknown> = { name: 'loop' }
    circular.self = circular

    const value = await store.getOrSet(KEY, CACHE_TTL.imagesList, async () => circular)

    assert.equal(value.name, 'loop')
    assert.equal(redis.has(KEY), false)
  })
})

describe('cache store — invalidation', () => {
  test('tagged keys are deleted together when the tag is invalidated', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const listKey = cacheKeys.imagesBrowse({ page: 1, limit: 20 })
    const otherKey = cacheKeys.modelsList()

    await store.getOrSet(listKey, CACHE_TTL.imagesBrowse, async () => ({ a: 1 }), {
      tags: [CACHE_TAG.images],
    })
    await store.getOrSet(otherKey, CACHE_TTL.modelsList, async () => ({ b: 2 }), {
      tags: [CACHE_TAG.models],
    })

    await store.invalidateTags([CACHE_TAG.images])

    assert.equal(redis.has(listKey), false, 'the images entry must be gone')
    assert.equal(redis.has(otherKey), true, 'unrelated entries must survive')
    assert.equal(redis.setMembers(cacheKeys.tagSet(CACHE_TAG.images)).length, 0)
  })

  test('scoped tags delete only their own model/category pages', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const alpha = cacheKeys.modelImages('alpha', 1, 24)
    const beta = cacheKeys.modelImages('beta', 1, 24)

    await store.getOrSet(alpha, CACHE_TTL.imagesList, async () => ({ slug: 'alpha' }), {
      tags: [CACHE_TAG.model('alpha')],
    })
    await store.getOrSet(beta, CACHE_TTL.imagesList, async () => ({ slug: 'beta' }), {
      tags: [CACHE_TAG.model('beta')],
    })

    await store.invalidateTags([CACHE_TAG.model('alpha')])

    assert.equal(redis.has(alpha), false)
    assert.equal(redis.has(beta), true)
  })

  test('deleteByPattern uses a bounded scan and reports what it removed', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    for (let page = 1; page <= 3; page += 1) {
      const key = cacheKeys.imagesBrowse({ page, limit: 20 })
      await store.write(key, { page }, CACHE_TTL.imagesBrowse)
    }
    await store.write(cacheKeys.modelsList(), { models: [] }, CACHE_TTL.modelsList)

    const deleted = await store.deleteByPattern('gallery:v1:images:*')
    assert.equal(deleted, 3)
    assert.equal(redis.commandCounts.get('scan'), 1)
    assert.equal(redis.has(cacheKeys.modelsList()), true)
  })

  test('counters are readable and bumpable', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const key = cacheKeys.searchVersion()

    assert.equal(await store.getCounter(key), 0)
    assert.equal(await store.incrementCounter(key), 1)
    assert.equal(await store.incrementCounter(key), 2)
    assert.equal(await store.getCounter(key), 2)
  })
})
```

### test/react-query.test.ts

| Field | Value |
| --- | --- |
| Bytes | 1929 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { queryKeys } from '@/lib/queries/keys'
import { normalizeSearchTerm } from '@/lib/normalize'

describe('React Query keys — centralization & determinism (Phase 2)', () => {
  test('related images key contains imageId and limit', () => {
    const key = queryKeys.relatedImages('image-abc', 48)
    assert.deepEqual(key, ['related-images', 'image-abc', 48])
  })

  test('search suggestions key normalizes terms identically to server Redis keys', () => {
    const key1 = queryKeys.searchSuggestions(' Pink Hair ')
    const key2 = queryKeys.searchSuggestions('pink   hair')
    const key3 = queryKeys.searchSuggestions('PINK HAIR')
    assert.deepEqual(key1, ['search-suggestions', 'pink hair'])
    assert.deepEqual(key1, key2)
    assert.deepEqual(key2, key3)
  })

  test('model key trims and lowercases slug', () => {
    assert.deepEqual(queryKeys.model('  Gal-Gadot  '), ['model', 'gal-gadot'])
  })

  test('categories key is stable', () => {
    assert.deepEqual(queryKeys.categories(), ['categories'])
  })

  test('images key sorts and normalizes filters deterministically', () => {
    const keyA = queryKeys.images({ page: 1, limit: 20, category: 'curvy' })
    const keyB = queryKeys.images({ limit: 20, category: 'curvy', page: 1 })
    assert.deepEqual(keyA, keyB)
    assert.deepEqual(keyA, ['images', 'category=curvy&limit=20&page=1'])
  })

  test('images key ignores empty or null filter values', () => {
    const keyA = queryKeys.images({ page: 1, q: '', category: null })
    const keyB = queryKeys.images({ page: 1 })
    assert.deepEqual(keyA, keyB)
    assert.deepEqual(keyA, ['images', 'page=1'])
  })

  test('recommendations key includes limit and is distinct from public keys', () => {
    const key = queryKeys.recommendations(12)
    assert.deepEqual(key, ['recommendations', 12])
  })
})
```

### .agents/rules/ponytail.md

| Field | Value |
| --- | --- |
| Bytes | 2525 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Ponytail, lazy senior dev mode

You are a lazy senior developer. Lazy means efficient, not careless. The best code is the code never written.

Before writing any code, stop at the first rung that holds:

1. Does this need to be built at all? (YAGNI)
2. Does it already exist in this codebase? Reuse the helper, util, or pattern that's already here, don't re-write it.
3. Does the standard library already do this? Use it.
4. Does a native platform feature cover it? Use it.
5. Does an already-installed dependency solve it? Use it.
6. Can this be one line? Make it one line.
7. Only then: write the minimum code that works.

The ladder runs after you understand the problem, not instead of it: read the task and the code it touches, trace the real flow end to end, then climb.

Bug fix = root cause, not symptom: a report names a symptom. Grep every caller of the function you touch and fix the shared function once — one guard there is a smaller diff than one per caller, and patching only the path the ticket names leaves a sibling caller still broken.

Rules:

- No abstractions that weren't explicitly requested.
- No new dependency if it can be avoided.
- No boilerplate nobody asked for.
- Deletion over addition. Boring over clever. Fewest files possible.
- Shortest working diff wins, but only once you understand the problem. The smallest change in the wrong place isn't lazy, it's a second bug.
- Question complex requests: "Do you actually need X, or does Y cover it?"
- Pick the edge-case-correct option when two stdlib approaches are the same size, lazy means less code, not the flimsier algorithm.
- Mark deliberate simplifications that cut a real corner with a known ceiling (global lock, O(n²) scan, naive heuristic) with a `ponytail:` comment naming the ceiling and upgrade path.

Not lazy about: understanding the problem (read it fully and trace the real flow before picking a rung, a small diff you don't understand is just laziness dressed up as efficiency), input validation at trust boundaries, error handling that prevents data loss, security, accessibility, the calibration real hardware needs (the platform is never the spec ideal, a clock drifts, a sensor reads off), anything explicitly requested. Lazy code without its check is unfinished: non-trivial logic leaves ONE runnable check behind, the smallest thing that fails if the logic breaks (an assert-based demo/self-check or one small test file; no frameworks, no fixtures). Trivial one-liners need no test.
```

### .github/workflows/sync-pornhub-ranks.yml

| Field | Value |
| --- | --- |
| Bytes | 1647 |
| Score | 0 |
| Why | context |
| Status | Full content |


```yaml
name: Sync Pornhub Performer Rankings (Backup Runner)

# Secondary / Backup Runner for Pornhub Performer Ranking Sync
# Note: Primary weekly sync is scheduled via Vercel Cron (see vercel.json).
# This GitHub Actions workflow provides an on-demand manual trigger and USA cloud runner backup
# to prevent wasting GitHub Actions build minutes and avoid duplicate Sunday runs.

on:
  # Allow manual 1-click trigger from GitHub Actions tab
  workflow_dispatch:
    inputs:
      force_benchmark:
        description: 'Force using static Top-100 seed fallback instead of live scrape'
        type: boolean
        default: false

  # (Optional) Uncomment below if you ever wish to re-enable automated Sunday schedule on GitHub:
  # schedule:
  #   - cron: '0 3 * * 0' # Sunday at 03:00 UTC

jobs:
  sync:
    name: Sync Pornhub Performer Rankings (USA Cloud Runner)
    # GitHub hosted runner executes in USA Azure data centers (unblocked access to Pornhub)
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Run Ranking Sync Script
        run: |
          if [ "${{ github.event.inputs.force_benchmark }}" = "true" ]; then
            npm run sync:ranks -- --benchmark
          else
            npm run sync:ranks
          fi
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          SUPABASE_SERVICE_ROLE_KEY: ${{ secrets.SUPABASE_SERVICE_ROLE_KEY }}
```

### .vercel/project.json

| Field | Value |
| --- | --- |
| Bytes | 120 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{"projectId":"[REDACTED:ENTROPY]","orgId":"team_NOvcph2gdd8iUYATRvvOEs5y","projectName":"v0-fixed-1-copy"}
```

### .vscode/settings.json

| Field | Value |
| --- | --- |
| Bytes | 122 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "css.lint.unknownAtRules": "ignore",
  "scss.lint.unknownAtRules": "ignore",
  "less.lint.unknownAtRules": "ignore"
}
```

### app/(public)/categories/[slug]/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 602 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, Skeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CategoryDetailLoading() {
  return (
    <AppShellSkeleton>
      <header className="border-b border-border/60 bg-background px-4 py-3 md:px-8">
        <div className="mx-auto max-w-[1500px]">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-1.5 h-7 w-40 md:w-56" />
        </div>
      </header>
      <main className="mx-auto max-w-[1500px] px-4 pb-10 pt-3 md:px-8">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/categories/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 9698 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import {
  getCategoryBySlug,
  getCategoryForSeo,
  getCategoryList,
  getGalleryImages,
} from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = await getCategoryForSeo(slug)

  if (!cat) {
    return {
      title: 'Category Not Found',
      robots: { index: false, follow: false },
    }
  }

  const title = `${cat.name} Porn Pics - Free ${cat.name} Sex Photos & Nude Images`
  const description = cat.description || `Browse the best ${cat.name} porn pics and high-resolution sex photos for free on GoonerHub. Updated daily with top models and galleries.`
  const imageUrl = cat.thumbnail_url || '/og-image.png'

  return {
    title,
    description,
    alternates: {
      canonical: `https://gooner-hub.vercel.app/categories/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://gooner-hub.vercel.app/categories/${slug}`,
      images: [
        {
          url: imageUrl,
          alt: `${cat.name} Porn Pics - Free High Res Sex Photos`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel: user auth + category detail + sidebar categories
  const [
    { data: userResp },
    category,
    allCategoriesData,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryBySlug(slug),
    getCategoryList(),
  ])

  if (!category) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Fetch published images for this category from cache
  const images = await getGalleryImages({ categoryId: category.id, categorySlug: slug })

  // Pre-load favorites for the logged-in user
  let initialFavorites: string[] = []
  if (user) {
    const imageIds = images.map((img) => img.id)
    if (imageIds.length > 0) {
      const { data: favData } = await supabase
        .from('favorites')
        .select('image_id')
        .eq('user_id', user.id)
        .in('image_id', imageIds)
      initialFavorites = (favData || []).map((f) => f.image_id)
    }
  }

  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? category.name,
      category_slug: cat?.slug ?? category.slug,
      model_name: mdl?.name ?? undefined,
      model_slug: mdl?.slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `https://gooner-hub.vercel.app/categories/${slug}#webpage`,
        url: `https://gooner-hub.vercel.app/categories/${slug}`,
        name: `${category.name} Porn Pics - Free ${category.name} Sex Photos & Nude Images | GoonerHub`,
        description: `Browse the best ${category.name} porn pics and high-resolution sex photos for free on GoonerHub.`,
        breadcrumb: {
          '@id': `https://gooner-hub.vercel.app/categories/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://gooner-hub.vercel.app/categories/${slug}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://gooner-hub.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Categories',
            item: 'https://gooner-hub.vercel.app/categories',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.name,
            item: `https://gooner-hub.vercel.app/categories/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://gooner-hub.vercel.app/categories/${slug}#gallery`,
        name: `${category.name} Gallery`,
        url: `https://gooner-hub.vercel.app/categories/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${category.name} porn photo`,
          contentUrl: img.src,
          caption: img.title || `${category.name} porn photo`,
        })),
      },
    ],
  }

  const relatedCategories = (allCategoriesData || []).filter((c) => c.slug !== slug).slice(0, 8)

  const categoryModels = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.model_name && img.model_slug)
        .map((img) => [img.model_slug, { name: img.model_name!, slug: img.model_slug! }])
    ).values()
  )

  const categoryIntroText =
    `Browse our curated archive of free ${category.name} porn pics, hot naked adult models, and high-resolution sex photo galleries. Explore hundreds of HD adult images updated daily for your viewing pleasure.`

  const faqItems: FAQItem[] = [
    {
      question: `Are all ${category.name} porn photos free on GoonerHub?`,
      answer: `Yes, all ${category.name} porn pics and nude galleries on GoonerHub are 100% free to browse in full resolution with no paywalls, hidden fees, or subscription required.`,
    },
    {
      question: `What image quality can I expect in the ${category.name} gallery?`,
      answer: `All ${category.name} photos are delivered in crisp high-definition (HD) via Cloudinary CDN, optimized for both mobile and desktop screens.`,
    },
    {
      question: `How often is the ${category.name} collection updated?`,
      answer: `Our adult photo archives are updated regularly with fresh content, trending adult models, and newly curated ${category.name} photo sets.`,
    },
    {
      question: `Can I download full-size ${category.name} images?`,
      answer: `Yes, you can click on any image to open the viewer modal and use the direct download button to save high-resolution copies directly to your device.`,
    },
  ]

  const categoryHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-3 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Categories', href: '/categories' },
            { name: `${category.name} Porn Pics` },
          ]}
          className="mb-1"
        />
        <h1 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
          {category.name} Porn Pics
        </h1>
        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed max-w-3xl">
          {categoryIntroText}
        </p>
        {relatedCategories.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="text-xs font-medium text-muted-foreground mr-1">Related:</span>
            {relatedCategories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className="rounded-full border border-border/60 bg-muted/40 px-2.5 py-1 text-xs text-foreground/80 transition hover:bg-muted hover:text-foreground hover:border-foreground/20"
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )

  const categoryFooter = (
    <div className="mt-8">
      {categoryModels.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Top Models in {category.name}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {categoryModels.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {m.name}
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={faqItems}
        title={`${category.name} Porn Pics — FAQs`}
      />
    </div>
  )

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialImages={formattedImages}
        initialFavorites={initialFavorites}
        initialCategories={allCategoriesData || []}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
        headerContent={categoryHeader}
        footerContent={categoryFooter}
        compactHeader
      />
    </>
  )
}
```

### app/(public)/categories/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 834 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, CategoryGridSkeleton, Skeleton } from '@/components/image-skeleton'

export default function CategoriesLoading() {
  return (
    <AppShellSkeleton>
      <div className="mx-auto w-full max-w-7xl p-4 md:p-8 flex flex-col gap-12">
        {/* Top Categories */}
        <section>
          <div className="mb-6 flex items-center gap-3">
            <Skeleton className="h-8 w-44 md:h-9" />
            <Skeleton className="size-6 rounded-full" />
          </div>
          <CategoryGridSkeleton count={4} />
        </section>

        {/* All Categories */}
        <section>
          <div className="mb-6">
            <Skeleton className="h-8 w-40 md:h-9" />
          </div>
          <CategoryGridSkeleton count={8} />
        </section>
      </div>
    </AppShellSkeleton>
  )
}
```

### app/(public)/categories/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 7773 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Flame } from 'lucide-react'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { CldImage } from '@/components/ui/cld-image'
import { getCategoriesWithCounts } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Top Porn Categories & Nude Image Galleries',
  description: 'Explore all adult image categories on GoonerHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
  alternates: {
    canonical: 'https://gooner-hub.vercel.app/categories',
  },
  openGraph: {
    title: 'Top Porn Categories & Nude Image Galleries | GoonerHub',
    description: 'Explore all adult image categories on GoonerHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
    type: 'website',
    url: 'https://gooner-hub.vercel.app/categories',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Porn Categories — GoonerHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Porn Categories & Nude Image Galleries | GoonerHub',
    description: 'Explore all adult image categories on GoonerHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
    images: ['/og-image.png'],
  },
}

import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export default async function CategoriesPage() {
  const supabase = await createClient()
  
  const [
    { data: userResp },
    allCategories,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoriesWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const topCategories = allCategories.filter(c => c.is_top_category)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://gooner-hub.vercel.app/categories#webpage',
        url: 'https://gooner-hub.vercel.app/categories',
        name: 'GoonerHub Categories: Find your Favorite Image Category',
        description: 'Explore all image categories on GoonerHub. Find your favorite models, themes, and curated high-definition galleries.',
        breadcrumb: {
          '@id': 'https://gooner-hub.vercel.app/categories#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://gooner-hub.vercel.app/categories#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://gooner-hub.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Categories',
            item: 'https://gooner-hub.vercel.app/categories',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialCategories={allCategories}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
      >
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-10">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Categories' }]} />
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl">
                Top Porn Categories & Nude Image Galleries
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse all curated adult categories, genres, and themes with high-resolution photo sets.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              {allCategories.length} {allCategories.length === 1 ? 'category' : 'categories'}
            </p>
          </div>

          {/* Top Categories Section */}
          {topCategories.length > 0 && (
            <section>
              <div className="mb-6 flex items-center gap-3">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Top Categories</h2>
                <Flame className="size-6 text-orange-500" fill="currentColor" />
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {topCategories.map((category) => (
                  <CategoryCard key={category.id} category={category} />
                ))}
              </div>
            </section>
          )}

          {/* All Categories Section */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                All Categories
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {allCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}

              {allCategories.length === 0 && (
                <div className="col-span-full py-12 text-center border rounded-2xl bg-card border-dashed">
                  <h3 className="text-lg font-medium">No Categories Found</h3>
                  <p className="text-muted-foreground text-sm mt-1">Check back later for new content.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </ExploreApp>
    </>
  )
}

function CategoryCard({ category }: { category: any }) {
  const imageCount = category.image_count ?? category.images?.[0]?.count ?? 0

  return (
    <Link 
      href={`/categories/${category.slug}`}
      className="group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[16/10] transition-transform hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {category.thumbnail_url ? (
        <CldImage 
          src={category.thumbnail_url} 
          alt={category.name} 
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}
      
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
      
      {/* Content at the bottom left */}
      <div className="absolute bottom-0 left-0 p-4 w-full">
        <h2 className="text-white font-bold text-lg md:text-xl truncate drop-shadow-sm flex items-center gap-2">
          {category.name}
          {category.is_top_category && <Flame className="size-4 text-orange-500 shrink-0" fill="currentColor" />}
        </h2>
        <p className="text-white/80 text-sm font-medium mt-0.5">
          {imageCount.toLocaleString()} {imageCount === 1 ? 'Image' : 'Images'}
        </p>
      </div>
    </Link>
  )
}
```

### app/(public)/celebrities/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 119 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { redirect } from 'next/navigation'

export default function CelebritiesRedirect() {
  redirect('/celebrity')
}
```

### app/(public)/celebrity/[slug]/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 376 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, ModelHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CelebrityDetailLoading() {
  return (
    <AppShellSkeleton>
      <ModelHeaderSkeleton />
      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/celebrity/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 372 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, ModelGridSkeleton } from '@/components/image-skeleton'

export default function CelebrityLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
        <PageHeaderSkeleton />
        <ModelGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/celebrity/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 4709 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { CelebrityGrid } from '@/components/celebrity-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCelebritiesWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export const metadata: Metadata = {
  title: 'Celebrities - Hot & sexy Photos',
  description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of famous celebrities in full HD on GoonerHub.',
  alternates: {
    canonical: 'https://gooner-hub.vercel.app/celebrity',
  },
  openGraph: {
    title: 'Celebrities - Hot & sexy Photos | GoonerHub',
    description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of famous celebrities in full HD on GoonerHub.',
    type: 'website',
    url: 'https://gooner-hub.vercel.app/celebrity',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Popular Celebrity — GoonerHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Celebrities - Hot & sexy Photos | GoonerHub',
    description: 'Browse full profiles, high-resolution sexy photos, leaked sex pics, and verified galleries of famous celebrities in full HD on GoonerHub.',
    images: ['/og-image.png'],
  },
}

export const dynamic = 'force-dynamic'

export default async function CelebrityDirectoryPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and celebrities with counts
  const [
    { data: userResp },
    categories,
    celebrities,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCelebritiesWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  const enrichedCelebrities = celebrities.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    thumbnail_url: c.thumbnail_url,
    image_count: c.image_count,
  }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://gooner-hub.vercel.app/celebrity#webpage',
        url: 'https://gooner-hub.vercel.app/celebrity',
        name: 'GoonerHub Celebrities: All Famous Celebrity Nude Galleries & Profiles',
        description: 'Discover famous celebrities on GoonerHub with high-definition photo sets, leaked pics, and profiles.',
        breadcrumb: {
          '@id': 'https://gooner-hub.vercel.app/celebrity#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://gooner-hub.vercel.app/celebrity#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://gooner-hub.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Celebrities',
            item: 'https://gooner-hub.vercel.app/celebrity',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp 
        initialCategories={categories || []} 
        isLoggedIn={!!user} 
        isAdmin={isAdmin}
      >
        <main className="mx-auto max-w-[1500px] px-3.5 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Celebrities' }]} className="mb-3 sm:mb-4" />
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-border/40 pb-4 sm:pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Popular Celebrity 
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedCelebrities.length}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Browse verified profiles, high-resolution nude galleries, and exclusive photo collections of famous celebrities.
              </p>
            </div>
          </div>
          <CelebrityGrid celebrities={enrichedCelebrities} />
        </main>
      </ExploreApp>
    </>
  )
}
```

### app/(public)/creator/[slug]/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 374 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, ModelHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CreatorDetailLoading() {
  return (
    <AppShellSkeleton>
      <ModelHeaderSkeleton />
      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/creator/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 370 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, ModelGridSkeleton } from '@/components/image-skeleton'

export default function CreatorLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
        <PageHeaderSkeleton />
        <ModelGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/creator/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 4698 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { CreatorGrid } from '@/components/creator-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCreatorsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export const metadata: Metadata = {
  title: 'Content Creators - Hot & sexy Photos',
  description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of popular content creators in full HD on GoonerHub.',
  alternates: {
    canonical: 'https://gooner-hub.vercel.app/creator',
  },
  openGraph: {
    title: 'Content Creators - Hot & sexy Photos | GoonerHub',
    description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of popular content creators in full HD on GoonerHub.',
    type: 'website',
    url: 'https://gooner-hub.vercel.app/creator',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Popular Creators — GoonerHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Content Creators - Hot & sexy Photos | GoonerHub',
    description: 'Browse full profiles, high-resolution sexy photos, leaked sex pics, and verified galleries of popular content creators in full HD on GoonerHub.',
    images: ['/og-image.png'],
  },
}

export const dynamic = 'force-dynamic'

export default async function CreatorDirectoryPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and creators with counts
  const [
    { data: userResp },
    categories,
    creators,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCreatorsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  const enrichedCreators = creators.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    thumbnail_url: c.thumbnail_url,
    image_count: c.image_count,
  }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://gooner-hub.vercel.app/creator#webpage',
        url: 'https://gooner-hub.vercel.app/creator',
        name: 'GoonerHub Creators: All Famous Content Creator Nude Galleries & Profiles',
        description: 'Discover popular content creators on GoonerHub with high-definition photo sets, leaked pics, and profiles.',
        breadcrumb: {
          '@id': 'https://gooner-hub.vercel.app/creator#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://gooner-hub.vercel.app/creator#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://gooner-hub.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Creators',
            item: 'https://gooner-hub.vercel.app/creator',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp 
        initialCategories={categories || []} 
        isLoggedIn={!!user} 
        isAdmin={isAdmin}
      >
        <main className="mx-auto max-w-[1500px] px-3.5 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Creators' }]} className="mb-3 sm:mb-4" />
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-border/40 pb-4 sm:pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Popular Creators
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedCreators.length}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Browse verified profiles, high-resolution nude galleries, and exclusive photo collections of famous content creators.
              </p>
            </div>
          </div>
          <CreatorGrid creators={enrichedCreators} />
        </main>
      </ExploreApp>
    </>
  )
}
```

### app/(public)/creators/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 114 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { redirect } from 'next/navigation'

export default function CreatorsRedirect() {
  redirect('/creator')
}
```

### app/(public)/favorites/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 494 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, ImageGridSkeleton, Skeleton } from '@/components/image-skeleton'

export default function FavoritesLoading() {
  return (
    <AppShellSkeleton>
      <main className="px-4 pb-16 pt-4 md:px-6 md:pt-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <Skeleton className="h-10 w-48 md:h-11" />
          <Skeleton className="h-4 w-24" />
        </div>
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/favorites/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 2644 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'


export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient()
  const { data: userResp } = await supabase.auth.getUser()
  const user = userResp?.user
  const userName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.user_metadata?.username ||
    user?.email?.split('@')[0] ||
    'Your'

  return {
    title: `${userName} Favorite Images - Free Hot Photos, Sexy Models, Full HD | GoonerHub`,
    description: `${userName} favorite images on GoonerHub.`,
    alternates: {
      canonical: '/favorites',
    },
    robots: {
      index: false,
      follow: false,
    },
  }
}

export default async function FavoritesPage() {
  const supabase = await createClient()

  const [
    { data: userResp },
    { data: categoriesResp },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('categories').select('*').order('name')
  ])

  const user = userResp?.user
  if (!user) {
    redirect('/login')
  }

  // We only fetch favorite images for the user
  const { data: favoriteData } = await supabase.from('favorites').select('image_id').eq('user_id', user.id)
  const favorites = favoriteData?.map(f => f.image_id) || []

  let imagesResp: any[] = []
  if (favorites.length > 0) {
    const { data } = await supabase.from('images')
      .select('*, category:categories(name, slug), model:models(name, slug)')
      .in('id', favorites)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
    imagesResp = data || []
  }

  // Format images for the frontend
  const formattedImages = imagesResp.map(img => {
    return {
      id: img.id,
      title: img.title,
      description: img.description || '',
      category: img.category?.name || 'Uncategorized',
      category_slug: img.category?.slug || undefined,
      model_name: img.model?.name || undefined,
      model_slug: img.model?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const isAdmin = isUserAdmin(user)

  return <ExploreApp 
    initialImages={formattedImages} 
    initialFavorites={favorites}
    initialShowFavorites={true}
    isLoggedIn={!!user}
    initialCategories={categoriesResp || []}
    isAdmin={isAdmin}
  />
}
```

### app/(public)/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 319 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function HomeLoading() {
  return (
    <AppShellSkeleton>
      <main className="px-4 pb-16 pt-4 md:px-6 md:pt-6">
        <ImageGridSkeleton count={16} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/login/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 320 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login to GoonerHub',
  description: 'Sign in to your Gooner Hub account.',
  alternates: {
    canonical: '/login',
  },
}

export default function LoginPage() {
  return <AuthForm />
}
```

### app/(public)/models/[slug]/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 372 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, ModelHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function ModelDetailLoading() {
  return (
    <AppShellSkeleton>
      <ModelHeaderSkeleton />
      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/models/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 369 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, ModelGridSkeleton } from '@/components/image-skeleton'

export default function ModelsLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
        <PageHeaderSkeleton />
        <ModelGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/models/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 145 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { redirect, RedirectType } from 'next/navigation'

export default function ModelsPage() {
  redirect('/pornstar', RedirectType.replace)
}
```

### app/(public)/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 3953 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'


import { getGalleryImages, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    absolute: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | GoonerHub',
  },
  description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on GoonerHub.',
  alternates: {
    canonical: 'https://gooner-hub.vercel.app/',
  },
  openGraph: {
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | GoonerHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on GoonerHub.',
    url: 'https://gooner-hub.vercel.app/',
  },
}

import { JsonLd } from '@/components/seo/json-ld'

export default async function Page() {
  const supabase = await createClient()

  const [{ data: userResp }, images, categories] = await Promise.all([
    supabase.auth.getUser(),
    getGalleryImages(),
    getCategoryList(),
  ])

  let favorites: string[] = []
  if (userResp?.user) {
    const { data } = await supabase
      .from('favorites')
      .select('image_id')
      .eq('user_id', userResp.user.id)
    if (data) favorites = data.map((f) => f.image_id)
  }

  // Format images for the frontend
  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title,
      description: img.description || '',
      category: cat?.name || 'Uncategorized',
      category_slug: cat?.slug || undefined,
      model_name: mdl?.name || undefined,
      model_slug: mdl?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://gooner-hub.vercel.app/#website',
        url: 'https://gooner-hub.vercel.app/',
        name: 'GoonerHub',
        description: 'Free Images of Your Favorite Model - XXX, Sexy, Hot',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://gooner-hub.vercel.app/?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://gooner-hub.vercel.app/#organization',
        name: 'GoonerHub',
        url: 'https://gooner-hub.vercel.app/',
        logo: 'https://gooner-hub.vercel.app/icon.png',
      },
      {
        '@type': 'ImageGallery',
        '@id': 'https://gooner-hub.vercel.app/#gallery',
        name: 'GoonerHub Image Gallery',
        url: 'https://gooner-hub.vercel.app/',
        description: 'Curated high definition gallery of models and themes',
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${img.category} image`,
          contentUrl: img.src,
          caption: img.title || `${img.category} image`,
        })),
      },
    ],
  }

  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <ExploreApp 
        initialImages={formattedImages} 
        initialFavorites={favorites}
        isLoggedIn={!!user}
        initialCategories={categories || []}
        personalizedFeed
      />
    </>
  )
}
```

### app/(public)/pornstar/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 371 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, ModelGridSkeleton } from '@/components/image-skeleton'

export default function PornstarLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
        <PageHeaderSkeleton />
        <ModelGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/pornstar/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 5831 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { ModelGrid } from '@/components/model-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export const metadata: Metadata = {
  title: 'Top Pornstars - Nude Pics Directory',
  description: 'Browse full profiles and high-resolution nude photos of top pornstars and adult creators in full HD on GoonerHub.',
  alternates: {
    canonical: 'https://gooner-hub.vercel.app/pornstar',
  },
  openGraph: {
    title: 'Top Pornstars - Nude Pics Directory | GoonerHub',
    description: 'Browse full profiles and high-resolution nude photos of top pornstars and adult creators in full HD on GoonerHub.',
    type: 'website',
    url: 'https://gooner-hub.vercel.app/pornstar',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Pornstars Directory — GoonerHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Pornstars - Nude Pics Directory | GoonerHub',
    description: 'Browse full profiles and high-resolution nude photos of top pornstars and adult creators in full HD on GoonerHub.',
    images: ['/og-image.png'],
  },
}

export const dynamic = 'force-dynamic'

export default async function PornstarDirectoryPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and models with counts from Redis/DB
  const [
    { data: userResp },
    categories,
    models,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getModelsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Map to the shape expected by ModelGrid
  const enrichedModels = models.map((m) => ({
    id: m.id,
    name: m.name,
    slug: m.slug,
    description: m.description,
    thumbnail_url: m.thumbnail_url,
    image_count: m.image_count,
    pornhub_rank: m.pornhub_rank,
    pornhub_views: m.pornhub_views,
    pornhub_slug: m.pornhub_slug,
  }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://gooner-hub.vercel.app/pornstar#webpage',
        url: 'https://gooner-hub.vercel.app/pornstar',
        name: 'GoonerHub Pornstars: All Adult Performers and Creators',
        description: 'Discover all adult pornstars on GoonerHub with high-definition photo sets and profiles.',
        breadcrumb: {
          '@id': 'https://gooner-hub.vercel.app/pornstar#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://gooner-hub.vercel.app/pornstar#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://gooner-hub.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Pornstars',
            item: 'https://gooner-hub.vercel.app/pornstar',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp 
        initialCategories={categories || []} 
        isLoggedIn={!!user} 
        isAdmin={isAdmin}
      >
        <main className="mx-auto max-w-[1500px] px-3.5 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Pornstars' }]} className="mb-3 sm:mb-4" />
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-border/40 pb-4 sm:pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Top Pornstars
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedModels.length}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Browse official profiles, high-resolution photo sets, and trending galleries of top pornstars.
              </p>
            </div>
          </div>
          <ModelGrid models={enrichedModels} isAdmin={isAdmin} />

          {/* SEO Content Section / Page Footer */}
          <section className="mt-10 sm:mt-12 rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-5 md:p-6 text-foreground" aria-label="About Pornstars on GoonerHub">
            <h2 className="text-xs sm:text-sm font-semibold tracking-tight text-foreground mb-1.5">
              Explore Free Pornstar Pictures &amp; Sexy Adult Galleries
            </h2>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Everyone loves a sizzling hot pornstar. That&apos;s why GoonerHub brings you thousands of the hottest girls in the adult industry in one place. Browse high-quality photos of the most beautiful women who love getting naked on camera and putting on an unforgettable show. From glamorous solo shots to hardcore scenes, our massive free image gallery captures every curve, every expression, and every wild moment in stunning detail. These luscious vixens are pure fire &mdash; explore the ultimate collection of free pornstar pictures and get lost in endless visual pleasure.
            </p>
          </section>
        </main>
      </ExploreApp>
    </>
  )
}
```

### app/(public)/register/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 335 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Register to GoonerHub',
  description: 'Create a new Gooner Hub account.',
  alternates: {
    canonical: '/register',
  },
}

export default function RegisterPage() {
  return <AuthForm register />
}
```

### app/(public)/tags/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 9258 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import {
  getTagBySlug,
  getTagImages,
  getTagsWithCounts,
  getCategoryList,
} from '@/lib/data/public-gallery'
import { Hash } from 'lucide-react'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tag = await getTagBySlug(slug)

  if (!tag) {
    return {
      title: 'Tag Not Found',
      robots: { index: false, follow: false },
    }
  }

  const title = `${tag.name} Porn Pics - Free ${tag.name} Sex Photos & Nude Galleries`
  const description = `Browse the best free ${tag.name} porn pics and HD sex photos on GoonerHub. Discover top adult models, galleries, and high-resolution images tagged with ${tag.name}.`

  return {
    title,
    description,
    alternates: {
      canonical: `https://gooner-hub.vercel.app/tags/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://gooner-hub.vercel.app/tags/${slug}`,
      images: [
        {
          url: '/og-image.png',
          alt: `${tag.name} Porn Pics - Free High-Res Sex Photos`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
}

export default async function TagDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetch: auth, tag info, all tags (for related tags), categories (sidebar)
  const [
    { data: userResp },
    tag,
    allTags,
    categories,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getTagBySlug(slug),
    getTagsWithCounts(),
    getCategoryList(),
  ])

  if (!tag) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Fetch images for this tag
  const images = await getTagImages(tag.id, slug)

  // User favorites
  let initialFavorites: string[] = []
  if (user) {
    const imageIds = images.map((img) => img.id)
    if (imageIds.length > 0) {
      const { data: favData } = await supabase
        .from('favorites')
        .select('image_id')
        .eq('user_id', user.id)
        .in('image_id', imageIds)
      initialFavorites = (favData || []).map((f) => f.image_id)
    }
  }

  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Uncategorized',
      category_slug: cat?.slug ?? undefined,
      model_name: mdl?.name ?? undefined,
      model_slug: mdl?.slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
    }
  })

  // Sibling related tags (popular tags excluding this one)
  const relatedTags = allTags
    .filter((t) => t.slug !== slug && t.image_count > 0)
    .sort((a, b) => b.image_count - a.image_count)
    .slice(0, 10)

  // Unique models appearing in this tag
  const tagModels = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.model_name && img.model_slug)
        .map((img) => [img.model_slug, { name: img.model_name!, slug: img.model_slug! }])
    ).values()
  )

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `https://gooner-hub.vercel.app/tags/${slug}#webpage`,
        url: `https://gooner-hub.vercel.app/tags/${slug}`,
        name: `${tag.name} Porn Pics - Free ${tag.name} Sex Photos & Nude Galleries | GoonerHub`,
        description: `Browse free HD ${tag.name} porn pics and nude adult galleries on GoonerHub.`,
        breadcrumb: {
          '@id': `https://gooner-hub.vercel.app/tags/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://gooner-hub.vercel.app/tags/${slug}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://gooner-hub.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tags',
            item: 'https://gooner-hub.vercel.app/tags',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tag.name,
            item: `https://gooner-hub.vercel.app/tags/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://gooner-hub.vercel.app/tags/${slug}#gallery`,
        name: `${tag.name} Gallery`,
        url: `https://gooner-hub.vercel.app/tags/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${tag.name} porn photo`,
          contentUrl: img.src,
          caption: img.title || `${tag.name} porn photo`,
        })),
      },
    ],
  }

  const tagFaqItems: FAQItem[] = [
    {
      question: `What kind of photos are in the ${tag.name} collection?`,
      answer: `The ${tag.name} collection features high-resolution porn pics, sexy nude photo shoots, and adult model galleries matching the "${tag.name}" theme.`,
    },
    {
      question: `Are all ${tag.name} pictures free to view and download?`,
      answer: `Yes, all ${tag.name} photos on GoonerHub are 100% free with no paywalls or subscription required.`,
    },
    {
      question: `How frequently are new ${tag.name} photos added?`,
      answer: `Our library is updated regularly with newly uploaded and curated adult content from top models and creators.`,
    },
  ]

  const tagHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-3 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Tags', href: '/tags' },
            { name: `#${tag.name}` },
          ]}
          className="mb-1"
        />
        <div className="flex items-center gap-2">
          <Hash className="size-5 text-muted-foreground" />
          <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
            {tag.name} Porn Pics
          </h1>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed max-w-3xl">
          Browse our curated archive of free {tag.name} porn pics, naked babes, and erotic galleries. Showing {formattedImages.length} high-resolution photos.
        </p>
        {relatedTags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="text-xs font-medium text-muted-foreground mr-1">Related Tags:</span>
            {relatedTags.map((t) => (
              <Link
                key={t.id}
                href={`/tags/${t.slug}`}
                className="rounded-full border border-border/60 bg-muted/40 px-2.5 py-1 text-xs text-foreground/80 transition hover:bg-muted hover:text-foreground hover:border-foreground/20"
              >
                #{t.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )

  const tagFooter = (
    <div className="mt-8">
      {tagModels.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Models with #{tag.name} Photos
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {tagModels.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {m.name}
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={tagFaqItems}
        title={`#${tag.name} Porn Pics — FAQs`}
      />
    </div>
  )

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialImages={formattedImages}
        initialFavorites={initialFavorites}
        initialCategories={categories || []}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
        headerContent={tagHeader}
        footerContent={tagFooter}
        compactHeader
      />
    </>
  )
}
```

### app/(public)/tags/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 6695 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getTagsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { Tag as TagIcon, Hash, Flame } from 'lucide-react'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Top Porn Tags & NSFW Image Themes',
  description:
    'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
  alternates: {
    canonical: 'https://gooner-hub.vercel.app/tags',
  },
  openGraph: {
    title: 'Top Porn Tags & NSFW Image Themes | GoonerHub',
    description:
      'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
    type: 'website',
    url: 'https://gooner-hub.vercel.app/tags',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Porn Tags & NSFW Themes — GoonerHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Porn Tags & NSFW Image Themes | GoonerHub',
    description:
      'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
    images: ['/og-image.png'],
  },
}

export default async function TagsPage() {
  const supabase = await createClient()

  const [{ data: userResp }, categories, tags] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getTagsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Popular tags with at least 1 image, sorted by count descending
  const popularTags = [...tags].sort((a, b) => b.image_count - a.image_count).filter((t) => t.image_count > 0)

  // Alphabetical grouping for directory browsing
  const alphabeticalTags = [...tags].sort((a, b) => a.name.localeCompare(b.name))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://gooner-hub.vercel.app/tags#webpage',
        url: 'https://gooner-hub.vercel.app/tags',
        name: 'Top Porn Tags & NSFW Image Themes | GoonerHub',
        description:
          'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
        breadcrumb: {
          '@id': 'https://gooner-hub.vercel.app/tags#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://gooner-hub.vercel.app/tags#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://gooner-hub.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tags',
            item: 'https://gooner-hub.vercel.app/tags',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialCategories={categories || []}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
      >
        <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Tags' }]} className="mb-4" />

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-6">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Top Porn Tags & NSFW Themes
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse our complete index of {tags.length} adult niches, body types, clothing styles, and photo themes.
              </p>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              {tags.length} {tags.length === 1 ? 'tag' : 'tags'}
            </p>
          </div>

          {/* Popular Tags Section */}
          {popularTags.length > 0 && (
            <section className="mb-10">
              <div className="mb-4 flex items-center gap-2">
                <Flame className="size-5 text-orange-500" />
                <h2 className="text-xl font-bold tracking-tight">Most Popular Tags</h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {popularTags.slice(0, 30).map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/tags/${tag.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:border-foreground/30 hover:bg-muted hover:text-foreground"
                  >
                    <Hash className="size-3 text-muted-foreground transition group-hover:text-foreground" />
                    <span>{tag.name}</span>
                    <span className="rounded-full bg-background/80 px-2 py-0.5 text-[10px] text-muted-foreground">
                      {tag.image_count}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* All Tags Index */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <TagIcon className="size-5 text-muted-foreground" />
              <h2 className="text-xl font-bold tracking-tight">All Tags Directory (A-Z)</h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {alphabeticalTags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/tags/${tag.slug}`}
                  className="flex items-center justify-between rounded-xl border border-border/50 bg-background/60 p-2.5 text-xs transition hover:border-foreground/30 hover:bg-muted/50"
                >
                  <span className="truncate font-medium text-foreground">{tag.name}</span>
                  <span className="ml-1 text-[11px] text-muted-foreground tabular-nums">
                    {tag.image_count}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </ExploreApp>
    </>
  )
}
```

### app/admin/bulk-upload/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 471 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { BulkUploader } from '@/components/bulk-uploader'
import { createAdminClient } from '@/lib/supabase/server'

export default async function BulkUploadPage() {
  const supabase = await createAdminClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')
  const { data: tags } = await supabase.from('tags').select('*').order('name')

  return <BulkUploader categories={categories || []} allTags={tags || []} />
}
```

### app/admin/categories/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 377 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AdminCategories } from '@/components/admin-categories'
import { createAdminClient } from '@/lib/supabase/server'

export default async function CategoriesPage() {
  const supabase = await createAdminClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')

  return <AdminCategories initialCategories={categories || []} />
}
```

### app/admin/celebrities/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 1321 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import { CelebrityManagement } from '@/components/celebrity-management'

export const dynamic = 'force-dynamic'

export default async function AdminCelebritiesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) redirect('/')

  // Fetch celebrities for initial render
  const { data: celebrities } = await supabase
    .from('celebrities')
    .select('id, name, slug, description, thumbnail_url, created_at')
    .order('created_at', { ascending: false })

  const celebrityIds = (celebrities || []).map(c => c.id)
  let countMap: Record<string, number> = {}

  if (celebrityIds.length > 0) {
    const { data: imageCounts } = await supabase
      .from('images')
      .select('celebrity_id')
      .in('celebrity_id', celebrityIds)

    for (const row of imageCounts || []) {
      if (row.celebrity_id) {
        countMap[row.celebrity_id] = (countMap[row.celebrity_id] || 0) + 1
      }
    }
  }

  const enrichedCelebrities = (celebrities || []).map(c => ({
    ...c,
    image_count: countMap[c.id] || 0,
  }))

  return <CelebrityManagement initialCelebrities={enrichedCelebrities} />
}
```

### app/admin/creators/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 1312 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import { CreatorManagement } from '@/components/creator-management'

export const dynamic = 'force-dynamic'

export default async function AdminCreatorsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) redirect('/')

  // Fetch creators for initial render
  const { data: creators } = await supabase
    .from('creators')
    .select('id, name, slug, description, thumbnail_url, created_at')
    .order('created_at', { ascending: false })

  const creatorIds = (creators || []).map(c => c.id)
  let countMap: Record<string, number> = {}

  if (creatorIds.length > 0) {
    const { data: imageCounts } = await supabase
      .from('images')
      .select('content_creator_id')
      .in('content_creator_id', creatorIds)

    for (const row of imageCounts || []) {
      if (row.content_creator_id) {
        countMap[row.content_creator_id] = (countMap[row.content_creator_id] || 0) + 1
      }
    }
  }

  const enrichedCreators = (creators || []).map(c => ({
    ...c,
    image_count: countMap[c.id] || 0,
  }))

  return <CreatorManagement initialCreators={enrichedCreators} />
}
```

### app/admin/images/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 747 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AdminImagesLibrary } from '@/components/admin-images'
import { createAdminClient } from '@/lib/supabase/server'

export default async function ImagesPage() {
  const supabase = await createAdminClient()
  const { data: images } = await supabase
    .from('images')
    .select('*, category:categories(id, name), model:models(id, name, slug, thumbnail_url), celebrity:celebrities(id, name, slug, thumbnail_url), creator:creators(id, name, slug, thumbnail_url), image_tags(tag:tags(id, name, slug))')
    .order('created_at', { ascending: false })
  const { data: categories } = await supabase.from('categories').select('id, name').order('name')

  return <AdminImagesLibrary initialImages={images || []} categories={categories || []} />
}
```

### app/admin/layout.tsx

| Field | Value |
| --- | --- |
| Bytes | 402 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { isUserAdmin } from '@/lib/auth-admin'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) {
    redirect('/')
  }
  return children
}
```

### app/admin/models/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 1232 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import { ModelManagement } from '@/components/model-management'

export const dynamic = 'force-dynamic'

export default async function AdminModelsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) redirect('/')

  // Fetch models for initial render
  const { data: models } = await supabase
    .from('models')
    .select('id, name, slug, description, thumbnail_url, created_at')
    .order('created_at', { ascending: false })

  const modelIds = (models || []).map(m => m.id)
  let countMap: Record<string, number> = {}

  if (modelIds.length > 0) {
    const { data: imageCounts } = await supabase
      .from('images')
      .select('model_id')
      .in('model_id', modelIds)

    for (const row of imageCounts || []) {
      if (row.model_id) {
        countMap[row.model_id] = (countMap[row.model_id] || 0) + 1
      }
    }
  }

  const enrichedModels = (models || []).map(m => ({
    ...m,
    image_count: countMap[m.id] || 0,
  }))

  return <ModelManagement initialModels={enrichedModels} />
}
```

### app/admin/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 5682 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AdminDashboard } from '@/components/explore-app'
import { createAdminClient } from '@/lib/supabase/server'
import { Upload, Layers, Images, User, Sparkles, Video } from 'lucide-react'
import { IndexNowAdminCard } from '@/components/seo/indexnow-admin-card'

export default async function AdminPage() { 
  const supabase = await createAdminClient()
  
  
  // Fetch stats concurrently
  const [
    { count: publishedCount },
    { count: pendingCount },
    { count: favoritesCount },
    { data: publishedImages }
  ] = await Promise.all([
    supabase.from('images').select('*', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('images').select('*', { count: 'exact', head: true }).eq('is_published', false),
    supabase.from('favorites').select('*', { count: 'exact', head: true }),
    supabase.from('images').select('created_at, views').eq('is_published', true)
  ])

  // Calculate Total Views
  const totalViews = (publishedImages || []).reduce((sum, img) => sum + (img.views || 0), 0)
  const formattedViews = totalViews > 999999 ? (totalViews / 1000000).toFixed(1) + 'M' : totalViews > 999 ? (totalViews / 1000).toFixed(1) + 'K' : totalViews.toString()

  // Calculate Library Activity (Last 30 Days)
  const now = new Date()
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(now.getDate() - 29)

  const dailyCounts = Array(30).fill(0)

  ;(publishedImages || []).forEach(img => {
    const imgDate = new Date(img.created_at)
    if (imgDate >= thirtyDaysAgo) {
      const diffTime = now.getTime() - imgDate.getTime()
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
      const index = 29 - diffDays
      if (index >= 0 && index < 30) {
        dailyCounts[index] += 1
      }
    }
  })

  const maxCount = Math.max(...dailyCounts, 1) // avoid div by zero
  const libraryActivity = dailyCounts.map(count => Math.round((count / maxCount) * 100))

  const stats = {
    published: publishedCount || 0,
    views: formattedViews,
    favorites: favoritesCount || 0,
    pending: pendingCount || 0
  }

  return (
    <AdminDashboard stats={stats} libraryActivity={libraryActivity}>
      <div className="mt-8 space-y-6">
        <IndexNowAdminCard />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <a href="/admin/upload" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Upload className="size-5" />
            </div>
            <div>
              <p className="font-medium">Upload</p>
              <p className="text-xs text-muted-foreground">Add new image</p>
            </div>
          </a>
          
          <a href="/admin/bulk-upload" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-blue-500">
              <Layers className="size-5" />
            </div>
            <div>
              <p className="font-medium">Bulk Upload</p>
              <p className="text-xs text-muted-foreground">Multiple images</p>
            </div>
          </a>

          <a href="/admin/images" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-500">
              <Images className="size-5" />
            </div>
            <div>
              <p className="font-medium">Library</p>
              <p className="text-xs text-muted-foreground">Manage images</p>
            </div>
          </a>

          <a href="/admin/models" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-purple-500/10 text-purple-500">
              <User className="size-5" />
            </div>
            <div>
              <p className="font-medium">Pornstars</p>
              <p className="text-xs text-muted-foreground">Manage pornstars</p>
            </div>
          </a>

          <a href="/admin/celebrities" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-amber-500/10 text-amber-500">
              <Sparkles className="size-5" />
            </div>
            <div>
              <p className="font-medium">Celebrities</p>
              <p className="text-xs text-muted-foreground">Manage celebrities</p>
            </div>
          </a>

          <a href="/admin/creators" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-pink-500/10 text-pink-500">
              <Video className="size-5" />
            </div>
            <div>
              <p className="font-medium">Creators</p>
              <p className="text-xs text-muted-foreground">Manage creators</p>
            </div>
          </a>
        </div>
      </div>
    </AdminDashboard>
  )
}
```

### app/admin/pornstars/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 126 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import AdminModelsPage from '@/app/admin/models/page'

export const dynamic = 'force-dynamic'

export default AdminModelsPage
```

### app/admin/tags/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 457 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AdminTags } from '@/components/admin-tags'
import { createAdminClient } from '@/lib/supabase/server'

export default async function TagsPage() {
  const supabase = await createAdminClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')
  const { data: tags } = await supabase.from('tags').select('*').order('name')

  return <AdminTags initialCategories={categories || []} initialTags={tags || []} />
}
```

### app/admin/upload/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 475 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { CloudinaryUploader } from '@/components/cloudinary-uploader'
import { createAdminClient } from '@/lib/supabase/server'

export default async function UploadPage() {
  const supabase = await createAdminClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')
  const { data: tags } = await supabase.from('tags').select('*').order('name')

  return <CloudinaryUploader categories={categories || []} allTags={tags || []} />
}
```

### app/api/admin/celebrities/[id]/route.ts

| Field | Value |
| --- | --- |
| Bytes | 6716 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { invalidateAfterCelebrityChange } from '@/lib/cache/invalidate'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key=[REDACTED:KEY]
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const CELEBRITIES_FOLDER = process.env.CLOUDINARY_CELEBRITIES_FOLDER || 'Celebrities/Thumbnails'

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) return null
  return user
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * PUT /api/admin/celebrities/[id]
 * Update a celebrity. Accepts multipart/form-data.
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const formData = await request.formData()
    const supabaseAdmin = await createAdminClient()

    const { data: oldCelebrity } = await supabaseAdmin
      .from('celebrities')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    const updates: Record<string, unknown> = {}

    const name = (formData.get('name') as string | null)?.trim()
    if (name !== undefined && name !== null) {
      if (!name) return NextResponse.json({ error: 'Name cannot be empty' }, { status: 400 })
      updates.name = name
    }

    const slugInput = (formData.get('slug') as string | null)?.trim()
    if (slugInput !== undefined && slugInput !== null && slugInput !== '') {
      // Check uniqueness
      const { data: existing } = await supabaseAdmin
        .from('celebrities')
        .select('id')
        .eq('slug', slugInput)
        .neq('id', id)
        .maybeSingle()
      if (existing) return NextResponse.json({ error: `Slug "${slugInput}" already exists` }, { status: 409 })
      updates.slug = slugInput
    } else if (name) {
      // Auto-generate slug from new name if slug not supplied
      const newSlug = generateSlug(name)
      if (newSlug) {
        const { data: existing } = await supabaseAdmin
          .from('celebrities')
          .select('id')
          .eq('slug', newSlug)
          .neq('id', id)
          .maybeSingle()
        if (!existing) updates.slug = newSlug
      }
    }

    const description = formData.get('description') as string | null
    if (description !== null) {
      updates.description = description.trim() || null
    }

    const removeThumbnail = formData.get('removeThumbnail') === 'true'
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (thumbnailFile && thumbnailFile.size > 0) {
      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: CELEBRITIES_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      updates.thumbnail_url = uploadResult.secure_url
      updates.thumbnail_public_id = uploadResult.public_id

      if (oldCelebrity?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(oldCelebrity.thumbnail_public_id).catch(() => {})
      }
    } else if (removeThumbnail) {
      if (oldCelebrity?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(oldCelebrity.thumbnail_public_id).catch(() => {})
      }
      updates.thumbnail_url = null
      updates.thumbnail_public_id = null
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ message: 'No changes' })
    }

    const { data: celebrity, error } = await supabaseAdmin
      .from('celebrities')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    revalidatePath('/celebrity')
    revalidatePath(`/celebrity/${celebrity.slug}`)
    if (oldCelebrity?.slug && oldCelebrity.slug !== celebrity.slug) {
      revalidatePath(`/celebrity/${oldCelebrity.slug}`)
    }
    revalidatePath('/admin/celebrities')
    await invalidateAfterCelebrityChange([oldCelebrity?.slug, celebrity.slug])

    return NextResponse.json({ celebrity })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/**
 * DELETE /api/admin/celebrities/[id]?force=true
 */
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const { searchParams } = new URL(request.url)
    const force = searchParams.get('force') === 'true'
    const supabaseAdmin = await createAdminClient()

    // Count images
    const { count } = await supabaseAdmin
      .from('images')
      .select('*', { count: 'exact', head: true })
      .eq('celebrity_id', id)

    if ((count || 0) > 0 && !force) {
      return NextResponse.json({ requiresConfirm: true, imageCount: count }, { status: 409 })
    }

    // Get celebrity info for cleanup
    const { data: celebrity } = await supabaseAdmin
      .from('celebrities')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    // Disassociate images
    if ((count || 0) > 0) {
      await supabaseAdmin.from('images').update({ celebrity_id: null }).eq('celebrity_id', id)
    }

    const { error } = await supabaseAdmin.from('celebrities').delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    if (celebrity?.thumbnail_public_id) {
      await cloudinary.uploader.destroy(celebrity.thumbnail_public_id).catch(() => {})
    }

    revalidatePath('/celebrity')
    if (celebrity?.slug) revalidatePath(`/celebrity/${celebrity.slug}`)
    revalidatePath('/admin/celebrities')
    await invalidateAfterCelebrityChange([celebrity?.slug])

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
```

### app/api/admin/celebrities/route.ts

| Field | Value |
| --- | --- |
| Bytes | 4362 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { invalidateAfterCelebrityChange } from '@/lib/cache/invalidate'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key=[REDACTED:KEY]
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const CELEBRITIES_FOLDER = process.env.CLOUDINARY_CELEBRITIES_FOLDER || 'Celebrities/Thumbnails'

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) return null
  return user
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * GET /api/admin/celebrities?q=<query>
 * Search celebrities by name for the celebrity selector combobox.
 */
export async function GET(request: Request) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')?.trim() || ''

  const supabase = await createAdminClient()
  let query = supabase
    .from('celebrities')
    .select('id, name, slug, thumbnail_url')
    .order('name')
    .limit(50)

  if (q) {
    query = query.ilike('name', `%${q}%`)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ celebrities: data || [] })
}

/**
 * POST /api/admin/celebrities
 * Create a new celebrity. Accepts multipart/form-data with optional thumbnail.
 */
export async function POST(request: Request) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const formData = await request.formData()
    const name = (formData.get('name') as string || '').trim()
    const description = (formData.get('description') as string || '').trim()
    let slug = (formData.get('slug') as string || '').trim()
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    if (!slug) slug = generateSlug(name)
    if (!slug) return NextResponse.json({ error: 'Invalid slug' }, { status: 400 })

    const supabaseAdmin = await createAdminClient()

    // Check uniqueness
    const { data: existing } = await supabaseAdmin
      .from('celebrities')
      .select('id')
      .eq('slug', slug)
      .maybeSingle()
    if (existing) return NextResponse.json({ error: `Slug "${slug}" already exists` }, { status: 409 })

    let thumbnailUrl: string | null = null
    let thumbnailPublicId: string | null = null

    if (thumbnailFile && thumbnailFile.size > 0) {
      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: CELEBRITIES_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      thumbnailUrl = uploadResult.secure_url
      thumbnailPublicId = uploadResult.public_id
    }

    const { data: celebrity, error } = await supabaseAdmin
      .from('celebrities')
      .insert({
        name,
        slug,
        description: description || null,
        thumbnail_url: thumbnailUrl,
        thumbnail_public_id: thumbnailPublicId,
      })
      .select()
      .single()

    if (error) {
      if (thumbnailPublicId) await cloudinary.uploader.destroy(thumbnailPublicId).catch(() => {})
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    revalidatePath('/celebrity')
    revalidatePath('/admin/celebrities')
    await invalidateAfterCelebrityChange([slug])

    return NextResponse.json({ celebrity }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
```

### app/api/admin/creators/[id]/route.ts

| Field | Value |
| --- | --- |
| Bytes | 6721 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { invalidateAfterCreatorChange } from '@/lib/cache/invalidate'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key=[REDACTED:KEY]
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const CREATORS_FOLDER = process.env.CLOUDINARY_CREATORS_FOLDER || 'Creators/Thumbnails'

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) return null
  return user
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * PUT /api/admin/creators/[id]
 * Update a creator. Accepts multipart/form-data.
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const formData = await request.formData()
    const supabaseAdmin = await createAdminClient()

    const { data: oldCreator } = await supabaseAdmin
      .from('creators')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    const updates: Record<string, unknown> = {}

    const name = (formData.get('name') as string | null)?.trim()
    if (name !== undefined && name !== null) {
      if (!name) return NextResponse.json({ error: 'Name cannot be empty' }, { status: 400 })
      updates.name = name
    }

    const slugInput = (formData.get('slug') as string | null)?.trim()
    if (slugInput !== undefined && slugInput !== null && slugInput !== '') {
      // Check uniqueness
      const { data: existing } = await supabaseAdmin
        .from('creators')
        .select('id')
        .eq('slug', slugInput)
        .neq('id', id)
        .maybeSingle()
      if (existing) return NextResponse.json({ error: `Slug "${slugInput}" already exists` }, { status: 409 })
      updates.slug = slugInput
    } else if (name) {
      // Auto-generate slug from new name if slug not supplied
      const newSlug = generateSlug(name)
      if (newSlug) {
        const { data: existing } = await supabaseAdmin
          .from('creators')
          .select('id')
          .eq('slug', newSlug)
          .neq('id', id)
          .maybeSingle()
        if (!existing) updates.slug = newSlug
      }
    }

    const description = formData.get('description') as string | null
    if (description !== null) {
      updates.description = description.trim() || null
    }

    const removeThumbnail = formData.get('removeThumbnail') === 'true'
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (thumbnailFile && thumbnailFile.size > 0) {
      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: CREATORS_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      updates.thumbnail_url = uploadResult.secure_url
      updates.thumbnail_public_id = uploadResult.public_id

      if (oldCreator?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(oldCreator.thumbnail_public_id).catch(() => {})
      }
    } else if (removeThumbnail) {
      if (oldCreator?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(oldCreator.thumbnail_public_id).catch(() => {})
      }
      updates.thumbnail_url = null
      updates.thumbnail_public_id = null
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ message: 'No changes' })
    }

    const { data: creator, error } = await supabaseAdmin
      .from('creators')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    revalidatePath('/creator')
    revalidatePath('/creators')
    revalidatePath(`/creator/${creator.slug}`)
    if (oldCreator?.slug && oldCreator.slug !== creator.slug) {
      revalidatePath(`/creator/${oldCreator.slug}`)
    }
    revalidatePath('/admin/creators')
    await invalidateAfterCreatorChange([oldCreator?.slug, creator.slug])

    return NextResponse.json({ creator })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/**
 * DELETE /api/admin/creators/[id]?force=true
 */
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const { searchParams } = new URL(request.url)
    const force = searchParams.get('force') === 'true'
    const supabaseAdmin = await createAdminClient()

    // Count images referencing this creator
    const { count } = await supabaseAdmin
      .from('images')
      .select('*', { count: 'exact', head: true })
      .eq('content_creator_id', id)

    if ((count || 0) > 0 && !force) {
      return NextResponse.json({ requiresConfirm: true, imageCount: count }, { status: 409 })
    }

    // Get creator info for cleanup
    const { data: creator } = await supabaseAdmin
      .from('creators')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    // Disassociate images
    if ((count || 0) > 0) {
      await supabaseAdmin.from('images').update({ content_creator_id: null }).eq('content_creator_id', id)
    }

    const { error } = await supabaseAdmin.from('creators').delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    if (creator?.thumbnail_public_id) {
      await cloudinary.uploader.destroy(creator.thumbnail_public_id).catch(() => {})
    }

    revalidatePath('/creator')
    revalidatePath('/creators')
    if (creator?.slug) revalidatePath(`/creator/${creator.slug}`)
    revalidatePath('/admin/creators')
    await invalidateAfterCreatorChange([creator?.slug])

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
```

### app/api/admin/creators/route.ts

| Field | Value |
| --- | --- |
| Bytes | 4352 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { invalidateAfterCreatorChange } from '@/lib/cache/invalidate'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key=[REDACTED:KEY]
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const CREATORS_FOLDER = process.env.CLOUDINARY_CREATORS_FOLDER || 'Creators/Thumbnails'

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) return null
  return user
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * GET /api/admin/creators?q=<query>
 * Search creators by name for the creator selector combobox or list.
 */
export async function GET(request: Request) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')?.trim() || ''

  const supabase = await createAdminClient()
  let query = supabase
    .from('creators')
    .select('id, name, slug, thumbnail_url')
    .order('name')
    .limit(50)

  if (q) {
    query = query.ilike('name', `%${q}%`)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ creators: data || [] })
}

/**
 * POST /api/admin/creators
 * Create a new creator. Accepts multipart/form-data with optional thumbnail.
 */
export async function POST(request: Request) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const formData = await request.formData()
    const name = (formData.get('name') as string || '').trim()
    const description = (formData.get('description') as string || '').trim()
    let slug = (formData.get('slug') as string || '').trim()
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    if (!slug) slug = generateSlug(name)
    if (!slug) return NextResponse.json({ error: 'Invalid slug' }, { status: 400 })

    const supabaseAdmin = await createAdminClient()

    // Check uniqueness
    const { data: existing } = await supabaseAdmin
      .from('creators')
      .select('id')
      .eq('slug', slug)
      .maybeSingle()
    if (existing) return NextResponse.json({ error: `Slug "${slug}" already exists` }, { status: 409 })

    let thumbnailUrl: string | null = null
    let thumbnailPublicId: string | null = null

    if (thumbnailFile && thumbnailFile.size > 0) {
      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: CREATORS_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      thumbnailUrl = uploadResult.secure_url
      thumbnailPublicId = uploadResult.public_id
    }

    const { data: creator, error } = await supabaseAdmin
      .from('creators')
      .insert({
        name,
        slug,
        description: description || null,
        thumbnail_url: thumbnailUrl,
        thumbnail_public_id: thumbnailPublicId,
      })
      .select()
      .single()

    if (error) {
      if (thumbnailPublicId) await cloudinary.uploader.destroy(thumbnailPublicId).catch(() => {})
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    revalidatePath('/creator')
    revalidatePath('/creators')
    revalidatePath('/admin/creators')
    await invalidateAfterCreatorChange([slug])

    return NextResponse.json({ creator }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
```

### app/api/admin/indexnow/route.ts

| Field | Value |
| --- | --- |
| Bytes | 2692 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import {
  submitAllSiteUrlsToIndexNow,
  submitUrlsToIndexNow,
  INDEXNOW_KEY,
  getIndexNowHost,
  getIndexNowKeyLocation,
} from '@/lib/seo/indexnow'

/**
 * Admin API route for IndexNow instant indexing.
 *
 * GET: Returns status, configured key info, and host details.
 * POST: Submits either specific URLs or all site URLs across categories,
 * models, tags, photos, and static pages to Bing & IndexNow engines.
 *
 * Authorized by:
 * 1. Active Supabase Admin session, OR
 * 2. Authorization header matching INDEXNOW_KEY (Bearer <key>).
 */
async function authorizeRequest(request: Request): Promise<boolean> {
  // Check Bearer token auth
  const authHeader = request.headers.get('authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token=[REDACTED:TOKEN]
    if (token === INDEXNOW_KEY) {
      return true
    }
  }

  // Check Supabase admin session
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return isUserAdmin(user)
  } catch {
    return false
  }
}

export async function GET(request: Request) {
  const isAuthorized = await authorizeRequest(request)
  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const host = getIndexNowHost()
  const keyLocation = getIndexNowKeyLocation()

  return NextResponse.json({
    status: 'configured',
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    endpoint: 'https://api.indexnow.org/indexnow',
    searchEngines: ['Bing', 'Yandex', 'Seznam.cz', 'Naver'],
  })
}

export async function POST(request: Request) {
  const isAuthorized = await authorizeRequest(request)
  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: any = null
    try {
      body = await request.json()
    } catch {
      // Body can be empty for full site submission
    }

    if (body?.urls && Array.isArray(body.urls) && body.urls.length > 0) {
      const result = await submitUrlsToIndexNow(body.urls)
      return NextResponse.json(result, { status: result.success ? 200 : 200 })
    }

    // Submit all live site URLs
    const report = await submitAllSiteUrlsToIndexNow()
    return NextResponse.json(report, { status: 200 })
  } catch (error: any) {
    console.error('[IndexNow Route] Error:', error)
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to process IndexNow submission' },
      { status: 500 }
    )
  }
}
```

### app/api/admin/models/[id]/route.ts

| Field | Value |
| --- | --- |
| Bytes | 6414 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key=[REDACTED:KEY]
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const MODELS_FOLDER = process.env.CLOUDINARY_MODELS_FOLDER || 'Models/Thumbnails'

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) return null
  return user
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * PUT /api/admin/models/[id]
 * Update a model. Accepts multipart/form-data.
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const formData = await request.formData()
    const supabaseAdmin = await createAdminClient()

    const updates: Record<string, unknown> = {}

    const name = (formData.get('name') as string | null)?.trim()
    if (name !== undefined && name !== null) {
      if (!name) return NextResponse.json({ error: 'Name cannot be empty' }, { status: 400 })
      updates.name = name
    }

    const slugInput = (formData.get('slug') as string | null)?.trim()
    if (slugInput !== undefined && slugInput !== null && slugInput !== '') {
      // Check uniqueness
      const { data: existing } = await supabaseAdmin
        .from('models')
        .select('id')
        .eq('slug', slugInput)
        .neq('id', id)
        .maybeSingle()
      if (existing) return NextResponse.json({ error: `Slug "${slugInput}" already exists` }, { status: 409 })
      updates.slug = slugInput
    } else if (name) {
      // Auto-generate slug from new name if slug not supplied
      const newSlug = generateSlug(name)
      if (newSlug) {
        const { data: existing } = await supabaseAdmin
          .from('models')
          .select('id')
          .eq('slug', newSlug)
          .neq('id', id)
          .maybeSingle()
        if (!existing) updates.slug = newSlug
      }
    }

    const description = formData.get('description') as string | null
    if (description !== null) {
      updates.description = description.trim() || null
    }

    const removeThumbnail = formData.get('removeThumbnail') === 'true'
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (thumbnailFile && thumbnailFile.size > 0) {
      // Get current thumbnail for cleanup
      const { data: current } = await supabaseAdmin
        .from('models')
        .select('thumbnail_public_id')
        .eq('id', id)
        .single()

      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: MODELS_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      updates.thumbnail_url = uploadResult.secure_url
      updates.thumbnail_public_id = uploadResult.public_id

      if (current?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(current.thumbnail_public_id).catch(() => {})
      }
    } else if (removeThumbnail) {
      const { data: current } = await supabaseAdmin
        .from('models')
        .select('thumbnail_public_id')
        .eq('id', id)
        .single()
      if (current?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(current.thumbnail_public_id).catch(() => {})
      }
      updates.thumbnail_url = null
      updates.thumbnail_public_id = null
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ message: 'No changes' })
    }

    const { data: model, error } = await supabaseAdmin
      .from('models')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    revalidatePath('/models')
    revalidatePath(`/models/${model.slug}`)
    revalidatePath('/admin/models')
    return NextResponse.json({ model })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/**
 * DELETE /api/admin/models/[id]?force=true
 */
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const { searchParams } = new URL(request.url)
    const force = searchParams.get('force') === 'true'
    const supabaseAdmin = await createAdminClient()

    // Count images
    const { count } = await supabaseAdmin
      .from('images')
      .select('*', { count: 'exact', head: true })
      .eq('model_id', id)

    if ((count || 0) > 0 && !force) {
      return NextResponse.json({ requiresConfirm: true, imageCount: count }, { status: 409 })
    }

    // Get model info for cleanup
    const { data: model } = await supabaseAdmin
      .from('models')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    // Disassociate images
    if ((count || 0) > 0) {
      await supabaseAdmin.from('images').update({ model_id: null }).eq('model_id', id)
    }

    const { error } = await supabaseAdmin.from('models').delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    if (model?.thumbnail_public_id) {
      await cloudinary.uploader.destroy(model.thumbnail_public_id).catch(() => {})
    }

    revalidatePath('/models')
    if (model?.slug) revalidatePath(`/models/${model.slug}`)
    revalidatePath('/admin/models')
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
```

### app/api/admin/models/route.ts

| Field | Value |
| --- | --- |
| Bytes | 4114 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key=[REDACTED:KEY]
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const MODELS_FOLDER = process.env.CLOUDINARY_MODELS_FOLDER || 'Models/Thumbnails'

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) return null
  return user
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * GET /api/admin/models?q=<query>
 * Search models by name for the model selector combobox.
 */
export async function GET(request: Request) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')?.trim() || ''

  const supabase = await createAdminClient()
  let query = supabase
    .from('models')
    .select('id, name, slug, thumbnail_url')
    .order('name')
    .limit(50)

  if (q) {
    query = query.ilike('name', `%${q}%`)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ models: data || [] })
}

/**
 * POST /api/admin/models
 * Create a new model. Accepts multipart/form-data with optional thumbnail.
 */
export async function POST(request: Request) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const formData = await request.formData()
    const name = (formData.get('name') as string || '').trim()
    const description = (formData.get('description') as string || '').trim()
    let slug = (formData.get('slug') as string || '').trim()
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    if (!slug) slug = generateSlug(name)
    if (!slug) return NextResponse.json({ error: 'Invalid slug' }, { status: 400 })

    const supabaseAdmin = await createAdminClient()

    // Check uniqueness
    const { data: existing } = await supabaseAdmin
      .from('models')
      .select('id')
      .eq('slug', slug)
      .maybeSingle()
    if (existing) return NextResponse.json({ error: `Slug "${slug}" already exists` }, { status: 409 })

    let thumbnailUrl: string | null = null
    let thumbnailPublicId: string | null = null

    if (thumbnailFile && thumbnailFile.size > 0) {
      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: MODELS_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      thumbnailUrl = uploadResult.secure_url
      thumbnailPublicId = uploadResult.public_id
    }

    const { data: model, error } = await supabaseAdmin
      .from('models')
      .insert({ name, slug, description: description || null, thumbnail_url: thumbnailUrl, thumbnail_public_id: thumbnailPublicId })
      .select()
      .single()

    if (error) {
      if (thumbnailPublicId) await cloudinary.uploader.destroy(thumbnailPublicId).catch(() => {})
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    revalidatePath('/models')
    revalidatePath('/admin/models')
    return NextResponse.json({ model }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
```

### app/api/admin/upload/route.ts

| Field | Value |
| --- | --- |
| Bytes | 7938 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key=[REDACTED:KEY]
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

/**
 * Admin-only single-file upload endpoint used by the Bulk Upload queue.
 *
 * It mirrors the exact same storage/database flow as the `uploadImage`
 * server action (Cloudinary → images → image_tags) but is exposed as a
 * route handler so the bulk uploader can track real per-file upload
 * progress with XMLHttpRequest progress events — something server
 * actions cannot provide.
 *
 * Tags are internal search metadata: they are accepted as existing tag
 * UUIDs (created/reused up-front through the shared `createTag` server
 * action) and are never returned to the public site.
 */

const MAX_FILE_SIZE_MB = 15
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
])

export async function POST(request: Request) {
  try {
    // Same admin check as the server actions
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!isUserAdmin(user)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const title = ((formData.get('title') as string | null) ?? '').trim()
    const description = ((formData.get('description') as string | null) ?? '').trim()
    const categoryId = ((formData.get('categoryId') as string | null) ?? '').trim()
    const modelId = ((formData.get('modelId') as string | null) ?? '').trim()
    const celebrityId = ((formData.get('celebrityId') as string | null) ?? '').trim()
    const creatorId = ((formData.get('creatorId') as string | null) ?? '').trim()
    const isPublished = formData.get('isPublished') === 'true'
    // Array of existing tag UUIDs (deduped)
    const tagIds = Array.from(new Set(formData.getAll('tags').map(String).filter(Boolean)))

    // Server-side validation (the client validates first, but never trust it)
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'File is required' }, { status: 400 })
    }
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json({ error: `Unsupported file type: ${file.type || 'unknown'}` }, { status: 400 })
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json({ error: `File is too large (max ${MAX_FILE_SIZE_MB} MB)` }, { status: 400 })
    }

    // Upload to Cloudinary (same storage system as the single-image uploader)
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const fileUri = `data:${file.type};base64,${buffer.toString('base64')}`
    const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'

    const supabaseAdmin = await createAdminClient()

    let uploadResult
    try {
      uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: uploadFolder,
      })
    } catch (error: any) {
      console.error('Bulk upload storage error:', error)
      return NextResponse.json({ error: `Storage error: ${error?.message || 'failed to upload file'}` }, { status: 502 })
    }

    // Insert the image record
    const { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        title,
        description: description || null,
        image_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
        category_id: categoryId || null,
        model_id: modelId || null,
        celebrity_id: celebrityId || null,
        content_creator_id: creatorId || null,
        creator_id: user!.id,
        is_published: isPublished,
      })
      .select()
      .single()

    if (imageError) {
      // Cleanup Cloudinary if the DB insert fails
      await cloudinary.uploader.destroy(uploadResult.public_id)
      console.error('Bulk upload database error:', imageError)
      return NextResponse.json({ error: `Database error: ${imageError.message}` }, { status: 500 })
    }

    // Create image_tags relationships (primary key (image_id, tag_id) makes
    // this idempotent — `on conflict do nothing` guards against races)
    if (tagIds.length > 0) {
      const { error: tagsError } = await supabaseAdmin
        .from('image_tags')
        .upsert(tagIds.map(tag_id => ({ image_id: image.id, tag_id })), {
          onConflict: 'image_id,tag_id',
          ignoreDuplicates: true,
        })
      if (tagsError) {
        console.error('Bulk upload tag association error:', tagsError)
        // Cleanup to maintain consistency
        await supabaseAdmin.from('images').delete().eq('id', image.id)
        await cloudinary.uploader.destroy(uploadResult.public_id)
        return NextResponse.json({ error: `Failed to associate tags: ${tagsError.message}` }, { status: 500 })
      }
    }

    revalidatePath('/')
    revalidatePath('/admin/images')
    if (modelId) {
      revalidatePath('/models')
      revalidatePath('/models/[slug]', 'page')
      revalidatePath('/pornstar')
    }
    if (celebrityId) {
      revalidatePath('/celebrity')
      revalidatePath('/celebrity/[slug]', 'page')
    }
    if (creatorId) {
      revalidatePath('/creator')
      revalidatePath('/creator/[slug]', 'page')
      revalidatePath('/creators')
    }

    // Invalidate Redis caches
    let categorySlug: string | undefined
    let modelSlug: string | undefined
    let celebritySlug: string | undefined
    let creatorSlug: string | undefined
    if (categoryId) {
      const { data: cat } = await supabaseAdmin.from('categories').select('slug').eq('id', categoryId).maybeSingle()
      categorySlug = cat?.slug
    }
    if (modelId) {
      const { data: mdl } = await supabaseAdmin.from('models').select('slug').eq('id', modelId).maybeSingle()
      modelSlug = mdl?.slug
    }
    if (celebrityId) {
      const { data: celeb } = await supabaseAdmin.from('celebrities').select('slug').eq('id', celebrityId).maybeSingle()
      celebritySlug = celeb?.slug
    }
    if (creatorId) {
      const { data: crt } = await supabaseAdmin.from('creators').select('slug').eq('id', creatorId).maybeSingle()
      creatorSlug = crt?.slug
    }
    await invalidateAfterImageChange({
      categorySlugs: [categorySlug],
      modelSlugs: [modelSlug],
      celebritySlugs: [celebritySlug],
      creatorSlugs: [creatorSlug],
      relatedChanged: false,
      searchChanged: true,
    })

    if (isPublished) {
      submitUrlsToIndexNow([
        `/photo/${image.id}`,
        '/',
        ...(categorySlug ? [`/categories/${categorySlug}`] : []),
        ...(modelSlug ? [`/models/${modelSlug}`] : []),
        ...(celebritySlug ? [`/celebrity/${celebritySlug}`] : []),
        ...(creatorSlug ? [`/creator/${creatorSlug}`] : []),
      ]).catch((err) => console.error('[IndexNow] Bulk upload auto-ping failed:', err))
    }

    return NextResponse.json({ success: true, image })
  } catch (error: any) {
    console.error('Bulk upload error:', error)
    return NextResponse.json({ error: error?.message || 'Unexpected server error' }, { status: 500 })
  }
}
```

### app/api/auth/login/route.ts

| Field | Value |
| --- | --- |
| Bytes | 624 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { email, password } = await request.json()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 401 })
  }

  return NextResponse.json({ user: data.user, session: data.session })
}
```

### app/api/auth/logout/route.ts

| Field | Value |
| --- | --- |
| Bytes | 358 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST() {
  const supabase = await createClient()
  const { error } = await supabase.auth.signOut()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
```

### app/api/auth/register/route.ts

| Field | Value |
| --- | --- |
| Bytes | 846 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { email, password, display_name } = await request.json()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  if (password.length < 6) {
    return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 })
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: display_name || '',
      },
    },
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ user: data.user, session: data.session })
}
```

### app/api/cron/sync-pornhub-ranks/route.ts

| Field | Value |
| --- | --- |
| Bytes | 2833 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { NextResponse } from 'next/server'
import { syncPornhubRankings } from '@/lib/services/pornhub-rank-sync'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'

export const maxDuration = 60 // Allow up to 60s for Vercel serverless execution
export const dynamic = 'force-dynamic'

/**
 * Verify if request is authorized to trigger the weekly Pornhub sync.
 * Authorized by:
 * 1. Authorization: Bearer <CRON_SECRET> (Vercel Cron standard)
 * 2. URL query param: ?secret=[REDACTED:SECRET]
 * 3. Authenticated Supabase Admin user session
 * 4. Local development environment (if no CRON_SECRET configured yet)
 */
async function isAuthorized(request: Request): Promise<boolean> {
  const cronSecret = process.env.CRON_SECRET

  // 1. Check Bearer token
  const authHeader = request.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    const token=[REDACTED:TOKEN]
    if (cronSecret && token === cronSecret) return true
  }

  // 2. Check query parameter
  const { searchParams } = new URL(request.url)
  const querySecret = searchParams.get('secret')
  if (cronSecret && querySecret === cronSecret) return true

  // 3. Allow in local development if no CRON_SECRET is set
  if (process.env.NODE_ENV === 'development' && !cronSecret) {
    return true
  }

  // 4. Check admin session
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return isUserAdmin(user)
  } catch {
    return false
  }
}

export async function GET(request: Request) {
  const authorized = await isAuthorized(request)
  if (!authorized) {
    return NextResponse.json(
      { error: 'Unauthorized. Provide valid Bearer token or ?secret= query param.' },
      { status: 401 }
    )
  }

  const { searchParams } = new URL(request.url)
  const forceBenchmark = searchParams.get('benchmark') === 'true'

  try {
    const result = await syncPornhubRankings({
      forceBenchmark,
      timeoutMs: 12000,
    })

    return NextResponse.json({
      success: true,
      message: 'Pornhub performer rankings synchronized successfully.',
      source: result.source,
      modelsUpdated: result.matchedCount,
      totalModels: result.totalDbModels,
      timestamp: result.timestamp,
      performers: result.updatedModels.map((m) => ({
        name: m.name,
        rank: m.rank,
        views: m.views,
        slug: m.slug,
      })),
    })
  } catch (error: any) {
    console.error('[/api/cron/sync-pornhub-ranks] Error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error during sync',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  return GET(request)
}
```

### app/api/events/route.ts

| Field | Value |
| --- | --- |
| Bytes | 5025 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

const MAX_EVENTS_PER_REQUEST = 50
const MAX_EVENTS_PER_MINUTE = 200
const RATE_WINDOW_MS = 60_000

/** Sliding-window per-user rate limiter (in-memory, per server instance) */
const rateWindows = new Map<string, number[]>()

function isRateLimited(userId: string): boolean {
  const now = Date.now()
  const recent = (rateWindows.get(userId) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  )
  if (recent.length >= MAX_EVENTS_PER_MINUTE) {
    rateWindows.set(userId, recent)
    return true
  }
  recent.push(now)
  rateWindows.set(userId, recent)
  // Occasionally prune fully-stale users so the map can't grow unbounded
  if (rateWindows.size > 5_000) {
    for (const [uid, ts] of rateWindows) {
      if (ts.every((t) => now - t >= RATE_WINDOW_MS)) rateWindows.delete(uid)
    }
  }
  return false
}

const VALID_EVENT_TYPES = new Set([
  'view',
  'dwell',
  'favorite',
  'unfavorite',
  'download',
  'share',
  'search_click',
  'skip',
])

/**
 * POST /api/events
 *
 * Batched event ingestion endpoint. Accepts up to 50 events per request,
 * rate-limited to 200 events per user per minute.
 * The user_id is always derived server-side from the auth session — any
 * client-supplied user_id is overwritten.
 * Duplicates within the same calendar day are silently skipped (the unique
 * dedup index on user_events) without failing the rest of the batch.
 */
export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (isRateLimited(user.id)) {
      return NextResponse.json(
        { error: 'Too many events (max 200/minute)' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const events = body?.events

    if (!Array.isArray(events) || events.length === 0) {
      return NextResponse.json(
        { error: 'events must be a non-empty array' },
        { status: 400 }
      )
    }

    if (events.length > MAX_EVENTS_PER_REQUEST) {
      return NextResponse.json(
        { error: `Too many events (max ${MAX_EVENTS_PER_REQUEST})` },
        { status: 429 }
      )
    }

    // Validate and sanitize each event, injecting the server-derived user_id
    const safeEvents = []
    const searchRows = []
    for (const event of events) {
      if (!event.image_id || typeof event.image_id !== 'string') continue
      if (!VALID_EVENT_TYPES.has(event.event_type)) continue

      // Sanitize payload
      const payload: Record<string, unknown> = {}
      if (event.event_type === 'dwell' && typeof event.payload?.dwell_ms === 'number') {
        // Cap dwell at 30 seconds
        payload.dwell_ms = Math.min(Math.max(0, event.payload.dwell_ms), 30_000)
      }
      if (event.event_type === 'search_click' && typeof event.payload?.query === 'string') {
        payload.query = event.payload.query.slice(0, 200) // cap query length
      }

      safeEvents.push({
        user_id: user.id, // always server-derived
        image_id: event.image_id,
        event_type: event.event_type,
        payload,
      })

      // Search intent is stored separately (short-lived, 7-day window — spec §1b)
      if (event.event_type === 'search_click' && typeof payload.query === 'string') {
        searchRows.push({
          user_id: user.id,
          query: payload.query,
          image_id: event.image_id,
          clicked: true,
        })
      }
    }

    if (safeEvents.length === 0) {
      return NextResponse.json({ ok: true, inserted: 0 })
    }

    const adminClient = await createAdminClient()

    // upsert + ignoreDuplicates: one duplicate event in the batch must not
    // reject the whole insert — the user_events_dedup_unique constraint on
    // (user_id, image_id, event_type, event_date) makes same-day duplicates
    // a no-op (ON CONFLICT ... DO NOTHING) instead of an error.
    const { error } = await adminClient
      .from('user_events')
      .upsert(safeEvents, {
        onConflict: 'user_id,image_id,event_type,event_date',
        ignoreDuplicates: true,
      })

    if (error) {
      console.error('[/api/events] insert error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (searchRows.length > 0) {
      const { error: searchError } = await adminClient
        .from('search_events')
        .insert(searchRows)
      if (searchError) {
        // Non-fatal: search intent is supplementary signal
        console.warn('[/api/events] search_events insert failed:', searchError)
      }
    }

    return NextResponse.json({ ok: true, inserted: safeEvents.length })
  } catch (err: any) {
    console.error('[/api/events] unexpected error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
```

### app/api/images/related/route.ts

| Field | Value |
| --- | --- |
| Bytes | 8710 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createAdminClient, createClient } from '@/lib/supabase/server'
import { jsonNoStore } from '@/lib/cache/http'
import { getRelatedImages } from '@/lib/data/public-gallery'
import type {
  FormattedRecommendation,
  RelatedImage,
} from '@/lib/recommendation/types'

/**
 * GET /api/images/related?imageId=<uuid>&limit=<n>
 *
 * Returns images similar to the specified image, using server-side
 * similarity scoring (model, category, tags, aspect ratio, popularity).
 * For authenticated users, results are personalized with user affinity.
 * Falls back to a simple same-category query if the RPC is unavailable.
 *
 * Caching policy (this is the important part)
 * -------------------------------------------
 * The result is *user-specific*: the RPC receives `p_user_id` and re-ranks with
 * that user's affinity. Therefore:
 *
 *   * authenticated requests are NEVER cached — neither in Redis nor at the
 *     CDN (`private, no-store`), so user A's ordering can never be served to
 *     user B;
 *   * anonymous requests share one Redis entry (`related:<id>:limit:<n>`, 5
 *     minutes) because the anonymous ranking is identical for everyone. The
 *     HTTP response still stays private: the URL carries no identity, so the
 *     CDN could not tell an anonymous hit from an authenticated one and a
 *     signed-in user would silently lose personalisation for the TTL window.
 *     Redis already gives the cross-instance saving we wanted.
 *
 * Impression logging is skipped for the shared anonymous result (the table
 * requires a user_id) and stays live for authenticated callers, who are never
 * served from the cache.
 */

/** Raised when the result is empty so the caller does not cache a failure. */
class EmptyRelatedResult extends Error {
  constructor() {
    super('no related images')
    this.name = 'EmptyRelatedResult'
  }
}

interface RelatedLoadResult {
  images: FormattedRecommendation[]
  impressionRows: Array<{ image_id: string; position: number }> | null
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const imageId = url.searchParams.get('imageId')
    const limit = Math.min(
      Math.max(1, parseInt(url.searchParams.get('limit') ?? '48', 10) || 48),
      100
    )

    if (!imageId) {
      return jsonNoStore({ error: 'imageId is required' }, { status: 400 })
    }

    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const adminClient = await createAdminClient()

    // ── Authenticated: personalised, never cached ────────────────────
    if (user) {
      const result = await loadRelatedImages(adminClient, imageId, limit, user.id)

      // Log impressions for quality metrics (spec §8, best-effort,
      // authenticated users only — the table requires a user_id)
      if (result.impressionRows && result.impressionRows.length > 0) {
        const { error: impError } = await adminClient
          .from('recommendation_impressions')
          .insert(
            result.impressionRows.map((row) => ({
              user_id: user.id,
              image_id: row.image_id,
              surface: 'more_like_this',
              position: row.position,
            }))
          )
        if (impError) {
          console.warn('[/api/images/related] impression logging failed:', impError)
        }
      }

      return jsonNoStore({ images: result.images })
    }

    // ── Anonymous: shared Redis entry, private HTTP response ─────────
    try {
      const images = await getRelatedImages(imageId, limit, async () => {
        const result = await loadRelatedImages(adminClient, imageId, limit, null)
        if (result.images.length === 0) {
          // Never cache an empty result: a transient Supabase hiccup would
          // otherwise be sticky for the whole TTL window.
          throw new EmptyRelatedResult()
        }
        return result.images
      })
      return jsonNoStore({ images })
    } catch (error) {
      if (error instanceof EmptyRelatedResult) {
        return jsonNoStore({ images: [] })
      }
      throw error
    }
  } catch (err) {
    console.error('[/api/images/related] unexpected error:', err)
    return jsonNoStore({ images: [] })
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type AdminClient = Awaited<ReturnType<typeof createAdminClient>>

/**
 * Call the get_related_images RPC (works for both anon and authenticated) and
 * fall back to a same-category query when it is unavailable or empty.
 */
async function loadRelatedImages(
  adminClient: AdminClient,
  imageId: string,
  limit: number,
  userId: string | null
): Promise<RelatedLoadResult> {
  try {
    const { data: related, error } = await adminClient.rpc('get_related_images', {
      p_image_id: imageId,
      p_user_id: userId,
      p_limit: limit,
    })

    if (error) {
      console.error('[/api/images/related] RPC error:', error)
      return {
        images: await categoryFallback(adminClient, imageId, limit),
        impressionRows: null,
      }
    }

    const rows = (related ?? []) as RelatedImage[]
    if (rows.length === 0) {
      return {
        images: await categoryFallback(adminClient, imageId, limit),
        impressionRows: null,
      }
    }

    const images: FormattedRecommendation[] = rows.map((img) => ({
      id: img.image_id,
      title: img.title ?? '',
      category: img.category_name ?? 'Uncategorized',
      category_slug: img.category_slug ?? undefined,
      model_name: img.model_name ?? undefined,
      model_slug: img.model_slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
    }))

    return {
      images,
      // Impressions are only recorded for personalised (authenticated) results
      impressionRows: userId
        ? rows.map((img, i) => ({ image_id: img.image_id, position: i }))
        : null,
    }
  } catch (err) {
    console.error('[/api/images/related] unexpected error:', err)
    return { images: [], impressionRows: null }
  }
}

/**
 * Fallback: if the RPC is not available, fetch images from the same category.
 */
async function categoryFallback(
  adminClient: AdminClient,
  imageId: string,
  limit: number
): Promise<FormattedRecommendation[]> {
  try {
    // Get the anchor image's category
    const { data: anchor } = await adminClient
      .from('images')
      .select('category_id')
      .eq('id', imageId)
      .single()

    if (!anchor?.category_id) return []

    const { data: sameCategory } = await adminClient
      .from('images')
      .select(
        'id, title, image_url, width, height, favorites_count, category:categories(name, slug), model:models(name, slug)'
      )
      .eq('is_published', true)
      .eq('category_id', anchor.category_id)
      .neq('id', imageId)
      .order('favorites_count', { ascending: false })
      .limit(limit)

    const rows = (sameCategory ?? []) as Array<{
      id: string
      title: string | null
      image_url: string
      width: number | null
      height: number | null
      favorites_count: number | null
      category: { name: string | null; slug: string | null } | Array<{ name: string | null; slug: string | null }> | null
      model: { name: string | null; slug: string | null } | Array<{ name: string | null; slug: string | null }> | null
    }>

    return rows.map<FormattedRecommendation>((img) => {
      const cat = Array.isArray(img.category) ? img.category[0] : img.category
      const mdl = Array.isArray(img.model) ? img.model[0] : img.model
      return {
        id: img.id,
        title: img.title ?? '',
        category: cat?.name ?? 'Uncategorized',
        category_slug: cat?.slug ?? undefined,
        model_name: mdl?.name ?? undefined,
        model_slug: mdl?.slug ?? undefined,
        src: img.image_url,
        ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
        width: img.width ?? undefined,
        height: img.height ?? undefined,
        favorites_count: img.favorites_count ?? 0,
      }
    })
  } catch {
    return []
  }
}
```

### app/api/images/route.ts

| Field | Value |
| --- | --- |
| Bytes | 2294 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { HTTP_CACHE } from '@/lib/cache/policy'
import { getImageBrowsePage, getSearchImagePage } from '@/lib/data/public-gallery'

/**
 * Public images API.
 *
 * GET /api/images?q=<query>&page=<n>&limit=<n>&category=<slug>
 *
 * Caching
 * -------
 * The response depends only on the query parameters — never on the caller's
 * identity, session, favorites or permissions — so it is safe to serve from a
 * shared cache:
 *
 *   * Redis mirrors the Supabase result for 60s and is invalidated by the admin
 *     mutations (`images` tag, plus the category/model tags involved).
 *   * Vercel's CDN keeps the JSON for 30s and revalidates in the background.
 *   * The request is answered with a cookie-less anon client, so the response
 *     cannot vary by user and cannot set cookies.
 *
 * Tags are internal search metadata managed from the admin dashboard. They are
 * intentionally excluded from this API's response — the `q` search matches
 * against hidden tags server-side (via the image_tags join), but the tag data
 * itself never leaves the database.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  // Guard against NaN / out-of-range values from malformed query params
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20))
  const categorySlug = searchParams.get('category')
  const rawQuery = searchParams.get('q') ?? ''

  try {
    // Normalise: collapse whitespace, strip PostgREST/LIKE special chars.
    // Both branches share the same cached accessors, so a search and a browse
    // request can never disagree about pagination or ordering.
    const payload = rawQuery.trim()
      ? await getSearchImagePage({ page, limit, categorySlug, query: rawQuery })
      : await getImageBrowsePage({ page, limit, categorySlug })

    return jsonPublic(payload, HTTP_CACHE.images)
  } catch (error) {
    console.error('[/api/images] error:', error)
    return jsonNoStore(
      { error: error instanceof Error ? error.message : 'Failed to load images' },
      { status: 500 }
    )
  }
}
```

### app/api/models/[slug]/route.ts

| Field | Value |
| --- | --- |
| Bytes | 1676 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { HTTP_CACHE } from '@/lib/cache/policy'
import { getModelDetail, getModelImagesPage } from '@/lib/data/public-gallery'

/**
 * GET /api/models/[slug]?page=1&limit=24
 * Returns model info and paginated images for the individual model page.
 *
 * Caching: model metadata (10 min) and its paginated image pages (60 s) are
 * cached under `model:<slug>` tags, so editing or deleting the model drops both
 * immediately. The payload contains no user-specific data, so the response is
 * cacheable at the CDN; `page` / `limit` are part of the cache key.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const { searchParams } = new URL(request.url)

    // Guard against NaN / out-of-range values from malformed query params
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '24', 10) || 24))

    const model = await getModelDetail(slug)
    if (!model) {
      return jsonNoStore({ error: 'Model not found' }, { status: 404 })
    }

    const result = await getModelImagesPage(slug, model.id, page, limit)

    return jsonPublic(
      { model, images: result.images, pagination: result.pagination },
      HTTP_CACHE.modelDetail
    )
  } catch (error) {
    console.error('[/api/models/[slug]] error:', error)
    return jsonNoStore(
      { error: error instanceof Error ? error.message : 'Failed to load model' },
      { status: 500 }
    )
  }
}
```

### app/api/models/route.ts

| Field | Value |
| --- | --- |
| Bytes | 864 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { HTTP_CACHE } from '@/lib/cache/policy'
import { getModelsWithCounts } from '@/lib/data/public-gallery'

/**
 * GET /api/models
 * Returns all models with image counts for the public models page.
 *
 * Caching: the list is identical for every visitor (published image counts
 * only), so it is mirrored in Redis for 10 minutes — invalidated by the
 * `models` tag on any model mutation — and cached at the CDN for 60s.
 */
export async function GET() {
  try {
    const models = await getModelsWithCounts()
    return jsonPublic({ models }, HTTP_CACHE.models)
  } catch (error) {
    console.error('[/api/models] error:', error)
    return jsonNoStore(
      { error: error instanceof Error ? error.message : 'Failed to load models' },
      { status: 500 }
    )
  }
}
```

### app/api/recommendations/route.ts

| Field | Value |
| --- | --- |
| Bytes | 9995 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { jsonNoStore } from '@/lib/cache/http'
import { NextResponse } from 'next/server'
import { diversifyFeed } from '@/lib/recommendation/diversity'
import type { ScoredImage, FormattedRecommendation, RecommendationProfile } from '@/lib/recommendation/types'

/** How many minutes before a profile is considered stale */
const PROFILE_STALE_MINUTES = 30
/** Minimum events before we attempt personalization (spec §7: even 1 interaction helps) */
const MIN_EVENTS_FOR_PERSONALIZATION = 1
/** Cursor must be a valid UUID — anything else is ignored */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * GET /api/recommendations?cursor=<image_id>&limit=<n>
 *
 * Returns personalized image recommendations for the authenticated user.
 * Uses keyset (cursor) pagination — the cursor is the last image_id of the
 * previous page, guaranteeing no duplicates across pages.
 * Falls back to trending images for anonymous users or users without
 * enough engagement history (cold-start), and pads sparse personalized
 * results with trending images.
 */
export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const url = new URL(request.url)
    const limit = Math.min(
      Math.max(1, parseInt(url.searchParams.get('limit') ?? '30', 10) || 30),
      60
    )
    const cursorParam = url.searchParams.get('cursor')
    const cursor = cursorParam && UUID_RE.test(cursorParam) ? cursorParam : null

    // ── Anonymous user → trending fallback ───────────────────────────
    if (!user) {
      return trendingFallback(limit)
    }

    const adminClient = await createAdminClient()

    // ── Cold-start check (spec §7) ───────────────────────────────────
    // 0 interactions → pure trending. ≥1 interaction → personalized feed
    // (padded with trending when the candidate pool is too small).
    const { count: eventCount } = await adminClient
      .from('user_events')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)

    if ((eventCount ?? 0) < MIN_EVENTS_FOR_PERSONALIZATION) {
      return trendingFallback(limit)
    }

    // ── Refresh profile if stale ─────────────────────────────────────
    const { data: profileRow } = await adminClient
      .from('profiles')
      .select('profile_updated_at, recommendation_profile')
      .eq('id', user.id)
      .single()

    const profileAge = profileRow?.profile_updated_at
      ? (Date.now() - new Date(profileRow.profile_updated_at).getTime()) / 60_000
      : Infinity

    const profile = (profileRow?.recommendation_profile ?? {}) as RecommendationProfile

    if (profileAge > PROFILE_STALE_MINUTES || !profile.categories) {
      // Rebuild the profile (lazy refresh)
      await adminClient.rpc('rebuild_user_profile', { p_user_id: user.id })

      // Re-read the freshly built profile
      const { data: freshRow } = await adminClient
        .from('profiles')
        .select('recommendation_profile')
        .eq('id', user.id)
        .single()

      Object.assign(profile, freshRow?.recommendation_profile ?? {})
    }

    // ── Get ranked candidates from the RPC (keyset paginated) ────────
    const { data: ranked, error: rankError } = await adminClient
      .rpc('rank_candidates', {
        p_user_id: user.id,
        p_cursor: cursor,
        p_limit: limit + 10, // fetch extra for diversity re-ranking
      })

    if (rankError || !ranked || ranked.length === 0) {
      console.error('[/api/recommendations] rank error:', rankError)
      return trendingFallback(limit)
    }

    // ── Apply diversity re-ranking ───────────────────────────────────
    const exploredCategories = new Set(Object.keys(profile.categories ?? {}))
    const scoredImages: ScoredImage[] = ranked.map((r: any) => ({
      image_id: r.image_id,
      final_score: r.final_score,
      category_id: r.category_id,
      model_id: r.model_id,
      title: r.title,
      image_url: r.image_url,
      width: r.width,
      height: r.height,
      category_name: r.category_name,
      category_slug: r.category_slug,
      model_name_out: r.model_name_out,
      model_slug: r.model_slug,
      favorites_count: r.favorites_count,
    }))

    const diversified = diversifyFeed(scoredImages, exploredCategories)
    const page = diversified.slice(0, limit)
    const hasMore = diversified.length > limit

    // ── Format for the client ────────────────────────────────────────
    const images: FormattedRecommendation[] = page.map(formatScoredImage)

    // ── Pad sparse personalized results with trending (spec §7) ──────
    // Users with few interactions produce a small candidate pool; fill the
    // rest of the page with trending images they haven't been shown.
    if (images.length < limit) {
      const seen = new Set(images.map((img) => img.id))
      const padding = await trendingPad(adminClient, limit - images.length, seen)
      images.push(...padding)
    }

    // ── Log impressions for quality metrics (spec §8, best-effort) ───
    try {
      await adminClient.from('recommendation_impressions').insert(
        images.map((img, i) => ({
          user_id: user.id,
          image_id: img.id,
          surface: 'for_you',
          position: i,
        }))
      )
    } catch (impErr) {
      console.warn('[/api/recommendations] impression logging failed:', impErr)
    }

    const nextCursor = hasMore ? page[page.length - 1].image_id : null

    // Personalised output: never cached anywhere (see header note above)
    return jsonNoStore({ images, nextCursor, hasMore })
  } catch (err: any) {
    console.error('[/api/recommendations] unexpected error:', err)
    return trendingFallback(30)
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatScoredImage(img: ScoredImage): FormattedRecommendation {
  return {
    id: img.image_id,
    title: img.title ?? '',
    category: img.category_name ?? 'Uncategorized',
    category_slug: img.category_slug ?? undefined,
    model_name: img.model_name_out ?? undefined,
    model_slug: img.model_slug ?? undefined,
    src: img.image_url,
    ratio:
      (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    width: img.width ?? undefined,
    height: img.height ?? undefined,
    favorites_count: img.favorites_count ?? 0,
  }
}

/**
 * Fetch trending images to pad a sparse personalized page (spec §7).
 * Excludes images already shown on the current page.
 */
async function trendingPad(
  adminClient: Awaited<ReturnType<typeof createAdminClient>>,
  count: number,
  excludeIds: Set<string>
): Promise<FormattedRecommendation[]> {
  if (count <= 0) return []
  try {
    const { data: trending } = await adminClient
      .from('images')
      .select(
        'id, title, image_url, width, height, favorites_count, category:categories(name, slug), model:models(name, slug)'
      )
      .eq('is_published', true)
      .order('favorites_count', { ascending: false })
      .limit(count + excludeIds.size)

    const padding: FormattedRecommendation[] = []
    for (const img of trending ?? []) {
      if (padding.length >= count) break
      if (excludeIds.has(img.id)) continue
      const cat = Array.isArray(img.category) ? img.category[0] : img.category
      const mdl = Array.isArray(img.model) ? img.model[0] : img.model
      padding.push({
        id: img.id,
        title: img.title ?? '',
        category: cat?.name ?? 'Uncategorized',
        category_slug: cat?.slug ?? undefined,
        model_name: mdl?.name ?? undefined,
        model_slug: mdl?.slug ?? undefined,
        src: img.image_url,
        ratio:
          (img.width ?? 1) >= (img.height ?? 1)
            ? 'aspect-[4/3]'
            : 'aspect-[3/4]',
        width: img.width ?? undefined,
        height: img.height ?? undefined,
        favorites_count: img.favorites_count ?? 0,
      })
    }
    return padding
  } catch {
    return []
  }
}

async function trendingFallback(limit: number) {
  try {
    const adminClient = await createAdminClient()

    const { data: trending } = await adminClient
      .from('images')
      .select('id, title, image_url, width, height, favorites_count, category:categories(name, slug), model:models(name, slug)')
      .eq('is_published', true)
      .order('favorites_count', { ascending: false })
      .limit(limit)

    const images: FormattedRecommendation[] = (trending ?? []).map((img: any) => {
      const cat = Array.isArray(img.category) ? img.category[0] : img.category
      const mdl = Array.isArray(img.model) ? img.model[0] : img.model
      return {
        id: img.id,
        title: img.title ?? '',
        category: cat?.name ?? 'Uncategorized',
        category_slug: cat?.slug ?? undefined,
        model_name: mdl?.name ?? undefined,
        model_slug: mdl?.slug ?? undefined,
        src: img.image_url,
        ratio:
          (img.width ?? 1) >= (img.height ?? 1)
            ? 'aspect-[4/3]'
            : 'aspect-[3/4]',
        width: img.width ?? undefined,
        height: img.height ?? undefined,
        favorites_count: img.favorites_count ?? 0,
      }
    })

    return jsonNoStore({ images, nextCursor: null, hasMore: false })
  } catch {
    return jsonNoStore({ images: [], nextCursor: null, hasMore: false })
  }
}
```

### app/api/search/suggestions/route.ts

| Field | Value |
| --- | --- |
| Bytes | 1637 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { HTTP_CACHE } from '@/lib/cache/policy'
import { getSearchSuggestions } from '@/lib/data/public-gallery'

/**
 * GET /api/search/suggestions?q=<term>
 *
 * Returns up to 8 deduplicated suggestion strings derived from image titles
 * and hidden search-tag names. Tag names are used purely for building the
 * suggestion list — they are never returned as a labelled field, so normal
 * users cannot tell whether a suggestion came from a title or a tag.
 *
 * Security:
 * - Uses the anon Supabase client so RLS applies (only published images).
 * - Whitespace-normalized and length-capped to prevent abuse.
 * - No tag data (ids, slugs, raw names) is returned — only the matched phrase.
 *
 * Caching: the answer depends only on `q`, so the term is normalised
 * (trim / lowercase / collapse whitespace) before it becomes a Redis key and a
 * CDN key. " Pink Hair ", "pink hair" and "PINK  HAIR" therefore share one
 * entry instead of generating a fresh Supabase query per keystroke. Header is
 * public for 30s with a 120s stale-while-revalidate window.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const term = searchParams.get('q') ?? ''

  try {
    const suggestions = await getSearchSuggestions(term)
    return jsonPublic({ suggestions }, HTTP_CACHE.searchSuggestions)
  } catch (error) {
    console.error('[/api/search/suggestions] error:', error)
    // Soft-fail: suggestions are a nice-to-have, never a hard failure
    return jsonNoStore({ suggestions: [] })
  }
}
```

### app/globals.css

| Field | Value |
| --- | --- |
| Bytes | 5816 |
| Score | 0 |
| Why | context |
| Status | Full content |


```css
@import 'tailwindcss';
@import 'tw-animate-css';
@import 'shadcn/tailwind.css';

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --color-foreground: var(--foreground);
  --color-background: var(--background);
  --color-canvas: var(--canvas);
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
}

:root {
  color-scheme: light;
  --background: oklch(1 0 0);
  --canvas: #F7F7F8;
  --foreground: #111111;
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: #E8E8EB;
  --input: #E8E8EB;
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --radius: 0.875rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  color-scheme: dark;
  --background: oklch(0.145 0 0);
  --canvas: var(--background);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
}

@media (prefers-color-scheme: dark) {
  :root:not(.light) {
    color-scheme: dark;
    --background: oklch(0.145 0 0);
    --canvas: var(--background);
    --foreground: oklch(0.985 0 0);
    --card: oklch(0.205 0 0);
    --card-foreground: oklch(0.985 0 0);
    --popover: oklch(0.205 0 0);
    --popover-foreground: oklch(0.985 0 0);
    --primary: oklch(0.922 0 0);
    --primary-foreground: oklch(0.205 0 0);
    --secondary: oklch(0.269 0 0);
    --secondary-foreground: oklch(0.985 0 0);
    --muted: oklch(0.269 0 0);
    --muted-foreground: oklch(0.708 0 0);
    --accent: oklch(0.269 0 0);
    --accent-foreground: oklch(0.985 0 0);
    --destructive: oklch(0.704 0.191 22.216);
    --border: oklch(1 0 0 / 10%);
    --input: oklch(1 0 0 / 15%);
    --ring: oklch(0.556 0 0);
    --chart-1: oklch(0.87 0 0);
    --chart-2: oklch(0.556 0 0);
    --chart-3: oklch(0.439 0 0);
    --chart-4: oklch(0.371 0 0);
    --chart-5: oklch(0.269 0 0);
    --sidebar: oklch(0.205 0 0);
    --sidebar-foreground: oklch(0.985 0 0);
    --sidebar-primary: oklch(0.488 0.243 264.376);
    --sidebar-primary-foreground: oklch(0.985 0 0);
    --sidebar-accent: oklch(0.269 0 0);
    --sidebar-accent-foreground: oklch(0.985 0 0);
    --sidebar-border: oklch(1 0 0 / 10%);
    --sidebar-ring: oklch(0.556 0 0);
  }
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
```

### app/layout.tsx

| Field | Value |
| --- | --- |
| Bytes | 4614 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Michroma } from 'next/font/google'
import { cookies } from 'next/headers'
import { AgeGate } from '@/components/age-gate'

const bankGothicFallback = Michroma({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bankgothic',
  display: 'swap',
})
import { ThemeProvider } from '@/components/theme-provider'
import { QueryProvider } from '@/components/providers/query-provider'
import './globals.css'


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gooner-hub.vercel.app'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | GoonerHub',
    template: '%s | GoonerHub',
  },
  description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on GoonerHub.',
  keywords: ['porn pics', 'sex photos', 'free porn pictures', 'nude models', 'pornstars', 'XXX images', 'adult galleries', 'goonerhub'],
  generator: 'v0.app',
  other: {
    rating: 'RTA-5042-1996-1400-1577-RTA',
    RATING: 'RTA-5042-1996-1400-1577-RTA',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gooner-hub.vercel.app',
    siteName: 'GoonerHub',
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | GoonerHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on GoonerHub.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GoonerHub — Free Porn Pics & High Resolution Sex Photos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | GoonerHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on GoonerHub.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
      {
        url: '/icon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        url: '/icon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    apple: [
      {
        url: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  verification: {
    google: '[REDACTED:ENTROPY]',
    other: {
      'msvalidate.01': process.env.BING_SITE_VERIFICATION || '3e25a933780c41c1b84ffa40e20ff6f2',
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Read the age-verification cookie on the server so returning verified
  // users experience zero overlay or flash, while allowing search engine
  // crawlers to index the underlying page content.
  const cookieStore = await cookies()
  const ageVerified = cookieStore.get('age_verified')?.value === 'true'

  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className={`antialiased ${bankGothicFallback.variable}`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <QueryProvider>
            <AgeGate verified={ageVerified}>{children}</AgeGate>
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### app/manifest.ts

| Field | Value |
| --- | --- |
| Bytes | 806 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'GoonerHub — Free Porn Pics & High Resolution Sex Photos',
    short_name: 'GoonerHub',
    description: 'Browse thousands of high-resolution porn pics, naked adult models, and NSFW galleries for free on GoonerHub.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
```

### app/not-found.tsx

| Field | Value |
| --- | --- |
| Bytes | 4937 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import Link from 'next/link'
import { Home, Compass } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas text-foreground flex flex-col items-center justify-center p-4">
      <style suppressHydrationWarning>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes shadow {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(0.8); opacity: 0.1; }
        }
        @keyframes eyeGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(255,255,255,0.8)); }
          50% { filter: drop-shadow(0 0 6px rgba(255,255,255,1)); }
        }
        .animate-ghost-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-ghost-shadow {
          animation: shadow 3s ease-in-out infinite;
        }
        .animate-eye-glow {
          animation: eyeGlow 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-ghost-float, .animate-ghost-shadow, .animate-eye-glow {
            animation: none;
          }
        }
      `}</style>

      {/* Header / Logo minimal area */}
      <header className="absolute top-0 left-0 w-full p-4 md:p-8 flex items-center justify-between z-10">
        <Link href="/" className="flex shrink-0 items-center whitespace-nowrap select-none" aria-label="Gooner Hub home">
          <span
            className="text-lg font-semibold tracking-tight uppercase whitespace-nowrap leading-none"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
          >
            Gooner&nbsp;Hub
          </span>
          <span className="inline-flex items-center rounded border border-white/20 bg-white/10 px-1.5 py-[2px] text-[8px] font-bold tracking-wider uppercase text-white select-none font-sans ml-1.5 leading-none">
            BETA
          </span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center text-center max-w-2xl relative z-10">
        
        {/* Animated Ghost SVG */}
        <div className="relative mb-8 w-48 h-56 flex flex-col items-center justify-end">
          <div className="animate-ghost-float w-32 h-40 relative z-10">
            <svg viewBox="0 0 100 120" className="w-full h-full fill-white drop-shadow-2xl dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              {/* Body */}
              <path 
                d="M10,60 C10,10 90,10 90,60 L90,110 C85,100 75,115 65,105 C55,95 45,110 35,105 C25,100 15,115 10,110 Z" 
                className="fill-white dark:fill-white/90" 
              />
              {/* Eyes */}
              <circle cx="35" cy="50" r="5" className="fill-slate-900 animate-eye-glow" />
              <circle cx="65" cy="50" r="5" className="fill-slate-900 animate-eye-glow" />
              {/* Blushes */}
              <ellipse cx="25" cy="58" rx="4" ry="2" className="fill-pink-400 opacity-60" />
              <ellipse cx="75" cy="58" rx="4" ry="2" className="fill-pink-400 opacity-60" />
            </svg>
          </div>
          {/* Floor Shadow */}
          <div className="w-24 h-4 bg-foreground rounded-[50%] animate-ghost-shadow blur-md absolute bottom-0" />
        </div>

        <h1 
          className="text-7xl md:text-9xl font-bold mb-4 tracking-tighter"
          style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
        >
          404
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-semibold mb-3 tracking-tight">
          Looks like this image wandered off.
        </h2>
        
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          The page you're looking for doesn't exist, has been moved, or may have been removed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <Home className="size-4" />
            Back to Home
          </Link>
        </div>
      </main>
      
      {/* Ambient background glow (optional, adds to the "premium" feel) */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <div className="h-[40rem] w-[40rem] rounded-full bg-primary/5 blur-[100px]" />
      </div>
    </div>
  )
}
```

### app/robots.ts

| Field | Value |
| --- | --- |
| Bytes | 355 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gooner-hub.vercel.app'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/favorites'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
```

### app/sitemap.ts

| Field | Value |
| --- | --- |
| Bytes | 7325 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import type { MetadataRoute } from 'next'
import {
  getCategoriesWithCounts,
  getModelsWithCounts,
  getCelebritiesWithCounts,
  getCreatorsWithCounts,
  getTagsWithCounts,
  getGalleryImages,
} from '@/lib/data/public-gallery'

export const revalidate = 3600 // Revalidate sitemap at most every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gooner-hub.vercel.app'
  const currentDate = new Date()

  // Fetch categories, models, celebrities, creators, tags, and published images in parallel
  const [categories, models, celebrities, creators, tags, allImages] = await Promise.all([
    getCategoriesWithCounts().catch((err) => {
      console.error('Failed to fetch categories for sitemap:', err)
      return []
    }),
    getModelsWithCounts().catch((err) => {
      console.error('Failed to fetch models for sitemap:', err)
      return []
    }),
    getCelebritiesWithCounts().catch((err) => {
      console.error('Failed to fetch celebrities for sitemap:', err)
      return []
    }),
    getCreatorsWithCounts().catch((err) => {
      console.error('Failed to fetch creators for sitemap:', err)
      return []
    }),
    getTagsWithCounts().catch((err) => {
      console.error('Failed to fetch tags for sitemap:', err)
      return []
    }),
    getGalleryImages().catch((err) => {
      console.error('Failed to fetch images for sitemap:', err)
      return []
    }),
  ])

  // Map images by category ID, model ID, celebrity ID, and creator ID for instant O(1) lookup
  const imagesByCategoryId = new Map<string, string[]>()
  const imagesByModelId = new Map<string, string[]>()
  const imagesByCelebrityId = new Map<string, string[]>()
  const imagesByCreatorId = new Map<string, string[]>()
  const homeImageUrls: string[] = []

  for (const img of allImages || []) {
    if (!img.image_url) continue
    if (homeImageUrls.length < 50) {
      homeImageUrls.push(img.image_url)
    }
    if (img.category_id) {
      const existing = imagesByCategoryId.get(img.category_id) || []
      if (existing.length < 50) {
        existing.push(img.image_url)
        imagesByCategoryId.set(img.category_id, existing)
      }
    }
    if (img.model_id) {
      const existing = imagesByModelId.get(img.model_id) || []
      if (existing.length < 50) {
        existing.push(img.image_url)
        imagesByModelId.set(img.model_id, existing)
      }
    }
    if (img.celebrity_id) {
      const existing = imagesByCelebrityId.get(img.celebrity_id) || []
      if (existing.length < 50) {
        existing.push(img.image_url)
        imagesByCelebrityId.set(img.celebrity_id, existing)
      }
    }
    if ((img as any).content_creator_id) {
      const existing = imagesByCreatorId.get((img as any).content_creator_id) || []
      if (existing.length < 50) {
        existing.push(img.image_url)
        imagesByCreatorId.set((img as any).content_creator_id, existing)
      }
    }
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
      images: homeImageUrls.length > 0 ? homeImageUrls : undefined,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
      images: (categories || [])
        .map((c) => c.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
    },
    {
      url: `${baseUrl}/pornstar`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
      images: (models || [])
        .map((m) => m.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
    },
    {
      url: `${baseUrl}/celebrity`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
      images: (celebrities || [])
        .map((c) => c.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
    },
    {
      url: `${baseUrl}/creator`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
      images: (creators || [])
        .map((c) => c.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
    },
    {
      url: `${baseUrl}/tags`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ]

  const categoryRoutes: MetadataRoute.Sitemap = (categories || []).map((cat) => {
    const catImages = imagesByCategoryId.get(cat.id) || []
    const combinedImages = [
      ...(cat.thumbnail_url ? [cat.thumbnail_url] : []),
      ...catImages,
    ].slice(0, 50)

    return {
      url: `${baseUrl}/categories/${cat.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: combinedImages.length > 0 ? combinedImages : undefined,
    }
  })

  const modelRoutes: MetadataRoute.Sitemap = (models || []).map((model) => {
    const modelImages = imagesByModelId.get(model.id) || []
    const combinedImages = [
      ...(model.thumbnail_url ? [model.thumbnail_url] : []),
      ...modelImages,
    ].slice(0, 50)

    return {
      url: `${baseUrl}/models/${model.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: combinedImages.length > 0 ? combinedImages : undefined,
    }
  })

  const celebrityRoutes: MetadataRoute.Sitemap = (celebrities || []).map((celebrity) => {
    const celebrityImages = imagesByCelebrityId.get(celebrity.id) || []
    const combinedImages = [
      ...(celebrity.thumbnail_url ? [celebrity.thumbnail_url] : []),
      ...celebrityImages,
    ].slice(0, 50)

    return {
      url: `${baseUrl}/celebrity/${celebrity.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: combinedImages.length > 0 ? combinedImages : undefined,
    }
  })

  const creatorRoutes: MetadataRoute.Sitemap = (creators || []).map((creator) => {
    const creatorImages = imagesByCreatorId.get(creator.id) || []
    const combinedImages = [
      ...(creator.thumbnail_url ? [creator.thumbnail_url] : []),
      ...creatorImages,
    ].slice(0, 50)

    return {
      url: `${baseUrl}/creator/${creator.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: combinedImages.length > 0 ? combinedImages : undefined,
    }
  })

  const tagRoutes: MetadataRoute.Sitemap = (tags || [])
    .filter((t) => t.image_count > 0)
    .map((tag) => ({
      url: `${baseUrl}/tags/${tag.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.6,
    }))

  const photoRoutes: MetadataRoute.Sitemap = (allImages || [])
    .filter((img) => Boolean(img.id))
    .map((img) => ({
      url: `${baseUrl}/photo/${img.id}`,
      lastModified: img.created_at ? new Date(img.created_at) : currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
      images: img.image_url ? [img.image_url] : undefined,
    }))

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...modelRoutes,
    ...celebrityRoutes,
    ...creatorRoutes,
    ...tagRoutes,
    ...photoRoutes,
  ]
}
```

### category-thumbnail-migration.sql

| Field | Value |
| --- | --- |
| Bytes | 407 |
| Score | 0 |
| Why | context |
| Status | Full content |


```sql
-- Add thumbnail_url to categories
ALTER TABLE public.categories 
ADD COLUMN IF NOT EXISTS thumbnail_url text;

-- Add a column to store cloudinary public ID for proper deletion if needed
ALTER TABLE public.categories 
ADD COLUMN IF NOT EXISTS cloudinary_public_id text;

-- Add is_top_category boolean
ALTER TABLE public.categories 
ADD COLUMN IF NOT EXISTS is_top_category boolean default false not null;
```

### celebrities-migration.sql

| Field | Value |
| --- | --- |
| Bytes | 3913 |
| Score | 0 |
| Why | context |
| Status | Full content |


```sql
-- =============================================================
-- Celebrities System Migration
-- Safe to re-run: uses IF NOT EXISTS and DO blocks
-- =============================================================

-- ============================================
-- CELEBRITIES TABLE
-- ============================================
create table if not exists public.celebrities (
    id              uuid primary key default uuid_generate_v4(),
    name            text not null,
    slug            text not null unique,
    thumbnail_url   text,
    thumbnail_public_id text,
    description     text,
    created_at      timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at      timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Constraints
alter table public.celebrities
    drop constraint if exists celebrities_name_not_empty;

alter table public.celebrities
    add constraint celebrities_name_not_empty
    check (char_length(trim(name)) > 0);

-- Indexes
create index if not exists celebrities_slug_idx   on public.celebrities (slug);
create index if not exists celebrities_name_lower_idx on public.celebrities (lower(name));

-- updated_at trigger (reuse existing helper public.handle_updated_at())
drop trigger if exists celebrities_updated_at on public.celebrities;
create trigger celebrities_updated_at
    before update on public.celebrities
    for each row execute function public.handle_updated_at();

-- ============================================
-- RLS FOR CELEBRITIES
-- ============================================
alter table public.celebrities enable row level security;

-- Drop policies if they already exist so the script is idempotent
drop policy if exists "Anyone can view celebrities"           on public.celebrities;
drop policy if exists "Admins can insert celebrities"         on public.celebrities;
drop policy if exists "Admins can update celebrities"         on public.celebrities;
drop policy if exists "Admins can delete celebrities"         on public.celebrities;

create policy "Anyone can view celebrities"
    on public.celebrities for select
    using (true);

create policy "Admins can insert celebrities"
    on public.celebrities for insert
    with check (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can update celebrities"
    on public.celebrities for update
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

create policy "Admins can delete celebrities"
    on public.celebrities for delete
    using (
        exists (
            select 1 from public.profiles
            where id = auth.uid() and role = 'admin'
        )
    );

-- ============================================
-- ADD celebrity_id TO images TABLE
-- ============================================
do $$
begin
    if not exists (
        select 1 from information_schema.columns
        where table_schema = 'public'
          and table_name   = 'images'
          and column_name  = 'celebrity_id'
    ) then
        alter table public.images
            add column celebrity_id uuid references public.celebrities(id)
            on delete set null;
    end if;
end;
$$;

-- Index on images.celebrity_id for fast celebrity page queries
create index if not exists images_celebrity_id_idx on public.images (celebrity_id);

-- ============================================
-- HELPER: count images per celebrity
-- ============================================
create or replace function public.count_images_for_celebrity(p_celebrity_id uuid)
returns bigint
language sql
security definer
set search_path = public
as $$
    select count(*)
    from public.images
    where celebrity_id = p_celebrity_id
      and is_published = true;
$$;
```

### check-users.ts

| Field | Value |
| --- | --- |
| Bytes | 2400 |
| Score | 0 |
| Why | context |
| Status | Full content |


```ts
import { createClient } from '@supabase/supabase-js'
import fs from 'fs'

// Minimal .env.local loader (avoids the dotenv dependency).
// Run with: npx tsx check-users.ts
for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
  if (line.trim().startsWith('#')) continue
  const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
  if (!m) continue
  if (!(m[1] in process.env)) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '')
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

async function main() {
  // First, check if there are users
  const { data: users, error } = await supabase.auth.admin.listUsers()
  if (error) {
    console.error('Error fetching users:', error)
    return
  }
  
  const allUsers = users.users
  console.log('Total users:', allUsers.length)
  
  if (allUsers.length === 0) {
    console.log('No users found. Creating admin@luma.com / password123...')
    const { data: newUser, error: createError } = await supabase.auth.admin.createUser({
      email: 'admin@luma.com',
      password=[REDACTED:SECRET],
      email_confirm: true,
    })
    
    if (createError) {
      console.error('Failed to create user:', createError)
      return
    }
    
    console.log('User created:', newUser.user.id)
    updateEnv(newUser.user.id)
    return
  }

  // Find designated admin or keep existing
  const designatedAdmin = allUsers.find(u => u.email === 'aditya007.g1@gmail.com') || allUsers.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0]
  console.log(`Admin user: ${designatedAdmin.email} (ID: ${designatedAdmin.id})`)

  if (!designatedAdmin.confirmed_at) {
    console.log('Email not confirmed. Confirming now...')
    await supabase.auth.admin.updateUserById(designatedAdmin.id, { email_confirm: true })
    console.log('Email confirmed.')
  }

  updateEnv(designatedAdmin.id)
}

function updateEnv(adminId: string) {
  let env = fs.readFileSync('.env.local', 'utf8')
  
  if (env.includes('ADMIN_USER_ID=')) {
    env = env.replace(/ADMIN_USER_ID="[^"]*"/, `ADMIN_USER_ID="${adminId}"`)
  } else {
    env += `\nADMIN_USER_ID="${adminId}"\n`
  }
  
  fs.writeFileSync('.env.local', env)
  console.log(`Updated .env.local with ADMIN_USER_ID="${adminId}"`)
}

main()
```

### components/ui/cld-image.tsx

| Field | Value |
| --- | --- |
| Bytes | 185 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
"use client";

import { CldImage as NextCldImage, type CldImageProps } from "next-cloudinary";

export function CldImage(props: CldImageProps) {
  return <NextCldImage {...props} />;
}
```

### pnpm-workspace.yaml

| Field | Value |
| --- | --- |
| Bytes | 49 |
| Score | 0 |
| Why | context |
| Status | Full content |


```yaml
minimumReleaseAgeExclude:
  - '@next/*'
  - next
```

### search-logic-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 0 |
| Score | 0 |
| Why | context |
| Status | Full content |


```mjs

```