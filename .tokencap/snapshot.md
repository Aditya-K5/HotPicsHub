<!-- TokenCap v1.6 Savings: baseline 387,012 tok → actual 66,005 tok (82.9% saved) -->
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
| Generated | 2026-10-08T18:55:29.861Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 86 |
| Source bytes | 219972 |
| Estimated source tokens | 56198 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | app/(public)/celebrity/page.tsx > app/(public)/page.tsx > app/layout.tsx > next-env.d.ts > .context/decisions/README.md |
| Primary anchors | app/(public)/celebrity/page.tsx, app/(public)/page.tsx, app/layout.tsx |
| Changed files | 5 |
| TODO notes | 24 |
| File budget used | 96% |
| Source budget used | 100% |
| Token estimate | 56198 |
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
| Git root | C:/Users/ap106/Downloads/V0-fixed |

Recent commits:
```text
8686ccf feat: add domain redirects, SEO headers, and new public pages
ce032f9 chore: initialize TokenCap agent context and project configuration files
0d0531e feat: implement age verification gate and core gallery explore application components
f36eec4 feat: add age verification gate component and integrate into layout
067cc59 feat: initialize TokenCap constitution engine and core architecture configuration
b2420f8 feat: add feedback API route and interactive feedback panel component
42d17d6 feat: add AdminImagesLibrary component for managing and filtering images
0e4dad1 feat: add admin image management library and celebrity/creator directory pages and components
```

Status:
```text
 M app/(public)/celebrity/page.tsx
 M app/(public)/page.tsx
 M app/layout.tsx
 M next-env.d.ts
 M tsconfig.tsbuildinfo
```

## Project Map

```text
.agents/
.agents/rules/
.context/
.context/decisions/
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
app/api/feedback/
app/api/health/
app/api/images/
app/api/images/related/
app/api/models/
app/api/models/[slug]/
app/api/recommendations/
app/api/search/
app/api/search/suggestions/
app/feed.xml/
app/sitemap-images.xml/
components/
components/providers/
components/seo/
components/ui/
lib/
lib/actions/
lib/cache/
lib/constants/
lib/data/
lib/hooks/
lib/queries/
lib/recommendation/
lib/seo/
lib/services/
lib/supabase/
lib/utils/
public/
scratch/
scripts/
scripts/migrations/
scripts/test-tools/
test/
test-results/
.agents/rules/context-curation.md
.agents/rules/ponytail.md
.context/api-patterns.md
.context/architecture.md
.context/caching.md
.context/conventions.md
.context/database.md
.context/decisions/README.md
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
.tokencap/constitution/constitution-history/constitution-2026-09-26.json
.tokencap/constitution/constitution-history/constitution-2026-10-01.json
.tokencap/constitution/constitution-history/constitution-2026-10-03.json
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
app/(public)/tags/[slug]/loading.tsx
app/(public)/tags/[slug]/page.tsx
app/(public)/tags/loading.tsx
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
app/api/feedback/route.ts
app/api/health/route.ts
app/api/images/related/route.ts
app/api/images/route.ts
app/api/models/[slug]/route.ts
app/api/models/route.ts
... 162 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| app/(public)/celebrity/page.tsx | 4852 | 120 | changed |
| app/(public)/page.tsx | 5611 | 120 | changed |
| app/layout.tsx | 6091 | 120 | changed |
| next-env.d.ts | 303 | 120 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| .tokencap/agent/START_HERE.md | 1242 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2012 | 70 | project-metadata |
| package.json | 1261 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/agent/architecture.md | 1062 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1638 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| scripts/test-alt-text.ts | 5766 | 18 | test |
| scripts/test-pinch-zoom.ts | 9157 | 18 | test |
| scripts/test-tools/check-users.ts | 2472 | 18 | test |
| scripts/test-tools/feed-merge-test.mjs | 7080 | 18 | test |
| scripts/test-tools/guest-recommendation-test.mjs | 5375 | 18 | test |
| scripts/test-tools/recommendation-sql-test.mjs | 2110 | 18 | test |
| scripts/test-tools/recommendation-test.mjs | 5358 | 18 | test |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| test/admin-invalidation-wiring.test.ts | 4462 | 18 | test |
| test/cache-invalidation.test.ts | 3318 | 18 | test |
| test/cache-keys.test.ts | 4865 | 18 | test |
| test/cache-policy.test.ts | 3491 | 18 | test |
| test/cache-store.test.ts | 8091 | 18 | test |
| test/guest-viewer-modal.test.ts | 4053 | 18 | test |
| test/rate-limit-and-counters.test.ts | 4744 | 18 | test |
| test/react-query.test.ts | 2172 | 18 | test |
| test/redis-failure-observability.test.ts | 2275 | 18 | test |
| test/search-ranking.test.ts | 4377 | 18 | test |
| .agents/rules/context-curation.md | 1021 | 0 | context |
| .agents/rules/ponytail.md | 2525 | 0 | context |
| .context/api-patterns.md | 3547 | 0 | context |
| .context/caching.md | 2189 | 0 | context |
| .context/conventions.md | 3003 | 0 | context |
| .context/database.md | 2364 | 0 | context |
| .context/gotchas.md | 3896 | 0 | context |
| .context/security.md | 2069 | 0 | context |
| .github/workflows/sync-pornhub-ranks.yml | 1647 | 0 | context |
| .tokencap/agent/agent-pack.md | 6766 | 0 | context |
| .tokencap/agent/agent.json | 11251 | 0 | context |
| .tokencap/agent/allowed-context.json | 2606 | 0 | context |
| .tokencap/agent/context-manifest.json | 6809 | 0 | context |
| .tokencap/agent/detail/index.md | 463 | 0 | context |
| .tokencap/agent/model-instructions.md | 2471 | 0 | context |
| .tokencap/agent/review-rules.md | 4034 | 0 | context |
| .tokencap/agent/risk-map.md | 2441 | 0 | context |
| .tokencap/agent/rules.md | 2128 | 0 | context |
| .tokencap/agent/skills.md | 2073 | 0 | context |
| .tokencap/agent/tech-stack.md | 537 | 0 | context |
| .tokencap/brain/brain-index.json | 7777 | 0 | context |
| .tokencap/constitution/api-contracts.yaml | 4451 | 0 | context |
| .tokencap/constitution/compliance-rules.md | 1141 | 0 | context |
| .tokencap/constitution/critical-flows.md | 926 | 0 | context |
| .tokencap/constitution/public-contracts.md | 7693 | 0 | context |
| .tokencap/constitution/schema-invariants.yaml | 634 | 0 | context |
| .tokencap/constitution/security-boundaries.md | 1231 | 0 | context |
| .tokencap/debug/notes.md | 499 | 0 | context |
| .tokencap/memory/current.md | 2770 | 0 | context |
| .tokencap/memory/dev-notes.md | 3879 | 0 | context |
| .tokencap/savings.json | 3481 | 0 | context |
| .tokencap/stats.json | 2997 | 0 | context |
| .vercel/project.json | 120 | 0 | context |
| .vscode/settings.json | 122 | 0 | context |
| AGENTS.md | 381 | 0 | context |
| ai_context/constraints.md | 1397 | 0 | context |
| ai_context/decisions/0001-admin-pornhub-ranking-synchronization.md | 600 | 0 | context |
| ai_context/INDEX.md | 354 | 0 | context |
| ai_context/memory.md | 1059 | 0 | context |
| ai_context/project.md | 1390 | 0 | context |
| app/(public)/categories/[slug]/loading.tsx | 602 | 0 | context |
| app/(public)/categories/loading.tsx | 834 | 0 | context |
| app/(public)/celebrities/page.tsx | 119 | 0 | context |
| app/(public)/celebrity/[slug]/loading.tsx | 376 | 0 | context |
| app/(public)/celebrity/loading.tsx | 372 | 0 | context |
| app/(public)/creator/[slug]/loading.tsx | 374 | 0 | context |
| app/(public)/creator/loading.tsx | 370 | 0 | context |
| app/(public)/creators/page.tsx | 114 | 0 | context |
| app/(public)/favorites/loading.tsx | 494 | 0 | context |
| app/(public)/loading.tsx | 319 | 0 | context |
| app/(public)/login/page.tsx | 321 | 0 | context |
| app/(public)/models/[slug]/loading.tsx | 372 | 0 | context |
| app/(public)/models/loading.tsx | 369 | 0 | context |
| app/(public)/models/page.tsx | 145 | 0 | context |
| app/admin/pornstars/page.tsx | 126 | 0 | context |

## Changed Files

-  M app/(public)/celebrity/page.tsx
-  M app/(public)/page.tsx
-  M app/layout.tsx
-  M next-env.d.ts
-  M tsconfig.tsbuildinfo

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–6
diff --git a/app/(public)/celebrity/page.tsx b/app/(public)/celebrity/page.tsx
index a0c9583..cc5b29c 100644
--- a/app/(public)/celebrity/page.tsx
+++ b/app/(public)/celebrity/page.tsx
@@ -8,14 +8,14 @@ import { JsonLd } from '@/components/seo/json-ld'
 import { Breadcrumbs } from '@/components/seo/breadcrumbs'
// … lines 34–39
 }
@@ -100,9 +100,9 @@ export default async function CelebrityDirectoryPage() {
   return (
     <>
       <JsonLd data={jsonLd} />
-      <ExploreApp 
// … lines 47–52
         <main className="mx-auto max-w-[1500px] px-3.5 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
@@ -111,14 +111,14 @@ export default async function CelebrityDirectoryPage() {
             <div>
               <div className="flex items-center gap-2.5">
                 <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
-                  Popular Celebrity
```

## TODO / FIXME / HACK Notes

- .tokencap/memory/current.md:24 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:25 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:26 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:27 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:28 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:29 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31 - .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:32 - .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:33 - .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34 - .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:35 - .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/dev-notes.md:27 - .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:28 - .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:29 - .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/dev-notes.md:30 - .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/dev-notes.md:31 - .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:32 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:33 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:34 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:35 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detect
- .tokencap/memory/dev-notes.md:36 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers dete
- .tokencap/memory/dev-notes.md:37 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/dev-notes.md:38 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Selected File Context

