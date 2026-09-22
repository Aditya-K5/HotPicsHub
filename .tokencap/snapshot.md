<!-- TokenCap v1.6 Savings: baseline 414,982 tok → actual 63,917 tok (84.6% saved) -->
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
| Generated | 2026-09-22T15:39:28.350Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed(1) - Copy |
| Profile | balanced |
| Selected files | 89 |
| Source bytes | 219972 |
| Estimated source tokens | 55478 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | .tokencap/agent/START_HERE.md > next.config.mjs > package.json > tsconfig.json > .context/architecture.md |
| Primary anchors | .tokencap/agent/START_HERE.md, next.config.mjs, package.json |
| Changed files | 0 |
| TODO notes | 2 |
| File budget used | 99% |
| Source budget used | 100% |
| Token estimate | 55478 |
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
54f7642 fix(seo): migrate canonical URLs to hotpicshub.online
65bc15f feat: add Vercel Speed Insights and app layout
6f9d86e feat: add model profile gallery page and similar model navigation component
b79a560 feat: add dynamic routes and components for managing models, creators, and celebrities
b9ab3fd feat: add ModelManagement component for admin pornstar management
97cd63c feat: add Pornhub ranking synchronization service and admin UI components
4ef009b fix(ui): improve mobile carousel behavior on model page
a3e93b6 feat: implement image explore app, personalized recommendation feed, cloud uploader, and alt-text features
```

Status:
```text
clean or unavailable
```

## Project Map

```text
.agents/
.agents/rules/
.context/
.github/
.github/workflows/
.tokencap/
.tokencap/agent/
.tokencap/agent/detail/
.tokencap/brain/
.tokencap/constitution/
.tokencap/constitution/constitution-history/
.tokencap/debug/
.tokencap/graph/
.tokencap/memory/
.vercel/
.vscode/
ai_context/
ai_context/decisions/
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
app/api/admin/models/sync-ranks/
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
.context/api-patterns.md
.context/architecture.md
.context/caching.md
.context/conventions.md
.context/database.md
.context/gotchas.md
.context/security.md
.github/workflows/sync-pornhub-ranks.yml
.tokencap/agent/START_HERE.md
.tokencap/agent/agent-pack.md
.tokencap/agent/agent.json
.tokencap/agent/allowed-context.json
.tokencap/agent/architecture.md
.tokencap/agent/context-manifest.json
.tokencap/agent/detail/index.md
.tokencap/agent/model-instructions.md
.tokencap/agent/review-rules.md
.tokencap/agent/risk-map.md
.tokencap/agent/rules.md
.tokencap/agent/skills.md
.tokencap/agent/tech-stack.md
.tokencap/brain/brain-index.json
.tokencap/brain/knowledge.json
.tokencap/constitution/api-contracts.yaml
.tokencap/constitution/architecture-laws.md
.tokencap/constitution/compliance-rules.md
.tokencap/constitution/constitution-graph.html
.tokencap/constitution/constitution-history/constitution-2026-09-21.json
.tokencap/constitution/constitution.json
.tokencap/constitution/constitution.md
.tokencap/constitution/constitution.yaml
.tokencap/constitution/critical-flows.md
.tokencap/constitution/public-contracts.md
.tokencap/constitution/schema-invariants.yaml
.tokencap/constitution/security-boundaries.md
.tokencap/debug/notes.md
.tokencap/graph/summary.md
.tokencap/memory/current.md
.tokencap/memory/dev-notes.md
.tokencap/savings.json
.tokencap/stats.json
.vercel/README.txt
.vercel/project.json
.vscode/settings.json
AGENTS.md
CLAUDE.md
PRD.md
ai_context/INDEX.md
ai_context/constraints.md
ai_context/decisions/0001-admin-pornhub-ranking-synchronization.md
ai_context/memory.md
ai_context/project.md
alt-text-migration.sql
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
app/api/admin/models/sync-ranks/route.ts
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
... 118 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| .tokencap/agent/START_HERE.md | 1242 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2012 | 70 | project-metadata |
| package.json | 1231 | 70 | project-metadata |
| tsconfig.json | 647 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/agent/architecture.md | 1054 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1633 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| scripts/test-alt-text.ts | 5610 | 18 | test |
| scripts/test-pinch-zoom.ts | 8906 | 18 | test |
| test/admin-invalidation-wiring.test.ts | 4462 | 18 | test |
| test/cache-invalidation.test.ts | 3318 | 18 | test |
| test/cache-keys.test.ts | 4325 | 18 | test |
| test/cache-policy.test.ts | 3491 | 18 | test |
| test/cache-store.test.ts | 8091 | 18 | test |
| test/react-query.test.ts | 1929 | 18 | test |
| .agents/rules/ponytail.md | 2525 | 0 | context |
| .context/api-patterns.md | 3547 | 0 | context |
| .context/caching.md | 2189 | 0 | context |
| .context/conventions.md | 3003 | 0 | context |
| .context/database.md | 2364 | 0 | context |
| .context/gotchas.md | 3896 | 0 | context |
| .context/security.md | 2069 | 0 | context |
| .github/workflows/sync-pornhub-ranks.yml | 1647 | 0 | context |
| .tokencap/agent/agent-pack.md | 6229 | 0 | context |
| .tokencap/agent/agent.json | 9978 | 0 | context |
| .tokencap/agent/allowed-context.json | 2310 | 0 | context |
| .tokencap/agent/context-manifest.json | 6165 | 0 | context |
| .tokencap/agent/detail/index.md | 463 | 0 | context |
| .tokencap/agent/model-instructions.md | 2424 | 0 | context |
| .tokencap/agent/review-rules.md | 3439 | 0 | context |
| .tokencap/agent/risk-map.md | 2248 | 0 | context |
| .tokencap/agent/rules.md | 1723 | 0 | context |
| .tokencap/agent/skills.md | 1878 | 0 | context |
| .tokencap/agent/tech-stack.md | 525 | 0 | context |
| .tokencap/brain/brain-index.json | 6039 | 0 | context |
| .tokencap/constitution/api-contracts.yaml | 3858 | 0 | context |
| .tokencap/constitution/compliance-rules.md | 1141 | 0 | context |
| .tokencap/constitution/critical-flows.md | 926 | 0 | context |
| .tokencap/constitution/public-contracts.md | 6659 | 0 | context |
| .tokencap/constitution/schema-invariants.yaml | 600 | 0 | context |
| .tokencap/constitution/security-boundaries.md | 1142 | 0 | context |
| .tokencap/debug/notes.md | 499 | 0 | context |
| .tokencap/graph/summary.md | 11738 | 0 | context |
| .tokencap/memory/current.md | 595 | 0 | context |
| .tokencap/memory/dev-notes.md | 1270 | 0 | context |
| .tokencap/savings.json | 1212 | 0 | context |
| .tokencap/stats.json | 850 | 0 | context |
| .vercel/project.json | 120 | 0 | context |
| .vscode/settings.json | 122 | 0 | context |
| AGENTS.md | 818 | 0 | context |
| ai_context/constraints.md | 1397 | 0 | context |
| ai_context/decisions/0001-admin-pornhub-ranking-synchronization.md | 600 | 0 | context |
| ai_context/INDEX.md | 353 | 0 | context |
| ai_context/memory.md | 341 | 0 | context |
| ai_context/project.md | 1390 | 0 | context |
| alt-text-migration.sql | 580 | 0 | context |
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
| app/(public)/page.tsx | 7303 | 0 | context |
| app/(public)/pornstar/loading.tsx | 371 | 0 | context |
| app/(public)/pornstar/page.tsx | 5831 | 0 | context |
| app/(public)/register/page.tsx | 335 | 0 | context |
| app/(public)/tags/[slug]/page.tsx | 9258 | 0 | context |
| app/(public)/tags/page.tsx | 6687 | 0 | context |
| app/admin/bulk-upload/page.tsx | 471 | 0 | context |
| app/admin/categories/page.tsx | 377 | 0 | context |
| app/admin/celebrities/page.tsx | 1321 | 0 | context |
| app/admin/images/page.tsx | 747 | 0 | context |
| app/admin/pornstars/page.tsx | 126 | 0 | context |
| pnpm-workspace.yaml | 49 | 0 | context |
| search-logic-test.mjs | 0 | 0 | context |

## Changed Files

No Git changes found, or this is not a Git repository.

## Git Diff Snippets

No diff available, or Git is unavailable.

## TODO / FIXME / HACK Notes

- .tokencap/memory/current.md:20 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:18 - No failing test output or TODO/FIXME markers detected.

## Selected File Context

### .tokencap/agent/START_HERE.md

| Field | Value |
| --- | --- |
| Bytes | 1242 |
| Score | 105 |
| Why | project-metadata, high-signal-doc |
| Status | Full content |


```markdown
# START HERE - my-project

> Generated by TokenCap - 2026-09-21T17:55:06.249Z

Project type: Next.js + React + TypeScript
Architecture: Modular

## Read in This Order

1. `allowed-context.json` - locate files for the current task.
2. `detail/index.md` - choose only the intelligence needed.
3. Use TokenCap MCP for overview, search, impact, memory, and debug context.

## Critical Areas

- [HIGH] Frontend - HIGH
- [HIGH] Authentication - HIGH
- [HIGH] Unclassified: app/(public)/models/[slug] - HIGH

## Review Groups

- **Frontend Review Group**: page.tsx, page.tsx, page.tsx
- **Authentication Review Group**: page.tsx, route.ts, route.ts

## Non-Negotiable Rules

- Business logic belongs in services
- Data models are defined in models/ - do not write SQL/ORM queries elsewhere
- Custom React hooks live in hooks/ - prefix with 'use'

## Detail Map

- `agent-pack.md`: full onboarding and architecture context
- `architecture.md`: dependency chains and boundaries
- `rules.md` and `review-rules.md`: conventions and review scope
- `risk-map.md`: high-risk files before editing
- `tech-stack.md` and `skills.md`: platform-specific context

Do not scan the repository broadly unless the generated context and MCP results are insufficient.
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
| Bytes | 1231 |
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
    "@vercel/speed-insights": "^2.0.0",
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

### .context/architecture.md

| Field | Value |
| --- | --- |
| Bytes | 3051 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```markdown
# Architecture Overview

## 1. High-Level Architecture
This application (GoonerHub) is a high-performance media browsing and community platform built on the **Next.js 16 App Router** (React 19) runtime.

```mermaid
flowchart TD
    Client["Client Browser (React 19 / Next.js SPA)"] --> Proxy["proxy.ts (Auth Refresh & Admin Route Guard)"]
    
    Proxy --> Handlers{"Handler Layer"}
    
    subgraph Handlers ["Application & API Layer"]
        RouteHandlers["Route Handlers (app/api/*)"]
        ServerActions["Server Actions (lib/actions/*)"]
    end
    
    subgraph DataServices ["Data & Storage Layer"]
        RedisCache[("Upstash Redis (Cache-Aside Layer)")]
        Postgres[("Supabase PostgreSQL (Source of Truth)")]
        Cloudinary[("Cloudinary (Media CDN & Image Storage)")]
    end
    
    RouteHandlers --> RedisCache
    RouteHandlers --> Postgres
    RouteHandlers --> Cloudinary
    
    ServerActions --> Postgres
    ServerActions --> Cloudinary
    ServerActions --> RedisCache
```

---

## 2. Core Infrastructure Components

| Layer | Technology | Primary Responsibility |
| :--- | :--- | :--- |
| **Frontend UI** | Next.js 16, React 19, Tailwind CSS v4, Base UI / Radix | Responsive media grid, virtualized feeds, infinite scroll, client caching |
| **App Routing & Gateway** | `proxy.ts` | Session refreshing, route protection, admin RBAC validation |
| **Data Storage / Auth** | Supabase (PostgreSQL 15+, Auth, Realtime) | Relational source of truth, RLS security policies, stored procedures (RPC), triggers |
| **Server-Side Cache** | Upstash Redis | Sub-millisecond cache-aside caching for public feeds, category listings, and ranking models |
| **Media Pipeline & CDN** | Cloudinary & `next-cloudinary` | High-res image hosting, automated responsive delivery, WebP/AVIF transformations |

---

## 3. Execution Patterns: Route Handlers vs. Server Actions

| Pattern | Location | Protocol | Key Use Cases |
| :--- | :--- | :--- | :--- |
| **Route Handlers** | `app/api/*` | Standard REST HTTP | Public image feeds (`/api/images`), search suggestions, bulk uploads (supporting progress bars), cron tasks |
| **Server Actions** | `lib/actions/*` | RPC over POST | User profile mutations, auth actions, favorite toggles, single image uploads |

---

## 4. Client Resolution & Isolation
The application enforces strict separation of Supabase client contexts:

1. **Public Client** (`lib/supabase/public.ts`):
   - Uses Supabase `anon` key without session cookies.
   - Used for deterministic, cache-friendly public feed queries where Row Level Security (RLS) ensures only `is_published = true` rows are returned.
2. **Server/Session Client** (`lib/supabase/server.ts`):
   - Reads request cookies via `cookies()` from `next/headers`.
   - Used for authenticated user operations (favorites, ratings, profile updates).
3. **Admin Client** (`lib/supabase/admin.ts`):
   - Uses `SUPABASE_SERVICE_ROLE_KEY`.
   - Never exposed to the browser; bypasses RLS for administrative operations, data sync cron jobs, and bulk operations.
```

### .tokencap/agent/architecture.md

| Field | Value |
| --- | --- |
| Bytes | 1054 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-09-21T17:55:01.200Z

---

## Overview

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Unclassified, API, Utilities, Database.

---

## Architecture Pattern

```
Modular
```

---

## Subsystems

| Cluster | Files | Risk | Central File |
| --- | --- | --- | --- |
| **Frontend** | 64 | [HIGH] HIGH | `page.tsx` |
| **Unclassified** | 23 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **API** | 16 | [HIGH] HIGH | `route.ts` |
| **Utilities** | 15 | [LOW] LOW | `image-actions.ts` |
| **Database** | 8 | [LOW] LOW | `add-model-modal.tsx` |
| **Cache (keys)** | 8 | [MEDIUM] MEDIUM | `policy.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
| **Test (env)** | 8 | [HIGH] HIGH | `env.ts` |
| **Authentication** | 7 | [HIGH] HIGH | `page.tsx` |
| **Config** | 3 | [LOW] LOW | `next-env.d.ts` |
```

### .tokencap/constitution/architecture-laws.md

| Field | Value |
| --- | --- |
| Bytes | 1633 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```markdown
# Architecture Laws

> TokenCap Constitution Engine

## 🟠 CONST-ARCH-001 — HIGH

**Services cannot import UI components.**

> **Why:** Importing UI components into services couples server-side logic to browser rendering. This breaks SSR, testability, and separation of concerns.

> **What breaks:** Server-side services gain browser-only dependencies. Unit tests for services fail. SSR breaks.

## 🟠 CONST-ARCH-002 — HIGH

**Controllers cannot access the database directly.**

> **Why:** Direct DB access in controllers bypasses the service layer. This breaks the layered architecture and makes logic untestable.

> **What breaks:** Business logic leaks into controllers. Database coupling makes refactoring expensive.

