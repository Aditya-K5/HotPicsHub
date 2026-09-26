<!-- TokenCap v1.6 Savings: baseline 366,557 tok → actual 50,091 tok (86.3% saved) -->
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
| Generated | 2026-09-26T06:10:10.032Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed(1) - Copy |
| Profile | balanced |
| Selected files | 36 |
| Source bytes | 219995 |
| Estimated source tokens | 56308 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | package.json > components/image-skeleton.tsx > components/profile-about-card.tsx > lib/hooks/use-column-count.ts > lib/utils.ts |
| Primary anchors | package.json, components/image-skeleton.tsx, components/profile-about-card.tsx |
| Changed files | 15 |
| TODO notes | 0 |
| File budget used | 40% |
| Source budget used | 100% |
| Token estimate | 56308 |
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
e0a380b feat: add forms, modals, and public profile pages for creators, models, and celebrities
3b17cbd feat: add dynamic profile pages and footer component
dc53b2b feat: add model gallery, explore app, and recommendation queries
9178205 feat: add admin dashboard page and explore application component
f752674 feat: add tag pages, gallery queries, and tokencap configuration
2f9ae21 feat: add categories page and components for celebrities, creators, and models
63370e0 feat: create ExploreApp component for interactive gallery browsing and search
05eae7c feat: add ExploreApp component for gallery search, filtering, and recommendations
```

Status:
```text
 M .gitignore
 M app/(public)/celebrity/[slug]/page.tsx
 M app/(public)/creator/[slug]/page.tsx
 M app/(public)/models/[slug]/page.tsx
 M components/explore-app.tsx
 M components/image-skeleton.tsx
 M components/model-gallery.tsx
 M components/profile-about-card.tsx
 M lib/utils.ts
 M lib/utils/parse-profile-description.ts
 M package.json
 M tsconfig.tsbuildinfo
?? .tokencap/
?? lib/hooks/use-column-count.ts
?? scripts/diagnose-masonry.ts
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
app/api/health/
app/api/images/
app/api/images/related/
app/api/models/
app/api/models/[slug]/
app/api/recommendations/
app/api/search/
app/api/search/suggestions/
app/feed.xml/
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
app/api/health/route.ts
app/api/images/related/route.ts
app/api/images/route.ts
app/api/models/[slug]/route.ts
app/api/models/route.ts
app/api/recommendations/route.ts
app/api/search/suggestions/route.ts
app/feed.xml/route.ts
app/globals.css
app/layout.tsx
... 152 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| package.json | 1261 | 190 | changed, project-metadata |
| components/image-skeleton.tsx | 8549 | 120 | changed |
| components/profile-about-card.tsx | 3677 | 120 | changed |
| lib/hooks/use-column-count.ts | 2362 | 120 | changed |
| lib/utils.ts | 3762 | 120 | changed |
| lib/utils/parse-profile-description.ts | 2382 | 120 | changed |
| scripts/diagnose-masonry.ts | 7529 | 120 | changed |
| app/(public)/celebrity/[slug]/page.tsx | 13937 | 119 | changed |
| app/(public)/creator/[slug]/page.tsx | 13754 | 119 | changed |
| app/(public)/models/[slug]/page.tsx | 15410 | 119 | changed |
| components/model-gallery.tsx | 13862 | 119 | changed |
| components/explore-app.tsx | 72552 | 114 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| .tokencap/agent/START_HERE.md | 1242 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2012 | 70 | project-metadata |
| tsconfig.json | 647 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/agent/architecture.md | 1074 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1638 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| scripts/test-alt-text.ts | 5610 | 18 | test |
| scripts/test-pinch-zoom.ts | 8906 | 18 | test |
| scripts/test-tools/check-users.ts | 2400 | 18 | test |
| scripts/test-tools/feed-merge-test.mjs | 7080 | 18 | test |
| scripts/test-tools/guest-recommendation-test.mjs | 5375 | 18 | test |
| scripts/test-tools/recommendation-sql-test.mjs | 2110 | 18 | test |
| scripts/test-tools/recommendation-test.mjs | 5358 | 18 | test |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| test/admin-invalidation-wiring.test.ts | 4462 | 18 | test |
| test/cache-invalidation.test.ts | 3318 | 18 | test |
| test/cache-keys.test.ts | 4865 | 18 | test |
| .tokencap/agent/detail/index.md | 463 | 0 | context |
| .vercel/project.json | 120 | 0 | context |
| .vscode/settings.json | 122 | 0 | context |
| app/(public)/celebrities/page.tsx | 119 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |

## Changed Files

-  M .gitignore
-  M app/(public)/celebrity/[slug]/page.tsx
-  M app/(public)/creator/[slug]/page.tsx
-  M app/(public)/models/[slug]/page.tsx
-  M components/explore-app.tsx
-  M components/image-skeleton.tsx
-  M components/model-gallery.tsx
-  M components/profile-about-card.tsx
-  M lib/utils.ts
-  M lib/utils/parse-profile-description.ts
-  M package.json
-  M tsconfig.tsbuildinfo
- ?? .tokencap/
- ?? lib/hooks/use-column-count.ts
- ?? scripts/diagnose-masonry.ts

## Git Diff Snippets

### Unstaged Changes Diff