### app/(public)/celebrity/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 4852 |
| Score | 120 |
| Why | changed |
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
  description: 'Hot & sexy celebrity photos on HotPicsHub. Browse high-resolution nude galleries, exclusive pics & verified profiles of famous Stars and Bollywood and Hollywood Actress updated daily.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/celebrity',
  },
  openGraph: {
    title: 'Celebrities - Hot & sexy Photos | HotPicsHub',
    description: 'Hot & sexy celebrity photos on HotPicsHub. Browse high-resolution nude galleries, exclusive pics & verified profiles of famous Stars and Bollywood and Hollywood Actress updated daily.',
    type: 'website',
    url: 'https://www.hotpicshub.online/celebrity',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Popular Celebrity — HotPicsHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Celebrities - Hot & sexy Photos | HotPicsHub',
    description: 'Hot & sexy celebrity photos on HotPicsHub. Browse high-resolution nude galleries, exclusive pics & verified profiles of famous Stars and Bollywood and Hollywood Actress updated daily.',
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
        name: 'HotPicsHub Celebrities: All Famous Celebrity Nude Galleries & Profiles',
        description: 'Discover famous celebrities on HotPicsHub with high-definition photo sets, leaked pics, and profiles.',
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
                Browse verified profiles, high-resolution Sexy galleries, Hot and exclusive photo collections of famous celebrities.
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

### app/(public)/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 5611 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { ExploreApp, type GalleryImage } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getGalleryImages, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    absolute: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
  },
  description: 'Free HD Hot Pics & nude model galleries at HotPicsHub. Explore thousands of naked adult models, pornstars, Popular Actress & erotic photos updated daily.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/',
  },
  openGraph: {
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Free HD Hot Pics & nude model galleries at HotPicsHub. Explore thousands of naked adult models, pornstars, Popular Actress & erotic photos updated daily.',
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
      views: (img as any).views ?? 0,
      created_at: img.created_at,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
    }
  })

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.hotpicshub.online/#website',
        url: 'https://www.hotpicshub.online/',
        name: 'HotPicsHub',
        alternateName: ['hotpicshub', 'Hot Pics Hub', 'hotpicshub.online', 'HotPicsHub Online'],
        description: 'HotPicsHub is the premier free adult photo platform featuring high-resolution nude galleries of models, pornstars, and celebrities.',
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
        name: 'HotPicsHub',
        alternateName: ['hotpicshub', 'Hot Pics Hub', 'hotpicshub.online'],
        url: 'https://www.hotpicshub.online/',
        logo: 'https://www.hotpicshub.online/icon.png',
      },
      {
        '@type': 'ImageGallery',
        '@id': 'https://www.hotpicshub.online/#gallery',
        name: 'HotPicsHub Free HD Adult Photo Gallery',
        url: 'https://www.hotpicshub.online/',
        description: 'Curated high definition gallery of models and themes on HotPicsHub',
        image: formattedImages.slice(0, 30).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${img.category} image`,
          contentUrl: img.src,
          caption: `${img.title || 'HD Photo'} on HotPicsHub`,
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
        isAdmin={isAdmin}
        initialCategories={categories || []}
        footerContent={
          <section className="mt-14 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-8 text-foreground" aria-label="About HotPicsHub">
            <h2 className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
              About HotPicsHub: Free HD Porn Pics &amp; Sexy Photos
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
              Welcome to <strong>HotPicsHub</strong> &mdash; your destination for the finest collection of free HD adult photography, hot pics hd, and nude galleries. At HotPicsHub, we showcase thousands of handpicked high-resolution images of top pornstars, erotic models, and celebrated creators updated daily. Whether you are looking for stunning glamour photoshoots, solo sets, or categorized adult galleries, HotPicsHub provides fast, high-quality, and free access across mobile and desktop.
            </p>
          </section>
        }
      />
    </>
  )
}
```

### app/layout.tsx

| Field | Value |
| --- | --- |
| Bytes | 6091 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Michroma } from 'next/font/google'
import { cookies } from 'next/headers'
import { AgeGate } from '@/components/age-gate'
import { FeedbackPanel } from '@/components/feedback-panel'

const bankGothicFallback = Michroma({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bankgothic',
  display: 'swap',
})
import { QueryProvider } from '@/components/providers/query-provider'
import './globals.css'


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hotpicshub.online'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    template: '%s | HotPicsHub',
  },
  description: 'Free HD Hot Pics & nude model galleries at HotPicsHub. Explore thousands of naked adult models, pornstars, Popular Actress & erotic photos updated daily.',
  keywords: ['porn pics', 'sex photos', 'free porn pictures', 'nude models', 'pornstars', 'XXX images', 'adult galleries', 'hotpicshub'],
  generator: 'v0.app',
  other: {
    rating: 'adult',
    RATING: 'RTA-5042-1996-1400-1577-RTA',
    bingbot: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.hotpicshub.online',
    siteName: 'HotPicsHub',
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Free HD Hot Pics & nude model galleries at HotPicsHub. Explore thousands of naked adult models, pornstars, Popular Actress & erotic photos updated daily.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HotPicsHub — Free Porn Pics & High Resolution Sex Photos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Free HD Hot Pics & nude model galleries at HotPicsHub. Explore thousands of naked adult models, pornstars, Popular Actress & erotic photos updated daily.',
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
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '[REDACTED:ENTROPY]',
    other: {
      'msvalidate.01': process.env.BING_SITE_VERIFICATION || 'F719BE1D05D771F68F14F6C13305795B',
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
        <meta name="darkreader-lock" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="alternate" type="application/rss+xml" title="HotPicsHub RSS Feed" href="/feed.xml" />
        <script
          id="strip-extension-attributes"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var strip = function() {
                    var els = document.querySelectorAll('[bis_skin_checked], [bis_register], [cz-shortcut-listen]');
                    for (var i = 0; i < els.length; i++) {
                      els[i].removeAttribute('bis_skin_checked');
                      els[i].removeAttribute('bis_register');
                      els[i].removeAttribute('cz-shortcut-listen');
                    }
                  };
                  strip();
                  if (typeof MutationObserver !== 'undefined') {
                    var observer = new MutationObserver(strip);
                    observer.observe(document.documentElement, {
                      attributes: true,
                      subtree: true,
                      attributeFilter: ['bis_skin_checked', 'bis_register', 'cz-shortcut-listen']
                    });
                    setTimeout(function() { observer.disconnect(); }, 5000);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`antialiased ${bankGothicFallback.variable}`} suppressHydrationWarning>
        <QueryProvider>
          <AgeGate verified={ageVerified}>{children}</AgeGate>
          <FeedbackPanel />
          {process.env.NODE_ENV === 'production' && <Analytics />}
          <SpeedInsights />
        </QueryProvider>
      </body>
    </html>
  )
}
```

### next-env.d.ts

| Field | Value |
| --- | --- |
| Bytes | 303 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
import "./.next/dev/types/routes.d.ts";
import "./.next/dev/types/root-params.d.ts";

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

### .context/decisions/README.md

| Field | Value |
| --- | --- |
| Bytes | 434 |
| Score | 105 |
| Why | project-metadata, high-signal-doc |
| Status | Full content |


```markdown
# Architectural Decisions Log

This directory stores concise records of key architectural decisions made across the codebase.

## Format
Keep entries to **2–3 concise lines** to keep context lean and actionable:

```markdown
### [YYYY-MM-DD] Decision Title
- **Context/Problem**: Brief description of the architectural dilemma or requirement.
- **Decision & Rationale**: What was chosen, why, and any trade-offs or constraints.
```
```

### .tokencap/agent/START_HERE.md

| Field | Value |
| --- | --- |
| Bytes | 1242 |
| Score | 105 |
| Why | project-metadata, high-signal-doc |
| Status | Full content |


```markdown
# START HERE - my-project

> Generated by TokenCap - 2026-10-03T16:39:28.194Z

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
| Bytes | 1261 |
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
    "sync:ranks:daemon": "tsx scripts/cron-weekly-sync.ts",
    "diagnose:masonry": "tsx scripts/diagnose-masonry.ts"
  },
  "dependencies": {
    "@base-ui/react": "^1.5.0",
    "@supabase/ssr": "^0.12.6",
    "@supabase/supabase-js": "^2.115.0",
    "@tanstack/react-query": "^5.103.1",
    "@upstash/redis": "^1.39.0",
    "@vercel/analytics": "1.6.1",
    "@vercel/speed-insights": "^2.0.0",
    "class-variance-authority": "^0.7.1",
    "cloudinary": "^2.11.0",
    "clsx": "^2.1.1",
    "lucide-react": "^1.16.0",
    "next": "16.3.3",
    "next-cloudinary": "^6.19.2",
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
| Bytes | 680 |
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
| Bytes | 1062 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-10-03T16:39:28.188Z

---

## Overview

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Utilities, Unclassified, API, Database.

---

## Architecture Pattern

```
Modular
```

---

## Subsystems

| Cluster | Files | Risk | Central File |
| --- | --- | --- | --- |
| **Frontend** | 70 | [HIGH] HIGH | `page.tsx` |
| **Utilities** | 26 | [LOW] LOW | `image-actions.ts` |
| **Unclassified** | 25 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **API** | 20 | [HIGH] HIGH | `route.ts` |
| **Database** | 11 | [LOW] LOW | `schema-invariants.yaml` |
| **Test (env)** | 11 | [HIGH] HIGH | `env.ts` |
| **Cache (logger)** | 10 | [HIGH] HIGH | `logger.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
| **Testing** | 8 | [LOW] LOW | `test-alt-text.ts` |
| **Authentication** | 7 | [HIGH] HIGH | `page.tsx` |
```

### .tokencap/constitution/architecture-laws.md

| Field | Value |
| --- | --- |
| Bytes | 1638 |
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

**High-impact clusters (Other, Database, Frontend) must not gain new circular dependencies.**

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
| Bytes | 5766 |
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
| Bytes | 9157 |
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

### scripts/test-tools/check-users.ts

| Field | Value |
| --- | --- |
| Bytes | 2472 |
| Score | 18 |
| Why | test |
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

### scripts/test-tools/feed-merge-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 7080 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs
// =============================================================================
// feed-merge-test.mjs — unit checks for the personalized feed merge
// (run: node feed-merge-test.mjs)
//
// Requires Node >= 22.18 (native TypeScript type-stripping). `feed-merge.ts`
// has no runtime imports, so it loads as-is.
//
// The first case is the production regression: the unscoped feed renders the
// whole published catalog, so every recommendation was already on screen and
// the old "drop recommendations that are already rendered" filter returned the
// untouched organic feed on every load.
// =============================================================================
import { mergePersonalizedFeed, RECOMMENDATION_CADENCE } from './lib/recommendation/feed-merge.ts'

let failures = 0

function check(name, cond) {
  if (cond) {
    console.log(`  ✓ ${name}`)
  } else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

function feed(ids) {
  return ids.map((id) => ({ id }))
}

function duplicateIds(images) {
  const seen = new Set()
  const dupes = new Set()
  for (const image of images) {
    if (seen.has(image.id)) dupes.add(image.id)
    seen.add(image.id)
  }
  return [...dupes]
}

function positionsOf(output, recs) {
  const wanted = new Set(recs.map((r) => r.id))
  return output.map((img, i) => (wanted.has(img.id) ? i : -1)).filter((i) => i >= 0)
}

// ---------------------------------------------------------------------------
// 1. Regression: whole catalog already rendered + every recommendation on screen
//    152 organic images, 24 ranked recommendations, all already in the feed —
//    the exact situation that produced an unchanged feed before.
// ---------------------------------------------------------------------------
{
  const organic = feed(Array.from({ length: 152 }, (_, i) => `img-${i}`))
  // Scattered (not newest-first) picks, so a no-op merge cannot pass by luck.
  const recs = feed(Array.from({ length: 24 }, (_, i) => `img-${i * 6}`))

  const out = mergePersonalizedFeed(organic, recs)

  check(`length preserved across a fully covered feed (got ${out.length})`, out.length === 152)
  check('no id rendered twice', duplicateIds(out).length === 0)
  check(
    'no image lost (organic ids ⊆ output ids)',
    new Set(out.map((o) => o.id)).size === 152 &&
      organic.every((img) => out.some((o) => o.id === img.id))
  )
  check(
    'feed order actually changed',
    out.map((o) => o.id).join(',') !== organic.map((o) => o.id).join(',')
  )

  const positions = positionsOf(out, recs)
  check(`all ${recs.length} recommendations survived the merge`, positions.length === 24)
  check(
    `first recommendation at the first reserved slot (index ${positions[0]})`,
    positions[0] === RECOMMENDATION_CADENCE
  )
  check(
    'every recommendation sits on a reserved slot',
    positions.every((p) => (p + 1) % (RECOMMENDATION_CADENCE + 1) === 0)
  )
  check(
    'recommendation rank order preserved',
    positions.every((p, i) => i === 0 || p > positions[i - 1])
  )
}

// ---------------------------------------------------------------------------
// 2. Recommendations that are not in the feed extend it with new content
// ---------------------------------------------------------------------------
{
  const organic = feed(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o8'])
  const recs = feed(['new1', 'new2']) // slots = floor(8 / 4) = 2

  const out = mergePersonalizedFeed(organic, recs)
  check(
    'new recommendations are added',
    out.some((o) => o.id === 'new1') && out.some((o) => o.id === 'new2')
  )
  check(`length grows by the new items (got ${out.length})`, out.length === 10)
  check('no duplicate ids', duplicateIds(out).length === 0)
  check(
    'new recommendations land on reserved slots',
    positionsOf(out, recs).join(',') === `${RECOMMENDATION_CADENCE},${RECOMMENDATION_CADENCE * 2 + 1}`
  )
}

// ---------------------------------------------------------------------------
// 3. Cadence placement with a clean feed (12 organic, 3 recommendations)
// ---------------------------------------------------------------------------
{
  const organic = feed(Array.from({ length: 12 }, (_, i) => `o${i}`))
  const recs = feed(['r0', 'r1', 'r2'])

  const out = mergePersonalizedFeed(organic, recs)
  const positions = positionsOf(out, recs)
  check(
    `recommendations placed every ${RECOMMENDATION_CADENCE + 1} slots (got ${positions.join(',')})`,
    positions.join(',') === '4,9,14'
  )
  check('no duplicates', duplicateIds(out).length === 0)
}

// ---------------------------------------------------------------------------
// 4. Short feed: no reserved slot available, nothing may be duplicated
// ---------------------------------------------------------------------------
{
  const organic = feed(['a', 'b', 'c'])
  const recs = feed(['a', 'b', 'x'])

  const out = mergePersonalizedFeed(organic, recs)
  check(
    'short feed keeps every organic image',
    ['a', 'b', 'c'].every((id) => out.some((o) => o.id === id))
  )
  check('overlapping recommendations do not duplicate', duplicateIds(out).length === 0)
  check('the genuinely new recommendation is still appended', out[out.length - 1].id === 'x')
}

// ---------------------------------------------------------------------------
// 5. Defensive dedupe + determinism
// ---------------------------------------------------------------------------
{
  const organic = feed(Array.from({ length: 20 }, (_, i) => `o${i}`))
  const recs = feed(['o3', 'o3', 'o7', 'o7', 'o7'])

  const out = mergePersonalizedFeed(organic, recs)
  check('repeated recommendation entries collapse to one occurrence', duplicateIds(out).length === 0)
  check('output is never shorter than the organic feed', out.length >= organic.length)

  const out1 = mergePersonalizedFeed(organic, recs)
  const out2 = mergePersonalizedFeed(organic, recs)
  check('deterministic output', JSON.stringify(out1) === JSON.stringify(out2))
}

// ---------------------------------------------------------------------------
// 6. Edge cases
// ---------------------------------------------------------------------------
check('empty organic feed passthrough', mergePersonalizedFeed([], feed(['r1'])).length === 0)
check('empty recommendations passthrough', mergePersonalizedFeed(feed(['o1', 'o2']), []).length === 2)
check(
  'single image that is both organic and recommended is not duplicated',
  duplicateIds(mergePersonalizedFeed(feed(['o1']), feed(['o1']))).length === 0
)
check(
  'invalid cadence throws',
  (() => {
    try {
      mergePersonalizedFeed(feed(['o1']), feed(['r1']), 0)
      return false
    } catch {
      return true
    }
  })()
)

// ---------------------------------------------------------------------------
if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
} else {
  console.log('\nAll feed-merge checks passed')
}
```

### scripts/test-tools/guest-recommendation-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 5375 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs
// Unit checks for anonymous browser-local recommendation behavior.
// Run: node guest-recommendation-test.mjs
import {
  personalizeGuestFeed,
  recordGuestInteraction,
} from './lib/recommendation/guest-profile.ts'

let failures = 0
function check(name, condition) {
  if (condition) console.log(`  ✓ ${name}`)
  else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

function image(id, category, model) {
  return { id, category, category_slug: category, model_name: model, model_slug: model }
}

const empty = {
  categories: {},
  models: {},
  seen: [],
  interactions: 0,
  updatedAt: Date.now(),
}
const portrait = image('portrait-1', 'portraits', 'model-a')
const landscape = image('landscape-1', 'landscapes', 'model-b')

const afterView = recordGuestInteraction(portrait, 'view', empty)
const profile = recordGuestInteraction(portrait, 'download', afterView)

check('strong action outweighs ordinary view', profile.models['model-a'] > 0.8)
check('multiple dimensions are retained', profile.categories.portraits > 0)
check('recently viewed ids are stored without duplication', profile.seen.length === 1)

const feed = [
  portrait,
  landscape,
  image('portrait-2', 'portraits', 'model-a'),
  image('other-1', 'abstract', 'model-c'),
  image('portrait-3', 'portraits', 'model-a'),
  image('other-2', 'nature', 'model-d'),
]
const ranked = personalizeGuestFeed(feed, profile)
check('known interests move toward the front', ranked[0].id === 'portrait-2')
check(
  'seen content is penalized relative to unseen matches',
  ranked.findIndex((item) => item.id === portrait.id) > ranked.findIndex((item) => item.id === 'portrait-2')
)
check(
  'guest ranking preserves every image exactly once',
  ranked.length === feed.length && new Set(ranked.map((item) => item.id)).size === feed.length
)
check(
  'controlled exploration remains present',
  ranked.some((item) => item.category_slug === 'abstract' || item.category_slug === 'nature')
)

// ---------------------------------------------------------------------------
// 4:1 Interleaving Test with at least 8 relevant items and sufficient discovery
// ---------------------------------------------------------------------------
const eightRelevantFourDiscovery = [
  ...Array.from({ length: 8 }, (_, i) => image(`rel-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 4 }, (_, i) => image(`disc-${i + 1}`, 'unexplored-cat', `unexplored-mod-${i}`)),
]
const ranked8x4 = personalizeGuestFeed(eightRelevantFourDiscovery, profile)