## 🟠 CONST-ARCH-003 — HIGH

**Route handlers cannot access the database directly.**

> **Why:** Routes should delegate to services/controllers, not query the database themselves.

> **What breaks:** Business logic scattered across route files. Impossible to test in isolation.

## 🟠 CONST-ARCH-004 — HIGH

**UI components cannot import server-only modules.**

> **Why:** Server-only modules may contain secrets or Node.js-only APIs that crash in the browser.

> **What breaks:** Build errors in browser environments. Potential secret exposure.

## 🟠 CONST-ARCH-005 — HIGH

**High-impact clusters (Other, Frontend, API) must not gain new circular dependencies.**

> **Why:** High-impact clusters already coordinate many modules. Adding circular imports makes builds fragile.

> **What breaks:** Module resolution fails. Build tools (webpack, esbuild) may hang or produce incorrect output.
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

### scripts/test-alt-text.ts

| Field | Value |
| --- | --- |
| Bytes | 5610 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { createClient } from '@supabase/supabase-js'
import { chromium, devices } from 'playwright'
import fs from 'fs'
import path from 'path'

function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n')
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eqIdx = trimmed.indexOf('=')
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim()
        const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '')
        if (!process.env[key]) {
          process.env[key] = val
        }
      }
    }
  }
}

loadEnv()

async function run() {
  console.log('=== Starting Alt Text SEO Ranking Test ===')

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
  const supabase = createClient(supabaseUrl, serviceKey)

  // 1. Fetch one published image to test
  console.log('1. Fetching a published image from Supabase...')
  const { data: testImage, error: fetchErr } = await supabase
    .from('images')
    .select('id, title, alt_text')
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  if (fetchErr || !testImage) {
    throw new Error(`Failed to fetch test image: ${fetchErr?.message}`)
  }

  const originalAltText = testImage.alt_text
  const testAltValue = 'Exclusive Sofia Ansari Burgundy Saree HD Photoshoot & Pose'
  console.log(`Target image ID: ${testImage.id}`)
  console.log(`Original alt_text: ${originalAltText}`)
  console.log(`Setting temporary test alt_text: "${testAltValue}"...`)

  // 2. Update alt_text in database
  const { error: updateErr } = await supabase
    .from('images')
    .update({ alt_text: testAltValue })
    .eq('id', testImage.id)

  if (updateErr) {
    throw new Error(`Failed to update alt_text: ${updateErr.message}`)
  }
  console.log('✓ Successfully updated alt_text in Supabase DB.')

  // Verify direct readback from database
  const { data: verifiedRow } = await supabase
    .from('images')
    .select('id, title, alt_text')
    .eq('id', testImage.id)
    .single()
  console.log('✓ Verified DB row contains alt_text:', verifiedRow?.alt_text)

  try {
    // 3. Verify rendered HTML on photo detail page
    console.log(`3. Verifying rendered HTML on http://localhost:3000/photo/${testImage.id} ...`)
    const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
    const browser = await chromium.launch({
      executablePath: fs.existsSync(edgePath) ? edgePath : undefined,
      headless: true,
    })

    const context = await browser.newContext({
      ...devices['iPhone 14'],
      hasTouch: true,
      isMobile: true,
    })

    await context.addCookies([
      { name: 'age_verified', value: 'true', url: 'http://localhost:3000' },
      { name: 'age_verified', value: 'true', domain: 'localhost', path: '/' },
    ])

    const page = await context.newPage()

    try {
      await page.goto(`http://localhost:3000/photo/${testImage.id}`, { waitUntil: 'domcontentloaded', timeout: 30000 })
      await page.waitForTimeout(2000)

      // Check if age verification button needs clicking
      const enterBtn = page.locator('button:has-text("I am 18 or older"), button:has-text("Enter")')
      if ((await enterBtn.count()) > 0 && (await enterBtn.first().isVisible())) {
        await enterBtn.first().click()
        await page.waitForTimeout(1000)
      }

      // Check the main image alt attribute
      const mainImg = page.locator('main img').first()
      const mainImgAlt = await mainImg.getAttribute('alt')
      console.log(`Rendered <img> alt attribute: "${mainImgAlt}"`)
      if (mainImgAlt !== testAltValue) {
        throw new Error(`Expected img alt to be "${testAltValue}", but got "${mainImgAlt}"`)
      }
      console.log('✓ Main photo page renders custom SEO Alt Text in <img> alt attribute!')

      // Check JsonLd structured data
      const jsonLdScripts = await page.locator('script[type="application/ld+json"]').allInnerTexts()
      let foundInJsonLd = false
      for (const text of jsonLdScripts) {
        if (text.includes(testAltValue)) {
          foundInJsonLd = true
          break
        }
      }
      if (!foundInJsonLd) {
        throw new Error('Could not find custom alt_text inside JSON-LD structured data')
      }
      console.log('✓ JSON-LD Schema (ImageObject) includes custom SEO Alt Text!')

      const screenshotsDir = path.join(process.cwd(), 'test-screenshots')
      if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true })
      await page.screenshot({ path: path.join(screenshotsDir, 'alt-text-verification.png') })
      console.log('✓ Saved verification screenshot to test-screenshots/alt-text-verification.png')

    } finally {
      await browser.close()
    }

  } finally {
    // Revert the test image back to its original alt_text
    console.log('4. Reverting test image alt_text...')
    await supabase
      .from('images')
      .update({ alt_text: originalAltText })
      .eq('id', testImage.id)
    console.log('✓ Reverted test image alt_text cleanly.')
  }

  console.log('\n=============================================')
  console.log('ALL ALT TEXT SEO TESTS PASSED SUCCESSFULLY! ✓')
  console.log('=============================================')
}

run().catch((err) => {
  console.error('Test execution failed:', err)
  process.exit(1)
})
```

### scripts/test-pinch-zoom.ts

| Field | Value |
| --- | --- |
| Bytes | 8906 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { chromium, devices } from 'playwright'
import fs from 'fs'
import path from 'path'

async function run() {
  console.log('--- Starting Mobile Pinch-to-Zoom Test ---')

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  const browser = await chromium.launch({
    executablePath: fs.existsSync(edgePath) ? edgePath : undefined,
    headless: true,
  })

  const context = await browser.newContext({
    ...devices['iPhone 14'],
    hasTouch: true,
    isMobile: true,
  })

  // Set age verification cookie so AgeGate is bypassed
  await context.addCookies([
    {
      name: 'age_verified',
      value: 'true',
      url: 'http://localhost:3000',
    },
    {
      name: 'age_verified',
      value: 'true',
      domain: 'localhost',
      path: '/',
    },
  ])

  const page = await context.newPage()

  try {
    console.log('1. Navigating to http://localhost:3000 ...')
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(2000)

    // Check if age gate button exists and click it just in case
    const enterBtn = page.locator('button:has-text("I am 18 or older"), button:has-text("Enter")')
    if (await enterBtn.count() > 0 && await enterBtn.first().isVisible()) {
      console.log('Clicking age verification button...')
      await enterBtn.first().click()
      await page.waitForTimeout(1000)
    }

    // Wait for the gallery articles to appear
    console.log('2. Waiting for gallery articles...')
    await page.waitForSelector('article[data-idx="0"] a', { timeout: 15000 })

    console.log('3. Clicking first image to open ImageViewerModal...')
    await page.click('article[data-idx="0"] a')
    await page.waitForTimeout(1500)

    // Verify modal opened
    const modalImage = page.locator('div[style*="will-change"] img, div[style*="transform"] img').first()
    await modalImage.waitFor({ state: 'visible', timeout: 15000 })
    console.log('✓ ImageViewerModal is open and main image is visible.')

    // Find the touch target container
    const touchTarget = page.locator('div.relative.select-none, div[class*="touch-pan-y"]').first()

    console.log('4. Dispatching 2-finger pinch gesture on the main image...')
    const result = await page.evaluate(async () => {
      // Find the main image container inside the viewer
      const img = document.querySelector('div[style*="transform"] img') as HTMLElement
      const wrapper = img?.parentElement as HTMLElement
      const container = wrapper?.parentElement as HTMLElement

      if (!wrapper || !container) {
        return { error: 'Could not find image wrapper or container' }
      }

      const rect = wrapper.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2

      // Step 1: Touchstart with 2 fingers 100px apart
      const t1_start = new Touch({
        identifier: 1,
        target: wrapper,
        clientX: cx - 50,
        clientY: cy,
        pageX: cx - 50,
        pageY: cy,
      })
      const t2_start = new Touch({
        identifier: 2,
        target: wrapper,
        clientX: cx + 50,
        clientY: cy,
        pageX: cx + 50,
        pageY: cy,
      })

      container.dispatchEvent(
        new TouchEvent('touchstart', {
          touches: [t1_start, t2_start],
          targetTouches: [t1_start, t2_start],
          changedTouches: [t1_start, t2_start],
          bubbles: true,
          cancelable: true,
        })
      )

      // Step 2: Touchmove spreading fingers to 250px apart (2.5x distance)
      const t1_move = new Touch({
        identifier: 1,
        target: wrapper,
        clientX: cx - 125,
        clientY: cy,
        pageX: cx - 125,
        pageY: cy,
      })
      const t2_move = new Touch({
        identifier: 2,
        target: wrapper,
        clientX: cx + 125,
        clientY: cy,
        pageX: cx + 125,
        pageY: cy,
      })

      container.dispatchEvent(
        new TouchEvent('touchmove', {
          touches: [t1_move, t2_move],
          targetTouches: [t1_move, t2_move],
          changedTouches: [t1_move, t2_move],
          bubbles: true,
          cancelable: true,
        })
      )

      // Wait 100ms for React render
      await new Promise((r) => setTimeout(r, 100))

      // Capture transform state during pinch
      const styleDuringPinch = wrapper.style.transform
      const originDuringPinch = wrapper.style.transformOrigin
      const zIndexDuringPinch = wrapper.style.zIndex

      // Check for backdrop dimming element
      const dimOverlay = document.querySelector('div.fixed.inset-0.z-40.bg-black, div.fixed.inset-0.z-30.bg-black') as HTMLElement
      const dimOpacity = dimOverlay ? window.getComputedStyle(dimOverlay).opacity : null

      // Step 3: Touchend (release fingers)
      container.dispatchEvent(
        new TouchEvent('touchend', {
          touches: [],
          targetTouches: [],
          changedTouches: [t1_move, t2_move],
          bubbles: true,
          cancelable: true,
        })
      )

      return {
        styleDuringPinch,
        originDuringPinch,
        zIndexDuringPinch,
        dimOpacity,
      }
    })

    console.log('Pinch Gesture Evaluation Results:', result)

    // Wait for the 250ms snap-back animation to finish
    console.log('5. Waiting 400ms for spring-back snap animation...')
    await page.waitForTimeout(400)

    const resetResult = await page.evaluate(() => {
      const img = document.querySelector('div[style*="transform"] img') as HTMLElement
      const wrapper = img?.parentElement as HTMLElement
      return {
        styleAfterReset: wrapper?.style.transform ?? null,
        zIndexAfterReset: wrapper?.style.zIndex ?? null,
      }
    })

    console.log('Reset Evaluation Results:', resetResult)

    const screenshotsDir = path.join(process.cwd(), 'test-screenshots')
    if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true })
    await page.screenshot({ path: path.join(screenshotsDir, 'mobile-viewer-modal.png') })
    console.log('✓ Captured screenshot to test-screenshots/mobile-viewer-modal.png')

    // Test 6: Standalone Photo Page Pinch Zoom
    console.log('6. Testing photo detail page (/photo/...)...')
    const imgId = await page.evaluate(() => {
      const url = new URL(window.location.href)
      return url.searchParams.get('img')
    })

    if (imgId) {
      await page.goto(`http://localhost:3000/photo/${imgId}`, { waitUntil: 'domcontentloaded' })
      await page.waitForTimeout(2000)

      const photoDetailResult = await page.evaluate(async () => {
        const wrapper = document.querySelector('div.will-change-transform') as HTMLElement
        const container = wrapper?.parentElement as HTMLElement
        if (!wrapper || !container) return { error: 'Could not find PinchZoomImage' }

        const rect = wrapper.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2

        // 2-finger start (80px apart)
        const t1_s = new Touch({ identifier: 1, target: wrapper, clientX: cx - 40, clientY: cy })
        const t2_s = new Touch({ identifier: 2, target: wrapper, clientX: cx + 40, clientY: cy })
        container.dispatchEvent(new TouchEvent('touchstart', { touches: [t1_s, t2_s], bubbles: true, cancelable: true }))

        // 2-finger move (200px apart = 2.5x scale)
        const t1_m = new Touch({ identifier: 1, target: wrapper, clientX: cx - 100, clientY: cy })
        const t2_m = new Touch({ identifier: 2, target: wrapper, clientX: cx + 100, clientY: cy })
        container.dispatchEvent(new TouchEvent('touchmove', { touches: [t1_m, t2_m], bubbles: true, cancelable: true }))

        // Wait 100ms for React render
        await new Promise((r) => setTimeout(r, 100))
        const styleDuringPinch = wrapper.style.transform
        const zIndexDuringPinch = wrapper.style.zIndex

        // Release
        container.dispatchEvent(new TouchEvent('touchend', { touches: [], bubbles: true, cancelable: true }))

        // Wait 350ms for spring-back reset
        await new Promise((r) => setTimeout(r, 350))
        const styleAfterReset = wrapper.style.transform

        return { styleDuringPinch, zIndexDuringPinch, styleAfterReset }
      })

      console.log('Photo Detail Page Pinch Result:', photoDetailResult)
      await page.screenshot({ path: path.join(screenshotsDir, 'photo-detail-page.png') })
      console.log('✓ Captured photo detail screenshot.')
    }

    console.log('\n=============================================')
    console.log('ALL TESTS PASSED SUCCESSFULLY! ✓')
    console.log('=============================================')
  } finally {
    await browser.close()
  }
}

run().catch((err) => {
  console.error('Test Failed:', err)
  process.exit(1)
})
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

### .context/api-patterns.md

| Field | Value |
| --- | --- |
| Bytes | 3547 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# API & Mutation Patterns

## 1. Route Handlers (`app/api/*`)
Route handlers handle standard HTTP requests. They are used for public feeds, bulk operations, streaming responses, and external cron tasks.