```diff
diff --git a/.gitignore b/.gitignore
index 11f6297..e16acf5 100644
--- a/.gitignore
+++ b/.gitignore
@@ -15,3 +15,9 @@ node_modules
 .DS_Store
 .vercel
 .env*
+.env.local
+.env.local.example
+
+# Screenshots from the masonry layout diagnostic
+# (scripts/diagnose-masonry.ts)
+masonry-diagnostic/
diff --git a/app/(public)/celebrity/[slug]/page.tsx b/app/(public)/celebrity/[slug]/page.tsx
index 8982f04..b464a20 100644
--- a/app/(public)/celebrity/[slug]/page.tsx
+++ b/app/(public)/celebrity/[slug]/page.tsx
@@ -31,7 +31,7 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
 
   const { stats, text } = parseDescription(celebrity.description || '')
   let seoDescription = text || `View all high-resolution nude photos, leaked sex pics, and verified galleries of ${celebrity.name} on HotPicsHub.`
-  
+
   if (Object.keys(stats).length > 0) {
     const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
     seoDescription = `${celebrity.name} celebrity photos & bio (${statsStr}). ${seoDescription}`
@@ -194,18 +194,18 @@ export default async function CelebrityProfilePage({ params }: Props) {
 
   const celebrityHeader = (
     <header className="border-b border-border/60 bg-background">
-      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
+      <div className="mx-auto max-w-[1500px] px-4 py-4 md:py-5 md:px-8">
         <Breadcrumbs
           items={[
             { name: 'Home', href: '/' },
             { name: 'Celebrities', href: '/celebrity' },
             { name: celebrity.name },
           ]}
-          className="mb-4"
+          className="mb-3"
         />
 
-        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
-          <div className="flex items-center gap-5">
+        <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
+          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
             {/* Thumbnail */}
             <div
               className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
@@ -313,21 +313,21 @@ export default async function CelebrityProfilePage({ params }: Props) {
     },
     ...(Object.keys(stats).length > 0
       ? [
-          {
-            question: `What are ${celebrity.name}'s bio details?`,
-            answer: `${celebrity.name}'s recorded details: ${Object.entries(stats)
-              .map(([k, v]) => `${k}: ${v}`)
-              .join(', ')}.`,
-          },
-        ]
+        {
+          question: `What are ${celebrity.name}'s bio details?`,
+          answer: `${celebrity.name}'s recorded details: ${Object.entries(stats)
+            .map(([k, v]) => `${k}: ${v}`)
+            .join(', ')}.`,
+        },
+      ]
       : []),
     {
       question: `What categories does ${celebrity.name} appear in?`,
       answer:
         celebrityCategories.length > 0
           ? `${celebrity.name} is featured across multiple categories including ${celebrityCategories
-              .map((c) => c.name)
-              .join(', ')}.`
+            .map((c) => c.name)
+            .join(', ')}.`
           : `${celebrity.name} is featured in our verified celebrity galleries on HotPicsHub.`,
     },
   ]
diff --git a/app/(public)/creator/[slug]/page.tsx b/app/(public)/creator/[slug]/page.tsx
index c939cd3..30e8b1c 100644
--- a/app/(public)/creator/[slug]/page.tsx
+++ b/app/(public)/creator/[slug]/page.tsx
@@ -31,7 +31,7 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
 
   const { stats, text } = parseDescription(creator.description || '')
   let seoDescription = text || `View all high-resolution nude photos, leaked sex pics, and verified galleries of ${creator.name} on HotPicsHub.`
-  
+
   if (Object.keys(stats).length > 0) {
     const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
     seoDescription = `${creator.name} content creator photos & bio (${statsStr}). ${seoDescription}`
@@ -194,18 +194,18 @@ export default async function CreatorProfilePage({ params }: Props) {
 
   const creatorHeader = (
     <header className="border-b border-border/60 bg-background">
-      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
+      <div className="mx-auto max-w-[1500px] px-4 py-4 md:py-5 md:px-8">
         <Breadcrumbs
           items={[
             { name: 'Home', href: '/' },
             { name: 'Creators', href: '/creator' },
             { name: creator.name },
           ]}
-          className="mb-4"
+          className="mb-3"
         />
 
-        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
-          <div className="flex items-center gap-5">
+        <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
+          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
             {/* Thumbnail */}
             <div
               className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
@@ -313,21 +313,21 @@ export default async function CreatorProfilePage({ params }: Props) {
     },
     ...(Object.keys(stats).length > 0
       ? [
-          {
-            question: `What are ${creator.name}'s bio details?`,
-            answer: `${creator.name}'s recorded details: ${Object.entries(stats)
-              .map(([k, v]) => `${k}: ${v}`)
-              .join(', ')}.`,
-          },
-        ]
+        {
+          question: `What are ${creator.name}'s bio details?`,
+          answer: `${creator.name}'s recorded details: ${Object.entries(stats)
+            .map(([k, v]) => `${k}: ${v}`)
+            .join(', ')}.`,
+        },
+      ]
       : []),
     {
       question: `What categories does ${creator.name} appear in?`,
       answer:
         creatorCategories.length > 0
           ? `${creator.name} is featured across multiple categories including ${creatorCategories
-              .map((c) => c.name)
-              .join(', ')}.`
+            .map((c) => c.name)
+            .join(', ')}.`
           : `${creator.name} is featured in our verified creator galleries on HotPicsHub.`,
     },
   ]
diff --git a/app/(public)/models/[slug]/page.tsx b/app/(public)/models/[slug]/page.tsx
index 89d807d..394b8aa 100644
--- a/app/(public)/models/[slug]/page.tsx
+++ b/app/(public)/models/[slug]/page.tsx
@@ -80,7 +80,7 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
 
   const { stats, text } = parseDescription(model.description || '')
   let seoDescription = text || `View all high-resolution nude photos and porn pics of ${model.name} on HotPicsHub.`
-  
+
   if (Object.keys(stats).length > 0) {
     const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
     seoDescription = `${model.name} photos, bio & body measurements (${statsStr}). ${seoDescription}`
@@ -245,18 +245,18 @@ export default async function ModelPage({ params }: Props) {
 
   const modelHeader = (
     <header className="border-b border-border/60 bg-background">
-      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
+      <div className="mx-auto max-w-[1500px] px-4 py-4 md:py-5 md:px-8">
         <Breadcrumbs
           items={[
             { name: 'Home', href: '/' },
             { name: 'Pornstars', href: '/pornstar' },
             { name: model.name },
           ]}
-          className="mb-4"
+          className="mb-3"
         />
 
-        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
-          <div className="flex items-center gap-5">
+        <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
+          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
             {/* Thumbnail */}
             <div
               className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
@@ -332,26 +332,26 @@ export default async function ModelPage({ params }: Props) {
     },
     ...(Object.keys(stats).length > 0
       ? [
-          {
-            question: `What are ${model.name}'s bio stats and body measurements?`,
-            answer: `${model.name}'s recorded details: ${Object.entries(stats)
-              .map(([k, v]) => `${k}: ${v}`)
-              .join(', ')}.`,
-          },
-        ]
+        {
+          question: `What are ${model.name}'s bio stats and body measurements?`,
+          answer: `${model.name}'s recorded details: ${Object.entries(stats)
+            .map(([k, v]) => `${k}: ${v}`)
+            .join(', ')}.`,
+        },
+      ]
       : [
-          {
-            question: `What are ${model.name}'s body measurements?`,
-            answer: `Body measurements and profile physical statistics for ${model.name} are updated as verified data becomes available from official modeling agencies and verified profiles.`,
-          },
-        ]),
+        {
+          question: `What are ${model.name}'s body measurements?`,
+          answer: `Body measurements and profile physical statistics for ${model.name} are updated as verified data becomes available from official modeling agencies and verified profiles.`,
+        },
+      ]),
     {
       question: `What categories does ${model.name} appear in?`,
       answer:
         modelCategories.length > 0
           ? `${model.name} is featured across multiple categories including ${modelCategories
-              .map((c) => c.name)
-              .join(', ')}.`
+            .map((c) => c.name)
+            .join(', ')}.`
           : `${model.name} is featured in our top curated adult model galleries on HotPicsHub.`,
     },
   ]
diff --git a/components/explore-app.tsx b/components/explore-app.tsx
index 02e95fe..322c1a9 100644
--- a/components/explore-app.tsx
+++ b/components/explore-app.tsx
@@ -28,8 +28,9 @@ import {
 import { CldImage } from 'next-cloudinary'
 import { formatImageAltText } from '@/lib/seo/image-seo'
 import { ImageGridSkeleton } from '@/components/image-skeleton'
-import { shuffleArray } from '@/lib/utils'
+import { shuffleArray, distributeIntoColumns, heightRatio } from '@/lib/utils'
 import { queueEvent } from '@/lib/event-buffer'
+import { useColumnCount } from '@/lib/hooks/use-column-count'
 import { mergePersonalizedFeed } from '@/lib/recommendation/feed-merge'
 import { useSearchSuggestions, useRecommendations } from '@/lib/queries'
 import {
@@ -602,16 +603,20 @@ export function ExploreApp({
     return allCurrentImages.slice(0, visibleCount)
   }, [allCurrentImages, visibleCount])
 
-  // Group rendered images into stable batches of INITIAL_BATCH_SIZE (24 images).
-  // Each batch renders in its own CSS multi-column container so that as more
-  // images load on scroll, existing columns never re-flow or rearrange.
-  const imageBatches = useMemo(() => {
-    const batches: GalleryImage[][] = []
-    for (let i = 0; i < renderedImages.length; i += INITIAL_BATCH_SIZE) {
-      batches.push(renderedImages.slice(i, i + INITIAL_BATCH_SIZE))
-    }
-    return batches
-  }, [renderedImages, INITIAL_BATCH_SIZE])
+  // Masonry packing. Every card is appended to whichever column is currently
+  // the shortest, so the wall stays continuous no matter how many pages load.
+  //
+  // This replaces the old "one CSS multi-column box per 24-card batch" trick.
+  // That approach left a ragged band (measured up to ~740px of dead space) at
+  // every batch boundary because each box re-balanced only its own 24 cards.
+  // Packing in JS is prefix-stable — appending a batch can never reposition a
+  // card that is already on screen — so the original goal (no re-flow while
+  // scrolling) still holds, without the seams.
+  const columnCount = useColumnCount()
+  const imageColumns = useMemo(
+    () => distributeIntoColumns(renderedImages, columnCount, heightRatio),
+    [renderedImages, columnCount]
+  )
 
   const hasMoreImages = visibleCount < allCurrentImages.length
   const sentinelRef = useRef<HTMLDivElement>(null)
@@ -1123,7 +1128,7 @@ export function ExploreApp({
               <main className={compactHeader
                 ? 'mx-auto max-w-[1500px] px-4 pb-10 pt-3 md:px-8'
                 : headerContent
-                  ? 'mx-auto max-w-[1500px] px-4 pb-16 pt-6 md:px-8'
+                  ? 'mx-auto max-w-[1500px] px-4 pb-16 pt-3 sm:pt-4 md:px-8'
                   : 'px-4 pb-16 pt-4 md:px-6 md:pt-6'
               }>
                 {/* ── Results header ─────────────────────────────────────── */}
@@ -1211,14 +1216,10 @@ export function ExploreApp({
                 {searching ? (
                   <ImageGridSkeleton count={12} />
                 ) : (
-                  <div ref={galleryRef}>
-                    {imageBatches.map((batch, batchIdx) => (
-                      <div
-                        key={batchIdx}
-                        className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4 touch-pan-y"
-                      >
-                        {batch.map((image, idxWithinBatch) => {
-                          const idx = batchIdx * INITIAL_BATCH_SIZE + idxWithinBatch
+                  <div ref={galleryRef} className="flex gap-3 touch-pan-y md:gap-4">
+                    {imageColumns.map((column, columnIdx) => (
+                      <div key={columnIdx} className="flex min-w-0 flex-1 flex-col">
+                        {column.map(({ item: image, index: idx }) => {
                           const isAboveTheFold = idx < 4
                           const itemAspectRatio = image.width && image.height
                             ? `${image.width} / ${image.height}`
diff --git a/components/image-skeleton.tsx b/components/image-skeleton.tsx
index 65ac2ae..67531c0 100644
--- a/components/image-skeleton.tsx
+++ b/components/image-skeleton.tsx
@@ -1,4 +1,8 @@
+'use client'
+
 import * as React from 'react'
+import { distributeIntoColumns } from '@/lib/utils'
+import { useColumnCount } from '@/lib/hooks/use-column-count'
 
 // ---------------------------------------------------------------------------
 // Base shimmer block — accepts both className AND style
@@ -39,10 +43,28 @@ export function ImageSkeleton({ index = 0 }: { index?: number }) {
 // Masonry grid of image skeletons — matches real gallery columns exactly
 // ---------------------------------------------------------------------------
 export function ImageGridSkeleton({ count = 12 }: { count?: number }) {
+  const columnCount = useColumnCount()
+
+  // Pack the placeholders with the same shortest-column rule as the real
+  // gallery and the same height profile, so the loading silhouette — including
+  // the ragged bottom edge — matches the wall that replaces it.
+  const columns = React.useMemo(() => {
+    const placeholders = Array.from({ length: count }, (_, i) => i)
+    return distributeIntoColumns(
+      placeholders,
+      columnCount,
+      (index) => HEIGHTS[index % HEIGHTS.length] / 320
+    )
+  }, [count, columnCount])
+
   return (
-    <div className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
-      {Array.from({ length: count }).map((_, i) => (
-        <ImageSkeleton key={i} index={i} />
+    <div className="flex gap-3 md:gap-4">
+      {columns.map((column, columnIdx) => (
+        <div key={columnIdx} className="flex min-w-0 flex-1 flex-col">
+          {column.map(({ item: index }) => (
+            <ImageSkeleton key={index} index={index} />
+          ))}
+        </div>
       ))}
     </div>
   )
diff --git a/components/model-gallery.tsx b/components/model-gallery.tsx
index 2151ec2..f676ecd 100644
--- a/components/model-gallery.tsx
+++ b/components/model-gallery.tsx
@@ -2,7 +2,8 @@
 
 import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
 import { Heart, ImageOff, Loader2, Shuffle } from 'lucide-react'
-import { shuffleArray } from '@/lib/utils'
+import { shuffleArray, distributeIntoColumns, heightRatio } from '@/lib/utils'
+import { useColumnCount } from '@/lib/hooks/use-column-count'
 import { toast } from 'sonner'
 import { toggleFavorite, incrementViewCount } from '@/lib/actions/image-actions'
 import { CldImage } from 'next-cloudinary'
@@ -62,14 +63,14 @@ export function ModelGallery({
   const [shuffledImages, setShuffledImages] = useState<GalleryImage[] | null>(null)
   const renderedImages = shuffledImages ?? images
 
-  const BATCH_SIZE = 24
-  const imageBatches = useMemo(() => {
-    const batches: GalleryImage[][] = []
-    for (let i = 0; i < renderedImages.length; i += BATCH_SIZE) {
-      batches.push(renderedImages.slice(i, i + BATCH_SIZE))
-    }
-    return batches
-  }, [renderedImages])
+  // Masonry packing — same approach as ExploreApp: each card joins the
+  // currently shortest column, so there are no batch seams and appending a page
+  // of results never moves a card that is already on screen.
+  const columnCount = useColumnCount()
+  const imageColumns = useMemo(
+    () => distributeIntoColumns(renderedImages, columnCount, heightRatio),
+    [renderedImages, columnCount]
+  )
 
   function handleSurpriseMe() {
     setShuffledImages(shuffleArray(images))
@@ -234,14 +235,10 @@ export function ModelGallery({
       </div>
 
       {/* Masonry gallery — identical to ExploreApp */}
-      <div ref={galleryRef}>
-        {imageBatches.map((batch, batchIdx) => (
-          <div
-            key={batchIdx}
-            className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4 touch-pan-y"
-          >
-            {batch.map((image, idxWithinBatch) => {
-              const idx = batchIdx * BATCH_SIZE + idxWithinBatch
+      <div ref={galleryRef} className="flex gap-3 touch-pan-y md:gap-4">
+        {imageColumns.map((column, columnIdx) => (
+          <div key={columnIdx} className="flex min-w-0 flex-1 flex-col">
+            {column.map(({ item: image, index: idx }) => {
               const isAboveTheFold = idx < 4
               const itemAspectRatio = image.width && image.height
                 ? `${image.width} / ${image.height}`
diff --git a/components/profile-about-card.tsx b/components/profile-about-card.tsx
index b35ef5d..cf84760 100644
--- a/components/profile-about-card.tsx
+++ b/components/profile-about-card.tsx
@@ -1,3 +1,7 @@
+'use client'
+
+import { useState, useRef, useEffect, useCallback } from 'react'
+
 interface ProfileAboutCardProps {
   name: string
   stats: Record<string, string>
@@ -13,47 +17,85 @@ export function ProfileAboutCard({
 }: ProfileAboutCardProps) {
   const hasStats = Object.keys(stats).length > 0
   const hasText = !!text && text.trim().length > 0
+  const scrollRef = useRef<HTMLDivElement>(null)
+  const [canScroll, setCanScroll] = useState(false)
+  const [isAtBottom, setIsAtBottom] = useState(false)
+
+  const checkScroll = useCallback(() => {
+    const el = scrollRef.current
+    if (!el) return
+    const overflows = el.scrollHeight > el.clientHeight + 4
+    setCanScroll(overflows)
+    setIsAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight <= 4)
+  }, [])
+
+  useEffect(() => {
+    checkScroll()
+    const el = scrollRef.current
+    if (!el) return
+
+    const handleScroll = () => {
+      setIsAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight <= 4)
+    }
+
+    el.addEventListener('scroll', handleScroll, { passive: true })
+    window.addEventListener('resize', checkScroll)
+    return () => {
+      el.removeEventListener('scroll', handleScroll)
+      window.removeEventListener('resize', checkScroll)
+    }
+  }, [checkScroll, stats, text])
 
   if (!hasStats && !hasText) return null
 
   return (
     <div
-      className={`flex flex-col shrink-0 w-full sm:w-80 md:w-96 sm:ml-auto rounded-2xl border border-border/50 bg-black/40 p-4 shadow-sm backdrop-blur-md ${className}`}
+      className={`relative flex flex-col shrink-0 w-full sm:w-72 md:w-80 sm:ml-auto rounded-xl border border-border/50 bg-black/40 p-3 shadow-sm backdrop-blur-md transition-all ${className}`}
     >
-      <h2 className="text-xs sm:text-sm font-semibold tracking-tight text-foreground pb-2 border-b border-border/40 mb-2.5 flex items-center justify-between">
-        <span>About {name}</span>
-      </h2>
-
-      <div
-        className="max-h-52 overflow-y-auto pr-1.5 space-y-2.5"
-        style={{
-          scrollbarWidth: 'thin',
-          scrollbarColor: 'rgba(255,255,255,0.2) transparent',
-        }}
-      >
-        {hasStats && (
-          <div className="flex flex-col gap-1.5 text-sm">
-            {Object.entries(stats).map(([key, val]) => (
-              <div
-                key={key}
-                className="flex items-center justify-between gap-4 text-xs sm:text-sm py-0.5"
-              >
-                <span className="text-muted-foreground">{key}</span>
-                <span className="font-semibold text-foreground text-right">
-                  {val}
-                </span>
-              </div>
-            ))}
-          </div>
+      <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-border/40 text-xs">
+        <h2 className="font-semibold tracking-tight text-foreground truncate mr-2">
+          About {name}
+        </h2>
+        {canScroll && (
+          <span className="shrink-0 text-[10px] text-muted-foreground/70 font-medium">
+            {isAtBottom ? 'Top ↑' : 'Scroll ↓'}
+          </span>
         )}
+      </div>
+
+      <div className="relative">
+        <div
+          ref={scrollRef}
+          className="max-h-[84px] sm:max-h-[88px] overflow-y-auto pr-1.5 space-y-1.5 text-xs [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/25 hover:[&::-webkit-scrollbar-thumb]:bg-white/40"
+        >
+          {hasStats && (
+            <div className="flex flex-col divide-y divide-border/20 text-xs">
+              {Object.entries(stats).map(([key, val]) => (
+                <div
+                  key={key}
+                  className="flex items-center justify-between gap-3 py-1 first:pt-0 last:pb-0"
+                >
+                  <span className="text-muted-foreground shrink-0">{key}</span>
+                  <span className="font-medium text-foreground text-right truncate pl-2">
+                    {val}
+                  </span>
+                </div>
+              ))}
+            </div>
+          )}
+
+          {hasText && (
+            <div className={hasStats ? 'border-t border-border/30 pt-1.5 mt-1.5' : ''}>
+              <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">
+                {text}
+              </p>
+            </div>
+          )}
+        </div>
 
-        {hasText && (
-          <>
-            {hasStats && <div className="border-t border-border/30 pt-1" />}
-            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
-              {text}
-            </p>
-          </>
+        {/* Bottom fade hint when scrollable content remains */}
+        {canScroll && !isAtBottom && (
+          <div className="pointer-events-none absolute bottom-0 left-0 right-1.5 h-3.5 bg-gradient-to-t from-black/80 to-transparent rounded-b" />
         )}
       </div>
     </div>
diff --git a/lib/utils.ts b/lib/utils.ts
index 88f48b6..f3cf66a 100644
--- a/lib/utils.ts
+++ b/lib/utils.ts
@@ -25,3 +25,78 @@ export function shuffleArray<T>(items: readonly T[]): T[] {
   return arr
 }
 
+// ---------------------------------------------------------------------------
+// Masonry packing
+// ---------------------------------------------------------------------------
+
+/** The aspect information a masonry card needs to be placed. */
+export type AspectRatioInput = {
+  width?: number | null
+  height?: number | null
+  /** Legacy ratio bucket used when the real pixel size is unknown. */
+  ratio?: string | null
+}
+
+/** Height ÷ width for a portrait (3:4) card — also the safe default. */
+export const PORTRAIT_HEIGHT_RATIO = 4 / 3
+/** Height ÷ width for a landscape (4:3) card. */
+export const LANDSCAPE_HEIGHT_RATIO = 3 / 4
+
+/**
+ * Relative height of a card, expressed as `height / width`. This is only used
+ * to decide *which column* a card belongs to — the browser still sizes the
+ * real card from the image's own `width`/`height`, so the two never disagree.
+ */
+export function heightRatio(image: AspectRatioInput): number {
+  if (image.width && image.height && image.width > 0 && image.height > 0) {
+    return image.height / image.width
+  }
+  if (image.ratio === 'aspect-[4/3]') return LANDSCAPE_HEIGHT_RATIO
+  return PORTRAIT_HEIGHT_RATIO
+}
+
+/** Vertical gutter cost in the sa

/* ...truncated for capsule budget... */
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### package.json

| Field | Value |
| --- | --- |
| Bytes | 1261 |
| Score | 190 |
| Why | changed, project-metadata |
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

### components/image-skeleton.tsx

| Field | Value |
| --- | --- |
| Bytes | 8549 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import * as React from 'react'
import { distributeIntoColumns } from '@/lib/utils'
import { useColumnCount } from '@/lib/hooks/use-column-count'

// ---------------------------------------------------------------------------
// Base shimmer block — accepts both className AND style
// ---------------------------------------------------------------------------
export function Skeleton({
  className = '',
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      style={style}
      className={`relative overflow-hidden rounded-lg bg-muted/80 before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.6s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/8 before:to-transparent dark:before:via-white/5 ${className}`}
    />
  )
}

// ---------------------------------------------------------------------------
// Single masonry image skeleton — varied heights mimic real photo cards
// ---------------------------------------------------------------------------
const HEIGHTS = [260, 350, 290, 390, 230, 320, 370, 250, 310, 280, 340, 220]

export function ImageSkeleton({ index = 0 }: { index?: number }) {
  const height = HEIGHTS[index % HEIGHTS.length]
  return (
    <div className="mb-3 break-inside-avoid md:mb-4">
      <Skeleton
        className="w-full rounded-[16px] border border-border/30"
        style={{ height }}
      />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Masonry grid of image skeletons — matches real gallery columns exactly
// ---------------------------------------------------------------------------
export function ImageGridSkeleton({ count = 12 }: { count?: number }) {
  const columnCount = useColumnCount()

  // Pack the placeholders with the same shortest-column rule as the real
  // gallery and the same height profile, so the loading silhouette — including
  // the ragged bottom edge — matches the wall that replaces it.
  const columns = React.useMemo(() => {
    const placeholders = Array.from({ length: count }, (_, i) => i)
    return distributeIntoColumns(
      placeholders,
      columnCount,
      (index) => HEIGHTS[index % HEIGHTS.length] / 320
    )
  }, [count, columnCount])

  return (
    <div className="flex gap-3 md:gap-4">
      {columns.map((column, columnIdx) => (
        <div key={columnIdx} className="flex min-w-0 flex-1 flex-col">
          {column.map(({ item: index }) => (
            <ImageSkeleton key={index} index={index} />
          ))}
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Model card skeleton — portrait 3/4 matching real ModelCard
// ---------------------------------------------------------------------------
export function ModelCardSkeleton() {
  return (
    <Skeleton className="w-full rounded-xl" style={{ aspectRatio: '3/4' }} />
  )
}

// ---------------------------------------------------------------------------
// Model grid skeleton
// ---------------------------------------------------------------------------
export function ModelGridSkeleton({ count = 15 }: { count?: number }) {
  return (
    <div className="space-y-6">
      {/* Toolbar skeleton */}
      <div className="rounded-xl border border-border/40 bg-muted/20 p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex gap-2">
            <Skeleton className="h-8 w-24 rounded-lg" />
            <Skeleton className="h-8 w-20 rounded-lg" />
            <Skeleton className="h-8 w-24 rounded-lg hidden sm:block" />
          </div>
          <Skeleton className="h-9 w-48 rounded-lg" />
        </div>
        <Skeleton className="h-6 w-full rounded" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
        {Array.from({ length: count }).map((_, i) => (
          <ModelCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Category card skeleton — 16/10
// ---------------------------------------------------------------------------
export function CategoryCardSkeleton() {
  return (
    <Skeleton className="w-full rounded-xl" style={{ aspectRatio: '16/10' }} />
  )
}

// ---------------------------------------------------------------------------
// Category grid skeleton
// ---------------------------------------------------------------------------
export function CategoryGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <CategoryCardSkeleton key={i} />
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Page header skeleton
// ---------------------------------------------------------------------------
export function PageHeaderSkeleton({ withCount = true }: { withCount?: boolean }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <Skeleton className="h-9 w-48 md:h-10" />
      {withCount && <Skeleton className="h-4 w-20" />}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Model detail header skeleton
// ---------------------------------------------------------------------------
export function ModelHeaderSkeleton() {
  return (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
        <Skeleton className="mb-4 h-4 w-24" />
        <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-5">
            <Skeleton className="size-20 shrink-0 rounded-xl" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-8 w-48 md:h-9 md:w-64" />
              <Skeleton className="h-4 w-72" />
              <Skeleton className="h-4 w-56" />
            </div>
          </div>
          <div className="sm:ml-auto flex flex-col gap-2 min-w-[200px] rounded-xl border border-border/40 bg-muted/30 p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between gap-6">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

// ---------------------------------------------------------------------------
// Full app shell skeleton — header + sidebar + slot for page content
// ---------------------------------------------------------------------------
export function AppShellSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="relative mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 md:justify-start md:gap-6 md:px-6">
          <Skeleton className="size-9 shrink-0 rounded-full md:hidden" />
          <div className="flex flex-1 items-center justify-center md:flex-none md:justify-start">
            <Skeleton className="h-6 w-28 shrink-0 rounded-md" />
          </div>
          <Skeleton className="mx-auto hidden h-10 w-full max-w-xl rounded-lg md:block" />
          <div className="flex shrink-0 items-center gap-2">
            <Skeleton className="size-9 rounded-full md:hidden" />
            <Skeleton className="hidden h-8 w-16 rounded-full md:block" />
            <Skeleton className="size-9 rounded-full" />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px]">
        {/* Sidebar */}
        <div className="hidden w-[72px] shrink-0 border-r border-border/60 md:block">
          <div className="flex flex-col items-center gap-3 py-4 px-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="size-12 rounded-xl" />
            ))}
          </div>
        </div>
        {/* Page content */}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
```