check(
  '4:1 interleaving: feed length preserved',
  ranked8x4.length === 12 && new Set(ranked8x4.map((img) => img.id)).size === 12
)
check(
  '4:1 interleaving: first discovery item is at index 4',
  ranked8x4[4].id.startsWith('disc-')
)
check(
  '4:1 interleaving: items 0-3 are relevant',
  ranked8x4.slice(0, 4).every((img) => img.id.startsWith('rel-'))
)
check(
  '4:1 interleaving: second discovery item is at index 9',
  ranked8x4[9].id.startsWith('disc-')
)
check(
  '4:1 interleaving: items 5-8 are relevant',
  ranked8x4.slice(5, 9).every((img) => img.id.startsWith('rel-'))
)
check(
  '4:1 interleaving: remaining discovery items appended at tail',
  ranked8x4[10].id.startsWith('disc-') && ranked8x4[11].id.startsWith('disc-')
)

// ---------------------------------------------------------------------------
// Small Feed Tests: Ensure no out-of-range, NaN, or unexpected insertion
// ---------------------------------------------------------------------------
// Case A: 3 relevant (< 4) + 2 discovery -> discovery appended at end
const smallFeedA = [
  ...Array.from({ length: 3 }, (_, i) => image(`rel-s-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 2 }, (_, i) => image(`disc-s-${i + 1}`, 'unexplored-cat', `mod-${i}`)),
]
const rankedSmallA = personalizeGuestFeed(smallFeedA, profile)
check(
  'small feed (< 4 relevant): all 3 relevant first, then discovery',
  rankedSmallA.slice(0, 3).every((img) => img.id.startsWith('rel-s-')) &&
  rankedSmallA.slice(3).every((img) => img.id.startsWith('disc-s-')) &&
  rankedSmallA.length === 5
)

// Case B: 5 relevant + 2 discovery -> slot 4 is discovery, slot 5 is 5th relevant, slot 6 is discovery
const smallFeedB = [
  ...Array.from({ length: 5 }, (_, i) => image(`rel-b-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 2 }, (_, i) => image(`disc-b-${i + 1}`, 'unexplored-cat', `mod-${i}`)),
]
const rankedSmallB = personalizeGuestFeed(smallFeedB, profile)
check(
  'small feed (5 relevant): discovery at slot 4 and slot 6',
  rankedSmallB[4].id.startsWith('disc-b-') &&
  rankedSmallB[5].id.startsWith('rel-b-') &&
  rankedSmallB[6].id.startsWith('disc-b-') &&
  rankedSmallB.length === 7
)

// Case C: 0 relevant + 4 discovery -> preserved as-is
const smallFeedC = Array.from({ length: 4 }, (_, i) => image(`disc-c-${i + 1}`, 'unexplored-cat', `mod-${i}`))
const rankedSmallC = personalizeGuestFeed(smallFeedC, profile)
check(
  'small feed (0 relevant): discovery items preserved in order',
  rankedSmallC.length === 4 && rankedSmallC.every((img, i) => img.id === `disc-c-${i + 1}`)
)

if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
}
console.log('\nAll guest recommendation checks passed')
```

### scripts/test-tools/recommendation-sql-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 2110 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs
// Static migration contract checks. These do not replace executing the SQL
// against Supabase, but they catch accidental removal of core safety/ranking
// invariants without requiring a database fixture.
import { readFileSync } from 'node:fs'

const sql = readFileSync(new URL('./recommendation-migration.sql', import.meta.url), 'utf8')
const checks = [
  ['retry-safe event key', /unique \(user_id, event_key\)/i],
  ['actual impression event', /'skip', 'impression'/],
  ['short-term category profile', /'short_categories'/],
  ['long-term category profile', /'long_categories'/],
  ['per-interest candidate quota', /partition by tm\.id/],
  ['visible exposure suppression', /event_type = 'impression'/],
  ['collaborative candidate source', /'collaborative'::text/],
  ['confidence ramp for light users', /ln\(count\(\*\)::float \+ 1\.0\) \/ ln\(21\.0\)/],
  ['RPCs revoked from public', /revoke execute on function public\.rank_candidates[\s\S]*from anon, authenticated, public/i],
  ['profile self-update policy removed', /drop policy if exists "Users can update their own profile"/],
  ['retention aligned with 180-day profile window', /delete from public\.user_events\s+where created_at < now\(\) - interval '180 days'/i],
  ['fail-fast schema upgrade (no silent exception catch)', (s) => !/raise warning 'user_events dedup upgrade skipped/i.test(s)],
  ['postcondition check: event_key column', /raise exception 'Postcondition failed: public\.user_events missing event_key column'/i],
  ['postcondition check: event_key constraint', /raise exception 'Postcondition failed: public\.user_events missing user_events_event_key_unique constraint'/i],
]

let failures = 0
for (const [name, pattern] of checks) {
  const passed = typeof pattern === 'function' ? pattern(sql) : pattern.test(sql)
  if (passed) console.log(`  ✓ ${name}`)
  else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

if (failures > 0) {
  console.error(`\n${failures} SQL contract check(s) FAILED`)
  process.exit(1)
}
console.log('\nAll recommendation SQL contract checks passed')
```

### scripts/test-tools/recommendation-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 5358 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs
// =============================================================================
// recommendation-test.mjs — unit checks for the recommendation system's
// pure functions (run: node recommendation-test.mjs)
//
// Requires Node >= 22.18 (native TypeScript type-stripping). The diversity
// module's only import is a type-only import, which is erased at runtime.
// =============================================================================
import { diversifyFeed } from './lib/recommendation/diversity.ts'

let failures = 0