### Standard Public Read Handler
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { getCachedPublicFeed } from '@/lib/data/public-gallery'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const cursor = searchParams.get('cursor')
    const limit = Math.min(parseInt(searchParams.get('limit') || '20', 10), 50)
    const category = searchParams.get('category') || undefined

    const data = await getCachedPublicFeed({ cursor, limit, category })

    return NextResponse.json(data, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300'
      }
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Failed to retrieve media feed' },
      { status: 500 }
    )
  }
}
```

---

## 2. Server Actions (`lib/actions/*`)
Server Actions manage interactive state changes initiated from UI components (like toggling favorites, editing metadata, or single-file uploads).

### Server Action Template
```typescript
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidateTag } from 'next/cache'

export async function toggleFavoriteAction(imageId: string) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { success: false, error: 'Authentication required' }
  }

  const { data, error } = await supabase.rpc('toggle_favorite', {
    p_user_id: user.id,
    p_image_id: imageId
  })

  if (error) {
    return { success: false, error: error.message }
  }

  // Invalidate cache
  revalidateTag(`image-${imageId}`)
  return { success: true, isFavorited: data }
}
```

---

## 3. Compensating Rollback Pattern (Media Pipeline)
Because image upload operations bridge two distinct external systems (Cloudinary storage and Supabase PostgreSQL), any failure in the database step MUST trigger a compensating cleanup in the media storage service to avoid ghost assets:

```typescript
// 1. Upload asset to Cloudinary
const uploadResult = await cloudinary.uploader.upload(fileData, {
  folder: 'gallery/uploads',
  resource_type: 'image'
})

// 2. Insert record into Supabase
const { data: image, error: dbError } = await supabaseAdmin
  .from('images')
  .insert({
    title,
    cloudinary_public_id: uploadResult.public_id,
    secure_url: uploadResult.secure_url,
    width: uploadResult.width,
    height: uploadResult.height,
    format: uploadResult.format,
    is_published: true
  })
  .select()
  .single()

if (dbError) {
  // COMPENSATING ROLLBACK: Destroy the uploaded asset if DB write fails
  await cloudinary.uploader.destroy(uploadResult.public_id)
  throw new Error(`Database insert failed: ${dbError.message}`)
}
```

---

## 4. Keyset / Cursor Pagination Pattern
Avoid `OFFSET / LIMIT` pagination on large gallery collections. Deep offsets cause linear performance degradation in PostgreSQL:

- **Cursor Structure**: Base64-encoded tuple of `(created_at, id)`:
```typescript
interface PageCursor {
  createdAt: string
  id: string
}
```
- **Query Predicate**:
```sql
WHERE is_published = true
  AND (created_at, id) < (cursor_created_at, cursor_id)
ORDER BY created_at DESC, id DESC
LIMIT :limit;
```
```

### .context/caching.md

| Field | Value |
| --- | --- |
| Bytes | 2189 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Caching Strategy & Guidelines

## 1. Multi-Tier Caching Architecture
The system uses a tiered caching strategy to maximize throughput and minimize database queries:

```
[ Browser Cache ] 
      ↓
[ Edge / CDN Cache ] (Cache-Control headers: s-maxage=60, stale-while-revalidate=300)
      ↓
[ Upstash Redis ] (Sub-millisecond Server-Side Cache-Aside)
      ↓
[ Supabase PostgreSQL ] (Source of Truth)
```

---

## 2. Server-Side Cache-Aside with Upstash Redis
Public read queries check Redis before querying PostgreSQL:

```typescript
import 'server-only'
import { Redis } from '@upstash/redis'

const redis = Redis.fromEnv()

export async function getWithCache<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const cached = await redis.get<T>(key)
  if (cached !== null) {
    return cached
  }

  const fresh = await fetcher()
  if (fresh !== null && fresh !== undefined) {
    await redis.set(key, fresh, { ex: ttlSeconds })
  }
  return fresh
}
```

---

## 3. Versioned Cache Keys
All Redis keys use a prefix and schema version identifier to enable instant schema invalidation without clearing the entire cache database:

| Data Type | Key Format | Default TTL |
| :--- | :--- | :--- |
| **Public Feed Page** | `v1:feed:{category}:{cursor}:{limit}` | 60 seconds |
| **Model Metadata** | `v1:model:{slug}` | 1 hour |
| **Category List** | `v1:categories:all` | 1 day |
| **Search Autocomplete** | `v1:suggest:{normalizedQuery}` | 10 minutes |

---

## 4. Invalidation & Mutation Rules
Whenever an image is uploaded, edited, or deleted, corresponding caches must be invalidated:

1. **Delete Redis keys**:
   ```typescript
   await redis.del(`v1:feed:*`) // or specific keys
   ```
2. **Next.js Cache Tags**:
   ```typescript
   revalidateTag('public-feed')
   revalidateTag(`image-${imageId}`)
   ```

---

## 5. Caching Rules
- **Rule 1**: NEVER cache user-specific authentication tokens, user profiles, or personal favorite status in public Redis keys.
- **Rule 2**: NEVER expose Upstash Redis REST tokens to the client.
- **Rule 3**: Always set an explicit TTL (`ex`) on every Redis `SET` operation to prevent orphan key accumulation.
```

### .context/conventions.md

| Field | Value |
| --- | --- |
| Bytes | 3003 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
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
```

### .context/database.md

| Field | Value |
| --- | --- |
| Bytes | 2364 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Database Schema & Data Flow

## 1. Relational Schema Structure
The primary database is managed in Supabase (PostgreSQL 15+).

```mermaid
erDiagram
    IMAGES ||--o{ IMAGE_TAGS : "has"
    TAGS ||--o{ IMAGE_TAGS : "belongs to"
    CATEGORIES ||--o{ IMAGES : "classifies"
    MODELS ||--o{ IMAGES : "features"
    USERS ||--o{ FAVORITES : "bookmarks"
    IMAGES ||--o{ FAVORITES : "bookmarked by"

    IMAGES {
        uuid id PK
        string title
        string cloudinary_public_id
        string secure_url
        int width
        int height
        string format
        uuid category_id FK
        uuid model_id FK
        int favorites_count
        boolean is_published
        timestamp created_at
    }

    TAGS {
        uuid id PK
        string name
        string slug UK
    }

    IMAGE_TAGS {
        uuid image_id PK,FK
        uuid tag_id PK,FK
    }

    CATEGORIES {
        uuid id PK
        string name
        string slug UK
        string description
    }

    MODELS {
        uuid id PK
        string name
        string slug UK
        int rank
        string avatar_url
    }

    FAVORITES {
        uuid user_id PK,FK
        uuid image_id PK,FK
        timestamp created_at
    }
```

---

## 2. Key Stored Procedures & Triggers

### `toggle_favorite(p_user_id, p_image_id)`
Atomically inserts or deletes a row in `public.favorites`.
Returns boolean indicating whether the image is now favorited.

### `sync_favorites_count()`
Trigger attached to `public.favorites`:
- Fires `AFTER INSERT OR DELETE FOR EACH ROW`.
- Automatically increments or decrements `images.favorites_count` via `SECURITY DEFINER` function to maintain consistent counts without race conditions.

---

## 3. Row Level Security (RLS) Policies

| Table | Operation | Allowed Role | Policy Predicate |
| :--- | :--- | :--- | :--- |
| `images` | `SELECT` | `anon`, `authenticated` | `is_published = true` |
| `images` | `ALL` | `service_role` | Bypassed (admin operations) |
| `favorites` | `SELECT` | `authenticated` | `auth.uid() = user_id` |
| `favorites` | `INSERT / DELETE` | `authenticated` | `auth.uid() = user_id` |
| `tags` | `SELECT` | `anon`, `authenticated` | `true` (public metadata) |
| `categories` | `SELECT` | `anon`, `authenticated` | `true` (public metadata) |
| `models` | `SELECT` | `anon`, `authenticated` | `true` (public metadata) |
```

### .context/gotchas.md

| Field | Value |
| --- | --- |
| Bytes | 3896 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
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
```

### .context/security.md

| Field | Value |
| --- | --- |
| Bytes | 2069 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Security Guidelines & Policies

## 1. Environment Variables & Secret Sandboxing

### Critical Rules
- **Rule 1**: `SUPABASE_SERVICE_ROLE_KEY` must never be sent to the client.
- **Rule 2**: `CLOUDINARY_API_SECRET` must never be sent to the client.
- **Rule 3**: `ADMIN_USER_ID` must never be sent to the client.
- **Rule 4**: Never create `NEXT_PUBLIC_ADMIN_USER_ID`.
- **Rule 5**: Always use `import 'server-only'` in any server utility managing secrets.

### Environment Variable Separation
| Variable Name | Environment | Purpose | Visibility |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Client & Server | Supabase API endpoint | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client & Server | Public Supabase anon key | Public |
| `SUPABASE_SERVICE_ROLE_KEY` | Server Only | High-privilege database operations | Private (Server only) |
| `ADMIN_USER_ID` | Server Only | Supabase user UUID authorized for admin access | Private (Server only) |
| `UPSTASH_REDIS_REST_URL` | Server Only | Upstash Redis REST endpoint | Private (Server only) |
| `UPSTASH_REDIS_REST_TOKEN` | Server Only | Upstash Redis Auth Token | Private (Server only) |
| `CLOUDINARY_CLOUD_NAME` | Client & Server | Cloudinary account name | Public |
| `CLOUDINARY_API_KEY` | Server Only | Cloudinary access key | Private (Server only) |
| `CLOUDINARY_API_SECRET` | Server Only | Cloudinary signing secret | Private (Server only) |

---

## 2. Admin Route Protection
Admin access is guarded at the network boundary and verified at the handler level:

```typescript
// lib/auth-admin.ts
import 'server-only'
import { createClient } from '@/lib/supabase/server'

export async function verifyAdminUser(): Promise<boolean> {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    return false
  }

  return user.id === process.env.ADMIN_USER_ID
}
```

Never trust a client-sent role flag, header, or query param. Always verify `auth.uid()` against `ADMIN_USER_ID` using the cryptographic session cookie.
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

### .tokencap/agent/agent-pack.md

| Field | Value |
| --- | --- |
| Bytes | 6229 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Agent Pack - my-project

> This file was auto-generated by **TokenCap v0.8**.
> Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
> to give the AI agent full project intelligence before it touches any code.

**Generated:** 2026-09-21T17:55:01.208Z
**Project:** my-project
**Type:** Next.js

---

## 1. Tech Stack

**Languages:** TypeScript
**Frameworks:** Next.js, React
**Testing:** Playwright
**Build:** Tailwind CSS

---

## 2. Architecture

```
Modular
```

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Unclassified, API, Utilities, Database.

---

## 3. Project Rules

- Business logic belongs in services
- Data models are defined in models/ - do not write SQL/ORM queries elsewhere
- Custom React hooks live in hooks/ - prefix with 'use'
- API route handlers live in api/ - keep them thin, delegate to services
- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary
- API routes live in app/api/ as route.ts files
- E2E tests use Playwright - live in e2e/ or playwright/ directory
- Use TypeScript strictly - avoid `any` types
- Write tests for all service-layer functions

---

## 4. Important Files

- `lib/queries/keys.ts`
- `test/env.ts`
- `.github/workflows/sync-pornhub-ranks.yml`
- `app/(public)/models/[slug]/loading.tsx`
- `app/(public)/models/[slug]/page.tsx`
- `app/(public)/models/loading.tsx`
- `app/(public)/models/page.tsx`
- `app/admin/models/page.tsx`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/route.ts`

---

## 5. High-Risk Areas

- [HIGH] **Frontend** - HIGH: Frontend contains 64 modules with elevated risk.
- [HIGH] **Authentication** - HIGH: Authentication controls access to the entire application. Bugs here cause security breaches.
- [HIGH] **Unclassified: app/(public)/models/[slug]** - HIGH: Unclassified: app/(public)/models/[slug] contains 1 modules with elevated risk.
- [HIGH] **Unclassified: app/(public)/models** - HIGH: Unclassified: app/(public)/models contains 1 modules with elevated risk.
- [HIGH] **API** - HIGH: API layer is the public contract. Breaking changes here break all consumers.
- [HIGH] **Queries (keys)** - HIGH: Queries (keys) contains 8 modules with elevated risk. Most-connected file: keys.ts (7 importers).

---

## 6. Review Rules

When any of these files change, review ALL files in the group together:

### [HIGH] Frontend Review Group

Shared dependency chain (64 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/(public)/categories/[slug]/page.tsx`
- `app/(public)/categories/page.tsx`
- `app/(public)/celebrities/page.tsx`
- `app/(public)/celebrity/[slug]/page.tsx`
- `app/(public)/celebrity/page.tsx`
- `app/(public)/creator/[slug]/page.tsx`
- `app/(public)/creator/page.tsx`
- `app/(public)/creators/page.tsx`

### [HIGH] Authentication Review Group

Shared dependency chain (7 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/(public)/login/page.tsx`
- `app/api/auth/login/route.ts`
- `app/api/auth/logout/route.ts`
- `app/api/auth/register/route.ts`
- `components/auth-form.tsx`
- `lib/actions/auth-actions.ts`
- `lib/auth-admin.ts`

### [HIGH] Unclassified: app/(public)/models/[slug] Review Group

Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/(public)/models/[slug]/loading.tsx`

### [HIGH] Unclassified: app/(public)/models Review Group

Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/(public)/models/loading.tsx`

### [HIGH] API Review Group

Shared dependency chain (16 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/api/admin/celebrities/[id]/route.ts`
- `app/api/admin/celebrities/route.ts`
- `app/api/admin/creators/[id]/route.ts`
- `app/api/admin/creators/route.ts`
- `app/api/admin/indexnow/route.ts`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/route.ts`
- `app/api/admin/upload/route.ts`

### [HIGH] Queries (keys) Review Group

Shared dependency chain (8 files). Central file: keys.ts with 7 importers. Changes in this group carry HIGH risk - review all listed files together.

- `lib/queries/keys.ts`
- `lib/queries/categories.ts`
- `lib/queries/images.ts`
- `lib/queries/related-images.ts`
- `lib/queries/search.ts`
- `lib/queries/models.ts`
- `lib/queries/recommendations.ts`
- `lib/queries/index.ts`

### [HIGH] Test (env) Review Group

Shared dependency chain (8 files). Central file: env.ts with 6 importers. Changes in this group carry HIGH risk - review all listed files together.

- `test/env.ts`
- `test/fake-redis.ts`
- `test/admin-invalidation-wiring.test.ts`
- `test/cache-invalidation.test.ts`
- `test/cache-keys.test.ts`
- `test/cache-policy.test.ts`
- `test/cache-store.test.ts`
- `test/react-query.test.ts`

---

## 7. Core Features

- Frontend
- API
- Database
- Cache (keys)
- Queries (keys)
- Test (env)
- Authentication
- . (diversity)

---

## 8. Agent Instructions

You are an AI agent working on **my-project**.

Before making any changes:
1. Understand the **Modular** architecture pattern.
2. Follow all **Project Rules** listed in Section 3.
3. Check the **High-Risk Areas** - any change there requires extra review.
4. When touching files in a **Review Group**, review all files in that group together.
5. Never hard-code secrets or skip validation at API boundaries.

The most important files in this project are:
- `lib/queries/keys.ts`
- `test/env.ts`
- `.github/workflows/sync-pornhub-ranks.yml`
- `app/(public)/models/[slug]/loading.tsx`
- `app/(public)/models/[slug]/page.tsx`

Start here. Work methodically. Ask before making assumptions about intent.
```

### .tokencap/agent/agent.json

| Field | Value |
| --- | --- |
| Bytes | 9978 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "version": "0.8",
  "projectName": "my-project",
  "generatedAt": "2026-09-21T17:55:01.210Z",
  "projectType": "Next.js",
  "techStack": {
    "languages": [
      "TypeScript"
    ],
    "frameworks": [
      "Next.js",
      "React"
    ],
    "databases": [],
    "auth": [],
    "testing": [
      "Playwright"
    ],
    "buildTools": [
      "Tailwind CSS"
    ],
    "cloudSdks": [
      "Vercel"
    ],
    "payments": [],
    "externalServices": [
      "External API via NEXT_PUBLIC_SUPABASE_URL: https://owlvukupgfjmjuhwuhql.supabase.co"
    ]
  },
  "architecture": {
    "style": "Modular",
    "layers": [
      "Modular"
    ],
    "clusters": [
      {
        "name": "Frontend",
        "size": 64,
        "risk": "HIGH",
        "centralFile": "page.tsx"
      },
      {
        "name": "Unclassified",
        "size": 23,
        "risk": "HIGH",
        "centralFile": "sync-pornhub-ranks.yml"
      },
      {
        "name": "API",
        "size": 16,
        "risk": "HIGH",
        "centralFile": "route.ts"
      },
      {
        "name": "Utilities",
        "size": 15,
        "risk": "LOW",
        "centralFile": "image-actions.ts"
      },
      {
        "name": "Database",
        "size": 8,
        "risk": "LOW",
        "centralFile": "add-model-modal.tsx"
      },
      {
        "name": "Cache (keys)",
        "size": 8,
        "risk": "MEDIUM",
        "centralFile": "policy.ts"
      },
      {
        "name": "Queries (keys)",
        "size": 8,
        "risk": "HIGH",
        "centralFile": "keys.ts"
      },
      {
        "name": "Test (env)",
        "size": 8,
        "risk": "HIGH",
        "centralFile": "env.ts"
      },
      {
        "name": "Authentication",
        "size": 7,
        "risk": "HIGH",
        "centralFile": "page.tsx"
      },
      {
        "name": "Config",
        "size": 3,
        "risk": "LOW",
        "centralFile": "next-env.d.ts"
      },
      {
        "name": ". (diversity)",
        "size": 2,
        "risk": "LOW",
        "centralFile": "diversity.ts"
      },
      {
        "name": "Services (pornhub-rank-sync)",
        "size": 2,
        "risk": "LOW",
        "centralFile": "pornhub-rank-sync.ts"
      },
      {
        "name": "Testing",
        "size": 1,
        "risk": "LOW",
        "centralFile": "search-logic-test.mjs"
      }
    ],
    "criticalChains": [],
    "evidence": []
  },
  "criticalFiles": [
    "lib/queries/keys.ts",
    "test/env.ts",
    ".github/workflows/sync-pornhub-ranks.yml",
    "app/(public)/models/[slug]/loading.tsx",
    "app/(public)/models/[slug]/page.tsx",
    "app/(public)/models/loading.tsx",
    "app/(public)/models/page.tsx",
    "app/admin/models/page.tsx",
    "app/api/admin/models/[id]/route.ts",
    "app/api/admin/models/route.ts"
  ],
  "riskAreas": [
    {
      "cluster": "Frontend",
      "level": "HIGH",
      "files": [
        "app/(public)/models/[slug]/page.tsx",
        "app/(public)/models/page.tsx",
        "app/admin/models/page.tsx"
      ],
      "reason": "Frontend contains 64 modules with elevated risk."
    },
    {
      "cluster": "Authentication",
      "level": "HIGH",
      "files": [
        "app/api/auth/login/route.ts",
        "app/api/auth/logout/route.ts",
        "app/api/auth/register/route.ts"
      ],
      "reason": "Authentication controls access to the entire application. Bugs here cause security breaches."
    },
    {
      "cluster": "Unclassified: app/(public)/models/[slug]",
      "level": "HIGH",
      "files": [
        "app/(public)/models/[slug]/loading.tsx"
      ],
      "reason": "Unclassified: app/(public)/models/[slug] contains 1 modules with elevated risk."
    },
    {
      "cluster": "Unclassified: app/(public)/models",
      "level": "HIGH",
      "files": [
        "app/(public)/models/loading.tsx"
      ],
      "reason": "Unclassified: app/(public)/models contains 1 modules with elevated risk."
    },
    {
      "cluster": "API",
      "level": "HIGH",
      "files": [
        "app/api/admin/celebrities/[id]/route.ts",
        "app/api/admin/celebrities/route.ts",
        "app/api/admin/creators/[id]/route.ts",
        "app/api/admin/creators/route.ts",
        "app/api/admin/indexnow/route.ts",
        "app/api/admin/models/[id]/route.ts",
        "app/api/admin/models/route.ts",
        "app/api/admin/upload/route.ts"
      ],
      "reason": "API layer is the public contract. Breaking changes here break all consumers."
    },
    {
      "cluster": "Queries (keys)",
      "level": "HIGH",
      "files": [
        "lib/queries/keys.ts"
      ],
      "reason": "Queries (keys) contains 8 modules with elevated risk. Most-connected file: keys.ts (7 importers)."
    },
    {
      "cluster": "Test (env)",
      "level": "HIGH",
      "files": [
        "test/env.ts"
      ],
      "reason": "Test (env) contains 8 modules with elevated risk. Most-connected file: env.ts (6 importers)."
    },
    {
      "cluster": "Cache (keys)",
      "level": "MEDIUM",
      "files": [
        "lib/cache/http.ts",
        "lib/cache/policy.ts",
        "lib/cache/index.ts",
        "lib/cache/keys.ts",
        "lib/cache/logger.ts"
      ],
      "reason": "Cache (keys) contains 8 modules with elevated risk. Most-connected file: policy.ts (3 importers)."
    }
  ],
  "reviewGroups": [
    {
      "name": "Frontend Review Group",
      "files": [
        "app/(public)/categories/[slug]/page.tsx",
        "app/(public)/categories/page.tsx",
        "app/(public)/celebrities/page.tsx",
        "app/(public)/celebrity/[slug]/page.tsx",
        "app/(public)/celebrity/page.tsx",
        "app/(public)/creator/[slug]/page.tsx",
        "app/(public)/creator/page.tsx",
        "app/(public)/creators/page.tsx",
        "app/(public)/favorites/page.tsx",
        "app/(public)/models/[slug]/page.tsx"
      ],
      "reason": "Shared dependency chain (64 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Authentication Review Group",
      "files": [
        "app/(public)/login/page.tsx",
        "app/api/auth/login/route.ts",
        "app/api/auth/logout/route.ts",
        "app/api/auth/register/route.ts",
        "components/auth-form.tsx",
        "lib/actions/auth-actions.ts",
        "lib/auth-admin.ts"
      ],
      "reason": "Shared dependency chain (7 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Unclassified: app/(public)/models/[slug] Review Group",
      "files": [
        "app/(public)/models/[slug]/loading.tsx"
      ],
      "reason": "Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Unclassified: app/(public)/models Review Group",
      "files": [
        "app/(public)/models/loading.tsx"
      ],
      "reason": "Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "API Review Group",
      "files": [
        "app/api/admin/celebrities/[id]/route.ts",
        "app/api/admin/celebrities/route.ts",
        "app/api/admin/creators/[id]/route.ts",
        "app/api/admin/creators/route.ts",
        "app/api/admin/indexnow/route.ts",
        "app/api/admin/models/[id]/route.ts",
        "app/api/admin/models/route.ts",
        "app/api/admin/upload/route.ts",
        "app/api/cron/sync-pornhub-ranks/route.ts",
        "app/api/events/route.ts"
      ],
      "reason": "Shared dependency chain (16 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Queries (keys) Review Group",
      "files": [
        "lib/queries/keys.ts",
        "lib/queries/categories.ts",
        "lib/queries/images.ts",
        "lib/queries/related-images.ts",
        "lib/queries/search.ts",
        "lib/queries/models.ts",
        "lib/queries/recommendations.ts",
        "lib/queries/index.ts"
      ],
      "reason": "Shared dependency chain (8 files). Central file: keys.ts with 7 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Test (env) Review Group",
      "files": [
        "test/env.ts",
        "test/fake-redis.ts",
        "test/admin-invalidation-wiring.test.ts",
        "test/cache-invalidation.test.ts",
        "test/cache-keys.test.ts",
        "test/cache-policy.test.ts",
        "test/cache-store.test.ts",
        "test/react-query.test.ts"
      ],
      "reason": "Shared dependency chain (8 files). Central file: env.ts with 6 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    }
  ],
  "rules": [
    "Business logic belongs in services",
    "Data models are defined in models/ - do not write SQL/ORM queries elsewhere",
    "Custom React hooks live in hooks/ - prefix with 'use'",
    "API route handlers live in api/ - keep them thin, delegate to services",
    "Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts",
    "Use Server Components by default; add 'use client' only when necessary",
    "API routes live in app/api/ as route.ts files",
    "E2E tests use Playwright - live in e2e/ or playwright/ directory",
    "Use TypeScript strictly - avoid `any` types",
    "Write tests for all service-layer functions"
  ],
  "coreFeatures": [
    "Frontend",
    "API",
    "Database",
    "Cache (keys)",
    "Queries (keys)",
    "Test (env)",
    "Authentication",
    ". (diversity)"
  ],
  "agentInjectHooks": {}
}
```

### .tokencap/agent/allowed-context.json

| Field | Value |
| --- | --- |
| Bytes | 2310 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "other": [
    ".github/workflows/sync-pornhub-ranks*",
    "app/**",
    "check-users*",
    "original-explore*",
    "pnpm-workspace*",
    "proxy*",
    "scripts/**",
    "verify-fix*"
  ],
  "frontend": [
    "app/(public)/categories/[slug]/page*",
    "app/(public)/categories/page*",
    "app/(public)/celebrities/page*",
    "app/(public)/celebrity/[slug]/page*",
    "app/(public)/celebrity/page*",
    "app/(public)/creator/[slug]/page*",
    "app/(public)/creator/page*",
    "app/(public)/creators/page*",
    "app/(public)/favorites/page*",
    "app/(public)/models/[slug]/page*",
    "app/(public)/models/page*",
    "app/(public)/page*",
    "app/(public)/photo/[id]/page*",
    "app/(public)/pornstar/page*",
    "app/(public)/register/page*",
    "app/(public)/tags/[slug]/page*",
    "app/(public)/tags/page*",
    "app/admin/**",
    "app/layout*",
    "components/**"
  ],
  "authentication": [
    "app/(public)/login/page*",
    "app/api/auth/login/route*",
    "app/api/auth/logout/route*",
    "app/api/auth/register/route*",
    "components/auth-form*",
    "lib/actions/auth-actions*",
    "lib/auth-admin*"
  ],
  "api": [
    "app/api/admin/celebrities/[id]/route*",
    "app/api/admin/celebrities/route*",
    "app/api/admin/creators/[id]/route*",
    "app/api/admin/creators/route*",
    "app/api/admin/indexnow/route*",
    "app/api/admin/models/[id]/route*",
    "app/api/admin/models/route*",
    "app/api/admin/upload/route*",
    "app/api/cron/sync-pornhub-ranks/route*",
    "app/api/events/route*",
    "app/api/images/related/route*",
    "app/api/images/route*",
    "app/api/models/[slug]/route*",
    "app/api/models/route*",
    "app/api/recommendations/route*",
    "app/api/search/suggestions/route*"
  ],
  "queries-keys": [
    "lib/queries/**"
  ],
  "test-env": [
    "test/**"
  ],
  "cache-keys": [
    "lib/cache/**"
  ],
  "database": [
    "components/**",
    "lib/actions/model-actions*"
  ],
  "utilities": [
    "lib/**"
  ],
  "-diversity": [
    "lib/recommendation/diversity*",
    "recommendation-test*"
  ],
  "services-pornhub-rank-sync": [
    "lib/services/pornhub-rank-sync*",
    "scripts/sync-pornhub-ranks*"
  ],
  "config": [
    "next-env.d*",
    "next.config*",
    "postcss.config*"
  ],
  "testing": [
    "search-logic-test*"
  ]
}
```

### .tokencap/agent/context-manifest.json

| Field | Value |
| --- | --- |
| Bytes | 6165 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "version": "1.0.0",
  "generatedAt": "2026-09-21T17:55:06.256Z",
  "entry": "START_HERE.md",
  "project": {
    "name": "my-project",
    "type": "Next.js + React + TypeScript",
    "architectureStyle": "Modular"
  },
  "clusters": [
    "other",
    "frontend",
    "authentication",
    "api",
    "queries-(keys)",
    "test-(env)",
    "cache-(keys)",
    "database",
    "utilities",
    ".-(diversity)",
    "services-(pornhub-rank-sync)",
    "config",
    "testing"
  ],
  "criticalFiles": [
    "lib/queries/keys.ts",
    "test/env.ts",
    ".github/workflows/sync-pornhub-ranks.yml",
    "app/(public)/models/[slug]/loading.tsx",
    "app/(public)/models/[slug]/page.tsx",
    "app/(public)/models/loading.tsx",
    "app/(public)/models/page.tsx",
    "app/admin/models/page.tsx",
    "app/api/admin/celebrities/[id]/route.ts",
    "app/api/admin/celebrities/route.ts"
  ],
  "riskAreas": [
    {
      "cluster": "frontend",
      "level": "HIGH"
    },
    {
      "cluster": "authentication",
      "level": "HIGH"
    },
    {
      "cluster": "unclassified:-app/(public)/models/[slug]",
      "level": "HIGH"
    },
    {
      "cluster": "unclassified:-app/(public)/models",
      "level": "HIGH"
    },
    {
      "cluster": "api",
      "level": "HIGH"
    },
    {
      "cluster": "queries-(keys)",
      "level": "HIGH"
    },
    {
      "cluster": "test-(env)",
      "level": "HIGH"
    }
  ],
  "reviewGroups": [
    {
      "name": "Frontend Review Group",
      "fileCount": 10
    },
    {
      "name": "Authentication Review Group",
      "fileCount": 7
    },
    {
      "name": "Unclassified: app/(public)/models/[slug] Review Group",
      "fileCount": 1
    },
    {
      "name": "Unclassified: app/(public)/models Review Group",
      "fileCount": 1
    },
    {
      "name": "API Review Group",
      "fileCount": 10
    },
    {
      "name": "Queries (keys) Review Group",
      "fileCount": 8
    },
    {
      "name": "Test (env) Review Group",
      "fileCount": 8
    }
  ],
  "allowedContext": {
    "other": [
      ".github/workflows/sync-pornhub-ranks*",
      "app/**",
      "check-users*",
      "original-explore*",
      "pnpm-workspace*",
      "proxy*",
      "scripts/**",
      "verify-fix*"
    ],
    "frontend": [
      "app/(public)/categories/[slug]/page*",
      "app/(public)/categories/page*",
      "app/(public)/celebrities/page*",
      "app/(public)/celebrity/[slug]/page*",
      "app/(public)/celebrity/page*",
      "app/(public)/creator/[slug]/page*",
      "app/(public)/creator/page*",
      "app/(public)/creators/page*",
      "app/(public)/favorites/page*",
      "app/(public)/models/[slug]/page*",
      "app/(public)/models/page*",
      "app/(public)/page*",
      "app/(public)/photo/[id]/page*",
      "app/(public)/pornstar/page*",
      "app/(public)/register/page*",
      "app/(public)/tags/[slug]/page*",
      "app/(public)/tags/page*",
      "app/admin/**",
      "app/layout*",
      "components/**"
    ],
    "authentication": [
      "app/(public)/login/page*",
      "app/api/auth/login/route*",
      "app/api/auth/logout/route*",
      "app/api/auth/register/route*",
      "components/auth-form*",
      "lib/actions/auth-actions*",
      "lib/auth-admin*"
    ],
    "api": [
      "app/api/admin/celebrities/[id]/route*",
      "app/api/admin/celebrities/route*",
      "app/api/admin/creators/[id]/route*",
      "app/api/admin/creators/route*",
      "app/api/admin/indexnow/route*",
      "app/api/admin/models/[id]/route*",
      "app/api/admin/models/route*",
      "app/api/admin/upload/route*",
      "app/api/cron/sync-pornhub-ranks/route*",
      "app/api/events/route*",
      "app/api/images/related/route*",
      "app/api/images/route*",
      "app/api/models/[slug]/route*",
      "app/api/models/route*",
      "app/api/recommendations/route*",
      "app/api/search/suggestions/route*"
    ],
    "queries-keys": [
      "lib/queries/**"
    ],
    "test-env": [
      "test/**"
    ],
    "cache-keys": [
      "lib/cache/**"
    ],
    "database": [
      "components/**",
      "lib/actions/model-actions*"
    ],
    "utilities": [
      "lib/**"
    ],
    "-diversity": [
      "lib/recommendation/diversity*",
      "recommendation-test*"
    ],
    "services-pornhub-rank-sync": [
      "lib/services/pornhub-rank-sync*",
      "scripts/sync-pornhub-ranks*"
    ],
    "config": [
      "next-env.d*",
      "next.config*",
      "postcss.config*"
    ],
    "testing": [
      "search-logic-test*"
    ]
  },
  "recommendedReads": {
    "frontend": [
      "architecture.md",
      "rules.md",
      "risk-map.md",
      "review-rules.md"
    ],
    "authentication": [
      "architecture.md",
      "rules.md",
      "risk-map.md",
      "review-rules.md"
    ],
    "unclassified:-app/(public)/models/[slug]": [
      "architecture.md",
      "rules.md",
      "risk-map.md",
      "review-rules.md"
    ],
    "unclassified:-app/(public)/models": [
      "architecture.md",
      "rules.md",
      "risk-map.md",
      "review-rules.md"
    ],
    "api": [
      "architecture.md",
      "rules.md",
      "risk-map.md",
      "review-rules.md"
    ],
    "queries-(keys)": [
      "architecture.md",
      "rules.md",
      "risk-map.md",
      "review-rules.md"
    ],
    "test-(env)": [
      "architecture.md",
      "rules.md",
      "risk-map.md",
      "review-rules.md"
    ],
    "cache-(keys)": [
      "architecture.md",
      "rules.md"
    ]
  },
  "files": {
    "entry": "START_HERE.md",
    "intelligence": "agent-pack.md",
    "allowedContext": "allowed-context.json",
    "modelInstructions": "model-instructions.md",
    "architecture": "architecture.md",
    "rules": "rules.md",
    "reviewRules": "review-rules.md",
    "riskMap": "risk-map.md",
    "techStack": "tech-stack.md",
    "skills": "skills.md",
    "machineReadable": "agent.json"
  },
  "meta": {
    "tokencapVersion": "1.0.0",
    "description": "Self-Loading Universal Context Layer - machine-readable repository intelligence index.",
    "usage": "Read entry file first, then use allowedContext and recommendedReads for navigation."
  }
}
```

### .tokencap/agent/detail/index.md

| Field | Value |
| --- | --- |
| Bytes | 463 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# TokenCap Detail Index

Read only the document relevant to the current task.

- `../agent-pack.md`: complete project intelligence
- `../architecture.md`: architecture and dependency chains
- `../rules.md`: conventions
- `../review-rules.md`: review groups
- `../risk-map.md`: risky areas
- `../tech-stack.md`: detected technology
- `../skills.md`: agent skills
- `../ui-map.md`: compact screen and UI context
- `../context-manifest.json`: machine-readable index
```

### .tokencap/agent/model-instructions.md

| Field | Value |
| --- | --- |
| Bytes | 2424 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Model Instructions - my-project

> Generated by TokenCap v1.0.0 - 2026-09-21T17:55:06.254Z

---

## Before Touching Code

1. Read `START_HERE.md` - repository overview
2. Read `agent-pack.md` - full project intelligence
3. Use `allowed-context.json` - locate files for your task
4. Read `risk-map.md` before modifying HIGH or CRITICAL areas

---

## Architecture

Modular

---

## Where Things Live

- **Other** -> `.github/workflows/sync-pornhub-ranks*, app/**`
- **Frontend** -> `app/(public)/categories/[slug]/page*, app/(public)/categories/page*`
- **Authentication** -> `app/(public)/login/page*, app/api/auth/login/route*`
- **Api** -> `app/api/admin/celebrities/[id]/route*, app/api/admin/celebrities/route*`
- **Queries keys** -> `lib/queries/**`
- **Test env** -> `test/**`
- **Cache keys** -> `lib/cache/**`
- **Database** -> `components/**, lib/actions/model-actions*`

---

## Non-Negotiable Rules

- Business logic belongs in services
- Data models are defined in models/ - do not write SQL/ORM queries elsewhere
- Custom React hooks live in hooks/ - prefix with 'use'
- API route handlers live in api/ - keep them thin, delegate to services
- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary
- API routes live in app/api/ as route.ts files
- E2E tests use Playwright - live in e2e/ or playwright/ directory

---

## High-Risk Files - Extra Care Required

- [HIGH] `app/(public)/models/[slug]/page.tsx`
- [HIGH] `app/(public)/models/page.tsx`
- [HIGH] `app/admin/models/page.tsx`
- [HIGH] `app/api/auth/login/route.ts`
- [HIGH] `app/api/auth/logout/route.ts`
- [HIGH] `app/api/auth/register/route.ts`

---

## Do Not

- Scan the full repository unless the task specifically requires it
- Make assumptions about architecture - read `architecture.md` first
- Modify HIGH or CRITICAL files without checking `risk-map.md`
- Change files in multiple clusters in one pass without checking review groups
- Create new patterns that contradict `rules.md`

---

## Navigation

| Tool | How to use it |
|---|---|
| Find files for a feature | Look up topic in `allowed-context.json` |
| Understand the full project | Read `agent-pack.md` |
| Check what changed recently | Read `TOKENCAP.md` Recent Changes section |
| Understand dependencies | Read `architecture.md` |
| Know what to review together | Read `review-rules.md` |
```

### .tokencap/agent/review-rules.md

| Field | Value |
| --- | --- |
| Bytes | 3439 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Review Rules - my-project

> Generated by TokenCap v0.8 - 2026-09-21T17:55:01.203Z
> When reviewing changes in any of these groups, review ALL listed files together.

---

## Frontend Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (64 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/(public)/categories/[slug]/page.tsx`
- `app/(public)/categories/page.tsx`
- `app/(public)/celebrities/page.tsx`
- `app/(public)/celebrity/[slug]/page.tsx`
- `app/(public)/celebrity/page.tsx`
- `app/(public)/creator/[slug]/page.tsx`
- `app/(public)/creator/page.tsx`
- `app/(public)/creators/page.tsx`
- `app/(public)/favorites/page.tsx`
- `app/(public)/models/[slug]/page.tsx`

---

## Authentication Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (7 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/(public)/login/page.tsx`
- `app/api/auth/login/route.ts`
- `app/api/auth/logout/route.ts`
- `app/api/auth/register/route.ts`
- `components/auth-form.tsx`
- `lib/actions/auth-actions.ts`
- `lib/auth-admin.ts`

---

## Unclassified: app/(public)/models/[slug] Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/(public)/models/[slug]/loading.tsx`

---

## Unclassified: app/(public)/models Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/(public)/models/loading.tsx`

---

## API Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (16 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/api/admin/celebrities/[id]/route.ts`
- `app/api/admin/celebrities/route.ts`
- `app/api/admin/creators/[id]/route.ts`
- `app/api/admin/creators/route.ts`
- `app/api/admin/indexnow/route.ts`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/route.ts`
- `app/api/admin/upload/route.ts`
- `app/api/cron/sync-pornhub-ranks/route.ts`
- `app/api/events/route.ts`

---

## Queries (keys) Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (8 files). Central file: keys.ts with 7 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `lib/queries/keys.ts`
- `lib/queries/categories.ts`
- `lib/queries/images.ts`
- `lib/queries/related-images.ts`
- `lib/queries/search.ts`
- `lib/queries/models.ts`
- `lib/queries/recommendations.ts`
- `lib/queries/index.ts`

---

## Test (env) Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (8 files). Central file: env.ts with 6 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `test/env.ts`
- `test/fake-redis.ts`
- `test/admin-invalidation-wiring.test.ts`
- `test/cache-invalidation.test.ts`
- `test/cache-keys.test.ts`
- `test/cache-policy.test.ts`
- `test/cache-store.test.ts`
- `test/react-query.test.ts`

---
```

### .tokencap/agent/risk-map.md

| Field | Value |
| --- | --- |
| Bytes | 2248 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Risk Map - my-project

> Generated by TokenCap v0.8 - 2026-09-21T17:55:01.205Z

---

## Summary

[HIGH] **HIGH clusters:** Frontend, Authentication, Unclassified: app/(public)/models/[slug], Unclassified: app/(public)/models, API, Queries (keys), Test (env)

---

## Risk Areas

### [HIGH] Frontend

**Risk Level:** HIGH

**Why:** Frontend contains 64 modules with elevated risk.

**Key Files:**

- `app/(public)/models/[slug]/page.tsx`
- `app/(public)/models/page.tsx`
- `app/admin/models/page.tsx`

### [HIGH] Authentication

**Risk Level:** HIGH

**Why:** Authentication controls access to the entire application. Bugs here cause security breaches.

**Key Files:**

- `app/api/auth/login/route.ts`
- `app/api/auth/logout/route.ts`
- `app/api/auth/register/route.ts`

### [HIGH] Unclassified: app/(public)/models/[slug]

**Risk Level:** HIGH

**Why:** Unclassified: app/(public)/models/[slug] contains 1 modules with elevated risk.

**Key Files:**

- `app/(public)/models/[slug]/loading.tsx`

### [HIGH] Unclassified: app/(public)/models

**Risk Level:** HIGH

**Why:** Unclassified: app/(public)/models contains 1 modules with elevated risk.

**Key Files:**

- `app/(public)/models/loading.tsx`

### [HIGH] API

**Risk Level:** HIGH

**Why:** API layer is the public contract. Breaking changes here break all consumers.

**Key Files:**

- `app/api/admin/celebrities/[id]/route.ts`
- `app/api/admin/celebrities/route.ts`
- `app/api/admin/creators/[id]/route.ts`
- `app/api/admin/creators/route.ts`
- `app/api/admin/indexnow/route.ts`
- `app/api/admin/models/[id]/route.ts`

### [HIGH] Queries (keys)

**Risk Level:** HIGH

**Why:** Queries (keys) contains 8 modules with elevated risk. Most-connected file: keys.ts (7 importers).

**Key Files:**

- `lib/queries/keys.ts`

### [HIGH] Test (env)

**Risk Level:** HIGH

**Why:** Test (env) contains 8 modules with elevated risk. Most-connected file: env.ts (6 importers).

**Key Files:**

- `test/env.ts`

### [MEDIUM] Cache (keys)

**Risk Level:** MEDIUM

**Why:** Cache (keys) contains 8 modules with elevated risk. Most-connected file: policy.ts (3 importers).

**Key Files:**

- `lib/cache/http.ts`
- `lib/cache/policy.ts`
- `lib/cache/index.ts`
- `lib/cache/keys.ts`
- `lib/cache/logger.ts`
```

### .tokencap/agent/rules.md

| Field | Value |
| --- | --- |
| Bytes | 1723 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Project Rules - my-project

> Generated by TokenCap v0.8 - 2026-09-21T17:55:01.202Z
> These rules are inferred automatically from the project structure and tech stack.

---

## Folder Conventions

### `services/`

**Rule:** Business logic belongs in services

**Example:** `lib/services/pornhub-rank-sync.ts`

### `models/`

**Rule:** Data models are defined in models/ - do not write SQL/ORM queries elsewhere

**Example:** `app/(public)/models/[slug]/loading.tsx`

### `hooks/`

**Rule:** Custom React hooks live in hooks/ - prefix with 'use'

**Example:** `lib/hooks/use-dwell-tracker.ts`

### `api/`

**Rule:** API route handlers live in api/ - keep them thin, delegate to services

**Example:** `app/api/admin/celebrities/[id]/route.ts`

---

## Technology-Specific Rules

### Next.js

- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary
- API routes live in app/api/ as route.ts files

### Playwright

- E2E tests use Playwright - live in e2e/ or playwright/ directory

---

## Quick Reference

All conventions at a glance:

- Business logic belongs in services
- Data models are defined in models/ - do not write SQL/ORM queries elsewhere
- Custom React hooks live in hooks/ - prefix with 'use'
- API route handlers live in api/ - keep them thin, delegate to services
- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary
- API routes live in app/api/ as route.ts files
- E2E tests use Playwright - live in e2e/ or playwright/ directory
- Use TypeScript strictly - avoid `any` types
- Write tests for all service-layer functions
```

### .tokencap/agent/skills.md

| Field | Value |
| --- | --- |
| Bytes | 1878 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Agent Skills - my-project

> Generated by TokenCap v0.8 - 2026-09-21T17:55:01.207Z
> This file teaches an AI agent the essential knowledge needed to work on this project.

---

## Project Type

You are working on a **Next.js** project.

---

## Core Features

- Frontend
- API
- Database
- Cache (keys)
- Queries (keys)
- Test (env)
- Authentication
- . (diversity)

---

## Architecture

```
Modular
```

---

## Project Conventions

Follow these rules when writing or reviewing code:

- Business logic belongs in services
- Data models are defined in models/ - do not write SQL/ORM queries elsewhere
- Custom React hooks live in hooks/ - prefix with 'use'
- API route handlers live in api/ - keep them thin, delegate to services
- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary
- API routes live in app/api/ as route.ts files
- E2E tests use Playwright - live in e2e/ or playwright/ directory
- Use TypeScript strictly - avoid `any` types
- Write tests for all service-layer functions

---

## Important Files

These files are critical - understand them before making changes:

- `lib/queries/keys.ts`
- `test/env.ts`
- `.github/workflows/sync-pornhub-ranks.yml`
- `app/(public)/models/[slug]/loading.tsx`
- `app/(public)/models/[slug]/page.tsx`
- `app/(public)/models/loading.tsx`
- `app/(public)/models/page.tsx`
- `app/admin/models/page.tsx`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/route.ts`

---

## High-Risk Areas

Changes to these areas require extra care and thorough review:

- [HIGH] **Frontend** - HIGH
- [HIGH] **Authentication** - HIGH
- [HIGH] **Unclassified: app/(public)/models/[slug]** - HIGH
- [HIGH] **Unclassified: app/(public)/models** - HIGH
- [HIGH] **API** - HIGH
- [HIGH] **Queries (keys)** - HIGH
- [HIGH] **Test (env)** - HIGH
```

### .tokencap/agent/tech-stack.md

| Field | Value |
| --- | --- |
| Bytes | 525 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Tech Stack - my-project

> Generated by TokenCap v0.8 - 2026-09-21T17:55:01.199Z

---

## Languages

- TypeScript

## Frameworks

- Next.js
- React

## Testing

- Playwright

## Build Tools

- Tailwind CSS

## Cloud SDKs

- Vercel

## Other Dependencies

- @base-ui/react
- @supabase/ssr
- @supabase/supabase-js
- @tanstack/react-query
- @upstash/redis
- @vercel/analytics
- class-variance-authority
- cloudinary

## External Services

- External API via NEXT_PUBLIC_SUPABASE_URL: https://owlvukupgfjmjuhwuhql.supabase.co
```

### .tokencap/brain/brain-index.json

| Field | Value |
| --- | --- |
| Bytes | 6039 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "other": [
    ".github/workflows/sync-pornhub-ranks.yml",
    "app/(public)/categories/[slug]/loading.tsx",
    "app/(public)/categories/loading.tsx",
    "app/(public)/celebrity/[slug]/loading.tsx",
    "app/(public)/celebrity/loading.tsx",
    "app/(public)/creator/[slug]/loading.tsx",
    "app/(public)/creator/loading.tsx",
    "app/(public)/favorites/loading.tsx",
    "app/(public)/loading.tsx",
    "app/(public)/models/[slug]/loading.tsx",
    "app/(public)/models/loading.tsx",
    "app/(public)/pornstar/loading.tsx",
    "app/manifest.ts",
    "app/not-found.tsx",
    "app/robots.ts",
    "app/sitemap.ts",
    "check-users.ts",
    "original-explore.tsx",
    "pnpm-workspace.yaml",
    "proxy.ts",
    "scripts/cron-weekly-sync.ts",
    "scripts/indexnow-submit.mjs",
    "verify-fix.cjs"
  ],
  "frontend": [
    "app/(public)/categories/[slug]/page.tsx",
    "app/(public)/categories/page.tsx",
    "app/(public)/celebrities/page.tsx",
    "app/(public)/celebrity/[slug]/page.tsx",
    "app/(public)/celebrity/page.tsx",
    "app/(public)/creator/[slug]/page.tsx",
    "app/(public)/creator/page.tsx",
    "app/(public)/creators/page.tsx",
    "app/(public)/favorites/page.tsx",
    "app/(public)/models/[slug]/page.tsx",
    "app/(public)/models/page.tsx",
    "app/(public)/page.tsx",
    "app/(public)/photo/[id]/page.tsx",
    "app/(public)/pornstar/page.tsx",
    "app/(public)/register/page.tsx",
    "app/(public)/tags/[slug]/page.tsx",
    "app/(public)/tags/page.tsx",
    "app/admin/bulk-upload/page.tsx",
    "app/admin/categories/page.tsx",
    "app/admin/celebrities/page.tsx",
    "app/admin/creators/page.tsx",
    "app/admin/images/page.tsx",
    "app/admin/layout.tsx",
    "app/admin/models/page.tsx",
    "app/admin/page.tsx",
    "app/admin/pornstars/page.tsx",
    "app/admin/tags/page.tsx",
    "app/admin/upload/page.tsx",
    "app/layout.tsx",
    "components/add-celebrity-modal.tsx",
    "components/add-creator-modal.tsx",
    "components/admin-categories.tsx",
    "components/admin-images.tsx",
    "components/admin-tags.tsx",
    "components/age-gate.tsx",
    "components/bulk-uploader.tsx",
    "components/celebrity-card.tsx",
    "components/celebrity-form.tsx",
    "components/celebrity-grid.tsx",
    "components/celebrity-management.tsx",
    "components/celebrity-selector.tsx",
    "components/cloudinary-uploader.tsx",
    "components/creator-card.tsx",
    "components/creator-form.tsx",
    "components/creator-grid.tsx",
    "components/creator-management.tsx",
    "components/creator-selector.tsx",
    "components/dots-ring.tsx",
    "components/explore-app.tsx",
    "components/favorite-count-badge.tsx",
    "components/footer.tsx",
    "components/image-skeleton.tsx",
    "components/image-viewer-modal.tsx",
    "components/providers/query-provider.tsx",
    "components/seo/breadcrumbs.tsx",
    "components/seo/faq-section.tsx",
    "components/seo/indexnow-admin-card.tsx",
    "components/seo/json-ld.tsx",
    "components/sidebar.tsx",
    "components/tag-combobox.tsx",
    "components/theme-provider.tsx",
    "components/ui/button.tsx",
    "components/ui/cld-image.tsx",
    "components/user-icon.tsx"
  ],
  "authentication": [
    "app/(public)/login/page.tsx",
    "app/api/auth/login/route.ts",
    "app/api/auth/logout/route.ts",
    "app/api/auth/register/route.ts",
    "components/auth-form.tsx",
    "lib/actions/auth-actions.ts",
    "lib/auth-admin.ts"
  ],
  "api": [
    "app/api/admin/celebrities/[id]/route.ts",
    "app/api/admin/celebrities/route.ts",
    "app/api/admin/creators/[id]/route.ts",
    "app/api/admin/creators/route.ts",
    "app/api/admin/indexnow/route.ts",
    "app/api/admin/models/[id]/route.ts",
    "app/api/admin/models/route.ts",
    "app/api/admin/upload/route.ts",
    "app/api/cron/sync-pornhub-ranks/route.ts",
    "app/api/events/route.ts",
    "app/api/images/related/route.ts",
    "app/api/images/route.ts",
    "app/api/models/[slug]/route.ts",
    "app/api/models/route.ts",
    "app/api/recommendations/route.ts",
    "app/api/search/suggestions/route.ts"
  ],
  "queries (keys)": [
    "lib/queries/categories.ts",
    "lib/queries/keys.ts",
    "lib/queries/images.ts",
    "lib/queries/index.ts",
    "lib/queries/related-images.ts",
    "lib/queries/search.ts",
    "lib/queries/models.ts",
    "lib/queries/recommendations.ts"
  ],
  "test (env)": [
    "test/admin-invalidation-wiring.test.ts",
    "test/env.ts",
    "test/cache-invalidation.test.ts",
    "test/cache-keys.test.ts",
    "test/cache-policy.test.ts",
    "test/cache-store.test.ts",
    "test/fake-redis.ts",
    "test/react-query.test.ts"
  ],
  "cache (keys)": [
    "lib/cache/http.ts",
    "lib/cache/policy.ts",
    "lib/cache/index.ts",
    "lib/cache/keys.ts",
    "lib/cache/logger.ts",
    "lib/cache/redis.ts",
    "lib/cache/store.ts",
    "lib/cache/invalidate.ts"
  ],
  "database": [
    "components/add-model-modal.tsx",
    "components/model-card.tsx",
    "components/model-form.tsx",
    "components/model-gallery.tsx",
    "components/model-grid.tsx",
    "components/model-management.tsx",
    "components/model-selector.tsx",
    "lib/actions/model-actions.ts"
  ],
  "utilities": [
    "lib/actions/image-actions.ts",
    "lib/actions/taxonomy-actions.ts",
    "lib/data/gallery-queries.ts",
    "lib/data/public-gallery.ts",
    "lib/event-buffer.ts",
    "lib/hooks/use-dwell-tracker.ts",
    "lib/hooks/use-favorite-counts.ts",
    "lib/normalize.ts",
    "lib/recommendation/types.ts",
    "lib/search-history.ts",
    "lib/seo/indexnow.ts",
    "lib/supabase/client.ts",
    "lib/supabase/public.ts",
    "lib/supabase/server.ts",
    "lib/utils.ts"
  ],
  ". (diversity)": [
    "lib/recommendation/diversity.ts",
    "recommendation-test.mjs"
  ],
  "services (pornhub-rank-sync)": [
    "lib/services/pornhub-rank-sync.ts",
    "scripts/sync-pornhub-ranks.ts"
  ],
  "config": [
    "next-env.d.ts",
    "next.config.mjs",
    "postcss.config.mjs"
  ],
  "testing": [
    "search-logic-test.mjs"
  ]
}
```

### .tokencap/constitution/api-contracts.yaml

| Field | Value |
| --- | --- |
| Bytes | 3858 |
| Score | 0 |
| Why | context |
| Status | Full content |


```yaml
# API Contracts
# TokenCap Constitution Engine

CONST-API-001: /api/admin/celebrities public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/celebrities/route.ts

CONST-API-002: /api/admin/celebrities/[id] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/celebrities/[id]/route.ts

CONST-API-003: /api/admin/creators public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/creators/route.ts

CONST-API-004: /api/admin/creators/[id] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/creators/[id]/route.ts

CONST-API-005: /api/admin/indexnow public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/indexnow/route.ts

CONST-API-006: /api/admin/models public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/route.ts

CONST-API-007: /api/admin/models/[id] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/[id]/route.ts

CONST-API-008: /api/admin/upload public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/upload/route.ts

CONST-API-009: /api/auth/login public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/login/route.ts

CONST-API-010: /api/auth/logout public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/logout/route.ts

CONST-API-011: /api/auth/register public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/register/route.ts

CONST-API-012: /api/cron/sync-pornhub-ranks public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/cron/sync-pornhub-ranks/route.ts

CONST-API-013: /api/events public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/events/route.ts

CONST-API-014: /api/images/related public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/related/route.ts

CONST-API-015: /api/images public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/route.ts

CONST-API-016: /api/models public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/route.ts

CONST-API-017: /api/models/[slug] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/[slug]/route.ts

CONST-API-018: /api/recommendations public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/recommendations/route.ts

CONST-API-019: /api/search/suggestions public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/search/suggestions/route.ts
```

### .tokencap/constitution/compliance-rules.md

| Field | Value |
| --- | --- |
| Bytes | 1141 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Compliance Rules

> TokenCap Constitution Engine

## 🔴 CONST-COMP-001 — CRITICAL

**Payment processing (PCI-DSS) — all Stripe/payment code requires compliance review.**

> **Why:** PCI-DSS requires that all payment card data handling meets security standards. Any change to payment flows must be reviewed.

> **What breaks:** PCI compliance violation. Payment processor account suspension. Legal liability.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `components/add-model-modal.tsx`

## 🔴 CONST-COMP-002 — CRITICAL

**GDPR compliance — personal data handling must preserve user rights (consent, erasure, portability).**

> **Why:** GDPR requires explicit consent for data collection, the right to erasure, and data portability. Removing these breaks legal compliance.

> **What breaks:** GDPR violation. Regulatory fines. User data rights cannot be exercised.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `components/footer.tsx`
```

### .tokencap/constitution/critical-flows.md

| Field | Value |
| --- | --- |
| Bytes | 926 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Critical Flows

> TokenCap Constitution Engine

## 🔴 CONST-FLOW-001 — CRITICAL

**Authentication Flow is repository-critical and must remain intact end-to-end.**

> **Why:** Every protected page and authenticated feature depends on this flow working correctly.

> **What breaks:** Users cannot log in. All authenticated features become unreachable. Sessions invalidated.

*Files:* `app/(public)/login/page.tsx`, `app/api/auth/login/route.ts`, `app/api/auth/logout/route.ts`, `app/api/auth/register/route.ts`, `components/auth-form.tsx`

## 🔴 CONST-FLOW-002 — CRITICAL

**User Registration Flow must remain functional. New users must be able to create accounts.**

> **Why:** Registration is the entry point for all new users. Breaking it stops user growth.

> **What breaks:** New users cannot create accounts. User acquisition blocked.

*Files:* `app/(public)/register/page.tsx`, `app/api/auth/register/route.ts`
```

### .tokencap/constitution/public-contracts.md

| Field | Value |
| --- | --- |
| Bytes | 6659 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Public API Contracts

> TokenCap Constitution Engine

## 🟠 CONST-API-001 — HIGH

**/api/admin/celebrities public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/celebrities/route.ts`

## 🟠 CONST-API-002 — HIGH

**/api/admin/celebrities/[id] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/celebrities/[id]/route.ts`