### components/profile-about-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 3677 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useRef, useEffect, useCallback } from 'react'

interface ProfileAboutCardProps {
  name: string
  stats: Record<string, string>
  text?: string
  className?: string
}

export function ProfileAboutCard({
  name,
  stats,
  text,
  className = '',
}: ProfileAboutCardProps) {
  const hasStats = Object.keys(stats).length > 0
  const hasText = !!text && text.trim().length > 0
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScroll, setCanScroll] = useState(false)
  const [isAtBottom, setIsAtBottom] = useState(false)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const overflows = el.scrollHeight > el.clientHeight + 4
    setCanScroll(overflows)
    setIsAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight <= 4)
  }, [])

  useEffect(() => {
    checkScroll()
    const el = scrollRef.current
    if (!el) return

    const handleScroll = () => {
      setIsAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight <= 4)
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll, stats, text])

  if (!hasStats && !hasText) return null

  return (
    <div
      className={`relative flex flex-col shrink-0 w-full sm:w-72 md:w-80 sm:ml-auto rounded-xl border border-border/50 bg-black/40 p-3 shadow-sm backdrop-blur-md transition-all ${className}`}
    >
      <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-border/40 text-xs">
        <h2 className="font-semibold tracking-tight text-foreground truncate mr-2">
          About {name}
        </h2>
        {canScroll && (
          <span className="shrink-0 text-[10px] text-muted-foreground/70 font-medium">
            {isAtBottom ? 'Top ↑' : 'Scroll ↓'}
          </span>
        )}
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          className="max-h-[84px] sm:max-h-[88px] overflow-y-auto pr-1.5 space-y-1.5 text-xs [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/25 hover:[&::-webkit-scrollbar-thumb]:bg-white/40"
        >
          {hasStats && (
            <div className="flex flex-col divide-y divide-border/20 text-xs">
              {Object.entries(stats).map(([key, val]) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-3 py-1 first:pt-0 last:pb-0"
                >
                  <span className="text-muted-foreground shrink-0">{key}</span>
                  <span className="font-medium text-foreground text-right truncate pl-2">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          )}

          {hasText && (
            <div className={hasStats ? 'border-t border-border/30 pt-1.5 mt-1.5' : ''}>
              <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">
                {text}
              </p>
            </div>
          )}
        </div>

        {/* Bottom fade hint when scrollable content remains */}
        {canScroll && !isAtBottom && (
          <div className="pointer-events-none absolute bottom-0 left-0 right-1.5 h-3.5 bg-gradient-to-t from-black/80 to-transparent rounded-b" />
        )}
      </div>
    </div>
  )
}
```

### lib/hooks/use-column-count.ts

| Field | Value |
| --- | --- |
| Bytes | 2362 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
'use client'

import { useEffect, useLayoutEffect, useState } from 'react'

// ---------------------------------------------------------------------------
// Responsive column count for the masonry galleries
//
// The masonry is packed in JavaScript (see `distributeIntoColumns`), so the
// component has to know how many columns the viewport will show. These
// breakpoints mirror the Tailwind classes the grid used before:
//
//   2 columns  < 768px   (mobile)
//   3 columns  < 1280px  (tablet / small desktop, where the fixed sidebar
//                         already eats ~72px of width)
//   4 columns  ≥ 1280px  (wide desktop)
// ---------------------------------------------------------------------------

export const GALLERY_COLUMN_QUERIES = [
  { query: '(min-width: 1280px)', columns: 4 },
  { query: '(min-width: 768px)', columns: 3 },
] as const

/**
 * Used for the very first render on both the server and the client. Keeping
 * them identical means hydration matches; the layout effect below then swaps in
 * the real viewport value *before the browser paints*, so no wrong-column-count
 * frame is ever shown.
 */
export const DEFAULT_GALLERY_COLUMNS = 4

// `useLayoutEffect` warns during SSR, `useEffect` is too late on the client.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function readColumnCount(): number {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return DEFAULT_GALLERY_COLUMNS
  }
  for (const { query, columns } of GALLERY_COLUMN_QUERIES) {
    if (window.matchMedia(query).matches) return columns
  }
  return 2
}

/** Number of masonry columns for the current viewport (2, 3 or 4). */
export function useColumnCount(): number {
  const [columnCount, setColumnCount] = useState(DEFAULT_GALLERY_COLUMNS)

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return

    const sync = () => setColumnCount(readColumnCount())
    sync()

    const queries = GALLERY_COLUMN_QUERIES.map(({ query }) => window.matchMedia(query))
    queries.forEach((mq) => mq.addEventListener('change', sync))
    return () => queries.forEach((mq) => mq.removeEventListener('change', sync))
  }, [])

  return columnCount
}
```

### lib/utils.ts

| Field | Value |
| --- | --- |
| Bytes | 3762 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Unbiased Fisher–Yates shuffle. Returns a NEW array; the input is not mutated.
 *
 * Used to randomize the gallery image order on every page load. The shuffled
 * order is ephemeral by design — it is never persisted (no localStorage, no
 * database) so each fresh page load can produce a different order. Call it
 * AFTER any filtering/query so filters apply first, then the matching results
 * are randomized.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

// ---------------------------------------------------------------------------
// Masonry packing
// ---------------------------------------------------------------------------

/** The aspect information a masonry card needs to be placed. */
export type AspectRatioInput = {
  width?: number | null
  height?: number | null
  /** Legacy ratio bucket used when the real pixel size is unknown. */
  ratio?: string | null
}

/** Height ÷ width for a portrait (3:4) card — also the safe default. */
export const PORTRAIT_HEIGHT_RATIO = 4 / 3
/** Height ÷ width for a landscape (4:3) card. */
export const LANDSCAPE_HEIGHT_RATIO = 3 / 4

/**
 * Relative height of a card, expressed as `height / width`. This is only used
 * to decide *which column* a card belongs to — the browser still sizes the
 * real card from the image's own `width`/`height`, so the two never disagree.
 */
export function heightRatio(image: AspectRatioInput): number {
  if (image.width && image.height && image.width > 0 && image.height > 0) {
    return image.height / image.width
  }
  if (image.ratio === 'aspect-[4/3]') return LANDSCAPE_HEIGHT_RATIO
  return PORTRAIT_HEIGHT_RATIO
}

/** Vertical gutter cost in the same units as `heightRatio` (≈16px / 320px). */
const GUTTER_UNIT = 0.05

export type MasonryColumn<T> = Array<{ item: T; index: number }>

/**
 * Packs `items` into `columnCount` balanced columns the way Pinterest does:
 * every card is appended to whichever column is currently the shortest.
 *
 * Two properties matter for an infinite-scroll gallery:
 *
 *  1. **Prefix stable.** A card's column depends only on the cards before it,
 *     so appending the next page of results never moves a card that is already
 *     on screen — the reader keeps their place while scrolling.
 *  2. **Nothing is skipped.** Cards fill leftover space at the bottom of a
 *     short column instead of waiting for the next row, which is what removes
 *     the vertical holes a CSS multi-column (`columns-*`) grid produces.
 *
 * `index` is the card's position in the input array, so callers can keep using
 * it for `data-idx`, viewer order and impression tracking.
 */
export function distributeIntoColumns<T>(
  items: readonly T[],
  columnCount: number,
  measure: (item: T) => number = () => 1
): MasonryColumn<T>[] {
  const count = Math.max(1, Math.floor(columnCount) || 1)
  const columns: MasonryColumn<T>[] = Array.from({ length: count }, () => [])
  const heights = new Array<number>(count).fill(0)

  for (let index = 0; index < items.length; index++) {
    const item = items[index]
    let shortest = 0
    for (let c = 1; c < count; c++) {
      // `- 1e-6` keeps ties going to the left-most column.
      if (heights[c] < heights[shortest] - 1e-6) shortest = c
    }
    heights[shortest] += Math.max(measure(item), 0.01) + GUTTER_UNIT
    columns[shortest].push({ item, index })
  }

  return columns
}
```

### lib/utils/parse-profile-description.ts

| Field | Value |
| --- | --- |
| Bytes | 2382 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
export function parseDescription(description: string) {
  if (!description) return { stats: {}, text: '' }
  const lines = description.split('\n')
  const stats: Record<string, string> = {}
  const textLines: string[] = []

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) continue

    const colonIdx = line.indexOf(':')
    if (colonIdx > 0 && colonIdx <= 30) {
      const candidateKey = line.substring(0, colonIdx).trim()
      let val = line.substring(colonIdx + 1).trim()

      // Exclude Date of Birth
      if (/^(date\s*of\s*birth|dob|birthday)$/i.test(candidateKey)) {
        continue
      }

      const isBioHeader = /^(about|bio|biography|description|info|information|summary|overview)$/i.test(candidateKey)
      const isValidKey = /^[A-Za-z\s_-]+$/.test(candidateKey)

      if (!isBioHeader && isValidKey && val) {
        // Strip helper/hint text like "(bust-waist-hips)", "(breast-waist-hips)", etc.
        val = val.replace(/\((?:breast|bust|waist|hips)[^)]*\)/gi, '').trim()

        if (val) {
          let canonicalKey = candidateKey
          if (/^figure\s*measurements?$/i.test(candidateKey)) {
            canonicalKey = 'Figure Measurements'
          } else if (/^(body\s*measurements?|measurements?)$/i.test(candidateKey)) {
            canonicalKey = 'Body Measurements'
          } else if (/^(hair\s*color|hair)$/i.test(candidateKey)) {
            canonicalKey = 'Hair Color'
          } else if (/^(eye\s*color|eyes)$/i.test(candidateKey)) {
            canonicalKey = 'Eye Color'
          } else if (/^(country\s*of\s*birth|birthplace|birth\s*place)$/i.test(candidateKey)) {
            canonicalKey = 'Country of Birth'
          } else if (/^known\s*for$/i.test(candidateKey)) {
            canonicalKey = 'Known For'
          } else {
            canonicalKey = candidateKey
              .split(/\s+/)
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
              .join(' ')
          }
          stats[canonicalKey] = val
          continue
        }
      }
    }

    if (/^(about|bio|biography|information):\s*/i.test(line)) {
      const cleaned = line.replace(/^(about|bio|biography|information):\s*/i, '').trim()
      if (cleaned) textLines.push(cleaned)
    } else {
      textLines.push(line)
    }
  }

  return { stats, text: textLines.join('\n\n').trim() }
}
```

### scripts/diagnose-masonry.ts

| Field | Value |
| --- | --- |
| Bytes | 7529 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { chromium, type Page } from 'playwright'
import fs from 'fs'
import path from 'path'

// ---------------------------------------------------------------------------
// Masonry layout diagnostic
//
// Verifies that the home gallery behaves as a real Pinterest-style wall:
//   1. every column is filled independently (no batch seams / ragged bands)
//   2. cards inside a column are separated by exactly the gutter (no holes)
//   3. appending a batch never moves a card that is already on screen
//
// Usage: npx tsx scripts/diagnose-masonry.ts [outDir]
// ---------------------------------------------------------------------------

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const OUT_DIR = process.argv[2] ?? path.join(process.cwd(), 'masonry-diagnostic')

type ColumnInfo = {
  column: number
  left: number
  count: number
  /** Index (data-idx) of the first card in the column — reveals packing order. */
  firstIdx: number
  top: number
  bottom: number
  maxInternalGap: number
  holes: number[]
}

async function measure(page: Page) {
  return page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>('article[data-idx]'))

    // Bucket cards into columns by their rounded left edge.
    const byLeft = new Map<number, { idx: number; top: number; bottom: number }[]>()
    for (const card of cards) {
      const rect = card.getBoundingClientRect()
      const top = rect.top + window.scrollY
      const left = Math.round(rect.left)
      const bucket = byLeft.get(left) ?? []
      bucket.push({ idx: Number(card.dataset.idx ?? 0), top, bottom: top + rect.height })
      byLeft.set(left, bucket)
    }

    const lefts = Array.from(byLeft.keys()).sort((a, b) => a - b)
    const columns: ColumnInfo[] = lefts.map((left, column) => {
      const items = (byLeft.get(left) ?? []).slice().sort((a, b) => a.top - b.top)
      const gaps: number[] = []
      for (let i = 1; i < items.length; i++) {
        gaps.push(Math.round(items[i].top - items[i - 1].bottom))
      }
      // A vertical hole bigger than the gutter + slack means cards are packed
      // by index instead of being dropped into the shortest column.
      const holes = gaps.filter((g) => g > 24)
      return {
        column,
        left,
        count: items.length,
        firstIdx: items[0]?.idx ?? -1,
        top: Math.round(items[0]?.top ?? 0),
        bottom: Math.round(items[items.length - 1]?.bottom ?? 0),
        maxInternalGap: gaps.length ? Math.max(...gaps) : 0,
        holes,
      }
    })

    // Tops shared by more than one card = a "row". A true masonry wall only
    // aligns tops on the very first row.
    const tops = Array.from(
      new Set(cards.map((c) => Math.round(c.getBoundingClientRect().top + window.scrollY)))
    ).sort((a, b) => a - b)
    let alignedRows = 0
    for (const t of tops) {
      const rowCount = cards.filter(
        (c) => Math.abs(c.getBoundingClientRect().top + window.scrollY - t) < 4
      ).length
      if (rowCount > 1) alignedRows++
    }

    return {
      cardCount: cards.length,
      columnCount: columns.length,
      columns,
      // How far the shortest column stops above the tallest one.
      columnsEndSpread: columns.length
        ? Math.round(Math.max(...columns.map((c) => c.bottom)) - Math.min(...columns.map((c) => c.bottom)))
        : 0,
      totalHoles: columns.reduce((sum, c) => sum + c.holes.length, 0),
      worstHole: Math.max(0, ...columns.flatMap((c) => c.holes)),
      alignedRows,
      docHeight: Math.round(document.documentElement.scrollHeight),
    }
  })
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  console.log(`--- Masonry diagnostic against ${BASE_URL} ---`)

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  const browser = await chromium.launch({
    executablePath: fs.existsSync(edgePath) ? edgePath : undefined,
    headless: true,
  })

  try {
    for (const viewport of [
      { name: 'desktop', width: 1440, height: 1000 },
      { name: 'tablet', width: 900, height: 1000 },
      { name: 'mobile', width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
      })
      await context.addCookies([
        { name: 'age_verified', value: 'true', url: BASE_URL },
        { name: 'age_verified', value: 'true', domain: 'localhost', path: '/' },
      ])
      const page = await context.newPage()

      console.log(`\n[${viewport.name}] ${viewport.width}x${viewport.height}`)
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 30000 })

      const enterBtn = page.locator(
        'button:has-text("Yes, I am 18+"), button:has-text("I am 18 or older")'
      )
      if ((await enterBtn.count()) > 0 && (await enterBtn.first().isVisible())) {
        await enterBtn.first().click()
      }

      await page.waitForSelector('article[data-idx]', { timeout: 30000 })
      await page.waitForTimeout(1500)

      const shot = (suffix: string) =>
        page.screenshot({ path: path.join(OUT_DIR, `${viewport.name}-${suffix}.png`) })

      await shot('01-top')

      // Scroll the page so progressive batches load AND every card has been
      // laid out at least once (content-visibility:auto only remembers real
      // sizes after a first render).
      await page.evaluate(async () => {
        const step = window.innerHeight * 0.8
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 150))
        }
      })
      await page.waitForTimeout(2500)

      const deep = await measure(page)
      await shot('02-deep')

      // Jump to the boundary between batch 1 (24 cards) and batch 2.
      await page.evaluate(() => {
        const cards = document.querySelectorAll<HTMLElement>('article[data-idx]')
        const target = cards[22]
        if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 100)
      })
      await page.waitForTimeout(1200)
      await shot('03-seam')

      const seam = await measure(page)

      console.log(
        '  after scroll:',
        JSON.stringify({
          cardCount: seam.cardCount,
          columnCount: seam.columnCount,
          totalHoles: seam.totalHoles,
          worstHole: seam.worstHole,
          alignedRows: seam.alignedRows,
          columnsEndSpread: seam.columnsEndSpread,
          docHeight: seam.docHeight,
        })
      )
      console.log(
        '  columns:',
        JSON.stringify(
          seam.columns.map((c) => ({
            col: c.column,
            cards: c.count,
            firstIdx: c.firstIdx,
            maxGap: c.maxInternalGap,
            holes: c.holes.length,
            bottom: c.bottom,
          }))
        )
      )
      console.log(`  deep state: ${JSON.stringify({ cards: deep.cardCount, holes: deep.totalHoles, worst: deep.worstHole })}`)

      await context.close()
    }
  } catch (err) {
    console.error('Error during masonry diagnosis:', err)
    process.exitCode = 1
  } finally {
    await browser.close()
  }

  console.log(`\nScreenshots written to ${OUT_DIR}`)
}