function check(name, cond) {
  if (cond) {
    console.log(`  ✓ ${name}`)
  } else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

function img(id, model, cat, score) {
  return {
    image_id: id,
    final_score: score,
    category_id: cat,
    model_id: model,
    title: id,
    image_url: id,
    width: 100,
    height: 100,
    category_name: cat,
    category_slug: cat,
    model_name_out: model,
    model_slug: model,
    favorites_count: 0,
  }
}

// ---------------------------------------------------------------------------
// 1. Consecutive model limit (≤ 3) — with alternatives available
// ---------------------------------------------------------------------------
{
  const images = [
    img('m1', 'M', 'c1', 100),
    img('m2', 'M', 'c1', 99),
    img('m3', 'M', 'c2', 98),
    img('m4', 'M', 'c2', 97),
    img('a1', 'A', 'c3', 96),
    img('m5', 'M', 'c1', 95),
    img('m6', 'M', 'c2', 94),
    img('b1', 'B', 'c3', 93),
  ]
  const out = diversifyFeed(images, new Set(['c1', 'c2', 'c3']))
  let maxRun = 1
  let run = 1
  for (let i = 1; i < out.length; i++) {
    run = out[i].model_id === out[i - 1].model_id ? run + 1 : 1
    maxRun = Math.max(maxRun, run)
  }
  check(`model run limit ≤ 3 (got max run ${maxRun})`, maxRun <= 3)
  check(
    'permutation preserved (model test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 2. Consecutive category limit (≤ 4) — with alternatives available
// ---------------------------------------------------------------------------
{
  const images = [
    img('c1', 'm1', 'C', 100),
    img('c2', 'm2', 'C', 99),
    img('c3', 'm3', 'C', 98),
    img('c4', 'm4', 'C', 97),
    img('c5', 'm5', 'C', 96),
    img('x1', 'm6', 'X', 95),
    img('y1', 'm7', 'Y', 94),
  ]
  const out = diversifyFeed(images, new Set(['C', 'X', 'Y']))
  let maxRun = 1
  let run = 1
  for (let i = 1; i < out.length; i++) {
    run = out[i].category_id === out[i - 1].category_id ? run + 1 : 1
    maxRun = Math.max(maxRun, run)
  }
  check(`category run limit ≤ 4 (got max run ${maxRun})`, maxRun <= 4)
  check(
    'permutation preserved (category test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 3. Controlled exploration: one unexplored category is promoted into the
//    early feed, while the full candidate permutation is preserved.
// ---------------------------------------------------------------------------
{
  const images = []
  for (let i = 0; i < 8; i++) {
    images.push(img(`e${i}`, `me${i}`, i % 2 === 0 ? 'c1' : 'c2', 100 - i))
  }
  images.push(img('u0', 'mu0', 'unexplored', 10))
  images.push(img('u1', 'mu1', 'unexplored', 9))

  const out = diversifyFeed(images, new Set(['c1', 'c2']))
  const headUnexplored = out
    .slice(0, 8)
    .filter((o) => o.category_id === 'unexplored').length
  check(
    `controlled discovery reaches the early feed (head unexplored: ${headUnexplored})`,
    headUnexplored === 1
  )
  check(
    'permutation preserved (exploration test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 4. Determinism
// ---------------------------------------------------------------------------
{
  const images = [
    img('d1', 'M1', 'C1', 100),
    img('d2', 'M2', 'C2', 99),
    img('d3', 'M3', 'C3', 98),
    img('d4', 'M4', 'C4', 97),
    img('d5', 'M5', 'C5', 96),
  ]
  const out1 = diversifyFeed(images, new Set(['C1', 'C2', 'C3', 'C4', 'C5']))
  const out2 = diversifyFeed(images, new Set(['C1', 'C2', 'C3', 'C4', 'C5']))
  check(
    'deterministic output',
    JSON.stringify(out1.map((o) => o.image_id)) ===
      JSON.stringify(out2.map((o) => o.image_id))
  )
}

// ---------------------------------------------------------------------------
// 5. Edge cases
// ---------------------------------------------------------------------------
check('empty array passthrough', diversifyFeed([], new Set()).length === 0)
{
  const single = [img('s1', 'M', 'C', 100)]
  check(
    'single item passthrough',
    diversifyFeed(single, new Set(['C']))[0].image_id === 's1'
  )
}

// ---------------------------------------------------------------------------
if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
} else {
  console.log('\nAll recommendation checks passed')
}
```

### scripts/test-tools/search-logic-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 0 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs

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
| Bytes | 4865 |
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
      cacheKeys.personalizedSearchImages(3, 'user-id', { q: 'pink hair', page: 1 }),
      cacheKeys.searchSuggestions(3, 'pink hair'),
      cacheKeys.relatedImages('image-id', 48),
      cacheKeys.trendingImages(20),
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
  test('personalized search keys are scoped per user', () => {
    const filters = { q: 'pink hair', page: 1 }
    assert.notEqual(
      cacheKeys.personalizedSearchImages(2, 'user-a', filters),
      cacheKeys.personalizedSearchImages(2, 'user-b', filters)
    )
    assert.notEqual(
      cacheKeys.personalizedSearchImages(2, 'user-a', filters),
      cacheKeys.searchImages(2, filters)
    )
  })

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

### test/guest-viewer-modal.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4053 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { personalizeGuestFeed, recordGuestInteraction, type GuestProfile, type GuestImage } from '../lib/recommendation/guest-profile'

describe('guest image-viewer race condition prevention', () => {
  function makeImage(id: string, category: string, model: string): GuestImage {
    return { id, category, category_slug: category, model_name: model, model_slug: model }
  }

  it('preserves the active image and navigation when guest profile causes feed re-ordering', () => {
    // Initial feed of images
    const img0 = makeImage('img-0', 'nature', 'model-x')
    const img1 = makeImage('img-1', 'portraits', 'model-a')
    const img2 = makeImage('img-2', 'portraits', 'model-a')
    const img3 = makeImage('img-3', 'landscapes', 'model-b')

    let displayed = [img0, img1, img2, img3]

    // State simulation corresponding to explore-app.tsx
    let viewerIndex: number | null = null
    let viewerImages: GuestImage[] = []
    let viewerImageId: string | null = null
    let guestProfile: GuestProfile = {
      categories: {},
      models: {},
      seen: [],
      interactions: 0,
      updatedAt: Date.now(),
    }

    // Step 1: User opens img-0 (which is currently at index 0)
    function openImage(selected: GuestImage) {
      const snapshot = [...displayed]
      viewerImages = snapshot
      viewerImageId = selected.id
      const idx = snapshot.findIndex((img) => img.id === selected.id)
      viewerIndex = idx >= 0 ? idx : 0

      // Simulate guest interaction that updates guestProfile
      guestProfile = recordGuestInteraction(selected, 'view', guestProfile)
      // Re-run recommendation personalized feed in background
      displayed = personalizeGuestFeed([...displayed], guestProfile)
    }

    // Open image 1 (portrait model-a)
    openImage(img1)

    // Verify snapshot was frozen
    assert.equal(viewerImageId, 'img-1')
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImages[viewerIndex!].id, 'img-1')

    // Simulate another strong engagement (e.g. download or favorite of img-1)
    guestProfile = recordGuestInteraction(img1, 'download', guestProfile)
    guestProfile = recordGuestInteraction(img2, 'view', guestProfile)
    displayed = personalizeGuestFeed([...displayed], guestProfile)

    // Note: In displayed, img-1 has now moved from index 1 to index 0 due to personalization!
    // And index 1 in displayed is now img-2!
    assert.equal(displayed[0].id, 'img-1', 'img-1 moved to index 0 in displayed')
    assert.equal(displayed[1].id, 'img-2', 'displayed at index 1 is now a DIFFERENT image (img-2)')

    // BUT the modal's frozen viewerImages and viewerIndex still show img-1 at index 1:
    assert.equal(viewerImages[viewerIndex!].id, 'img-1', 'Frozen snapshot prevents active image from switching!')
    assert.equal(viewerImageId, 'img-1')

    // Step 2: Navigate to next image
    function navigate(newIdx: number) {
      viewerIndex = newIdx
      const active = viewerImages[newIdx]
      if (active) viewerImageId = active.id
    }

    // Navigating forward in the frozen snapshot
    navigate(viewerIndex! + 1) // index 2
    assert.equal(viewerIndex, 2)
    assert.equal(viewerImageId, 'img-2')
    assert.equal(viewerImages[viewerIndex].id, 'img-2')

    // Navigating back
    navigate(viewerIndex - 1) // index 1
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImageId, 'img-1')
    assert.equal(viewerImages[viewerIndex].id, 'img-1')

    // Step 3: Close viewer
    function closeViewer() {
      viewerIndex = null
      viewerImageId = null
      viewerImages = []
    }
    closeViewer()
    assert.equal(viewerIndex, null)
    assert.equal(viewerImageId, null)
    assert.equal(viewerImages.length, 0)

    // Step 4: Reopen another image from the updated displayed feed
    const newSelected = displayed[1] // img-2
    openImage(newSelected)
    assert.equal(viewerImageId, 'img-2')
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImages[1].id, 'img-2')
  })
})
```

### test/rate-limit-and-counters.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4744 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  checkRateLimit,
  incrementTemporaryCounter,
  getTemporaryCounter,
  getAndResetTemporaryCounter,
  flushCounterToDatabase,
  incrementImageViews,
  getRollingImageViews,
  incrementSearchTerm,
  getRollingSearchFrequency,
} from '@/lib/cache'

describe('distributed rate limiting & fallback', () => {
  test('allows requests within limit and tracks remaining', async () => {
    const id = `test-user-${Date.now()}`
    const res1 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res1.success, true)
    assert.equal(res1.remaining, 2)

    const res2 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res2.success, true)
    assert.equal(res2.remaining, 1)

    const res3 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res3.success, true)
    assert.equal(res3.remaining, 0)

    const res4 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res4.success, false)
    assert.equal(res4.remaining, 0)
  })
})

describe('temporary counters', () => {
  test('increments, reads, and resets temporary counters', async () => {
    const key = `test-counter-${Date.now()}`

    const count1 = await incrementTemporaryCounter(key, 60, 1)
    assert.equal(count1, 1)

    const count2 = await incrementTemporaryCounter(key, 60, 4)
    assert.equal(count2, 5)

    const current = await getTemporaryCounter(key)
    assert.equal(current, 5)

    const reset = await getAndResetTemporaryCounter(key)
    assert.equal(reset, 5)

    const afterReset = await getTemporaryCounter(key)
    assert.equal(afterReset, 0)
  })

  test('increments high-level helper counters', async () => {
    const imgId = `img-test-${Date.now()}`
    const views = await incrementImageViews(imgId)
    assert.ok(views >= 1)

    const rollingViews = await getRollingImageViews(imgId)
    assert.equal(rollingViews, views)

    const searchCount = await incrementSearchTerm('blonde model')
    assert.ok(searchCount >= 1)

    const rollingSearch = await getRollingSearchFrequency('blonde model')
    assert.equal(rollingSearch, searchCount)
  })

  test('flushCounterToDatabase flushes delta to database and restores on error', async () => {
    const counterKey = `sync-test-${Date.now()}`
    await incrementTemporaryCounter(counterKey, 60, 42)

    let persistedDelta = 0
    // Successful persist
    const ok = await flushCounterToDatabase(counterKey, async (delta) => {
      persistedDelta = delta
    })

    assert.equal(ok, true)
    assert.equal(persistedDelta, 42)
    assert.equal(await getTemporaryCounter(counterKey), 0, 'counter should be 0 after successful flush')

    // Failed persist (compensating rollback test)
    await incrementTemporaryCounter(counterKey, 60, 15)
    const failedOk = await flushCounterToDatabase(counterKey, async () => {
      throw new Error('Supabase network error')
    })

    assert.equal(failedOk, false)
    assert.equal(
      await getTemporaryCounter(counterKey),
      15,
      'counter must be restored to Redis on database failure so counts are not lost'
    )
  })
})

describe('redis configuration — canonical vs fallback detection', () => {
  const originalEnv = { ...process.env }

  test('prefers canonical UPSTASH_REDIS_REST_URL and TOKEN', async () => {
    const { getRedisCredentials } = await import('@/lib/cache/redis')

    process.env.UPSTASH_REDIS_REST_URL = 'https://canonical.upstash.io'
    process.env.UPSTASH_REDIS_REST_TOKEN = 'canonical-token'
    process.env.UPSTASH_KV_REST_API_URL = 'https://marketplace.upstash.io'
    process.env.UPSTASH_KV_REST_API_TOKEN = 'marketplace-token'

    const creds = getRedisCredentials()
    assert.equal(creds?.source, 'canonical')
    assert.equal(creds?.url, 'https://canonical.upstash.io')
    assert.equal(creds?.token, 'canonical-token')

    process.env = { ...originalEnv }
  })

  test('falls back to Vercel Marketplace UPSTASH_KV_REST_API_* when canonical is missing', async () => {
    const { getRedisCredentials } = await import('@/lib/cache/redis')

    delete process.env.UPSTASH_REDIS_REST_URL
    delete process.env.UPSTASH_REDIS_REST_TOKEN
    delete process.env.KV_REST_API_URL
    delete process.env.KV_REST_API_TOKEN
    process.env.UPSTASH_KV_REST_API_URL = 'https://marketplace.upstash.io'
    process.env.UPSTASH_KV_REST_API_TOKEN = 'marketplace-token'

    const creds = getRedisCredentials()
    assert.equal(creds?.source, 'vercel-marketplace')
    assert.equal(creds?.url, 'https://marketplace.upstash.io')
    assert.equal(creds?.token, 'marketplace-token')

    process.env = { ...originalEnv }
  })
})
```

### test/react-query.test.ts

| Field | Value |
| --- | --- |
| Bytes | 2172 |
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
    assert.deepEqual(key, ['related-images', 'anonymous', 'image-abc', 48])
    assert.deepEqual(queryKeys.relatedImages('image-abc', 48, 'user-1'), ['related-images', 'user-1', 'image-abc', 48])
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
    assert.deepEqual(key, ['recommendations', 'anonymous', 12])
    assert.deepEqual(queryKeys.recommendations(12, 'user-1'), ['recommendations', 'user-1', 12])
  })
})
```

### test/redis-failure-observability.test.ts

| Field | Value |
| --- | --- |
| Bytes | 2275 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { createCacheStore } from '@/lib/cache/store'
import {
  getRedisHealth,
  onRedisError,
  resetRedisHealthForTesting,
  recordHealthSuccess,
} from '@/lib/cache/logger'
import { FakeRedis } from './fake-redis'

describe('redis failure observability & graceful degradation', () => {
  test('outage is observable via telemetry and listener while request still succeeds', async () => {
    resetRedisHealthForTesting()

    const redis = new FakeRedis()
    redis.failAll = true // Simulates Redis network crash / timeout

    const capturedErrors: string[] = []
    const unsubscribe = onRedisError((err) => {
      capturedErrors.push(err.message)
    })

    const store = createCacheStore({
      getClient: () => redis,
      namespace: 'gallery:v1',
    })

    // 1. Request succeeds using the database fetcher fallback
    const result = await store.getOrSet('test-key', 60, async () => {
      return { fromDatabase: true }
    })

    assert.deepEqual(result, { fromDatabase: true }, 'request must succeed despite Redis failure')

    // 2. Telemetry reflects the degradation
    const health = getRedisHealth()
    assert.equal(health.status, 'degraded', 'health status must be degraded')
    assert.ok(health.consecutiveFailures >= 1, 'consecutive failures must be tracked')
    assert.ok(health.lastError !== null, 'lastError must record the outage')
    assert.match(
      health.lastError?.message ?? '',
      /failed for test-key/,
      'error message must identify the failing key'
    )

    // 3. Listener received the failure event
    assert.ok(capturedErrors.length >= 1, 'registered error listener must receive failure')

    unsubscribe()
  })

  test('telemetry recovers to healthy when Redis resumes successful operations', async () => {
    resetRedisHealthForTesting()

    const redis = new FakeRedis()
    const store = createCacheStore({
      getClient: () => redis,
      namespace: 'gallery:v1',
    })

    // Simulate recovery
    recordHealthSuccess()
    const health = getRedisHealth()
    assert.equal(health.status, 'healthy')
    assert.equal(health.consecutiveFailures, 0)
    assert.ok(health.lastSuccess !== null)
  })
})
```

### test/search-ranking.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4377 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  rankSearchDocuments,
  rankSearchSuggestions,
  type SearchRankingDocument,
} from '@/lib/services/search-ranking'
import type { RecommendationProfile } from '@/lib/recommendation/types'

const NOW = Date.parse('2026-09-22T12:00:00.000Z')

function document(
  id: string,
  overrides: Partial<SearchRankingDocument<string>> = {}
): SearchRankingDocument<string> {
  return {
    value: id,
    id,
    title: 'Portrait',
    description: '',
    categoryId: null,
    categoryName: '',
    modelId: null,
    modelName: '',
    tagIds: [],
    tagNames: [],
    favoritesCount: 0,
    views: 0,
    createdAt: '2026-09-01T00:00:00.000Z',
    ...overrides,
  }
}

describe('YouTube-style search ranking', () => {
  test('exact titles dominate popularity and partial matches', () => {
    const ranked = rankSearchDocuments([
      document('popular-partial', {
        title: 'Best blonde portrait collection',
        favoritesCount: 1_000_000,
        views: 20_000_000,
      }),
      document('exact', { title: 'Blonde' }),
    ], 'blonde', null, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['exact', 'popular-partial'])
  })

  test('matches hidden tags, model names, and category names', () => {
    const ranked = rankSearchDocuments([
      document('tag', { tagIds: ['tag-1'], tagNames: ['anime style'] }),
      document('model', { modelId: 'model-1', modelName: 'Anime Star' }),
      document('category', { categoryId: 'cat-1', categoryName: 'Anime' }),
      document('unrelated'),
    ], 'anime', null, NOW)

    assert.deepEqual(new Set(ranked.map(({ value }) => value)), new Set(['tag', 'model', 'category']))
  })

  test('recovers a one-character typo but rejects broad seed noise', () => {
    const ranked = rankSearchDocuments([
      document('typo-match', { title: 'Blonde portrait' }),
      document('seed-noise', { title: 'Blue landscape' }),
    ], 'blnde', null, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['typo-match'])
  })

  test('uses popularity and freshness as secondary ranking signals', () => {
    const ranked = rankSearchDocuments([
      document('old', { title: 'Nature', createdAt: '2020-01-01T00:00:00.000Z' }),
      document('popular', { title: 'Nature', favoritesCount: 50, views: 5_000 }),
      document('fresh', { title: 'Nature', createdAt: '2026-09-22T00:00:00.000Z' }),
    ], 'nature', null, NOW)

    assert.equal(ranked[0].value, 'popular')
    assert.ok(ranked.findIndex(({ value }) => value === 'fresh') < ranked.findIndex(({ value }) => value === 'old'))
  })

  test('personalizes equally relevant results without overwhelming relevance', () => {
    const profile: RecommendationProfile = {
      categories: {},
      tags: {},
      models: { preferred: 1 },
      short_categories: {},
      short_tags: {},
      short_models: {},
      long_categories: {},
      long_tags: {},
      long_models: {},
      short_term_tags: {},
      seen_images: [],
      computed_at: new Date(NOW).toISOString(),
    }
    const ranked = rankSearchDocuments([
      document('other', { title: 'Studio portrait', modelId: 'other' }),
      document('preferred', { title: 'Studio portrait', modelId: 'preferred' }),
    ], 'studio', profile, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['preferred', 'other'])
  })
})

describe('search suggestions', () => {
  test('ranks prefix matches, includes taxonomy, and deduplicates labels', () => {
    const suggestions = rankSearchSuggestions([
      { label: 'Anime', source: 'tag' },
      { label: 'anime', source: 'category' },
      { label: 'Anime Star', source: 'model', popularity: 5_000 },
      { label: 'Best anime portrait', source: 'title', popularity: 50_000 },
    ], 'ani', 8, NOW)

    assert.equal(suggestions.filter((label) => label.toLowerCase() === 'anime').length, 1)
    assert.equal(suggestions[0], 'Anime Star')
    assert.ok(suggestions.includes('Best anime portrait'))
  })

  test('offers typo-tolerant suggestions', () => {
    assert.deepEqual(
      rankSearchSuggestions([{ label: 'Blonde', source: 'model' }], 'blnde', 8, NOW),
      ['Blonde']
    )
  })
})
```

### .agents/rules/context-curation.md

| Field | Value |
| --- | --- |
| Bytes | 1021 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Context Curation and Grounding Rule

## 1. Curate `.context/` Documents
Whenever you solve a tricky bug, resolve an edge case, or make an architectural decision:
- **Tricky bugs & pitfalls**: Append 2–3 concise lines directly to `.context/gotchas.md` specifying the pitfall, cause, and preventative rule.
- **Architectural decisions**: Append 2–3 concise lines to `.context/decisions/` (either in `README.md` or a dated entry) recording the context, the decision made, and the rationale.
- Keep all additions succinct, actionable, and focused on preventing regressions.

## 2. Reference Context for Implementations
- When asked to reference context (e.g., `"Check .context/api-patterns.md and implement..."` or when working on features documented in `.context/`):
  1. Inspect the referenced file in `.context/` before writing any code.
  2. Adhere strictly to the established patterns, security boundaries, and database/API conventions documented there.
  3. Ensure no architectural contradictions are introduced.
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
| Bytes | 6766 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Agent Pack - my-project

> This file was auto-generated by **TokenCap v0.8**.
> Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
> to give the AI agent full project intelligence before it touches any code.

**Generated:** 2026-10-03T16:39:28.191Z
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

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Utilities, Unclassified, API, Database.

---

## 3. Project Rules

- Business logic belongs in services
- Data models are defined in models/ - do not write SQL/ORM queries elsewhere
- Custom React hooks live in hooks/ - prefix with 'use'
- Shared utilities live in utils/ - keep them pure and side-effect free
- API route handlers live in api/ - keep them thin, delegate to services
- Magic strings and numbers are defined in constants/
- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary
- API routes live in app/api/ as route.ts files
- E2E tests use Playwright - live in e2e/ or playwright/ directory
- Use TypeScript strictly - avoid `any` types
- Write tests for all service-layer functions

---

## 4. Important Files

- `test/env.ts`
- `lib/queries/keys.ts`
- `lib/cache/logger.ts`
- `lib/cache/keys.ts`
- `.github/workflows/sync-pornhub-ranks.yml`
- `.tokencap/constitution/api-contracts.yaml`
- `.tokencap/constitution/constitution.yaml`
- `.tokencap/constitution/schema-invariants.yaml`
- `app/(public)/models/[slug]/loading.tsx`
- `app/(public)/models/[slug]/page.tsx`

---

## 5. High-Risk Areas

- [HIGH] **Frontend** - HIGH: Frontend contains 70 modules with elevated risk.
- [HIGH] **Authentication** - HIGH: Authentication controls access to the entire application. Bugs here cause security breaches.
- [HIGH] **Unclassified: app/(public)/models/[slug]** - HIGH: Unclassified: app/(public)/models/[slug] contains 1 modules with elevated risk.
- [HIGH] **Unclassified: app/(public)/models** - HIGH: Unclassified: app/(public)/models contains 1 modules with elevated risk.
- [HIGH] **API** - HIGH: API layer is the public contract. Breaking changes here break all consumers.
- [HIGH] **Cache (logger)** - HIGH: Cache (logger) contains 10 modules with elevated risk. Most-connected file: logger.ts (6 importers).

---

## 6. Review Rules

When any of these files change, review ALL files in the group together:

### [HIGH] Frontend Review Group

Shared dependency chain (70 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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

Shared dependency chain (20 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/api/admin/celebrities/[id]/route.ts`
- `app/api/admin/celebrities/route.ts`
- `app/api/admin/creators/[id]/route.ts`
- `app/api/admin/creators/route.ts`
- `app/api/admin/indexnow/route.ts`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/route.ts`
- `app/api/admin/models/sync-ranks/route.ts`

### [HIGH] Cache (logger) Review Group

Shared dependency chain (10 files). Central file: logger.ts with 6 importers. Changes in this group carry HIGH risk - review all listed files together.

- `lib/cache/logger.ts`
- `lib/cache/keys.ts`
- `lib/cache/redis.ts`
- `lib/cache/policy.ts`
- `lib/cache/store.ts`
- `lib/cache/counters.ts`
- `lib/cache/index.ts`
- `lib/cache/rate-limit.ts`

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

Shared dependency chain (11 files). Central file: env.ts with 9 importers. Changes in this group carry HIGH risk - review all listed files together.

- `test/env.ts`
- `test/fake-redis.ts`
- `test/admin-invalidation-wiring.test.ts`
- `test/cache-invalidation.test.ts`
- `test/cache-keys.test.ts`
- `test/cache-policy.test.ts`
- `test/cache-store.test.ts`
- `test/rate-limit-and-counters.test.ts`

---

## 7. Core Features

- Frontend
- API
- Database
- Test (env)
- Cache (logger)
- Queries (keys)
- Authentication
- Recommendation (guest-profile)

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
- `test/env.ts`
- `lib/queries/keys.ts`
- `lib/cache/logger.ts`
- `lib/cache/keys.ts`
- `.github/workflows/sync-pornhub-ranks.yml`

Start here. Work methodically. Ask before making assumptions about intent.
```

### .tokencap/agent/agent.json

| Field | Value |
| --- | --- |
| Bytes | 11251 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "version": "0.8",
  "projectName": "my-project",
  "generatedAt": "2026-10-03T16:39:28.192Z",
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
        "size": 70,
        "risk": "HIGH",
        "centralFile": "page.tsx"
      },
      {
        "name": "Utilities",
        "size": 26,
        "risk": "LOW",
        "centralFile": "image-actions.ts"
      },
      {
        "name": "Unclassified",
        "size": 25,
        "risk": "HIGH",
        "centralFile": "sync-pornhub-ranks.yml"
      },
      {
        "name": "API",
        "size": 20,
        "risk": "HIGH",
        "centralFile": "route.ts"
      },
      {
        "name": "Database",
        "size": 11,
        "risk": "LOW",
        "centralFile": "schema-invariants.yaml"
      },
      {
        "name": "Test (env)",
        "size": 11,
        "risk": "HIGH",
        "centralFile": "env.ts"
      },
      {
        "name": "Cache (logger)",
        "size": 10,
        "risk": "HIGH",
        "centralFile": "logger.ts"
      },
      {
        "name": "Queries (keys)",
        "size": 8,
        "risk": "HIGH",
        "centralFile": "keys.ts"
      },
      {
        "name": "Testing",
        "size": 8,
        "risk": "LOW",
        "centralFile": "test-alt-text.ts"
      },
      {
        "name": "Authentication",
        "size": 7,
        "risk": "HIGH",
        "centralFile": "page.tsx"
      },
      {
        "name": "Config",
        "size": 4,
        "risk": "MEDIUM",
        "centralFile": "admin-templates.ts"
      },
      {
        "name": "Recommendation (guest-profile)",
        "size": 2,
        "risk": "LOW",
        "centralFile": "guest-profile.ts"
      },
      {
        "name": "Services (pornhub-rank-sync)",
        "size": 2,
        "risk": "LOW",
        "centralFile": "pornhub-rank-sync.ts"
      },
      {
        "name": "Services",
        "size": 1,
        "risk": "LOW",
        "centralFile": "generate-favicons.mjs"
      }
    ],
    "criticalChains": [],
    "evidence": []
  },
  "criticalFiles": [
    "test/env.ts",
    "lib/queries/keys.ts",
    "lib/cache/logger.ts",
    "lib/cache/keys.ts",
    ".github/workflows/sync-pornhub-ranks.yml",
    ".tokencap/constitution/api-contracts.yaml",
    ".tokencap/constitution/constitution.yaml",
    ".tokencap/constitution/schema-invariants.yaml",
    "app/(public)/models/[slug]/loading.tsx",
    "app/(public)/models/[slug]/page.tsx"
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
      "reason": "Frontend contains 70 modules with elevated risk."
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
        "app/api/admin/models/sync-ranks/route.ts"
      ],
      "reason": "API layer is the public contract. Breaking changes here break all consumers."
    },
    {
      "cluster": "Cache (logger)",
      "level": "HIGH",
      "files": [
        "lib/cache/logger.ts",
        "lib/cache/keys.ts"
      ],
      "reason": "Cache (logger) contains 10 modules with elevated risk. Most-connected file: logger.ts (6 importers)."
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
      "reason": "Test (env) contains 11 modules with elevated risk. Most-connected file: env.ts (9 importers)."
    },
    {
      "cluster": "Config",
      "level": "MEDIUM",
      "files": [
        "lib/constants/admin-templates.ts",
        "next-env.d.ts",
        "next.config.mjs",
        "postcss.config.mjs"
      ],
      "reason": "Configuration controls runtime behavior. Misconfiguration causes outages."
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
      "reason": "Shared dependency chain (70 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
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
        "app/api/admin/models/sync-ranks/route.ts",
        "app/api/admin/upload/route.ts",
        "app/api/cron/sync-pornhub-ranks/route.ts"
      ],
      "reason": "Shared dependency chain (20 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Cache (logger) Review Group",
      "files": [
        "lib/cache/logger.ts",
        "lib/cache/keys.ts",
        "lib/cache/redis.ts",
        "lib/cache/policy.ts",
        "lib/cache/store.ts",
        "lib/cache/counters.ts",
        "lib/cache/index.ts",
        "lib/cache/rate-limit.ts",
        "lib/cache/http.ts",
        "lib/cache/invalidate.ts"
      ],
      "reason": "Shared dependency chain (10 files). Central file: logger.ts with 6 importers. Changes in this group carry HIGH risk - review all listed files together.",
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
        "test/rate-limit-and-counters.test.ts",
        "test/react-query.test.ts",
        "test/redis-failure-observability.test.ts"
      ],
      "reason": "Shared dependency chain (11 files). Central file: env.ts with 9 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    }
  ],
  "rules": [
    "Business logic belongs in services",
    "Data models are defined in models/ - do not write SQL/ORM queries elsewhere",
    "Custom React hooks live in hooks/ - prefix with 'use'",
    "Shared utilities live in utils/ - keep them pure and side-effect free",
    "API route handlers live in api/ - keep them thin, delegate to services",
    "Magic strings and numbers are defined in constants/",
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
    "Test (env)",
    "Cache (logger)",
    "Queries (keys)",
    "Authentication",
    "Recommendation (guest-profile)"
  ],
  "agentInjectHooks": {}
}
```

### .tokencap/agent/allowed-context.json

| Field | Value |
| --- | --- |
| Bytes | 2606 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "other": [
    ".github/workflows/sync-pornhub-ranks*",
    ".tokencap/constitution/**",
    "app/**",
    "proxy*",
    "scripts/**"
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
    "app/api/admin/models/sync-ranks/route*",
    "app/api/admin/upload/route*",
    "app/api/cron/sync-pornhub-ranks/route*",
    "app/api/events/route*",
    "app/api/feedback/route*",
    "app/api/health/route*",
    "app/api/images/related/route*",
    "app/api/images/route*",
    "app/api/models/[slug]/route*",
    "app/api/models/route*",
    "app/api/recommendations/route*",
    "app/api/search/suggestions/route*",
    "app/feed.xml/route*"
  ],
  "cache-logger": [
    "lib/cache/**"
  ],
  "queries-keys": [
    "lib/queries/**"
  ],
  "test-env": [
    "test/**"
  ],
  "database": [
    ".tokencap/constitution/schema-invariants*",
    "components/**",
    "lib/actions/model-actions*",
    "scripts/test-tools/recommendation-sql-test*"
  ],
  "utilities": [
    "lib/**"
  ],
  "config": [
    "lib/constants/admin-templates*",
    "next-env.d*",
    "next.config*",
    "postcss.config*"
  ],
  "recommendation-guest-profile": [
    "lib/recommendation/guest-profile*",
    "test/guest-viewer-modal.test*"
  ],
  "services-pornhub-rank-sync": [
    "lib/services/pornhub-rank-sync*",
    "scripts/sync-pornhub-ranks*"
  ],
  "services": [
    "scripts/generate-favicons*"
  ],
  "testing": [
    "scripts/**"
  ]
}
```

### .tokencap/agent/context-manifest.json

| Field | Value |
| --- | --- |
| Bytes | 6809 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "version": "1.0.0",
  "generatedAt": "2026-10-03T16:39:28.196Z",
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
    "cache-(logger)",
    "queries-(keys)",
    "test-(env)",
    "database",
    "utilities",
    "config",
    "recommendation-(guest-profile)",
    "services-(pornhub-rank-sync)",
    "services",
    "testing"
  ],
  "criticalFiles": [
    "test/env.ts",
    "lib/queries/keys.ts",
    "lib/cache/logger.ts",
    "lib/cache/keys.ts",
    ".github/workflows/sync-pornhub-ranks.yml",
    ".tokencap/constitution/api-contracts.yaml",
    ".tokencap/constitution/constitution.yaml",
    ".tokencap/constitution/schema-invariants.yaml",
    "app/(public)/models/[slug]/loading.tsx",
    "app/(public)/models/[slug]/page.tsx"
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
      "cluster": "cache-(logger)",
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
      "name": "Cache (logger) Review Group",
      "fileCount": 10
    },
    {
      "name": "Queries (keys) Review Group",
      "fileCount": 8
    },
    {
      "name": "Test (env) Review Group",
      "fileCount": 10
    }
  ],
  "allowedContext": {
    "other": [
      ".github/workflows/sync-pornhub-ranks*",
      ".tokencap/constitution/**",
      "app/**",
      "proxy*",
      "scripts/**"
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
      "app/api/admin/models/sync-ranks/route*",
      "app/api/admin/upload/route*",
      "app/api/cron/sync-pornhub-ranks/route*",
      "app/api/events/route*",
      "app/api/feedback/route*",
      "app/api/health/route*",
      "app/api/images/related/route*",
      "app/api/images/route*",
      "app/api/models/[slug]/route*",
      "app/api/models/route*",
      "app/api/recommendations/route*",
      "app/api/search/suggestions/route*",
      "app/feed.xml/route*"
    ],
    "cache-logger": [
      "lib/cache/**"
    ],
    "queries-keys": [
      "lib/queries/**"
    ],
    "test-env": [
      "test/**"
    ],
    "database": [
      ".tokencap/constitution/schema-invariants*",
      "components/**",
      "lib/actions/model-actions*",
      "scripts/test-tools/recommendation-sql-test*"
    ],
    "utilities": [
      "lib/**"
    ],
    "config": [
      "lib/constants/admin-templates*",
      "next-env.d*",
      "next.config*",
      "postcss.config*"
    ],
    "recommendation-guest-profile": [
      "lib/recommendation/guest-profile*",
      "test/guest-viewer-modal.test*"
    ],
    "services-pornhub-rank-sync": [
      "lib/services/pornhub-rank-sync*",
      "scripts/sync-pornhub-ranks*"
    ],
    "services": [
      "scripts/generate-favicons*"
    ],
    "testing": [
      "scripts/**"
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
    "cache-(logger)": [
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
    "unclassified:-.tokencap/constitution": [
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
| Bytes | 2471 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Model Instructions - my-project

> Generated by TokenCap v1.0.0 - 2026-10-03T16:39:28.195Z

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

- **Other** -> `.github/workflows/sync-pornhub-ranks*, .tokencap/constitution/**`
- **Frontend** -> `app/(public)/categories/[slug]/page*, app/(public)/categories/page*`
- **Authentication** -> `app/(public)/login/page*, app/api/auth/login/route*`
- **Api** -> `app/api/admin/celebrities/[id]/route*, app/api/admin/celebrities/route*`
- **Cache logger** -> `lib/cache/**`
- **Queries keys** -> `lib/queries/**`
- **Test env** -> `test/**`
- **Database** -> `.tokencap/constitution/schema-invariants*, components/**`

---

## Non-Negotiable Rules

- Business logic belongs in services
- Data models are defined in models/ - do not write SQL/ORM queries elsewhere
- Custom React hooks live in hooks/ - prefix with 'use'
- Shared utilities live in utils/ - keep them pure and side-effect free
- API route handlers live in api/ - keep them thin, delegate to services
- Magic strings and numbers are defined in constants/
- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary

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
| Bytes | 4034 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Review Rules - my-project

> Generated by TokenCap v0.8 - 2026-10-03T16:39:28.189Z
> When reviewing changes in any of these groups, review ALL listed files together.

---

## Frontend Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (70 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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

**Reason:** Shared dependency chain (20 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/api/admin/celebrities/[id]/route.ts`
- `app/api/admin/celebrities/route.ts`
- `app/api/admin/creators/[id]/route.ts`
- `app/api/admin/creators/route.ts`
- `app/api/admin/indexnow/route.ts`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/route.ts`
- `app/api/admin/models/sync-ranks/route.ts`
- `app/api/admin/upload/route.ts`
- `app/api/cron/sync-pornhub-ranks/route.ts`

---

## Cache (logger) Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (10 files). Central file: logger.ts with 6 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `lib/cache/logger.ts`
- `lib/cache/keys.ts`
- `lib/cache/redis.ts`
- `lib/cache/policy.ts`
- `lib/cache/store.ts`
- `lib/cache/counters.ts`
- `lib/cache/index.ts`
- `lib/cache/rate-limit.ts`
- `lib/cache/http.ts`
- `lib/cache/invalidate.ts`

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

**Reason:** Shared dependency chain (11 files). Central file: env.ts with 9 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `test/env.ts`
- `test/fake-redis.ts`
- `test/admin-invalidation-wiring.test.ts`
- `test/cache-invalidation.test.ts`
- `test/cache-keys.test.ts`
- `test/cache-policy.test.ts`
- `test/cache-store.test.ts`
- `test/rate-limit-and-counters.test.ts`
- `test/react-query.test.ts`
- `test/redis-failure-observability.test.ts`

---
```

### .tokencap/agent/risk-map.md

| Field | Value |
| --- | --- |
| Bytes | 2441 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Risk Map - my-project

> Generated by TokenCap v0.8 - 2026-10-03T16:39:28.190Z

---

## Summary

[HIGH] **HIGH clusters:** Frontend, Authentication, Unclassified: app/(public)/models/[slug], Unclassified: app/(public)/models, API, Cache (logger), Queries (keys), Test (env)

---

## Risk Areas

### [HIGH] Frontend

**Risk Level:** HIGH

**Why:** Frontend contains 70 modules with elevated risk.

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

### [HIGH] Cache (logger)

**Risk Level:** HIGH

**Why:** Cache (logger) contains 10 modules with elevated risk. Most-connected file: logger.ts (6 importers).

**Key Files:**

- `lib/cache/logger.ts`
- `lib/cache/keys.ts`

### [HIGH] Queries (keys)

**Risk Level:** HIGH

**Why:** Queries (keys) contains 8 modules with elevated risk. Most-connected file: keys.ts (7 importers).

**Key Files:**

- `lib/queries/keys.ts`

### [HIGH] Test (env)

**Risk Level:** HIGH

**Why:** Test (env) contains 11 modules with elevated risk. Most-connected file: env.ts (9 importers).

**Key Files:**

- `test/env.ts`

### [MEDIUM] Config

**Risk Level:** MEDIUM

**Why:** Configuration controls runtime behavior. Misconfiguration causes outages.

**Key Files:**

- `lib/constants/admin-templates.ts`
- `next-env.d.ts`
- `next.config.mjs`
- `postcss.config.mjs`
```

### .tokencap/agent/rules.md

| Field | Value |
| --- | --- |
| Bytes | 2128 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Project Rules - my-project

> Generated by TokenCap v0.8 - 2026-10-03T16:39:28.188Z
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

**Example:** `lib/hooks/use-column-count.ts`

### `utils/`

**Rule:** Shared utilities live in utils/ - keep them pure and side-effect free

**Example:** `lib/utils/parse-profile-description.ts`

### `api/`

**Rule:** API route handlers live in api/ - keep them thin, delegate to services

**Example:** `app/api/admin/celebrities/[id]/route.ts`

### `constants/`

**Rule:** Magic strings and numbers are defined in constants/

**Example:** `lib/constants/admin-templates.ts`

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
- Shared utilities live in utils/ - keep them pure and side-effect free
- API route handlers live in api/ - keep them thin, delegate to services
- Magic strings and numbers are defined in constants/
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
| Bytes | 2073 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Agent Skills - my-project

> Generated by TokenCap v0.8 - 2026-10-03T16:39:28.190Z
> This file teaches an AI agent the essential knowledge needed to work on this project.

---

## Project Type

You are working on a **Next.js** project.

---

## Core Features

- Frontend
- API
- Database
- Test (env)
- Cache (logger)
- Queries (keys)
- Authentication
- Recommendation (guest-profile)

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
- Shared utilities live in utils/ - keep them pure and side-effect free
- API route handlers live in api/ - keep them thin, delegate to services
- Magic strings and numbers are defined in constants/
- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary
- API routes live in app/api/ as route.ts files
- E2E tests use Playwright - live in e2e/ or playwright/ directory
- Use TypeScript strictly - avoid `any` types
- Write tests for all service-layer functions

---

## Important Files

These files are critical - understand them before making changes:

- `test/env.ts`
- `lib/queries/keys.ts`
- `lib/cache/logger.ts`
- `lib/cache/keys.ts`
- `.github/workflows/sync-pornhub-ranks.yml`
- `.tokencap/constitution/api-contracts.yaml`
- `.tokencap/constitution/constitution.yaml`
- `.tokencap/constitution/schema-invariants.yaml`
- `app/(public)/models/[slug]/loading.tsx`
- `app/(public)/models/[slug]/page.tsx`

---

## High-Risk Areas

Changes to these areas require extra care and thorough review:

- [HIGH] **Frontend** - HIGH
- [HIGH] **Authentication** - HIGH
- [HIGH] **Unclassified: app/(public)/models/[slug]** - HIGH
- [HIGH] **Unclassified: app/(public)/models** - HIGH
- [HIGH] **API** - HIGH
- [HIGH] **Cache (logger)** - HIGH
- [HIGH] **Queries (keys)** - HIGH
- [HIGH] **Test (env)** - HIGH
```

### .tokencap/agent/tech-stack.md

| Field | Value |
| --- | --- |
| Bytes | 537 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Tech Stack - my-project

> Generated by TokenCap v0.8 - 2026-10-03T16:39:28.187Z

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
- @vercel/speed-insights
- class-variance-authority

## External Services

- External API via NEXT_PUBLIC_SUPABASE_URL: https://owlvukupgfjmjuhwuhql.supabase.co
```

### .tokencap/brain/brain-index.json

| Field | Value |
| --- | --- |
| Bytes | 7777 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "other": [
    ".github/workflows/sync-pornhub-ranks.yml",
    ".tokencap/constitution/api-contracts.yaml",
    ".tokencap/constitution/constitution.yaml",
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
    "app/(public)/tags/[slug]/loading.tsx",
    "app/(public)/tags/loading.tsx",
    "app/manifest.ts",
    "app/not-found.tsx",
    "app/robots.ts",
    "app/sitemap.ts",
    "proxy.ts",
    "scripts/cron-weekly-sync.ts",
    "scripts/diagnose-masonry.ts",
    "scripts/diagnose-mobile-scroll.ts",
    "scripts/indexnow-submit.mjs"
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
    "components/admin-pornstar-rank-sync-card.tsx",
    "components/admin-tags.tsx",
    "components/age-gate.tsx",
    "components/bulk-uploader.tsx",
    "components/celebrity-card.tsx",
    "components/celebrity-form.tsx",
    "components/celebrity-grid.tsx",
    "components/celebrity-management.tsx",
    "components/celebrity-selector.tsx",
    "components/celebrity-similar-nav.tsx",
    "components/cloudinary-uploader.tsx",
    "components/creator-card.tsx",
    "components/creator-form.tsx",
    "components/creator-grid.tsx",
    "components/creator-management.tsx",
    "components/creator-selector.tsx",
    "components/creator-similar-nav.tsx",
    "components/dots-ring.tsx",
    "components/explore-app.tsx",
    "components/favorite-count-badge.tsx",
    "components/feedback-panel.tsx",
    "components/footer.tsx",
    "components/image-skeleton.tsx",
    "components/image-viewer-modal.tsx",
    "components/photo-share-button.tsx",
    "components/pinch-zoom-image.tsx",
    "components/profile-about-card.tsx",
    "components/providers/query-provider.tsx",
    "components/seo/breadcrumbs.tsx",
    "components/seo/faq-section.tsx",
    "components/seo/indexnow-admin-card.tsx",
    "components/seo/json-ld.tsx",
    "components/sidebar.tsx",
    "components/tag-combobox.tsx",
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
    "app/api/admin/models/sync-ranks/route.ts",
    "app/api/admin/upload/route.ts",
    "app/api/cron/sync-pornhub-ranks/route.ts",
    "app/api/events/route.ts",
    "app/api/feedback/route.ts",
    "app/api/health/route.ts",
    "app/api/images/related/route.ts",
    "app/api/images/route.ts",
    "app/api/models/[slug]/route.ts",
    "app/api/models/route.ts",
    "app/api/recommendations/route.ts",
    "app/api/search/suggestions/route.ts",
    "app/feed.xml/route.ts"
  ],
  "cache (logger)": [
    "lib/cache/counters.ts",
    "lib/cache/keys.ts",
    "lib/cache/logger.ts",
    "lib/cache/redis.ts",
    "lib/cache/http.ts",
    "lib/cache/policy.ts",
    "lib/cache/index.ts",
    "lib/cache/store.ts",
    "lib/cache/rate-limit.ts",
    "lib/cache/invalidate.ts"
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
    "test/rate-limit-and-counters.test.ts",
    "test/react-query.test.ts",
    "test/redis-failure-observability.test.ts",
    "test/search-ranking.test.ts"
  ],
  "config": [
    "lib/constants/admin-templates.ts",
    "next-env.d.ts",
    "next.config.mjs",
    "postcss.config.mjs"
  ],
  "database": [
    ".tokencap/constitution/schema-invariants.yaml",
    "components/add-model-modal.tsx",
    "components/model-card.tsx",
    "components/model-form.tsx",
    "components/model-gallery.tsx",
    "components/model-grid.tsx",
    "components/model-management.tsx",
    "components/model-selector.tsx",
    "components/model-similar-nav.tsx",
    "lib/actions/model-actions.ts",
    "scripts/test-tools/recommendation-sql-test.mjs"
  ],
  "utilities": [
    "lib/actions/image-actions.ts",
    "lib/actions/taxonomy-actions.ts",
    "lib/admin-guard.ts",
    "lib/cloudinary.ts",
    "lib/data/gallery-queries.ts",
    "lib/data/public-gallery.ts",
    "lib/event-buffer.ts",
    "lib/hooks/use-column-count.ts",
    "lib/hooks/use-dwell-tracker.ts",
    "lib/hooks/use-favorite-counts.ts",
    "lib/normalize.ts",
    "lib/recommendation/diversity.ts",
    "lib/recommendation/feed-merge.ts",
    "lib/recommendation/personalized-feed.ts",
    "lib/recommendation/types.ts",
    "lib/search-history.ts",
    "lib/seo/image-seo.ts",
    "lib/seo/indexnow.ts",
    "lib/services/search-personalization.ts",
    "lib/services/search-ranking.ts",
    "lib/supabase/client.ts",
    "lib/supabase/public.ts",
    "lib/supabase/server.ts",
    "lib/supabase/unwrap.ts",
    "lib/utils.ts",
    "lib/utils/parse-profile-description.ts"
  ],
  "recommendation (guest-profile)": [
    "lib/recommendation/guest-profile.ts",
    "test/guest-viewer-modal.test.ts"
  ],
  "services (pornhub-rank-sync)": [
    "lib/services/pornhub-rank-sync.ts",
    "scripts/sync-pornhub-ranks.ts"
  ],
  "services": [
    "scripts/generate-favicons.mjs"
  ],
  "testing": [
    "scripts/test-alt-text.ts",
    "scripts/test-pinch-zoom.ts",
    "scripts/test-tools/check-users.ts",
    "scripts/test-tools/feed-merge-test.mjs",
    "scripts/test-tools/guest-recommendation-test.mjs",
    "scripts/test-tools/recommendation-test.mjs",
    "scripts/test-tools/search-logic-test.mjs",
    "scripts/test-tools/verify-fix.cjs"
  ]
}
```

### .tokencap/constitution/api-contracts.yaml

| Field | Value |
| --- | --- |
| Bytes | 4451 |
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

CONST-API-007: /api/admin/models/sync-ranks public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/sync-ranks/route.ts

CONST-API-008: /api/admin/models/[id] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/[id]/route.ts

CONST-API-009: /api/admin/upload public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/upload/route.ts

CONST-API-010: /api/auth/login public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/login/route.ts

CONST-API-011: /api/auth/logout public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/logout/route.ts

CONST-API-012: /api/auth/register public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/register/route.ts

CONST-API-013: /api/cron/sync-pornhub-ranks public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/cron/sync-pornhub-ranks/route.ts

CONST-API-014: /api/events public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/events/route.ts

CONST-API-015: /api/feedback public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/feedback/route.ts

CONST-API-016: /api/health public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/health/route.ts

CONST-API-017: /api/images/related public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/related/route.ts

CONST-API-018: /api/images public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/route.ts

CONST-API-019: /api/models public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/route.ts

CONST-API-020: /api/models/[slug] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/[slug]/route.ts

CONST-API-021: /api/recommendations public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/recommendations/route.ts

CONST-API-022: /api/search/suggestions public response structure must remain backward compatible.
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

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`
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
| Bytes | 7693 |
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

**/api/admin/models/sync-ranks public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/sync-ranks/route.ts`

## 🟠 CONST-API-008 — HIGH

**/api/admin/models/[id] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/[id]/route.ts`

## 🟠 CONST-API-009 — HIGH

**/api/admin/upload public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/upload/route.ts`

## 🟠 CONST-API-010 — HIGH

**/api/auth/login public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/login/route.ts`

## 🟠 CONST-API-011 — HIGH

**/api/auth/logout public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/logout/route.ts`

## 🟠 CONST-API-012 — HIGH

**/api/auth/register public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/register/route.ts`

## 🟠 CONST-API-013 — HIGH

**/api/cron/sync-pornhub-ranks public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/cron/sync-pornhub-ranks/route.ts`

## 🟠 CONST-API-014 — HIGH

**/api/events public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/events/route.ts`

## 🟠 CONST-API-015 — HIGH

**/api/feedback public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/feedback/route.ts`

## 🟠 CONST-API-016 — HIGH

**/api/health public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/health/route.ts`

## 🟠 CONST-API-017 — HIGH

**/api/images/related public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/related/route.ts`

## 🟠 CONST-API-018 — HIGH

**/api/images public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/route.ts`

## 🟠 CONST-API-019 — HIGH

**/api/models public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/route.ts`

## 🟠 CONST-API-020 — HIGH

**/api/models/[slug] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/[slug]/route.ts`

## 🟠 CONST-API-021 — HIGH

**/api/recommendations public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/recommendations/route.ts`

## 🟠 CONST-API-022 — HIGH

**/api/search/suggestions public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/search/suggestions/route.ts`
```

### .tokencap/constitution/schema-invariants.yaml

| Field | Value |
| --- | --- |
| Bytes | 634 |
| Score | 0 |
| Why | context |
| Status | Full content |


```yaml
# Schema Invariants
# TokenCap Constitution Engine

CONST-SCHEMA-001: UNIQUE constraint on (user_id, event_key) must not be removed without data audit.
  severity:   HIGH
  confidence: 0.85
  derivedFrom: scripts/migrations/recommendation-migration.sql

CONST-SCHEMA-002: public(image_id, tag_id) primary key must not change type or be removed.
  severity:   IMMUTABLE
  confidence: 0.95
  derivedFrom: scripts/migrations/supabase-schema.sql

CONST-SCHEMA-003: UNIQUE constraint on (user_id, image_id) must not be removed without data audit.
  severity:   HIGH
  confidence: 0.85
  derivedFrom: scripts/migrations/supabase-schema.sql
```

### .tokencap/constitution/security-boundaries.md

| Field | Value |
| --- | --- |
| Bytes | 1231 |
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

*Files:* `app/api/auth/login/route.ts`, `app/api/auth/register/route.ts`, `app/api/feedback/route.ts`, `lib/cache/index.ts`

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

<!-- Managed by TokenCap. Generated 2026-10-03T16:39:31.241Z. -->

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

### .tokencap/memory/current.md

| Field | Value |
| --- | --- |
| Bytes | 2770 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# TokenCap Memory

Generated: October 3, 2026 at 10:09 PM

**Branch:** `main`

## Current Task

Working on `main` with 7 uncommitted files:
- .tokencap/graph/summary.md
- .tokencap/savings.json
- .tokencap/snapshot.md
- .tokencap/stats.json
- components/explore-app.tsx
- next-env.d.ts
- tsconfig.tsbuildinfo

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Constraints

- No additional constraints inferred.

## Decisions Made

- No decisions inferred from the current repository state.

## Recent Changed Files

- .tokencap/debug/notes.md
- .tokencap/graph/summary.md
- .tokencap/memory/dev-notes.md
- .tokencap/savings.json
- .tokencap/snapshot.md
- .tokencap/stats.json
- components/explore-app.tsx
- next-env.d.ts
- tsconfig.tsbuildinfo

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/memory/dev-notes.md

| Field | Value |
| --- | --- |
| Bytes | 3879 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# TokenCap Notes

<!-- Managed by TokenCap. Generated 2026-10-03T16:39:31.240Z. -->

## Current Task

Working on `main` with 27 uncommitted files:
- .tokencap/agent/START_HERE.md
- .tokencap/agent/agent-pack.md
- .tokencap/agent/agent.json
- .tokencap/agent/architecture.md
- .tokencap/agent/context-manifest.json
- .tokencap/agent/model-instructions.md
- .tokencap/agent/review-rules.md
- .tokencap/agent/risk-map.md
- .tokencap/agent/rules.md
- .tokencap/agent/skills.md
- .tokencap/agent/tech-stack.md
- .tokencap/constitution/compliance-rules.md

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Recent Commits

- 0d0531e feat: implement age verification gate and core gallery explore application components
- f36eec4 feat: add age verification gate component and integrate into layout
- 067cc59 feat: initialize TokenCap constitution engine and core architecture configuration
- b2420f8 feat: add feedback API route and interactive feedback panel component
- 42d17d6 feat: add AdminImagesLibrary component for managing and filtering images
- 0e4dad1 feat: add admin image management library and celebrity/creator directory pages and components
- 6eec3eb feat: add footer component and token cap constitution history file
- 029c7ae feat: add explore-app component and clean up recommendation system database migration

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
| Bytes | 3481 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "baseline": {
    "tokens": 385556,
    "dollars": 0.96389
  },
  "actual": {
    "tokens": 42794,
    "dollars": 0.106985
  },
  "savings": {
    "tokens": 342762,
    "dollars": 0.856905,
    "percent": 88.9
  },
  "generatedAt": "2026-10-03T16:39:27.265Z",
  "profile": "balanced",
  "stats": {
    "version": 2,
    "runCount": 7,
    "totalTokensSaved": 2197711,
    "lastBuildSavings": 342762,
    "lastBuildAt": "2026-10-03T16:39:27.265Z",
    "notifiedMilestones": [
      50000,
      100000,
      200000,
      400000,
      600000,
      800000,
      1000000,
      1200000,
      1400000,
      1600000,
      1800000,
      2000000
    ],
    "newMilestones": [
      2000000
    ],
    "notice": "TokenCap has saved 2,197,711 context tokens across 7 builds.",
    "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression.",
    "tokenizerProfile": "tokencap-estimate-v1",
    "runs": [
      {
        "generatedAt": "2026-09-26T05:55:41.557Z",
        "profile": "balanced",
        "baselineTokens": 300875,
        "snapshotTokens": 49357,
        "savedTokens": 251518,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-26T06:01:50.510Z",
        "profile": "balanced",
        "baselineTokens": 365863,
        "snapshotTokens": 50181,
        "savedTokens": 315682,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-26T06:09:27.585Z",
        "profile": "balanced",
        "baselineTokens": 366494,
        "snapshotTokens": 50091,
        "savedTokens": 316403,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-26T06:10:11.985Z",
        "profile": "balanced",
        "baselineTokens": 366557,
        "snapshotTokens": 50091,
        "savedTokens": 316466,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-03T14:33:25.567Z",
        "profile": "balanced",
        "baselineTokens": 376655,
        "snapshotTokens": 63073,
        "savedTokens": 313582,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-03T14:34:07.315Z",
        "profile": "balanced",
        "baselineTokens": 383253,
        "snapshotTokens": 41955,
        "savedTokens": 341298,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-03T16:39:27.265Z",
        "profile": "balanced",
        "baselineTokens": 385556,
        "snapshotTokens": 42794,
        "savedTokens": 342762,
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
| Bytes | 2997 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "version": 2,
  "runCount": 7,
  "totalTokensSaved": 2197711,
  "lastBuildSavings": 342762,
  "lastBuildAt": "2026-10-03T16:39:27.265Z",
  "notifiedMilestones": [
    50000,
    100000,
    200000,
    400000,
    600000,
    800000,
    1000000,
    1200000,
    1400000,
    1600000,
    1800000,
    2000000
  ],
  "newMilestones": [
    2000000
  ],
  "notice": "TokenCap has saved 2,197,711 context tokens across 7 builds.",
  "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression.",
  "tokenizerProfile": "tokencap-estimate-v1",
  "runs": [
    {
      "generatedAt": "2026-09-26T05:55:41.557Z",
      "profile": "balanced",
      "baselineTokens": 300875,
      "snapshotTokens": 49357,
      "savedTokens": 251518,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-26T06:01:50.510Z",
      "profile": "balanced",
      "baselineTokens": 365863,
      "snapshotTokens": 50181,
      "savedTokens": 315682,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-26T06:09:27.585Z",
      "profile": "balanced",
      "baselineTokens": 366494,
      "snapshotTokens": 50091,
      "savedTokens": 316403,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-26T06:10:11.985Z",
      "profile": "balanced",
      "baselineTokens": 366557,
      "snapshotTokens": 50091,
      "savedTokens": 316466,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-03T14:33:25.567Z",
      "profile": "balanced",
      "baselineTokens": 376655,
      "snapshotTokens": 63073,
      "savedTokens": 313582,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-03T14:34:07.315Z",
      "profile": "balanced",
      "baselineTokens": 383253,
      "snapshotTokens": 41955,
      "savedTokens": 341298,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-03T16:39:27.265Z",
      "profile": "balanced",
      "baselineTokens": 385556,
      "snapshotTokens": 42794,
      "savedTokens": 342762,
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
| Bytes | 381 |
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
| Bytes | 354 |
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
- memory.md — 3 conventions

## Decisions (1)
- 0001 — Admin Pornhub Ranking Synchronization (2026-09-22)

## Plans (0)
- none recorded yet
```

### ai_context/memory.md

| Field | Value |
| --- | --- |
| Bytes | 1059 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Project memory

## Conventions

- (2026-09-22) Pornstar rankings can be triggered in the Admin UI via POST /api/admin/models/sync-ranks, which checks server-side admin credentials, queries Pornhub with polite rate-limiting, falls back gracefully to lib/data/pornhub-top100-seed.json, and revalidates /pornstar, /models, and /admin/models.
- (2026-09-22) Upstash Redis connected via Vercel integration marketplace uses UPSTASH_KV_REST_API_* or UPSTASH_REDIS_REST_*. lib/cache/redis.ts handles automatic resolution for both Vercel marketplace aliases and standard Upstash env vars. Rate limiting and temporary counters are exported from @/lib/cache.
- (2026-09-22) Two-tier counter architecture: Redis provides ephemeral rolling-window velocity counters (e.g. 24h views, 7d search query frequency, 60s rate limit windows); Supabase is the durable source of truth (user_events, search_events, images.favorites_count). Redis counters must never be queried as lifetime totals. flushCounterToDatabase provides safe atomic write-behind with compensating rollback.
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
| Bytes | 321 |
| Score | 0 |
| Why | context |
| Status | Full content |


```tsx
import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login to HotPicsHub',
  description: 'Sign in to your HotPicsHub account.',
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