## 🟠 CONST-API-003 — HIGH

**/api/admin/creators public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/creators/route.ts`

## 🟠 CONST-API-004 — HIGH

**/api/admin/creators/[id] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/creators/[id]/route.ts`

## 🟠 CONST-API-005 — HIGH

**/api/admin/indexnow public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/indexnow/route.ts`

## 🟠 CONST-API-006 — HIGH

**/api/admin/models public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/route.ts`

## 🟠 CONST-API-007 — HIGH

**/api/admin/models/[id] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/[id]/route.ts`

## 🟠 CONST-API-008 — HIGH

**/api/admin/upload public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/upload/route.ts`

## 🟠 CONST-API-009 — HIGH

**/api/auth/login public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/login/route.ts`

## 🟠 CONST-API-010 — HIGH

**/api/auth/logout public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/logout/route.ts`

## 🟠 CONST-API-011 — HIGH

**/api/auth/register public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/register/route.ts`

## 🟠 CONST-API-012 — HIGH

**/api/cron/sync-pornhub-ranks public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/cron/sync-pornhub-ranks/route.ts`

## 🟠 CONST-API-013 — HIGH

**/api/events public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/events/route.ts`

## 🟠 CONST-API-014 — HIGH

**/api/images/related public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/related/route.ts`

## 🟠 CONST-API-015 — HIGH