run()
```

### app/(public)/celebrity/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 13937 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCelebrityDetail, getGalleryImages, getCategoryList, getCelebritiesWithCounts } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { Sparkles } from 'lucide-react'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const celebrity = await getCelebrityDetail(slug)

  if (!celebrity) {
    return {
      title: 'Celebrity Not Found',
      robots: { index: false, follow: false },
    }
  }

  const { stats, text } = parseDescription(celebrity.description || '')
  let seoDescription = text || `View all high-resolution nude photos, leaked sex pics, and verified galleries of ${celebrity.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${celebrity.name} celebrity photos & bio (${statsStr}). ${seoDescription}`
  }

  const title = `${celebrity.name} - Leaked Photos & Sex Galleries`
  const description = seoDescription.slice(0, 160)
  const imageUrl = celebrity.thumbnail_url || '/og-image.png'

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/celebrity/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/celebrity/${slug}`,
      images: [
        {
          url: imageUrl,
          alt: `${celebrity.name} Leaked Photos | HotPicsHub`,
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

export default async function CelebrityProfilePage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetches: user auth, categories, celebrity details, and all celebrities from cache
  const [
    { data: userResp },
    categories,
    celebrity,
    allCelebrities,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCelebrityDetail(slug),
    getCelebritiesWithCounts(),
  ])

  if (!celebrity) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const { stats, text } = parseDescription(celebrity.description || '')

  // Load published images for this celebrity from cache
  const images = await getGalleryImages({ celebrityId: celebrity.id, celebritySlug: slug })

  // Pre-load the user's existing favorites for this celebrity's images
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
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Celebrity',
      category_slug: cat?.slug ?? undefined,
      celebrity_name: celebrity.name,
      celebrity_slug: celebrity.slug,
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
        '@type': 'ProfilePage',
        '@id': `https://www.hotpicshub.online/celebrity/${slug}#webpage`,
        url: `https://www.hotpicshub.online/celebrity/${slug}`,
        name: `${celebrity.name} Leaked Photos | HotPicsHub`,
        description: text || `View all high-resolution nude photos and leaked sex pics of ${celebrity.name} on HotPicsHub.`,
        mainEntity: {
          '@type': 'Person',
          name: celebrity.name,
          jobTitle: 'Celebrity',
          image: celebrity.thumbnail_url || 'https://www.hotpicshub.online/og-image.png',
          description: text || undefined,
          additionalProperty: Object.entries(stats).map(([k, v]) => ({
            '@type': 'PropertyValue',
            name: k,
            value: v,
          })),
        },
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/celebrity/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/celebrity/${slug}#breadcrumb`,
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
          {
            '@type': 'ListItem',
            position: 3,
            name: celebrity.name,
            item: `https://www.hotpicshub.online/celebrity/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/celebrity/${slug}#gallery`,
        name: `${celebrity.name} Celebrity Photo Gallery`,
        url: `https://www.hotpicshub.online/celebrity/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${celebrity.name} photo`,
          contentUrl: img.src,
          caption: img.title || `${celebrity.name} photo`,
        })),
      },
    ],
  }

  const relatedCelebrities = (allCelebrities || []).filter((c) => c.slug !== slug).slice(0, 10)

  const celebrityHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-4 md:py-5 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Celebrities', href: '/celebrity' },
            { name: celebrity.name },
          ]}
          className="mb-3"
        />

        <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            {/* Thumbnail */}
            <div
              className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
              style={{ width: 80, height: 80 }}
            >
              {celebrity.thumbnail_url ? (
                <CldImage
                  src={celebrity.thumbnail_url}
                  alt={`${celebrity.name} profile photo`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {celebrity.name}
                </h1>
                <VerifiedBadge className="size-5 sm:size-6" />
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-xs text-amber-300 border border-amber-500/30 font-medium">
                  <Sparkles className="size-3 text-amber-400" />
                  Celebrity
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {formattedImages.length}{' '}
                {formattedImages.length === 1 ? 'image' : 'images'}
              </p>
            </div>
          </div>

          {/* About & Stats Box */}
          <ProfileAboutCard name={celebrity.name} stats={stats} text={text} />
        </div>

        {/* Related Celebrities horizontal strip */}
        {relatedCelebrities.length > 0 && (
          <div className="mt-6 border-t border-border/40 pt-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Other Famous Celebrities
              </span>
              <Link href="/celebrity" className="text-xs text-muted-foreground hover:text-foreground transition">
                View all →
              </Link>
            </div>
            <div className="relative">
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none" style={{ maskImage: 'linear-gradient(to right, black calc(100% - 48px), transparent)', WebkitMaskImage: 'linear-gradient(to right, black calc(100% - 48px), transparent)' }}>
                {relatedCelebrities.map((rc) => (
                  <Link
                    key={rc.id}
                    href={`/celebrity/${rc.slug}`}
                    className="group flex flex-col items-center gap-1.5 shrink-0 rounded-lg p-1 transition hover:bg-muted/40"
                    style={{ width: 72 }}
                  >
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border group-hover:border-foreground/40 bg-muted">
                      {rc.thumbnail_url ? (
                        <CldImage
                          src={rc.thumbnail_url}
                          alt={`${rc.name} photo`}
                          fill
                          sizes="56px"
                          className="object-cover transition group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs">👤</div>
                      )}
                    </div>
                    <span className="text-xs text-center line-clamp-1 text-foreground/80 group-hover:text-foreground">
                      {rc.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )

  const celebrityCategories = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.category && img.category_slug)
        .map((img) => [img.category_slug, { name: img.category, slug: img.category_slug! }])
    ).values()
  )

  const celebrityFaqItems: FAQItem[] = [
    {
      question: `How many nude photos of ${celebrity.name} are on HotPicsHub?`,
      answer: `HotPicsHub currently features ${formattedImages.length} high-resolution photos and galleries of ${celebrity.name}, with new sets added regularly.`,
    },
    {
      question: `Are ${celebrity.name}'s pictures free to view and download?`,
      answer: `Yes, all ${celebrity.name} photos are completely free to view in full resolution and download without an account or subscription.`,
    },
    ...(Object.keys(stats).length > 0
      ? [
        {
          question: `What are ${celebrity.name}'s bio details?`,
          answer: `${celebrity.name}'s recorded details: ${Object.entries(stats)
            .map(([k, v]) => `${k}: ${v}`)
            .join(', ')}.`,
        },
      ]
      : []),
    {
      question: `What categories does ${celebrity.name} appear in?`,
      answer:
        celebrityCategories.length > 0
          ? `${celebrity.name} is featured across multiple categories including ${celebrityCategories
            .map((c) => c.name)
            .join(', ')}.`
          : `${celebrity.name} is featured in our verified celebrity galleries on HotPicsHub.`,
    },
  ]

  const celebrityFooter = (
    <div className="mt-8">
      {celebrityCategories.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Browse {celebrity.name} by Category
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {celebrityCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {cat.name} Pics
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={celebrityFaqItems}
        title={`${celebrity.name} — Frequently Asked Questions`}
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
        headerContent={celebrityHeader}
        footerContent={celebrityFooter}
      />
    </>
  )
}
```

### app/(public)/creator/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 13754 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCreatorDetail, getGalleryImages, getCategoryList, getCreatorsWithCounts } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { Video } from 'lucide-react'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const creator = await getCreatorDetail(slug)

  if (!creator) {
    return {
      title: 'Creator Not Found',
      robots: { index: false, follow: false },
    }
  }

  const { stats, text } = parseDescription(creator.description || '')
  let seoDescription = text || `View all high-resolution nude photos, leaked sex pics, and verified galleries of ${creator.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${creator.name} content creator photos & bio (${statsStr}). ${seoDescription}`
  }

  const title = `${creator.name} - Leaked Photos & Sex Galleries`
  const description = seoDescription.slice(0, 160)
  const imageUrl = creator.thumbnail_url || '/og-image.png'

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/creator/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/creator/${slug}`,
      images: [
        {
          url: imageUrl,
          alt: `${creator.name} Leaked Photos | HotPicsHub`,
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

export default async function CreatorProfilePage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetches: user auth, categories, creator details, and all creators from cache
  const [
    { data: userResp },
    categories,
    creator,
    allCreators,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCreatorDetail(slug),
    getCreatorsWithCounts(),
  ])

  if (!creator) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const { stats, text } = parseDescription(creator.description || '')

  // Load published images for this creator from cache
  const images = await getGalleryImages({ creatorId: creator.id, creatorSlug: slug })

  // Pre-load the user's existing favorites for this creator's images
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
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Creator',
      category_slug: cat?.slug ?? undefined,
      creator_name: creator.name,
      creator_slug: creator.slug,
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
        '@type': 'ProfilePage',
        '@id': `https://www.hotpicshub.online/creator/${slug}#webpage`,
        url: `https://www.hotpicshub.online/creator/${slug}`,
        name: `${creator.name} Leaked Photos | HotPicsHub`,
        description: text || `View all high-resolution nude photos and leaked sex pics of ${creator.name} on HotPicsHub.`,
        mainEntity: {
          '@type': 'Person',
          name: creator.name,
          jobTitle: 'Content Creator',
          image: creator.thumbnail_url || 'https://www.hotpicshub.online/og-image.png',
          description: text || undefined,
          additionalProperty: Object.entries(stats).map(([k, v]) => ({
            '@type': 'PropertyValue',
            name: k,
            value: v,
          })),
        },
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/creator/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/creator/${slug}#breadcrumb`,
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
          {
            '@type': 'ListItem',
            position: 3,
            name: creator.name,
            item: `https://www.hotpicshub.online/creator/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/creator/${slug}#gallery`,
        name: `${creator.name} Content Creator Photo Gallery`,
        url: `https://www.hotpicshub.online/creator/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${creator.name} photo`,
          contentUrl: img.src,
          caption: img.title || `${creator.name} photo`,
        })),
      },
    ],
  }

  const relatedCreators = (allCreators || []).filter((c) => c.slug !== slug).slice(0, 10)

  const creatorHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-4 md:py-5 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Creators', href: '/creator' },
            { name: creator.name },
          ]}
          className="mb-3"
        />

        <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            {/* Thumbnail */}
            <div
              className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
              style={{ width: 80, height: 80 }}
            >
              {creator.thumbnail_url ? (
                <CldImage
                  src={creator.thumbnail_url}
                  alt={`${creator.name} profile photo`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {creator.name}
                </h1>
                <VerifiedBadge className="size-5 sm:size-6" />
                <span className="inline-flex items-center gap-1 rounded-md bg-pink-500/20 px-2 py-0.5 text-xs text-pink-300 border border-pink-500/30 font-medium">
                  <Video className="size-3 text-pink-400" />
                  Creator
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {formattedImages.length}{' '}
                {formattedImages.length === 1 ? 'image' : 'images'}
              </p>
            </div>
          </div>

          {/* About & Stats Box */}
          <ProfileAboutCard name={creator.name} stats={stats} text={text} />
        </div>

        {/* Related Creators horizontal strip */}
        {relatedCreators.length > 0 && (
          <div className="mt-6 border-t border-border/40 pt-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Other Popular Creators
              </span>
              <Link href="/creator" className="text-xs text-muted-foreground hover:text-foreground transition">
                View all →
              </Link>
            </div>
            <div className="relative">
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none" style={{ maskImage: 'linear-gradient(to right, black calc(100% - 48px), transparent)', WebkitMaskImage: 'linear-gradient(to right, black calc(100% - 48px), transparent)' }}>
                {relatedCreators.map((rc) => (
                  <Link
                    key={rc.id}
                    href={`/creator/${rc.slug}`}
                    className="group flex flex-col items-center gap-1.5 shrink-0 rounded-lg p-1 transition hover:bg-muted/40"
                    style={{ width: 72 }}
                  >
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border group-hover:border-foreground/40 bg-muted">
                      {rc.thumbnail_url ? (
                        <CldImage
                          src={rc.thumbnail_url}
                          alt={`${rc.name} photo`}
                          fill
                          sizes="56px"
                          className="object-cover transition group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs">👤</div>
                      )}
                    </div>
                    <span className="text-xs text-center line-clamp-1 text-foreground/80 group-hover:text-foreground">
                      {rc.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )

  const creatorCategories = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.category && img.category_slug)
        .map((img) => [img.category_slug, { name: img.category, slug: img.category_slug! }])
    ).values()
  )

  const creatorFaqItems: FAQItem[] = [
    {
      question: `How many nude photos of ${creator.name} are on HotPicsHub?`,
      answer: `HotPicsHub currently features ${formattedImages.length} high-resolution photos and galleries of ${creator.name}, with new sets added regularly.`,
    },
    {
      question: `Are ${creator.name}'s pictures free to view and download?`,
      answer: `Yes, all ${creator.name} photos are completely free to view in full resolution and download without an account or subscription.`,
    },
    ...(Object.keys(stats).length > 0
      ? [
        {
          question: `What are ${creator.name}'s bio details?`,
          answer: `${creator.name}'s recorded details: ${Object.entries(stats)
            .map(([k, v]) => `${k}: ${v}`)
            .join(', ')}.`,
        },
      ]
      : []),
    {
      question: `What categories does ${creator.name} appear in?`,
      answer:
        creatorCategories.length > 0
          ? `${creator.name} is featured across multiple categories including ${creatorCategories
            .map((c) => c.name)
            .join(', ')}.`
          : `${creator.name} is featured in our verified creator galleries on HotPicsHub.`,
    },
  ]

  const creatorFooter = (
    <div className="mt-8">
      {creatorCategories.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Browse {creator.name} by Category
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {creatorCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {cat.name} Pics
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={creatorFaqItems}
        title={`${creator.name} — Frequently Asked Questions`}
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
        headerContent={creatorHeader}
        footerContent={creatorFooter}
      />
    </>
  )
}
```

### app/(public)/models/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 15410 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn buildModelSeoOverview` (line 21)
  - `fn generateMetadata` (line 70)
  - `fn ModelPage` (line 120)


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelDetail, getGalleryImages, getCategoryList, getModelsWithCounts } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { ModelSimilarNav } from '@/components/model-similar-nav'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

function buildModelSeoOverview({
  modelName,
  bioText,
  stats,
  imageCount,
  categories,
}: {
  modelName: string
  bioText?: string
  stats: Record<string, string>
  imageCount: number
  categories: Array<{ name: string; slug: string }>
}) {
  const catNames = categories.map((c) => c.name)
  const categorySnippet =
    catNames.length > 0
      ? `including ${catNames.slice(0, 4).join(', ')}`
      : 'curated adult photo galleries'

  const measurementsList: string[] = []
  if (stats['Height']) measurementsList.push(`standing ${stats['Height']}`)
  if (stats['Weight']) measurementsList.push(`weighing ${stats['Weight']}`)
  if (stats['Breast']) measurementsList.push(`with ${stats['Breast']} bra cup size`)
  if (stats['Figure Measurements'] || stats['Body Measurements'] || stats['Measurements']) {
    measurementsList.push(`featuring ${stats['Figure Measurements'] || stats['Body Measurements'] || stats['Measurements']} body proportions`)
  }
  if (stats['Ethnicity']) measurementsList.push(`of ${stats['Ethnicity']} descent`)
  if (stats['Country of birth']) measurementsList.push(`originally from ${stats['Country of birth']}`)

  const statsSentence =
    measurementsList.length > 0
      ? `Physical statistics and recorded attributes for ${modelName} include ${measurementsList.join(', ')}.`
      : `Physical attributes, verified body measurements, and career details for ${modelName} are maintained and updated regularly on HotPicsHub.`

  const bioParagraph = bioText
    ? bioText
    : `${modelName} is one of the most recognized adult entertainment models, celebrated for sultry photoshoots, sensual posing, and popular appearances across premium glamour productions and fan-favorite media.`

  const longTailParagraph = `Fans looking for ${modelName} photos, erotic sex photos, and exclusive leaked OnlyFans pictures will find an authentic, high-resolution archive right here on HotPicsHub. Our galleries feature ${imageCount} verified images highlighting ${modelName} across multiple themes and outfits ${categorySnippet}. From intimate solo bedroom sets and provocative lingerie glamour shots to hardcore erotic photoshoots, every gallery is presented in full resolution with ultra-crisp detail.`

  const closingParagraph = `${statsSentence} Every image is free to explore, with full zoom functionality and lightning-fast loading on mobile and desktop without forced registrations or paywalls. Discover the complete ${modelName} naked gallery below, explore similar popular pornstars, and bookmark this profile for the latest updates.`

  return {
    bioParagraph,
    longTailParagraph,
    closingParagraph,
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const model = await getModelDetail(slug)

  if (!model) {
    return {
      title: 'Model Not Found',
      robots: { index: false, follow: false },
    }
  }

  const { stats, text } = parseDescription(model.description || '')
  let seoDescription = text || `View all high-resolution nude photos and porn pics of ${model.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${model.name} photos, bio & body measurements (${statsStr}). ${seoDescription}`
  }

  const title = `${model.name} - Naked Photos & Hot XXX Galleries`
  const description = seoDescription.slice(0, 160)
  const imageUrl = model.thumbnail_url || '/og-image.png'

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/models/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/models/${slug}`,
      images: [
        {
          url: imageUrl,
          alt: `${model.name} Naked Photos | HotPicsHub`,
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

export default async function ModelPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetches: user auth, categories, model details, and top models list from cache
  const [
    { data: userResp },
    categories,
    model,
    allModels,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getModelDetail(slug),
    getModelsWithCounts(),
  ])

  if (!model) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const { stats, text } = parseDescription(model.description || '')

  // Load published images for this model from cache
  const images = await getGalleryImages({ modelId: model.id, modelSlug: slug })

  // Pre-load the user's existing favorites for this model's images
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
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Uncategorized',
      category_slug: cat?.slug ?? undefined,
      model_name: model.name,
      model_slug: model.slug,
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
        '@type': 'ProfilePage',
        '@id': `https://www.hotpicshub.online/models/${slug}#webpage`,
        url: `https://www.hotpicshub.online/models/${slug}`,
        name: `${model.name} Naked Photos | HotPicsHub`,
        description: text || `View all high-resolution nude photos and porn pics of ${model.name} on HotPicsHub.`,
        mainEntity: {
          '@type': 'Person',
          name: model.name,
          gender: 'Female',
          jobTitle: 'Adult Film Actress',
          knowsAbout: ['Adult Entertainment', 'Pornographic Films', 'Glamour Photography'],
          image: model.thumbnail_url || 'https://www.hotpicshub.online/og-image.png',
          description: text || undefined,
          additionalProperty: Object.entries(stats).map(([k, v]) => ({
            '@type': 'PropertyValue',
            name: k,
            value: v,
          })),
        },
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/models/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/models/${slug}#breadcrumb`,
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
          {
            '@type': 'ListItem',
            position: 3,
            name: model.name,
            item: `https://www.hotpicshub.online/models/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/models/${slug}#gallery`,
        name: `${model.name} Nude Photo Gallery`,
        url: `https://www.hotpicshub.online/models/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${model.name} nude photo`,
          contentUrl: img.src,
          caption: img.title || `${model.name} nude photo`,
        })),
      },
    ],
  }

  const relatedModels = (allModels || []).filter((m) => m.slug !== slug).slice(0, 20)

  const modelHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-4 md:py-5 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Pornstars', href: '/pornstar' },
            { name: model.name },
          ]}
          className="mb-3"
        />

        <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            {/* Thumbnail */}
            <div
              className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
              style={{ width: 80, height: 80 }}
            >
              {model.thumbnail_url ? (
                <CldImage
                  src={model.thumbnail_url}
                  alt={`${model.name} profile photo`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {model.name}
                </h1>
                <VerifiedBadge className="size-5 sm:size-6" />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {formattedImages.length}{' '}
                {formattedImages.length === 1 ? 'image' : 'images'}
              </p>
            </div>
          </div>

          {/* About & Stats Box */}
          <ProfileAboutCard name={model.name} stats={stats} text={text} />
        </div>

        {/* Top Similar Models Nav */}
        <ModelSimilarNav models={relatedModels} />
      </div>
    </header>
  )

  const modelCategories = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.category && img.category_slug)
        .map((img) => [img.category_slug, { name: img.category, slug: img.category_slug! }])
    ).values()
  )

  const seoOverview = buildModelSeoOverview({
    modelName: model.name,
    bioText: text,
    stats,
    imageCount: formattedImages.length,
    categories: modelCategories,
  })

  const modelFaqItems: FAQItem[] = [
    {
      question: `How many nude photos of ${model.name} are on HotPicsHub?`,
      answer: `HotPicsHub currently features ${formattedImages.length} high-resolution nude photos and sex galleries of ${model.name}, with new sets added regularly.`,
    },
    {
      question: `Are ${model.name}'s pictures free to view and download?`,
      answer: `Yes, all ${model.name} adult photos are completely free to view in full resolution and download without an account or subscription.`,
    },
    {
      question: `Are there ${model.name} OnlyFans photos or leaked sets available?`,
      answer: `HotPicsHub curates high-definition model photos, exclusive social media sets, and glamour photoshoots featuring ${model.name}. All available images are aggregated in original HD quality for free viewing.`,
    },
    ...(Object.keys(stats).length > 0
      ? [
        {
          question: `What are ${model.name}'s bio stats and body measurements?`,
          answer: `${model.name}'s recorded details: ${Object.entries(stats)
            .map(([k, v]) => `${k}: ${v}`)
            .join(', ')}.`,
        },
      ]
      : [
        {
          question: `What are ${model.name}'s body measurements?`,
          answer: `Body measurements and profile physical statistics for ${model.name} are updated as verified data becomes available from official modeling agencies and verified profiles.`,
        },
      ]),
    {
      question: `What categories does ${model.name} appear in?`,
      answer:
        modelCategories.length > 0
          ? `${model.name} is featured across multiple categories including ${modelCategories
            .map((c) => c.name)
            .join(', ')}.`
          : `${model.name} is featured in our top curated adult model galleries on HotPicsHub.`,
    },
  ]

  const modelFooter = (
    <div className="mt-8 space-y-6">
      {/* 150-300 word Long-Tail Model SEO Section */}
      <section className="rounded-2xl border border-border/60 bg-muted/20 p-6 md:p-8">
        <h2 className="text-lg font-bold tracking-tight text-foreground md:text-xl mb-4">
          About {model.name} — OnlyFans Photos & Bio Measurements
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>{seoOverview.bioParagraph}</p>
          <p>

/* ...truncated for capsule budget... */
```

### components/model-gallery.tsx

| Field | Value |
| --- | --- |
| Bytes | 13862 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { Heart, ImageOff, Loader2, Shuffle } from 'lucide-react'
import { shuffleArray, distributeIntoColumns, heightRatio } from '@/lib/utils'
import { useColumnCount } from '@/lib/hooks/use-column-count'
import { toast } from 'sonner'
import { toggleFavorite, incrementViewCount } from '@/lib/actions/image-actions'
import { CldImage } from 'next-cloudinary'
import { ImageGridSkeleton } from '@/components/image-skeleton'
import { ImageViewerModal } from '@/components/image-viewer-modal'
import { FavoriteCountBadge } from '@/components/favorite-count-badge'
import { useFavoriteCounts } from '@/lib/hooks/use-favorite-counts'
import { queueEvent } from '@/lib/event-buffer'

export type GalleryImage = {
  id: string
  title: string
  category: string
  src: string
  ratio: string
  alt_text?: string | null
  description?: string
  width?: number
  height?: number
  favorites_count?: number
  category_slug?: string
  model_name?: string
  model_slug?: string
}

interface ModelGalleryProps {
  modelSlug: string
  initialImages?: GalleryImage[]
  initialFavorites?: string[]
  isLoggedIn?: boolean
  totalImages?: number
  hasMore?: boolean
}

export function ModelGallery({
  modelSlug,
  initialImages = [],
  initialFavorites = [],
  isLoggedIn = false,
  totalImages = 0,
  hasMore: initialHasMore = false,
}: ModelGalleryProps) {
  const [images, setImages] = useState<GalleryImage[]>(initialImages)
  const [favorites, setFavorites] = useState<string[]>(initialFavorites)

  // Realtime favorite counters (Instagram-style like count per image)
  const {
    counts: favoriteCounts,
    applyDelta: applyFavoriteDelta,
    setCount: setFavoriteCount,
  } = useFavoriteCounts(images)
  const [page, setPage] = useState(1)
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(initialHasMore)

  // "Surprise Me" shuffle state
  const [shuffledImages, setShuffledImages] = useState<GalleryImage[] | null>(null)
  const renderedImages = shuffledImages ?? images

  // Masonry packing — same approach as ExploreApp: each card joins the
  // currently shortest column, so there are no batch seams and appending a page
  // of results never moves a card that is already on screen.
  const columnCount = useColumnCount()
  const imageColumns = useMemo(
    () => distributeIntoColumns(renderedImages, columnCount, heightRatio),
    [renderedImages, columnCount]
  )

  function handleSurpriseMe() {
    setShuffledImages(shuffleArray(images))
  }

  // Image viewer
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const [viewerClosing, setViewerClosing] = useState(false)
  const viewerCloseTimer = useRef<number | null>(null)
  const [visualOrder, setVisualOrder] = useState<number[]>([])
  const galleryRef = useRef<HTMLDivElement>(null)

  // Load more images
  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return
    setLoadingMore(true)
    try {
      const nextPage = page + 1
      const res = await fetch(`/api/models/${modelSlug}?page=${nextPage}&limit=24`)
      if (!res.ok) throw new Error('Failed to load more')
      const data = await res.json()
      const newImages: GalleryImage[] = (data.images || []).map((img: any) => ({
        id: img.id,
        title: img.title ?? '',
        category: img.category ?? 'Uncategorized',
        category_slug: img.category_slug ?? undefined,
        model_name: data.model?.name ?? undefined,
        model_slug: data.model?.slug ?? undefined,
        src: img.image_url,
        ratio: img.ratio,
        description: img.description ?? '',
        width: img.width,
        height: img.height,
        favorites_count: img.favorites_count ?? 0,
      }))
      setImages(prev => {
        const ids = new Set(prev.map(i => i.id))
        return [...prev, ...newImages.filter(i => !ids.has(i.id))]
      })
      setPage(nextPage)
      setHasMore(data.pagination.page < data.pagination.totalPages)
    } catch {
      toast.error('Failed to load more images')
    } finally {
      setLoadingMore(false)
    }
  }, [loadingMore, hasMore, page, modelSlug])

  // Infinite scroll sentinel
  const sentinelRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) loadMore() },
      { rootMargin: '300px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [loadMore])

  async function handleOpenImage(image: GalleryImage) {
    if (viewerCloseTimer.current) { clearTimeout(viewerCloseTimer.current); viewerCloseTimer.current = null }
    setViewerClosing(false)
    const idx = images.findIndex((img) => img.id === image.id)
    setViewerIndex(idx >= 0 ? idx : 0)

    // Compute visual left-to-right order from DOM positions
    if (galleryRef.current) {
      const articles = Array.from(galleryRef.current.querySelectorAll('article[data-idx]'))
      const positions = articles.map((el) => ({
        idx: parseInt((el as HTMLElement).dataset.idx ?? '0', 10),
        rect: el.getBoundingClientRect(),
      }))
      positions.sort((a, b) => {
        const rowDiff = a.rect.top - b.rect.top
        if (Math.abs(rowDiff) < 20) return a.rect.left - b.rect.left
        return rowDiff
      })
      setVisualOrder(positions.map((p) => p.idx))
    }

    await incrementViewCount(image.id)
    if (isLoggedIn) queueEvent({ image_id: image.id, event_type: 'view' })
  }

  async function handleToggleFavorite(id: string) {
    if (!isLoggedIn) {
      toast('Register to add to your favourites', {
        action: { label: 'Register', onClick: () => { window.location.href = '/register' } }
      })
      return
    }
    // Optimistic UI
    const wasFavorited = favorites.includes(id)
    setFavorites(cur => cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id])
    // Optimistic counter (Instagram-style ±1)
    applyFavoriteDelta(id, wasFavorited ? -1 : 1)

    const res = await toggleFavorite(id)
    if (res.error) {
      setFavorites(cur => cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id])
      applyFavoriteDelta(id, wasFavorited ? 1 : -1)
      toast.error(res.error)
      return
    }
    // Reconcile with the authoritative count from the server
    if (typeof res.favoritesCount === 'number') {
      setFavoriteCount(id, res.favoritesCount)
    }
    queueEvent({ image_id: id, event_type: wasFavorited ? 'unfavorite' : 'favorite' })
  }

  async function handleDownload(image: { id?: string; src: string; title?: string }) {
    try {
      const response = await fetch(image.src)
      if (!response.ok) throw new Error('Download failed')
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      const ext = blob.type.split('/')[1]?.replace('jpeg', 'jpg') || 'jpg'
      link.download = `${image.title || 'image'}.${ext}`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch {
      window.open(image.src, '_blank')
    }
    if (isLoggedIn && image.id) {
      queueEvent({ image_id: image.id, event_type: 'download' })
    }
  }

  function closeViewer() {
    if (viewerCloseTimer.current !== null) return
    setViewerClosing(true)
    viewerCloseTimer.current = window.setTimeout(() => {
      setViewerIndex(null)
      setViewerClosing(false)
      viewerCloseTimer.current = null
    }, 180)
  }

  return (
    <>

      {/* Count + Surprise Me */}
      <div className="mb-5 flex items-center gap-3">
        <button
          onClick={handleSurpriseMe}
          className="flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-foreground/20 hover:bg-muted hover:text-foreground active:scale-95"
          title="Shuffle the gallery order"
        >
          <Shuffle className="size-3.5" />
          Surprise me
        </button>
        <p className="text-sm text-muted-foreground">
          {totalImages} {totalImages === 1 ? 'image' : 'images'}
        </p>
      </div>

      {/* Masonry gallery — identical to ExploreApp */}
      <div ref={galleryRef} className="flex gap-3 touch-pan-y md:gap-4">
        {imageColumns.map((column, columnIdx) => (
          <div key={columnIdx} className="flex min-w-0 flex-1 flex-col">
            {column.map(({ item: image, index: idx }) => {
              const isAboveTheFold = idx < 4
              const itemAspectRatio = image.width && image.height
                ? `${image.width} / ${image.height}`
                : image.ratio === 'aspect-[4/3]'
                ? '4 / 3'
                : '3 / 4'

              return (
                <article
                  key={image.id}
                  data-idx={idx}
                  className={`group relative mb-3 break-inside-avoid overflow-hidden rounded-[16px] border border-border/60 [@media(hover:hover)]:transition-colors [@media(hover:hover)]:duration-200 [@media(hover:hover)]:hover:border-foreground/15 md:mb-4 ${
                    !isAboveTheFold ? 'gallery-card-deferred' : ''
                  }`}
                  style={{
                    contain: 'paint layout',
                  }}
                >
                  <button
                    onClick={() => handleOpenImage(image)}
                    aria-label={`View ${image.alt_text || image.title || `${image.model_name || modelSlug.replace(/-/g, ' ')} nude photo #${idx + 1}`}`}
                    className="relative block w-full cursor-pointer bg-muted/20 p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"
                    style={{ aspectRatio: itemAspectRatio }}
                  >
                    <CldImage
                      src={image.src}
                      alt={image.alt_text || image.title || `${image.model_name || modelSlug.replace(/-/g, ' ')} Nude Sex Photo #${idx + 1}`}
                      width={image.width || 600}
                      height={image.height || 800}
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className="h-full w-full object-contain [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-200 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                      priority={idx < 2}
                      loading={isAboveTheFold ? 'eager' : 'lazy'}
                    />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleToggleFavorite(image.id) }}
                    aria-label={favorites.includes(image.id) ? 'Remove from favorites' : 'Add to favorites'}
                    className={`absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-border/40 bg-background/95 md:bg-background/85 md:backdrop-blur transition duration-200 ${
                      favorites.includes(image.id)
                        ? 'text-destructive opacity-100'
                        : 'text-foreground opacity-100 hover:text-destructive md:opacity-60 md:group-hover:opacity-100'
                    }`}
                  >
                    <Heart className={`size-4 ${favorites.includes(image.id) ? 'fill-current' : ''}`} />
                  </button>
                  {/* Instagram-style favorite counter */}
                  <FavoriteCountBadge
                    count={favoriteCounts[image.id] ?? 0}
                    className="absolute bottom-3 left-3"
                  />
                </article>
              )
            })}
          </div>
        ))}
      </div>

      {/* Empty state */}
      {images.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-background py-16 text-center">
          <span className="grid size-12 place-items-center rounded-lg bg-muted">
            <ImageOff className="size-5 text-muted-foreground" />
          </span>
          <p className="font-medium">No images yet</p>
          <p className="text-sm text-muted-foreground">Images will appear here once they're assigned to this model.</p>
        </div>
      )}

      {/* Load more sentinel */}
      <div ref={sentinelRef} className="h-4" />
      {loadingMore && (
        <div className="pt-4">
          <ImageGridSkeleton count={8} />
        </div>
      )}

      {/* Image viewer modal */}
      {viewerIndex !== null && (
        <ImageViewerModal
          images={images}
          currentIndex={viewerIndex}
          visualOrder={visualOrder.length > 0 ? visualOrder : undefined}
          onNavigate={async (idx) => {
            setViewerClosing(false)
            setViewerIndex(idx)
            await incrementViewCount(images[idx].id)
            if (isLoggedIn) {
              queueEvent({ image_id: images[idx].id, event_type: 'view' })
            }
          }}
          onClose={closeViewer}
          favorites={favorites}
          favoriteCounts={favoriteCounts}
          isLoggedIn={isLoggedIn}
          onToggleFavorite={handleToggleFavorite}
          onDownload={handleDownload}
          isClosing={viewerClosing}
        />
      )}
    </>
  )
}
```

### components/explore-app.tsx

| Field | Value |
| --- | --- |
| Bytes | 72552 |
| Score | 114 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn getUrlQuery` (line 48)
  - `fn getUrlImageId` (line 53)
  - `fn pushSearchUrl` (line 61)
  - `fn pushImageUrl` (line 72)
  - `fn ExploreApp` (line 86)
  - `fn handlePopState` (line 240)
  - `fn handleShortcut` (line 266)
  - `fn handleClickOutside` (line 302)
  - `fn selectSuggestion` (line 320)
  - `fn handleSearchKeyDown` (line 331)
  - `fn commitSearch` (line 359)
  - `fn removeHistoryItem` (line 393)
  - `fn submitSearch` (line 402)
  - `fn matchesQuery` (line 488)
  - `fn handleSurpriseMe` (line 680)
  - `fn clearAllFilters` (line 697)
  - `fn handleOpenImage` (line 705)
  - `fn handleToggleFavorite` (line 756)
  - `fn handleDownload` (line 795)
  - `fn closeViewer` (line 825)
  - `fn AdminDashboard` (line 1479)