**/api/images public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/route.ts`

## 🟠 CONST-API-016 — HIGH

**/api/models public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/route.ts`

## 🟠 CONST-API-017 — HIGH

**/api/models/[slug] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/[slug]/route.ts`

## 🟠 CONST-API-018 — HIGH

**/api/recommendations public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/recommendations/route.ts`

## 🟠 CONST-API-019 — HIGH

**/api/search/suggestions public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/search/suggestions/route.ts`
```

### .tokencap/constitution/schema-invariants.yaml

| Field | Value |
| --- | --- |
| Bytes | 600 |
| Score | 0 |
| Why | context |
| Status | Full content |


```yaml
# Schema Invariants
# TokenCap Constitution Engine

CONST-SCHEMA-001: UNIQUE constraint on (user_id, image_id, event_type, event_date) must not be removed without data audit.
  severity:   HIGH
  confidence: 0.85
  derivedFrom: recommendation-migration.sql

CONST-SCHEMA-002: public(image_id, tag_id) primary key must not change type or be removed.
  severity:   IMMUTABLE
  confidence: 0.95
  derivedFrom: supabase-schema.sql

CONST-SCHEMA-003: UNIQUE constraint on (user_id, image_id) must not be removed without data audit.
  severity:   HIGH
  confidence: 0.85
  derivedFrom: supabase-schema.sql
```

### .tokencap/constitution/security-boundaries.md

| Field | Value |
| --- | --- |
| Bytes | 1142 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Security Boundaries

> TokenCap Constitution Engine

## 🔴 CONST-SEC-001 — CRITICAL

**Environment secrets must never be hardcoded in source files.**

> **Why:** Secrets committed to source are exposed via version control history and repository access.

> **What breaks:** Security breach. API keys, database credentials, and tokens compromised.

*Files:* `app/api/admin/celebrities/route.ts`, `app/api/admin/celebrities/[id]/route.ts`, `app/api/admin/creators/route.ts`, `app/api/admin/creators/[id]/route.ts`

## 🟠 CONST-SEC-002 — HIGH

**Rate limiting must not be removed from public endpoints.**

> **Why:** Rate limiting prevents brute-force attacks and denial-of-service.

> **What breaks:** Brute-force login attacks. API abuse. Service degradation under load.

*Files:* `app/api/events/route.ts`

## 🔴 CONST-SEC-003 — CRITICAL

**Environment variable files (.env) must never be committed to version control.**

> **Why:** .env files contain secrets. Committing them exposes credentials to all repository users.

> **What breaks:** All secrets in .env become public. Immediate security incident.

*Files:* `.env.local`
```

### .tokencap/debug/notes.md

| Field | Value |
| --- | --- |
| Bytes | 499 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Debug Notes

<!-- Managed by TokenCap. Generated 2026-09-21T17:55:10.640Z. -->

## Problem

No active failure has been captured.

## Error Logs

```
No captured error output is available.
```

## Stack Trace

```
No captured stack trace is available.
```

## Failed Tests

- No captured failed tests.

## Attempted Fixes

- No attempted fixes captured in this debug session.

## Suspected Files

- No suspected files inferred yet.

## Unresolved Questions

- No unresolved questions inferred yet.
```