```tsx
'use client'

import { useMemo, useState, useEffect, useRef, useCallback } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { Search, Heart, X, Upload, Images, Tags, Grid3x3, Layers, BarChart3, ImageOff, Loader2, Shuffle, Clock, ArrowLeft, User, Sparkles, Video } from 'lucide-react'
import { ImageViewerModal } from '@/components/image-viewer-modal'
import { FavoriteCountBadge } from '@/components/favorite-count-badge'
import { useFavoriteCounts } from '@/lib/hooks/use-favorite-counts'
import { UserIcon } from '@/components/user-icon'
import { Toaster, toast } from 'sonner'
import { Sidebar, MobileSidebarDrawer, HamburgerButton } from '@/components/sidebar'
import { Footer } from '@/components/footer'

import {
  toggleFavorite,
  incrementViewCount,
  recordSearchClick,
  recordSearchQuery,
  getSearchHistory,
  deleteSearchHistoryItem,
} from '@/lib/actions/image-actions'
import {
  readLocalSearchHistory,
  addLocalSearchHistory,
  removeLocalSearchHistory,
} from '@/lib/search-history'
import { CldImage } from 'next-cloudinary'
import { formatImageAltText } from '@/lib/seo/image-seo'
import { ImageGridSkeleton } from '@/components/image-skeleton'
import { shuffleArray, distributeIntoColumns, heightRatio } from '@/lib/utils'
import { queueEvent } from '@/lib/event-buffer'
import { useColumnCount } from '@/lib/hooks/use-column-count'
import { mergePersonalizedFeed } from '@/lib/recommendation/feed-merge'
import { useSearchSuggestions, useRecommendations } from '@/lib/queries'
import {
  personalizeGuestFeed,
  readGuestProfile,
  recordGuestInteraction,
  type GuestProfile,
} from '@/lib/recommendation/guest-profile'

export type GalleryImage = { id: string; title: string; category: string; src: string; ratio: string; alt_text?: string; description?: string; width?: number; height?: number; favorites_count?: number; category_slug?: string; model_name?: string; model_slug?: string; celebrity_name?: string; celebrity_slug?: string; creator_name?: string; creator_slug?: string; is_recommended?: boolean }

// ---------------------------------------------------------------------------
// Utility: read the current ?q= from the browser URL (client-side only)
// ---------------------------------------------------------------------------
function getUrlQuery(): string {
  if (typeof window === 'undefined') return ''
  return new URLSearchParams(window.location.search).get('q')?.trim() ?? ''
}

function getUrlImageId(): string {
  if (typeof window === 'undefined') return ''
  return new URLSearchParams(window.location.search).get('img')?.trim() ?? ''
}

// ---------------------------------------------------------------------------
// Utility: push a search query into the browser history without navigation
// ---------------------------------------------------------------------------
function pushSearchUrl(q: string) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (q) {
    url.searchParams.set('q', q)
  } else {
    url.searchParams.delete('q')
  }
  window.history.pushState({}, '', url.toString())
}

function pushImageUrl(imgId: string | null) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (imgId) {
    url.searchParams.set('img', imgId)
  } else {
    url.searchParams.delete('img')
  }
  window.history.pushState({}, '', url.toString())
}

// ---------------------------------------------------------------------------
// ExploreApp
// ---------------------------------------------------------------------------
export function ExploreApp({
  initialImages = [],
  initialCategories = [],
  initialFavorites = [],
  initialShowFavorites = false,
  isLoggedIn = false,
  isAdmin = false,
  headerContent,
  footerContent,
  compactHeader = false,
  personalizedFeed = false,
  recommendationUserId,
  children,
}: {
  initialImages?: GalleryImage[];
  initialCategories?: Array<{ id: string; name: string; slug?: string }>;
  initialFavorites?: string[];
  initialShowFavorites?: boolean;
  isLoggedIn?: boolean;
  isAdmin?: boolean;
  /** Seamlessly interleave personalized recommendations into the feed
   *  (no separate "For You" section). Only enable on the unscoped home
   *  feed — category/model pages keep their scoped galleries.
   *  Pass `false` when the server already ranked the first page (see
   *  `getPersonalizedFirstPage`): re-ranking an already-personalized HTML
   *  payload is exactly the post-hydration reflow this avoids. */
  personalizedFeed?: boolean;
  /** Isolates the browser recommendation cache across account switches. */
  recommendationUserId?: string;
  /** Rendered above the gallery (e.g. model/category header) */
  headerContent?: React.ReactNode;
  /** Rendered below the gallery inside main (e.g. SEO text, FAQs) */
  footerContent?: React.ReactNode;
  /** Tighter spacing when a compact header is used (e.g. category detail page).
   *  Defaults to false so existing pages keep their current layout. */
  compactHeader?: boolean;
  children?: React.ReactNode;
}) {
  const router = useRouter()
  const pathname = usePathname()
  // ------------------------------------------------------------------
  // State
  // ------------------------------------------------------------------
  const [query, setQuery] = useState('')           // committed search term
  const [input, setInput] = useState('')           // live input value
  const [category, setCategory] = useState('')
  const [favorites, setFavorites] = useState<string[]>(initialFavorites)
  const [showFavorites, setShowFavorites] = useState(initialShowFavorites)
  const [guestProfile, setGuestProfile] = useState<GuestProfile | null>(null)

  useEffect(() => {
    if (!isLoggedIn && personalizedFeed) setGuestProfile(readGuestProfile())
  }, [isLoggedIn, personalizedFeed])

  // Search results from the server (null = use client-side filter)
  const [searchResults, setSearchResults] = useState<GalleryImage[] | null>(null)
  const [searching, setSearching] = useState(false)
  const searchSeq = useRef(0)

  // Seamless personalized recommendations (home feed). Fetched once and merged
  // into the masonry grid — there is no separate "For You" section. Best-effort:
  // the feed works without them.
  //
  // Guests are excluded deliberately: `/api/recommendations` answers an
  // anonymous caller with the trending fallback, which is a subset of the
  // organic feed — the request could only ever waste a round trip.
  const { data: recData } = useRecommendations({
    limit: 24,
    enabled: Boolean(personalizedFeed) && isLoggedIn,
    scope: recommendationUserId,
  })
  const recommendations: GalleryImage[] = useMemo(() => {
    if (!recData || !Array.isArray(recData)) return []
    return recData.map((img) => ({
      id: img.id,
      title: img.title ?? '',
      category: img.category ?? 'Uncategorized',
      src: img.src,
      ratio: img.ratio ?? 'aspect-[3/4]',
      width: img.width,
      height: img.height,
      favorites_count: img.favorites_count ?? 0,
      category_slug: img.category_slug,
      model_name: img.model_name,
      model_slug: img.model_slug,
      celebrity_name: img.celebrity_name,
      celebrity_slug: img.celebrity_slug,
      creator_name: img.creator_name,
      creator_slug: img.creator_slug,
      is_recommended: img.is_recommended,
    }))
  }, [recData])

  // Realtime favorite counters (Instagram-style like count per image)
  const allImages = useMemo(
    () => [...initialImages, ...(searchResults ?? []), ...recommendations],
    [initialImages, searchResults, recommendations]
  )
  const {
    counts: favoriteCounts,
    applyDelta: applyFavoriteDelta,
    setCount: setFavoriteCount,
  } = useFavoriteCounts(allImages)

  // Suggestion state powered by React Query with 200ms debounce and client caching
  const { data: suggestionData, isFetching: suggestionsLoading } = useSearchSuggestions(input, 200)
  const suggestions = suggestionData ?? []
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(-1)

  // Search history — previous queries shown when the search box is clicked
  // while empty. DB-backed for logged-in users, localStorage for guests.
  const [history, setHistory] = useState<string[]>([])

  // Image viewer
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const [viewerImages, setViewerImages] = useState<GalleryImage[]>([])
  const [viewerImageId, setViewerImageId] = useState<string | null>(null)
  const [viewerClosing, setViewerClosing] = useState(false)
  const viewerCloseTimer = useRef<number | null>(null)
  const [visualOrder, setVisualOrder] = useState<number[]>([])
  const galleryRef = useRef<HTMLDivElement>(null)


  const [mobileSidebar, setMobileSidebar] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [kbdHint, setKbdHint] = useState('⌘K')

  // Refs
  const searchRef = useRef<HTMLInputElement>(null)
  const searchBoxRef = useRef<HTMLFormElement>(null)
  const searchToggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (mobileSearchOpen) {
      const timer = setTimeout(() => {
        searchRef.current?.focus()
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [mobileSearchOpen])

  const displayedRef = useRef<GalleryImage[]>([])

  // ------------------------------------------------------------------
  // On mount: read ?q= from URL + listen for popstate (back/forward)
  // ------------------------------------------------------------------
  useEffect(() => {
    const initialQ = getUrlQuery()
    if (initialQ) {
      setInput(initialQ)
      setQuery(initialQ)
    }

    function handlePopState() {
      const q = getUrlQuery()
      setInput(q)
      setQuery(q)
      if (!q) {
        setSearchResults(null)
      }

      const imgId = getUrlImageId()
      if (imgId) {
        const foundIdx = displayedRef.current.findIndex((img) => img.id === imgId)
        if (foundIdx >= 0) {
          setViewerClosing(false)
          setViewerIndex(foundIdx)
        }
      } else {
        setViewerIndex(null)
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // ⌘K / Ctrl+K focuses the search field
  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
        searchRef.current?.select()
      }
    }
    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  // Show the platform-correct shortcut hint (⌘K on Apple, Ctrl K elsewhere)
  useEffect(() => {
    setKbdHint(/mac|iphone|ipad|ipod/i.test(navigator.userAgent) ? '⌘K' : 'Ctrl K')
  }, [])

  // Load search history once: DB for logged-in users, localStorage for guests.
  // Best-effort — an empty history simply means no dropdown on empty focus.
  useEffect(() => {
    if (isLoggedIn) {
      getSearchHistory(8)
        .then((res) => {
          if (!res.error && Array.isArray(res.queries)) setHistory(res.queries)
        })
        .catch(() => { })
    } else {
      setHistory(readLocalSearchHistory())
    }
  }, [isLoggedIn])



  // Body scroll lock + Escape / arrow keys are now handled inside ImageViewerModal.

  // Close the search dropdown when clicking outside the search form
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchToggleRef.current && searchToggleRef.current.contains(event.target as Node)) {
        return
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchOpen(false)
        setActiveIdx(-1)
        setMobileSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])


  // ------------------------------------------------------------------
  // Handle selecting a suggestion
  // ------------------------------------------------------------------
  function selectSuggestion(label: string) {
    setSearchOpen(false)
    setMobileSearchOpen(false)
    setActiveIdx(-1)
    setInput(label)
    commitSearch(label)
  }

  // ------------------------------------------------------------------
  // Keyboard navigation in the suggestion dropdown
  // ------------------------------------------------------------------
  function handleSearchKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      if (searchOpen || mobileSearchOpen) {
        event.preventDefault()
        setSearchOpen(false)
        setMobileSearchOpen(false)
        setActiveIdx(-1)
      }
      return
    }

    if (!searchOpen || dropdownItems.length === 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIdx((i) => (i + 1) % dropdownItems.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIdx((i) => (i <= 0 ? dropdownItems.length - 1 : i - 1))
    } else if (event.key === 'Enter' && activeIdx >= 0 && activeIdx < dropdownItems.length) {
      event.preventDefault()
      selectSuggestion(dropdownItems[activeIdx])
    }
  }

  // ------------------------------------------------------------------
  // Commit a search (updates state + URL)
  // -----------------------

/* ...truncated for capsule budget... */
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

> Generated by TokenCap - 2026-09-26T06:09:28.415Z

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
| Bytes | 1074 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-09-26T06:09:28.410Z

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
| **Frontend** | 67 | [HIGH] HIGH | `page.tsx` |
| **Utilities** | 26 | [MEDIUM] MEDIUM | `image-actions.ts` |
| **Unclassified** | 25 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **API** | 19 | [HIGH] HIGH | `route.ts` |
| **Database** | 11 | [MEDIUM] MEDIUM | `schema-invariants.yaml` |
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

### scripts/test-tools/check-users.ts

| Field | Value |
| --- | --- |
| Bytes | 2400 |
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

### public/3e25a933780c41c1b84ffa40e20ff6f2.txt

| Field | Value |
| --- | --- |
| Bytes | 32 |
| Score | 0 |
| Why | context |
| Status | Full content |


```txt
3e25a933780c41c1b84ffa40e20ff6f2
```