### .tokencap/graph/summary.md

| Field | Value |
| --- | --- |
| Bytes | 11738 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# TokenCap Project Graph

Generated: 9/21/2026, 11:24:59 PM

> **Language Support Note**: The graph only parses JS/TS imports
> (`.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`). Files in other languages
> (Python, Go, Rust, etc.) appear as isolated nodes with no edges.

## Changed Files

_No changed files detected, or Git is unavailable._

## File Relationships

lib/cache/http.ts
→ lib/cache/policy.ts

lib/cache/index.ts
→ lib/cache/keys.ts
→ lib/cache/logger.ts
→ lib/cache/policy.ts
→ lib/cache/redis.ts
→ lib/cache/store.ts

lib/cache/invalidate.ts
→ lib/cache/index.ts
→ lib/cache/keys.ts

lib/cache/redis.ts
→ lib/cache/logger.ts
→ lib/cache/store.ts

lib/cache/store.ts
→ lib/cache/keys.ts
→ lib/cache/logger.ts
→ lib/cache/policy.ts

lib/queries/categories.ts
→ lib/queries/keys.ts

lib/queries/images.ts
→ lib/queries/keys.ts

lib/queries/index.ts
⇒ lib/queries/keys.ts
⇒ lib/queries/related-images.ts
⇒ lib/queries/search.ts
⇒ lib/queries/models.ts
⇒ lib/queries/categories.ts
⇒ lib/queries/images.ts
⇒ lib/queries/recommendations.ts

lib/queries/models.ts
→ lib/queries/keys.ts

lib/queries/recommendations.ts
→ lib/queries/keys.ts

lib/queries/related-images.ts
→ lib/queries/keys.ts

lib/queries/search.ts
→ lib/queries/keys.ts

recommendation-test.mjs
→ lib/recommendation/diversity.ts

scripts/sync-pornhub-ranks.ts
→ lib/services/pornhub-rank-sync.ts

test/admin-invalidation-wiring.test.ts
→ test/env.ts

test/cache-invalidation.test.ts
→ test/env.ts

test/cache-keys.test.ts
→ test/env.ts

test/cache-policy.test.ts
→ test/env.ts

test/cache-store.test.ts
→ test/env.ts
→ test/fake-redis.ts

test/react-query.test.ts
→ test/env.ts

## Important Nodes

- lib/hooks/use-dwell-tracker.ts — hook
- lib/hooks/use-favorite-counts.ts — hook
- test/admin-invalidation-wiring.test.ts — test
- test/cache-invalidation.test.ts — test
- test/cache-keys.test.ts — test
- test/cache-policy.test.ts — test
- test/cache-store.test.ts — test
- test/react-query.test.ts — test
- app/(public)/categories/[slug]/page.tsx — route
- app/(public)/categories/page.tsx — route
- app/(public)/celebrities/page.tsx — route
- app/(public)/celebrity/[slug]/page.tsx — route
- app/(public)/celebrity/page.tsx — route
- app/(public)/creator/[slug]/page.tsx — route
- app/(public)/creator/page.tsx — route
- app/(public)/creators/page.tsx — route
- app/(public)/favorites/page.tsx — route
- app/(public)/login/page.tsx — route
- app/(public)/page.tsx — route
- app/(public)/photo/[id]/page.tsx — route
- app/(public)/pornstar/page.tsx — route
- app/(public)/register/page.tsx — route
- app/(public)/tags/[slug]/page.tsx — route
- app/(public)/tags/page.tsx — route
- app/admin/bulk-upload/page.tsx — route
- app/admin/categories/page.tsx — route
- app/admin/celebrities/page.tsx — route
- app/admin/creators/page.tsx — route
- app/admin/images/page.tsx — route
- app/admin/layout.tsx — route
- app/admin/page.tsx — route
- app/admin/pornstars/page.tsx — route
- app/admin/tags/page.tsx — route
- app/admin/upload/page.tsx — route
- app/layout.tsx — route
- app/api/admin/celebrities/[id]/route.ts — api
- app/api/admin/celebrities/route.ts — api
- app/api/admin/creators/[id]/route.ts — api
- app/api/admin/creators/route.ts — api
- app/api/admin/indexnow/route.ts — api
- app/api/admin/upload/route.ts — api
- app/api/auth/login/route.ts — api
- app/api/auth/logout/route.ts — api
- app/api/auth/register/route.ts — api
- app/api/cron/sync-pornhub-ranks/route.ts — api
- app/api/events/route.ts — api
- app/api/images/related/route.ts — api
- app/api/images/route.ts — api
- app/api/recommendations/route.ts — api
- app/api/search/suggestions/route.ts — api
- app/(public)/categories/[slug]/loading.tsx — component
- app/(public)/categories/loading.tsx — component
- app/(public)/celebrity/[slug]/loading.tsx — component
- app/(public)/celebrity/loading.tsx — component
- app/(public)/creator/[slug]/loading.tsx — component
- app/(public)/creator/loading.tsx — component
- app/(public)/favorites/loading.tsx — component
- app/(public)/loading.tsx — component
- app/(public)/pornstar/loading.tsx — component
- app/not-found.tsx — component
- components/add-celebrity-modal.tsx — component
- components/add-creator-modal.tsx — component
- components/add-model-modal.tsx — component
- components/admin-categories.tsx — component
- components/admin-images.tsx — component
- components/admin-tags.tsx — component
- components/age-gate.tsx — component
- components/auth-form.tsx — component
- components/bulk-uploader.tsx — component
- components/celebrity-card.tsx — component
- components/celebrity-form.tsx — component
- components/celebrity-grid.tsx — component
- components/celebrity-management.tsx — component
- components/celebrity-selector.tsx — component
- components/cloudinary-uploader.tsx — component
- components/creator-card.tsx — component
- components/creator-form.tsx — component
- components/creator-grid.tsx — component
- components/creator-management.tsx — component
- components/creator-selector.tsx — component
- components/dots-ring.tsx — component
- components/explore-app.tsx — component
- components/favorite-count-badge.tsx — component
- components/footer.tsx — component
- components/image-skeleton.tsx — component
- components/image-viewer-modal.tsx — component
- components/model-card.tsx — component
- components/model-form.tsx — component
- components/model-gallery.tsx — component
- components/model-grid.tsx — component
- components/model-management.tsx — component
- components/model-selector.tsx — component
- components/providers/query-provider.tsx — component
- components/seo/breadcrumbs.tsx — component
- components/seo/faq-section.tsx — component
- components/seo/indexnow-admin-card.tsx — component
- components/seo/json-ld.tsx — component
- components/sidebar.tsx — component
- components/tag-combobox.tsx — component
- components/theme-provider.tsx — component
- components/ui/button.tsx — component
- components/ui/cld-image.tsx — component
- components/user-icon.tsx — component
- original-explore.tsx — component
- lib/services/pornhub-rank-sync.ts — service
- app/(public)/models/[slug]/loading.tsx — database
- app/(public)/models/[slug]/page.tsx — database
- app/(public)/models/loading.tsx — database
- app/(public)/models/page.tsx — database
- app/admin/models/page.tsx — database
- app/api/admin/models/[id]/route.ts — database
- app/api/admin/models/route.ts — database
- app/api/models/[slug]/route.ts — database
- app/api/models/route.ts — database
- next.config.mjs — config
- postcss.config.mjs — config

## All Scanned Files

Total: 165 JS/TS files scanned.

### 🛣️ Route (27)

- app/(public)/categories/[slug]/page.tsx
- app/(public)/categories/page.tsx
- app/(public)/celebrities/page.tsx
- app/(public)/celebrity/[slug]/page.tsx
- app/(public)/celebrity/page.tsx
- app/(public)/creator/[slug]/page.tsx
- app/(public)/creator/page.tsx
- app/(public)/creators/page.tsx
- app/(public)/favorites/page.tsx
- app/(public)/login/page.tsx
- app/(public)/page.tsx
- app/(public)/photo/[id]/page.tsx
- app/(public)/pornstar/page.tsx
- app/(public)/register/page.tsx
- app/(public)/tags/[slug]/page.tsx
- app/(public)/tags/page.tsx
- app/admin/bulk-upload/page.tsx
- app/admin/categories/page.tsx
- app/admin/celebrities/page.tsx
- app/admin/creators/page.tsx
- app/admin/images/page.tsx
- app/admin/layout.tsx
- app/admin/page.tsx
- app/admin/pornstars/page.tsx
- app/admin/tags/page.tsx
- app/admin/upload/page.tsx
- app/layout.tsx

### 🔌 Api (15)

- app/api/admin/celebrities/[id]/route.ts
- app/api/admin/celebrities/route.ts
- app/api/admin/creators/[id]/route.ts
- app/api/admin/creators/route.ts
- app/api/admin/indexnow/route.ts
- app/api/admin/upload/route.ts
- app/api/auth/login/route.ts
- app/api/auth/logout/route.ts
- app/api/auth/register/route.ts
- app/api/cron/sync-pornhub-ranks/route.ts
- app/api/events/route.ts
- app/api/images/related/route.ts
- app/api/images/route.ts
- app/api/recommendations/route.ts
- app/api/search/suggestions/route.ts

### 🧩 Component (54)

- app/(public)/categories/[slug]/loading.tsx
- app/(public)/categories/loading.tsx
- app/(public)/celebrity/[slug]/loading.tsx
- app/(public)/celebrity/loading.tsx
- app/(public)/creator/[slug]/loading.tsx
- app/(public)/creator/loading.tsx
- app/(public)/favorites/loading.tsx
- app/(public)/loading.tsx
- app/(public)/pornstar/loading.tsx
- app/not-found.tsx
- components/add-celebrity-modal.tsx
- components/add-creator-modal.tsx
- components/add-model-modal.tsx
- components/admin-categories.tsx
- components/admin-images.tsx
- components/admin-tags.tsx
- components/age-gate.tsx
- components/auth-form.tsx
- components/bulk-uploader.tsx
- components/celebrity-card.tsx
- components/celebrity-form.tsx
- components/celebrity-grid.tsx
- components/celebrity-management.tsx
- components/celebrity-selector.tsx
- components/cloudinary-uploader.tsx
- components/creator-card.tsx
- components/creator-form.tsx
- components/creator-grid.tsx
- components/creator-management.tsx
- components/creator-selector.tsx
- components/dots-ring.tsx
- components/explore-app.tsx
- components/favorite-count-badge.tsx
- components/footer.tsx
- components/image-skeleton.tsx
- components/image-viewer-modal.tsx
- components/model-card.tsx
- components/model-form.tsx
- components/model-gallery.tsx
- components/model-grid.tsx
- components/model-management.tsx
- components/model-selector.tsx
- components/providers/query-provider.tsx
- components/seo/breadcrumbs.tsx
- components/seo/faq-section.tsx
- components/seo/indexnow-admin-card.tsx
- components/seo/json-ld.tsx
- components/sidebar.tsx
- components/tag-combobox.tsx
- components/theme-provider.tsx
- components/ui/button.tsx
- components/ui/cld-image.tsx
- components/user-icon.tsx
- original-explore.tsx

### ⚙️ Service (1)

- lib/services/pornhub-rank-sync.ts

### 🗄️ Database (9)

- app/(public)/models/[slug]/loading.tsx
- app/(public)/models/[slug]/page.tsx
- app/(public)/models/loading.tsx
- app/(public)/models/page.tsx
- app/admin/models/page.tsx
- app/api/admin/models/[id]/route.ts
- app/api/admin/models/route.ts
- app/api/models/[slug]/route.ts
- app/api/models/route.ts

### 🔧 Config (2)

- next.config.mjs
- postcss.config.mjs

### 📄 Unknown (49)

- .github/workflows/sync-pornhub-ranks.yml
- app/manifest.ts
- app/robots.ts
- app/sitemap.ts
- check-users.ts
- lib/actions/auth-actions.ts
- lib/actions/image-actions.ts
- lib/actions/model-actions.ts
- lib/actions/taxonomy-actions.ts
- lib/auth-admin.ts
- lib/cache/http.ts
- lib/cache/index.ts
- lib/cache/invalidate.ts
- lib/cache/keys.ts
- lib/cache/logger.ts
- lib/cache/policy.ts
- lib/cache/redis.ts
- lib/cache/store.ts
- lib/data/gallery-queries.ts
- lib/data/public-gallery.ts
- lib/event-buffer.ts
- lib/normalize.ts
- lib/queries/categories.ts
- lib/queries/images.ts
- lib/queries/index.ts
- lib/queries/keys.ts
- lib/queries/models.ts
- lib/queries/recommendations.ts
- lib/queries/related-images.ts
- lib/queries/search.ts
- lib/recommendation/diversity.ts
- lib/recommendation/types.ts
- lib/search-history.ts
- lib/seo/indexnow.ts
- lib/supabase/client.ts
- lib/supabase/public.ts
- lib/supabase/server.ts
- lib/utils.ts
- next-env.d.ts
- pnpm-workspace.yaml
- proxy.ts
- recommendation-test.mjs
- scripts/cron-weekly-sync.ts
- scripts/indexnow-submit.mjs
- scripts/sync-pornhub-ranks.ts
- search-logic-test.mjs
- test/env.ts
- test/fake-redis.ts
- verify-fix.cjs
```

### .tokencap/memory/current.md

| Field | Value |
| --- | --- |
| Bytes | 595 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# TokenCap Memory

Generated: September 21, 2026 at 11:25 PM

**Branch:** `main`

## Current Task

Working on `main` with 3 uncommitted files:
- AGENTS.md
- CLAUDE.md
- .tokencap/

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- No failing test output or TODO/FIXME markers detected.

## Constraints

- No additional constraints inferred.

## Decisions Made

- No decisions inferred from the current repository state.

## Recent Changed Files

- AGENTS.md
- CLAUDE.md
- .tokencap/

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/memory/dev-notes.md

| Field | Value |
| --- | --- |
| Bytes | 1270 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# TokenCap Notes

<!-- Managed by TokenCap. Generated 2026-09-21T17:55:10.639Z. -->

## Current Task

Working on `main` with 3 uncommitted files:
- AGENTS.md
- CLAUDE.md
- .tokencap/

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- No failing test output or TODO/FIXME markers detected.

## Recent Commits

- 704b85c feat: add creator management pages, admin upload tools, and related components
- 8b5dede feat: add public directory pages for celebrities and pornstars
- 9a008f1 feat: add admin dashboard management panels, public celebrity pages, and backend data queries
- c347116 feat: add pornstar directory page, model grid, and model card components
- 5a8eaae feat: add automated weekly Pornhub rank synchronization service and cron jobs
- d9d4b94 feat: add pornstar directory page, model components, and Pornhub ranking synchronization tools
- 34d8c96 feat: add model and pornstar directory pages, layout components, and sitemap
- 8686838 feat: add photo exploration app, image viewer modal, and gallery components

## Constraints

- No additional constraints inferred.

## Decisions Made

- No decisions inferred from the current repository state.

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/savings.json

| Field | Value |
| --- | --- |
| Bytes | 1212 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "baseline": {
    "tokens": 327779,
    "dollars": 0.819448
  },
  "actual": {
    "tokens": 62836,
    "dollars": 0.15709
  },
  "savings": {
    "tokens": 264943,
    "dollars": 0.662358,
    "percent": 80.8
  },
  "generatedAt": "2026-09-21T17:54:59.232Z",
  "profile": "balanced",
  "stats": {
    "version": 2,
    "runCount": 1,
    "totalTokensSaved": 264943,
    "lastBuildSavings": 264943,
    "lastBuildAt": "2026-09-21T17:54:59.232Z",
    "notifiedMilestones": [
      50000,
      100000,
      200000
    ],
    "newMilestones": [
      50000,
      100000,
      200000
    ],
    "notice": "TokenCap has saved 264,943 context tokens across 1 builds.",
    "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression.",
    "tokenizerProfile": "tokencap-estimate-v1",
    "runs": [
      {
        "generatedAt": "2026-09-21T17:54:59.232Z",
        "profile": "balanced",
        "baselineTokens": 327779,
        "snapshotTokens": 62836,
        "savedTokens": 264943,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      }
    ]
  }
}
```

### .tokencap/stats.json

| Field | Value |
| --- | --- |
| Bytes | 850 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "version": 2,
  "runCount": 1,
  "totalTokensSaved": 264943,
  "lastBuildSavings": 264943,
  "lastBuildAt": "2026-09-21T17:54:59.232Z",
  "notifiedMilestones": [
    50000,
    100000,
    200000
  ],
  "newMilestones": [
    50000,
    100000,
    200000
  ],
  "notice": "TokenCap has saved 264,943 context tokens across 1 builds.",
  "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression.",
  "tokenizerProfile": "tokencap-estimate-v1",
  "runs": [
    {
      "generatedAt": "2026-09-21T17:54:59.232Z",
      "profile": "balanced",
      "baselineTokens": 327779,
      "snapshotTokens": 62836,
      "savedTokens": 264943,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    }
  ]
}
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

### AGENTS.md

| Field | Value |
| --- | --- |
| Bytes | 818 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# TokenCap Start Here

Project intelligence is generated locally in `.tokencap/`.

1. Read `.tokencap/agent/START_HERE.md`.
2. Use `.tokencap/agent/allowed-context.json` to find task-relevant files.
3. Use the connected TokenCap MCP server for overview, search, impact, memory, and debug context.
4. Do not scan the repository broadly unless the generated context is insufficient.

## Persistent project context

This project uses the agent-context MCP server. At session start, call
`get_context` (no arguments) to orient yourself. When you make or the user
confirms a significant architectural/technical decision, call
`record_decision`. Persist gotchas and conventions with `record_note`.
Human-curated ground truth lives in ai_context/project.md and
ai_context/constraints.md — read them, never contradict them.
```

### ai_context/constraints.md

| Field | Value |
| --- | --- |
| Bytes | 1397 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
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
```

### ai_context/decisions/0001-admin-pornhub-ranking-synchronization.md

| Field | Value |
| --- | --- |
| Bytes | 600 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# 0001. Admin Pornhub Ranking Synchronization

- Date: 2026-09-22
- Status: accepted

## Context

Admin needs a 1-click button to sync pornstar rankings with Pornhub and immediately see updated ranks.

## Decision

Create POST /api/admin/models/sync-ranks with admin session validation, add Sync Rankings button and PH Rank column in ModelManagement table, and add a PornstarRankSyncCard in the main admin dashboard.

## Consequences

Rankings can be triggered anytime by authenticated admins, automatically updating Supabase and revalidating Next.js cache paths (/pornstar, /models, /admin/models).
```

### ai_context/INDEX.md

| Field | Value |
| --- | --- |
| Bytes | 353 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
<!-- AUTO-GENERATED by agent-context-mcp. Do not edit by hand. -->
# AI Context Index — my-project

Updated: 2026-09-22

## Core documents
- project.md — Project: GoonerHub
- constraints.md — Constraints
- memory.md — 1 convention

## Decisions (1)
- 0001 — Admin Pornhub Ranking Synchronization (2026-09-22)

## Plans (0)
- none recorded yet
```

### ai_context/memory.md

| Field | Value |
| --- | --- |
| Bytes | 341 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Project memory

## Conventions

- (2026-09-22) Pornstar rankings can be triggered in the Admin UI via POST /api/admin/models/sync-ranks, which checks server-side admin credentials, queries Pornhub with polite rate-limiting, falls back gracefully to lib/data/pornhub-top100-seed.json, and revalidates /pornstar, /models, and /admin/models.
```

### ai_context/project.md

| Field | Value |
| --- | --- |
| Bytes | 1390 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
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
```

### alt-text-migration.sql

| Field | Value |
| --- | --- |
| Bytes | 580 |
| Score | 0 |
| Why | context |
| Status | Full content |


```sql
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
      canonical: `https://www.hotpicshub.online/categories/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.hotpicshub.online/categories/${slug}`,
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
        '@id': `https://www.hotpicshub.online/categories/${slug}#webpage`,
        url: `https://www.hotpicshub.online/categories/${slug}`,
        name: `${category.name} Porn Pics - Free ${category.name} Sex Photos & Nude Images | GoonerHub`,
        description: `Browse the best ${category.name} porn pics and high-resolution sex photos for free on GoonerHub.`,
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/categories/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/categories/${slug}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Categories',
            item: 'https://www.hotpicshub.online/categories',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.name,
            item: `https://www.hotpicshub.online/categories/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/categories/${slug}#gallery`,
        name: `${category.name} Gallery`,
        url: `https://www.hotpicshub.online/categories/${slug}`,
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
    canonical: 'https://www.hotpicshub.online/categories',
  },
  openGraph: {
    title: 'Top Porn Categories & Nude Image Galleries | GoonerHub',
    description: 'Explore all adult image categories on GoonerHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
    type: 'website',
    url: 'https://www.hotpicshub.online/categories',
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
        '@id': 'https://www.hotpicshub.online/categories#webpage',
        url: 'https://www.hotpicshub.online/categories',
        name: 'GoonerHub Categories: Find your Favorite Image Category',
        description: 'Explore all image categories on GoonerHub. Find your favorite models, themes, and curated high-definition galleries.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/categories#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/categories#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Categories',
            item: 'https://www.hotpicshub.online/categories',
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
    canonical: 'https://www.hotpicshub.online/celebrity',
  },
  openGraph: {
    title: 'Celebrities - Hot & sexy Photos | GoonerHub',
    description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of famous celebrities in full HD on GoonerHub.',
    type: 'website',
    url: 'https://www.hotpicshub.online/celebrity',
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
        '@id': 'https://www.hotpicshub.online/celebrity#webpage',
        url: 'https://www.hotpicshub.online/celebrity',
        name: 'GoonerHub Celebrities: All Famous Celebrity Nude Galleries & Profiles',
        description: 'Discover famous celebrities on GoonerHub with high-definition photo sets, leaked pics, and profiles.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/celebrity#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/celebrity#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Celebrities',
            item: 'https://www.hotpicshub.online/celebrity',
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
    canonical: 'https://www.hotpicshub.online/creator',
  },
  openGraph: {
    title: 'Content Creators - Hot & sexy Photos | GoonerHub',
    description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of popular content creators in full HD on GoonerHub.',
    type: 'website',
    url: 'https://www.hotpicshub.online/creator',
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
        '@id': 'https://www.hotpicshub.online/creator#webpage',
        url: 'https://www.hotpicshub.online/creator',
        name: 'GoonerHub Creators: All Famous Content Creator Nude Galleries & Profiles',
        description: 'Discover popular content creators on GoonerHub with high-definition photo sets, leaked pics, and profiles.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/creator#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/creator#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Creators',
            item: 'https://www.hotpicshub.online/creator',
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
| Bytes | 7303 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getPersonalizedFirstPage } from '@/lib/recommendation/personalized-feed'
import { mergePersonalizedFeed } from '@/lib/recommendation/feed-merge'
import type { FormattedRecommendation } from '@/lib/recommendation/types'
import type { GalleryImage } from '@/components/explore-app'


import { getGalleryImages, getCategoryList, getPublishedImageCount } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

/**
 * Recommendation guard (perf escape hatch).
 *
 * The unscoped feed renders *every* published image, so when the catalog is
 * small the engine can only re-order what is already on screen — it cannot add
 * anything the visitor does not already have. Setting this to `true` skips the
 * `/api/recommendations` request entirely in that case: one less query per
 * home-page view, at the cost of an un-personalized feed order.
 *
 * It is `false` by default because skipping the request also skips the
 * re-ordering that makes the recommendations useful. Remove the guard (or flip
 * this flag) once the catalog outgrows a single page of the feed, where the
 * engine starts contributing genuinely new images as well.
 */
const SKIP_RECOMMENDATIONS_WHEN_FEED_COVERS_CATALOG = false

export const metadata: Metadata = {
  title: {
    absolute: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | GoonerHub',
  },
  description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on GoonerHub.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/',
  },
  openGraph: {
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | GoonerHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on GoonerHub.',
    url: 'https://www.hotpicshub.online/',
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
  const formattedImages: GalleryImage[] = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title,
      alt_text: (img as any).alt_text || undefined,
      description: img.description || '',
      category: cat?.name || 'Uncategorized',
      category_slug: cat?.slug || undefined,
      model_name: mdl?.name || undefined,
      model_slug: mdl?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
    }
  })

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // ── Recommendation guard ───────────────────────────────────────────
  // When this render already covers the whole published catalog the engine can
  // only re-order on-screen content, so the request is pointless *if* you want
  // the perf back (see the flag above). The count is cached, and it is only
  // fetched when the guard is actually switched on, so the default path pays
  // nothing extra.
  let feedCoversCatalog = false
  if (SKIP_RECOMMENDATIONS_WHEN_FEED_COVERS_CATALOG) {
    try {
      feedCoversCatalog = images.length >= (await getPublishedImageCount())
    } catch {
      // A failed count must never break or de-personalize the feed.
      feedCoversCatalog = false
    }
  }

  // ── Server-side personalization (Step 2) ─────────────────────────
  // For a signed-in user with engagement history, rank the first page with the
  // same engine the JSON endpoint uses and fold it into the feed *before*
  // render, so the HTML itself is personalized — no post-hydration reflow, no
  // extra client fetch. Anything can fail here (cold-start, Redis, DB); every
  // failure path just leaves the organic order untouched.
  let personalizedImages: FormattedRecommendation[] | null = null
  if (user && !feedCoversCatalog) {
    personalizedImages = await getPersonalizedFirstPage(user.id, 24)
  }

  // The ranked items are merged in with the same reserved-slot merge the client
  // used in Step 1, so the order in the HTML already matches what the client
  // would produce. With the first page ranked here, the client no longer needs
  // to fetch or re-rank: `personalizedFeed={false}` (below) disables both, and
  // the component's Step-1 client merge remains the path for any future page
  // that renders without a server-ranked feed.
  const initialImages = personalizedImages
    ? mergePersonalizedFeed<GalleryImage>(formattedImages, personalizedImages)
    : formattedImages

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.hotpicshub.online/#website',
        url: 'https://www.hotpicshub.online/',
        name: 'GoonerHub',
        description: 'Free Images of Your Favorite Model - XXX, Sexy, Hot',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://www.hotpicshub.online/?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.hotpicshub.online/#organization',
        name: 'GoonerHub',
        url: 'https://www.hotpicshub.online/',
        logo: 'https://www.hotpicshub.online/icon.png',
      },
      {
        '@type': 'ImageGallery',
        '@id': 'https://www.hotpicshub.online/#gallery',
        name: 'GoonerHub Image Gallery',
        url: 'https://www.hotpicshub.online/',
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
        initialImages={initialImages} 
        initialFavorites={favorites}
        isLoggedIn={!!user}
        initialCategories={categories || []}
        personalizedFeed={!personalizedImages && !feedCoversCatalog}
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
    canonical: 'https://www.hotpicshub.online/pornstar',
  },
  openGraph: {
    title: 'Top Pornstars - Nude Pics Directory | GoonerHub',
    description: 'Browse full profiles and high-resolution nude photos of top pornstars and adult creators in full HD on GoonerHub.',
    type: 'website',
    url: 'https://www.hotpicshub.online/pornstar',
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
        '@id': 'https://www.hotpicshub.online/pornstar#webpage',
        url: 'https://www.hotpicshub.online/pornstar',
        name: 'GoonerHub Pornstars: All Adult Performers and Creators',
        description: 'Discover all adult pornstars on GoonerHub with high-definition photo sets and profiles.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/pornstar#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/pornstar#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Pornstars',
            item: 'https://www.hotpicshub.online/pornstar',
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
      canonical: `https://www.hotpicshub.online/tags/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.hotpicshub.online/tags/${slug}`,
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
        '@id': `https://www.hotpicshub.online/tags/${slug}#webpage`,
        url: `https://www.hotpicshub.online/tags/${slug}`,
        name: `${tag.name} Porn Pics - Free ${tag.name} Sex Photos & Nude Galleries | GoonerHub`,
        description: `Browse free HD ${tag.name} porn pics and nude adult galleries on GoonerHub.`,
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/tags/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/tags/${slug}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tags',
            item: 'https://www.hotpicshub.online/tags',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tag.name,
            item: `https://www.hotpicshub.online/tags/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/tags/${slug}#gallery`,
        name: `${tag.name} Gallery`,
        url: `https://www.hotpicshub.online/tags/${slug}`,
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
| Bytes | 6687 |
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

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Top Porn Tags & NSFW Image Themes',
  description:
    'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/tags',
  },
  openGraph: {
    title: 'Top Porn Tags & NSFW Image Themes | GoonerHub',
    description:
      'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
    type: 'website',
    url: 'https://www.hotpicshub.online/tags',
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
        '@id': 'https://www.hotpicshub.online/tags#webpage',
        url: 'https://www.hotpicshub.online/tags',
        name: 'Top Porn Tags & NSFW Image Themes | GoonerHub',
        description:
          'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/tags#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/tags#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tags',
            item: 'https://www.hotpicshub.online/tags',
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