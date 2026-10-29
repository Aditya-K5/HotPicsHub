<!-- TokenCap v1.6 Savings: baseline 653,750 tok → actual 52,627 tok (91.9% saved) -->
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
| Generated | 2026-10-29T20:16:24.138Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 43 |
| Source bytes | 220000 |
| Estimated source tokens | 52532 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | app/(public)/celebrity/[slug]/loading.tsx > app/(public)/celebrity/loading.tsx > app/(public)/celebrity/page.tsx > app/(public)/creator/[slug]/loading.tsx > app/(public)/creator/loading.tsx |
| Primary anchors | app/(public)/celebrity/[slug]/loading.tsx, app/(public)/celebrity/loading.tsx, app/(public)/celebrity/page.tsx |
| Changed files | 47 |
| TODO notes | 0 |
| File budget used | 48% |
| Source budget used | 100% |
| Token estimate | 52532 |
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
eb0d785 feat(pornpics): add optional Cloudinary upload and CDN import mode
9d870f2 The photo preview on /admin/pornpics has been upgraded with enlarged preview cards, true landscape/portrait aspect ratios, orientation badges, and a full-resolution inspector
b912cd0 refactor: migrate image proxy to fetch with proxy dispatcher
5da8813 Links have been completely removed from the IAFD import
6f9dceb chore: refresh TokenCap project intelligence with updated risk metrics
acb0de8 chore: refresh TokenCap project intelligence and build statistics
b4105e3 I have implemented the complete offline-first admin system
dd40103 In components/admin-upload-chart.tsx, update the Y-axis calculation
```

Status:
```text
 M app/(public)/celebrity/[slug]/loading.tsx
 M app/(public)/celebrity/[slug]/page.tsx
 M app/(public)/celebrity/loading.tsx
 M app/(public)/celebrity/page.tsx
 M app/(public)/creator/[slug]/loading.tsx
 M app/(public)/creator/[slug]/page.tsx
 M app/(public)/creator/loading.tsx
 M app/(public)/creator/page.tsx
 M app/(public)/models/[slug]/loading.tsx
 M app/(public)/models/[slug]/page.tsx
 M app/(public)/pornstar/loading.tsx
 M app/(public)/pornstar/page.tsx
 M app/api/admin/pornpics/import-channel/route.ts
 M app/api/admin/pornpics/import/route.ts
 M components/admin-categories.tsx
 M components/admin-images.tsx
 M components/admin-nav.tsx
 M components/admin-pornpics-import-page.tsx
 M components/admin-tags.tsx
 M components/bulk-uploader.tsx
 M components/celebrity-card.tsx
 M components/celebrity-grid.tsx
 M components/celebrity-management.tsx
 M components/celebrity-similar-nav.tsx
 M components/cloudinary-uploader.tsx
 M components/creator-card.tsx
 M components/creator-form.tsx
 M components/creator-grid.tsx
 M components/creator-management.tsx
 M components/creator-similar-nav.tsx
 M components/explore-app.tsx
 M components/image-skeleton.tsx
 M components/model-card.tsx
 M components/model-grid.tsx
 M components/model-management.tsx
 M components/model-similar-nav.tsx
 M components/profile-about-card.tsx
 M components/seo/faq-section.tsx
 M components/sidebar.tsx
 M components/user-management.tsx
 M lib/data/gallery-queries.ts
 M lib/data/public-gallery.ts
 M tsconfig.tsbuildinfo
?? app/(public)/channel/
?? app/(public)/channels/
?? components/channel-profile-view.tsx
?? components/channels-directory-view.tsx
```

## Project Map

```text
.agents/
.agents/rules/
.context/
.context/decisions/
.cursor/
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
app/(public)/2257/
app/(public)/categories/
app/(public)/categories/[slug]/
app/(public)/celebrities/
app/(public)/celebrity/
app/(public)/celebrity/[slug]/
app/(public)/channel/
app/(public)/channel/[slug]/
app/(public)/channels/
app/(public)/channels/[slug]/
app/(public)/contact/
app/(public)/creator/
app/(public)/creator/[slug]/
app/(public)/creators/
app/(public)/dmca/
app/(public)/favorites/
app/(public)/leaderboard/
app/(public)/login/
app/(public)/models/
app/(public)/models/[slug]/
app/(public)/photo/
app/(public)/photo/[id]/
app/(public)/pornstar/
app/(public)/privacy/
app/(public)/profile/
app/(public)/register/
app/(public)/tags/
app/(public)/tags/[slug]/
app/(public)/terms/
app/(public)/upload/
app/(public)/user/
app/(public)/user/[id]/
app/(public)/videos/
app/admin/
app/admin/accounts/
app/admin/bulk-upload/
app/admin/categories/
app/admin/celebrities/
app/admin/creators/
app/admin/images/
app/admin/models/
app/admin/pornpics/
app/admin/pornstars/
app/admin/tags/
app/admin/upload/
app/admin/users/
app/api/
app/api/admin/
app/api/admin/celebrities/
app/api/admin/celebrities/[id]/
app/api/admin/creators/
app/api/admin/creators/[id]/
app/api/admin/indexnow/
app/api/admin/models/
app/api/admin/models/[id]/
app/api/admin/models/iafd/
app/api/admin/models/iafd/sync-all/
app/api/admin/models/sync-ranks/
app/api/admin/pornpics/
app/api/admin/pornpics/import/
app/api/admin/pornpics/import-channel/
app/api/admin/upload/
app/api/auth/
app/api/auth/login/
app/api/auth/logout/
app/api/auth/register/
app/api/contact/
app/api/cron/
app/api/cron/sync-pornhub-ranks/
app/api/events/
app/api/feedback/
app/api/health/
app/api/images/
app/api/images/related/
app/api/models/
app/api/models/[slug]/
app/api/pornpics/
app/api/pornpics/gallery/
app/api/pornpics/image-proxy/
app/api/pornpics/pornstar/
app/api/pornpics/search/
app/api/recommendations/
app/api/search/
app/api/search/suggestions/
app/api/upload/
app/auth/
app/auth/callback/
app/feed.xml/
app/sitemap-images.xml/
components/
components/legal/
components/providers/
components/seo/
components/ui/
lib/
lib/actions/
lib/cache/
lib/constants/
lib/data/
lib/hooks/
lib/offline/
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
.cursor/mcp.json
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
.tokencap/constitution/constitution-history/constitution-2026-10-08.json
.tokencap/constitution/constitution-history/constitution-2026-10-10.json
.tokencap/constitution/constitution-history/constitution-2026-10-23.json
.tokencap/constitution/constitution-history/constitution-2026-10-28.json
.tokencap/constitution/constitution-history/constitution-2026-10-29.json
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
app/(public)/2257/page.tsx
app/(public)/categories/[slug]/loading.tsx
app/(public)/categories/[slug]/page.tsx
app/(public)/categories/loading.tsx
app/(public)/categories/page.tsx
app/(public)/celebrities/page.tsx
app/(public)/celebrity/[slug]/loading.tsx
app/(public)/celebrity/[slug]/page.tsx
app/(public)/celebrity/loading.tsx
app/(public)/celebrity/page.tsx
app/(public)/channel/[slug]/page.tsx
app/(public)/channels/[slug]/loading.tsx
app/(public)/channels/[slug]/page.tsx
app/(public)/channels/loading.tsx
app/(public)/channels/page.tsx
app/(public)/contact/page.tsx
app/(public)/creator/[slug]/loading.tsx
app/(public)/creator/[slug]/page.tsx
app/(public)/creator/loading.tsx
app/(public)/creator/page.tsx
app/(public)/creators/page.tsx
... 287 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| app/(public)/celebrity/[slug]/loading.tsx | 405 | 120 | changed |
| app/(public)/celebrity/loading.tsx | 394 | 120 | changed |
| app/(public)/celebrity/page.tsx | 5041 | 120 | changed |
| app/(public)/creator/[slug]/loading.tsx | 403 | 120 | changed |
| app/(public)/creator/loading.tsx | 392 | 120 | changed |
| app/(public)/creator/page.tsx | 4717 | 120 | changed |
| app/(public)/models/[slug]/loading.tsx | 401 | 120 | changed |
| app/(public)/pornstar/loading.tsx | 393 | 120 | changed |
| app/(public)/pornstar/page.tsx | 6126 | 120 | changed |
| app/api/admin/pornpics/import/route.ts | 10320 | 120 | changed |
| components/admin-nav.tsx | 5780 | 120 | changed |
| components/celebrity-card.tsx | 3623 | 120 | changed |
| components/celebrity-grid.tsx | 11103 | 120 | changed |
| components/celebrity-similar-nav.tsx | 6419 | 120 | changed |
| components/channels-directory-view.tsx | 7185 | 120 | changed |
| components/creator-card.tsx | 3562 | 120 | changed |
| components/creator-grid.tsx | 10960 | 120 | changed |
| components/creator-similar-nav.tsx | 6383 | 120 | changed |
| components/image-skeleton.tsx | 8292 | 120 | changed |
| components/model-card.tsx | 6254 | 120 | changed |
| components/model-similar-nav.tsx | 6348 | 120 | changed |
| components/profile-about-card.tsx | 3676 | 120 | changed |
| components/seo/faq-section.tsx | 2486 | 120 | changed |
| app/(public)/celebrity/[slug]/page.tsx | 13720 | 119 | changed |
| app/(public)/creator/[slug]/page.tsx | 13010 | 119 | changed |
| app/(public)/models/[slug]/page.tsx | 17822 | 119 | changed |
| app/api/admin/pornpics/import-channel/route.ts | 12445 | 119 | changed |
| components/admin-tags.tsx | 14636 | 119 | changed |
| components/celebrity-management.tsx | 12540 | 119 | changed |
| components/cloudinary-uploader.tsx | 12238 | 119 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| .tokencap/agent/START_HERE.md | 1242 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2181 | 70 | project-metadata |
| package.json | 1311 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/agent/architecture.md | 1066 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1638 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| .cursor/mcp.json | 220 | 0 | context |
| .tokencap/agent/detail/index.md | 463 | 0 | context |
| .vercel/project.json | 120 | 0 | context |

## Changed Files

-  M app/(public)/celebrity/[slug]/loading.tsx
-  M app/(public)/celebrity/[slug]/page.tsx
-  M app/(public)/celebrity/loading.tsx
-  M app/(public)/celebrity/page.tsx
-  M app/(public)/creator/[slug]/loading.tsx
-  M app/(public)/creator/[slug]/page.tsx
-  M app/(public)/creator/loading.tsx
-  M app/(public)/creator/page.tsx
-  M app/(public)/models/[slug]/loading.tsx
-  M app/(public)/models/[slug]/page.tsx
-  M app/(public)/pornstar/loading.tsx
-  M app/(public)/pornstar/page.tsx
-  M app/api/admin/pornpics/import-channel/route.ts
-  M app/api/admin/pornpics/import/route.ts
-  M components/admin-categories.tsx
-  M components/admin-images.tsx
-  M components/admin-nav.tsx
-  M components/admin-pornpics-import-page.tsx
-  M components/admin-tags.tsx
-  M components/bulk-uploader.tsx
-  M components/celebrity-card.tsx
-  M components/celebrity-grid.tsx
-  M components/celebrity-management.tsx
-  M components/celebrity-similar-nav.tsx
-  M components/cloudinary-uploader.tsx
-  M components/creator-card.tsx
-  M components/creator-form.tsx
-  M components/creator-grid.tsx
-  M components/creator-management.tsx
-  M components/creator-similar-nav.tsx
-  M components/explore-app.tsx
-  M components/image-skeleton.tsx
-  M components/model-card.tsx
-  M components/model-grid.tsx
-  M components/model-management.tsx
-  M components/model-similar-nav.tsx
-  M components/profile-about-card.tsx
-  M components/seo/faq-section.tsx
-  M components/sidebar.tsx
-  M components/user-management.tsx
-  M lib/data/gallery-queries.ts
-  M lib/data/public-gallery.ts
-  M tsconfig.tsbuildinfo
- ?? app/(public)/channel/
- ?? app/(public)/channels/
- ?? components/channel-profile-view.tsx
- ?? components/channels-directory-view.tsx

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 4–9
+++ b/app/(public)/celebrity/[slug]/loading.tsx
@@ -4,7 +4,7 @@ export default function CelebrityDetailLoading() {
   return (
     <AppShellSkeleton>
       <ModelHeaderSkeleton />
-      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
// … lines 217–222
   const { stats, text } = parseDescription(creator.description || '')
@@ -125,7 +143,9 @@ export default async function CreatorProfilePage({ params }: Props) {
         '@id': `https://www.hotpicshub.online/creator/${slug}#webpage`,
         url: `https://www.hotpicshub.online/creator/${slug}`,
         name: `${creator.name} Leaked Photos | HotPicsHub`,
-        description: text || `View all high-resolution nude photos and leaked sex pics of ${creator.name} on HotPicsHub.`,
// … lines 405–410
           <p>{seoOverview.closingParagraph}</p>
@@ -412,16 +409,16 @@ export default async function ModelPage({ params }: Props) {
       </section>
 
       {modelCategories.length > 0 && (
-        <section className="rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
// … lines 635–640
             <h1 className="text-3xl font-semibold tracking-tight">Image library & moderation</h1>
@@ -774,6 +775,7 @@ export function AdminImagesLibrary({ initialImages = [], categories = [] }: { in
             </div>
           )}
         </div>
+        </div>
// … lines 833–838
+++ b/components/bulk-uploader.tsx
@@ -503,9 +503,10 @@ export function BulkUploader({ categories = [], allTags = [] }: { categories?: C
     <div className="min-h-screen bg-background text-foreground">
       <Toaster theme="dark" />
       <AdminMobileNav />
-      <div className="mx-auto flex max-w-7xl">
// … lines 971–976
           {filteredCelebrities.length === 1 ? 'celebrity' : 'celebrities'}
@@ -197,7 +197,7 @@ export function CelebrityGrid({
       {/* ── Grid of Celebrities ─────────────────────────────────────── */}
       {filteredCelebrities.length > 0 ? (
         <>
-          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-4">
// … lines 1086–1091
+++ b/components/creator-card.tsx
@@ -35,7 +35,7 @@ export function CreatorCard({
       aria-label={`${creator.name} — ${creator.image_count} photos`}
     >
       {/* Creator Badge */}
-      <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5">
// … lines 1251–1256
             return (
@@ -161,7 +161,7 @@ export function CreatorGrid({
                 key={letter}
                 type="button"
                 onClick={() => setSelectedLetter(letter)}
-                className={`flex h-7 min-w-[28px] shrink-0 items-center justify-center rounded-md px-1.5 text-xs font-bold transition ${
// … lines 1377–1382
             WebkitOverflowScrolling: 'touch',
@@ -144,7 +144,7 @@ export function CreatorSimilarNav({ creators }: CreatorSimilarNavProps) {
           <button
             onClick={() => scroll('right')}
             aria-label="Scroll right"
-            className="absolute -right-3 top-[32px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
// … lines 1544–1549
+++ b/components/model-grid.tsx
@@ -171,20 +171,20 @@ export function ModelGrid({
   }
 
   return (
-    <div className="space-y-6">
// … lines 1671–1676
+++ b/components/model-management.tsx
@@ -265,10 +265,11 @@ export function ModelManagement({ initialModels = [] }: { initialModels: Model[]
       <Toaster theme="dark" />
       <AdminMobileNav />
 
-      <div className="mx-auto flex max-w-7xl">
// … lines 1828–1833
 
@@ -233,6 +233,15 @@ export function Sidebar({
           onClick={(e) => handleItemClick(e)}
         />
 
+        <NavItem
// … lines 1955–1960
+
+export async function fetchPureCreatorsWithCounts(): Promise<CreatorListItem[]> {
+  const all = await fetchCreatorsWithCounts()
+  return all.filter((c) => !isChannelCreator(c))
+}
+
// … lines 2053–2058
 // ---------------------------------------------------------------------------
@@ -385,6 +403,7 @@ export function mapToGalleryImage(img: queries.PublicImageRow): GalleryImage {
     description: img.description || '',
     category: cat?.name || 'Uncategorized',
     category_slug: cat?.slug || undefined,
+    model_id: mdl?.id || (img as any).model_id || undefined,

_Not shown (ask if needed): CelebrityProfilePage, CelebrityLoading, CelebrityDirectoryPage, CreatorDetailLoading, generateMetadata, CreatorProfilePage, CreatorLoading, CreatorDirectoryPage, ModelDetailLoading, ModelPage, PornstarLoading, PornstarDirectoryPage, POST, AdminCategories, AdminImagesLibrary … and 40 more._
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### app/(public)/celebrity/[slug]/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 405 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AppShellSkeleton, ModelHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CelebrityDetailLoading() {
  return (
    <AppShellSkeleton>
      <ModelHeaderSkeleton />
      <main className="mx-auto max-w-[1500px] px-3.5 pb-10 pt-1.5 sm:px-6 md:pt-2 md:px-8 md:pb-12">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/celebrity/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 394 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, ModelGridSkeleton } from '@/components/image-skeleton'

export default function CelebrityLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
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
| Bytes | 5041 |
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
  title: {
    absolute: 'Celebrity Sexy Nude Pics – Bollywood & Hollywood Actress | HotPicsHub',
  },
  description: 'Hot & sexy celebrity photos on HotPicsHub. Browse high-resolution nude galleries, exclusive pics & verified profiles of famous Stars and Bollywood and Hollywood Actress updated daily.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/celebrity',
  },
  openGraph: {
    title: 'Celebrity Sexy Nude Pics – Bollywood & Hollywood Actress | HotPicsHub',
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
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'Celebrity Sexy Nude Pics – Bollywood & Hollywood Actress | HotPicsHub',
    description: 'Hot & sexy celebrity photos on HotPicsHub. Browse high-resolution nude galleries, exclusive pics & verified profiles of famous Stars and Bollywood and Hollywood Actress updated daily.',
    images: ['/og-image.png'],
  },
}

export const revalidate = 3600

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
        <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Celebrities' }]} className="mb-2 sm:mb-2.5" />
          <div className="mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-3 border-b border-border/40 pb-2.5 sm:pb-3">
            <div>
              <div className="flex items-center gap-2 sm:gap-2.5">
                <h1 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Popular Celebrity
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedCelebrities.length}
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-normal">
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

### app/(public)/creator/[slug]/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 403 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AppShellSkeleton, ModelHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CreatorDetailLoading() {
  return (
    <AppShellSkeleton>
      <ModelHeaderSkeleton />
      <main className="mx-auto max-w-[1500px] px-3.5 pb-10 pt-1.5 sm:px-6 md:pt-2 md:px-8 md:pb-12">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/creator/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 392 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, ModelGridSkeleton } from '@/components/image-skeleton'

export default function CreatorLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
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
| Bytes | 4717 |
| Score | 120 |
| Why | changed |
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
  description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of popular content creators in full HD on HotPicsHub.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/creator',
  },
  openGraph: {
    title: 'Content Creators - Hot & sexy Photos | HotPicsHub',
    description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of popular content creators in full HD on HotPicsHub.',
    type: 'website',
    url: 'https://www.hotpicshub.online/creator',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Popular Creators — HotPicsHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Content Creators - Hot & sexy Photos | HotPicsHub',
    description: 'Browse full profiles, high-resolution sexy photos, leaked sex pics, and verified galleries of popular content creators in full HD on HotPicsHub.',
    images: ['/og-image.png'],
  },
}

export const revalidate = 3600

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
        name: 'HotPicsHub Creators: All Famous Content Creator Nude Galleries & Profiles',
        description: 'Discover popular content creators on HotPicsHub with high-definition photo sets, leaked pics, and profiles.',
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
        <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Creators' }]} className="mb-2 sm:mb-2.5" />
          <div className="mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-3 border-b border-border/40 pb-2.5 sm:pb-3">
            <div>
              <div className="flex items-center gap-2 sm:gap-2.5">
                <h1 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Popular Creators
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedCreators.length}
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-normal">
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

### app/(public)/models/[slug]/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 401 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AppShellSkeleton, ModelHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function ModelDetailLoading() {
  return (
    <AppShellSkeleton>
      <ModelHeaderSkeleton />
      <main className="mx-auto max-w-[1500px] px-3.5 pb-10 pt-1.5 sm:px-6 md:pt-2 md:px-8 md:pb-12">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
```

### app/(public)/pornstar/loading.tsx

| Field | Value |
| --- | --- |
| Bytes | 393 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AppShellSkeleton, PageHeaderSkeleton, ModelGridSkeleton } from '@/components/image-skeleton'

export default function PornstarLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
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
| Bytes | 6126 |
| Score | 120 |
| Why | changed |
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
  title: {
    absolute: 'Hot Pornstars Photos & Videos – Nude Pics of Top Adult Stars | HotPicsHub',
  },
  description: 'Free pornstar nude pics & sexy photo galleries | HotPicsHub. Explore high-res sets of top adult stars, official profiles & trending galleries.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/pornstar',
  },
  openGraph: {
    title: 'Hot Pornstars Photos & Videos – Nude Pics of Top Adult Stars | HotPicsHub',
    description: 'Free pornstar nude pics & sexy photo galleries | HotPicsHub. Explore high-res sets of top adult stars, official profiles & trending galleries.',
    type: 'website',
    url: 'https://www.hotpicshub.online/pornstar',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Pornstars Directory — HotPicsHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'Hot Pornstars Photos & Videos – Nude Pics of Top Adult Stars | HotPicsHub',
    description: 'Free pornstar nude pics & sexy photo galleries | HotPicsHub. Explore high-res sets of top adult stars, official profiles & trending galleries.',
    images: ['/og-image.png'],
  },
}

export const revalidate = 3600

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
        name: 'HotPicsHub Pornstars: All Adult Performers and Creators',
        description: 'Discover all adult pornstars on HotPicsHub with high-definition photo sets and profiles.',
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
        <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Pornstars' }]} className="mb-2 sm:mb-2.5" />
          <div className="mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-3 border-b border-border/40 pb-2.5 sm:pb-3">
            <div>
              <div className="flex items-center gap-2 sm:gap-2.5">
                <h1 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Top Pornstars
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedModels.length}
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-normal">
                Browse official profiles, high-resolution photo sets, and trending galleries of top pornstars.
              </p>
            </div>
          </div>
          <ModelGrid models={enrichedModels} isAdmin={isAdmin} />

          {/* SEO Content Section / Page Footer */}
          <section className="mt-6 sm:mt-8 rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 md:p-5 text-foreground" aria-label="About Pornstars on HotPicsHub">
            <h2 className="text-xs sm:text-sm font-semibold tracking-tight text-foreground mb-1">
              Explore Free Pornstar Pictures &amp; Sexy Adult Galleries
            </h2>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Everyone loves a sizzling hot pornstar. That&apos;s why HotPicsHub brings you thousands of the hottest girls in the adult industry in one place. Browse high-quality photos of the most beautiful women who love getting naked on camera and putting on an unforgettable show. From glamorous solo shots to hardcore scenes, our massive free image gallery captures every curve, every expression, and every wild moment in stunning detail. These luscious vixens are pure fire &mdash; explore the ultimate collection of free pornstar pictures and get lost in endless visual pleasure.
            </p>
          </section>
        </main>
      </ExploreApp>
    </>
  )
}
```

### app/api/admin/pornpics/import/route.ts

| Field | Value |
| --- | --- |
| Bytes | 10320 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/admin-guard';
import { createAdminClient } from '@/lib/supabase/server';
import { cloudinary } from '@/lib/cloudinary';
import { getPornpicsGallery, downloadPornpicsImage, PornpicsGalleryImage } from '@/lib/services/pornpics';
import { invalidateAfterImageChange, invalidateAfterModelChange } from '@/lib/cache/invalidate';

export const dynamic = 'force-dynamic';
export const maxDuration = 60; // Allow full 60 seconds on Vercel/serverless

/**
 * POST /api/admin/pornpics/import
 *
 * Imports photos from a Pornpics gallery into HotPicsHub.
 *
 * Supports two storage modes:
 * 1. Direct CDN Mode (uploadToCloudinary = false):
 *    Directly links cdni.pornpics.com URLs. Instant (0.1s), zero Cloudinary quota used, zero timeouts.
 * 2. Cloudinary Mode (uploadToCloudinary = true):
 *    Uploads high-res images to Cloudinary for permanent cloud hosting.
 */
export async function POST(request: Request) {
  try {
    const user = await getAdminUser();
    if (!user) {
      const hasAdminEnv = !!process.env.ADMIN_USER_ID;
      return NextResponse.json(
        {
          error: hasAdminEnv
            ? 'Unauthorized: Admin access required. Please sign in with an admin account.'
            : 'Unauthorized: ADMIN_USER_ID is not configured in environment variables on this deployment.',
        },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      galleryUrl,
      categoryId,
      modelId,
      maxPhotos = 10,
      isPublished = true,
      customTags = [],
      selectedPhotoIds,
      uploadToCloudinary = false, // Default: Direct CDN mode (Instant, 100% Free)
    } = body;

    // Verify Cloudinary configuration ONLY if Cloudinary upload was explicitly requested
    if (uploadToCloudinary) {
      if (
        !process.env.CLOUDINARY_CLOUD_NAME ||
        !process.env.CLOUDINARY_API_KEY ||
        !process.env.CLOUDINARY_API_SECRET
      ) {
        return NextResponse.json(
          {
            error:
              'Cloudinary credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are missing on the deployed site. You can uncheck "Upload to Cloudinary" to import directly via CDN with zero dependencies.',
          },
          { status: 500 }
        );
      }
    }

    if (!galleryUrl || typeof galleryUrl !== 'string') {
      return NextResponse.json({ error: 'galleryUrl is required' }, { status: 400 });
    }

    // 1. Fetch gallery details
    const gallery = await getPornpicsGallery(galleryUrl);
    if (!gallery || !gallery.images || gallery.images.length === 0) {
      return NextResponse.json({ error: 'No photos found in the specified gallery' }, { status: 404 });
    }

    const supabaseAdmin = await createAdminClient();

    // 2. Resolve Model (auto-match if not provided)
    let resolvedModelId: string | null = modelId || null;
    let resolvedModelName: string | null = null;

    if (!resolvedModelId && gallery.models.length > 0) {
      for (const m of gallery.models) {
        const cleanModelSlug = m.slug || m.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const { data: matchedModel } = await supabaseAdmin
          .from('models')
          .select('id, name')
          .or(`slug.eq.${cleanModelSlug},name.ilike.%${m.name}%`)
          .maybeSingle();

        if (matchedModel?.id) {
          resolvedModelId = matchedModel.id;
          resolvedModelName = matchedModel.name;
          break;
        } else {
          // Auto-create model in models table so photos are linked to this pornstar
          const previewThumb = gallery.images[0]?.highResUrl || null;
          const { data: newModel } = await supabaseAdmin
            .from('models')
            .insert({
              name: m.name,
              slug: cleanModelSlug,
              thumbnail_url: previewThumb,
              description: `Official photo gallery and profile for ${m.name}.`,
            })
            .select('id, name')
            .maybeSingle();

          if (newModel?.id) {
            resolvedModelId = newModel.id;
            resolvedModelName = newModel.name;
            await invalidateAfterModelChange([cleanModelSlug]).catch(() => {});
            break;
          }
        }
      }
    }

    // 3. Resolve Tags (gallery tags + categories + customTags)
    const rawTagNames = [
      ...gallery.tags.map((t) => t.name),
      ...gallery.categories.map((c) => c.name),
      ...customTags,
    ];

    const resolvedTagIds: string[] = [];
    const uniqueTagNames = Array.from(new Set(rawTagNames.map((t) => t.trim().toLowerCase()).filter(Boolean)));

    for (const tagName of uniqueTagNames) {
      const slug = tagName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      if (!slug) continue;

      const { data: existingTag } = await supabaseAdmin
        .from('tags')
        .select('id')
        .eq('slug', slug)
        .maybeSingle();

      if (existingTag?.id) {
        resolvedTagIds.push(existingTag.id);
      } else {
        const { data: newTag } = await supabaseAdmin
          .from('tags')
          .insert({ name: tagName, slug })
          .select('id')
          .single();

        if (newTag?.id) {
          resolvedTagIds.push(newTag.id);
        }
      }
    }

    // 4. Determine Photos to Import
    let photosToImport: PornpicsGalleryImage[] = gallery.images;
    if (Array.isArray(selectedPhotoIds) && selectedPhotoIds.length > 0) {
      const idSet = new Set(selectedPhotoIds.map(String));
      photosToImport = gallery.images.filter((img) => idSet.has(img.id));
    } else {
      const limit = Math.min(Math.max(Number(maxPhotos) || 10, 1), 50);
      photosToImport = gallery.images.slice(0, limit);
    }

    const uploadFolder = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/Pornpics';

    // Helper: Process single photo (Direct CDN URL or Cloudinary upload)
    const processPhoto = async (photo: PornpicsGalleryImage, idx: number) => {
      let finalImageUrl = photo.highResUrl;
      let finalPublicId: string | null = null;
      let imgWidth = photo.width || 1280;
      let imgHeight = photo.height || 853;

      if (uploadToCloudinary) {
        let uploadResult: any = null;
        try {
          // Direct URL ingest on Cloudinary
          uploadResult = await cloudinary.uploader.upload(photo.highResUrl, {
            folder: uploadFolder,
            resource_type: 'image',
          });
        } catch {
          // Fallback: download buffer
          try {
            const imageBuffer = await downloadPornpicsImage(photo.highResUrl);
            const dataUri = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;
            uploadResult = await cloudinary.uploader.upload(dataUri, {
              folder: uploadFolder,
              resource_type: 'image',
            });
          } catch (err: any) {
            console.error(`[Pornpics Import] Failed to upload photo #${idx + 1} to Cloudinary:`, err);
            return null;
          }
        }

        if (uploadResult?.secure_url) {
          finalImageUrl = uploadResult.secure_url;
          finalPublicId = uploadResult.public_id;
          imgWidth = uploadResult.width;
          imgHeight = uploadResult.height;
        }
      }

      // Insert into Supabase images table
      const photoTitle = `${gallery.title} - Photo ${idx + 1}`;
      const { data: dbImage, error: dbError } = await supabaseAdmin
        .from('images')
        .insert({
          title: photoTitle,
          alt_text: photo.alt || photoTitle,
          image_url: finalImageUrl,
          cloudinary_public_id: finalPublicId,
          width: imgWidth,
          height: imgHeight,
          category_id: categoryId || null,
          model_id: resolvedModelId,
          creator_id: user.id,
          is_published: isPublished,
        })
        .select('id, title, image_url')
        .single();

      if (dbError) {
        console.error('[Pornpics Import] DB Insert error:', dbError);
        return null;
      }

      // Attach tags
      if (resolvedTagIds.length > 0) {
        const tagRecords = resolvedTagIds.map((tagId) => ({
          image_id: dbImage.id,
          tag_id: tagId,
        }));
        try {
          await supabaseAdmin.from('image_tags').insert(tagRecords);
        } catch {
          // Non-critical tag link error
        }
      }

      return {
        id: dbImage.id,
        title: dbImage.title,
        url: dbImage.image_url,
      };
    };

    // If direct CDN mode: run all inserts in parallel for lightning-fast completion (<0.2s)
    // If Cloudinary upload mode: run in concurrent batches of 3
    const importedImages: Array<{ id: string; title: string; url: string }> = [];

    if (!uploadToCloudinary) {
      const results = await Promise.all(
        photosToImport.map((photo, idx) => processPhoto(photo, idx))
      );
      for (const res of results) {
        if (res) importedImages.push(res);
      }
    } else {
      const CONCURRENCY = 3;
      for (let i = 0; i < photosToImport.length; i += CONCURRENCY) {
        const slice = photosToImport.slice(i, i + CONCURRENCY);
        const batchResults = await Promise.all(
          slice.map((photo, offset) => processPhoto(photo, i + offset))
        );
        for (const res of batchResults) {
          if (res) importedImages.push(res);
        }
      }
    }

    // Invalidate cache
    try {
      await invalidateAfterImageChange({
        modelSlugs: resolvedModelName ? [resolvedModelName.toLowerCase().replace(/\s+/g, '-')] : [],
        categorySlugs: [],
        searchChanged: true,
      });
    } catch {
      // Invalidation failure is non-blocking
    }

    return NextResponse.json({
      success: true,
      mode: uploadToCloudinary ? 'cloudinary' : 'direct-cdn',
      galleryTitle: gallery.title,
      totalInGallery: gallery.imageCount,
      importedCount: importedImages.length,
      modelLinked: resolvedModelName,
      images: importedImages,
    });
  } catch (error: any) {
    console.error('[/api/admin/pornpics/import] Error:', error);
    return NextResponse.json({ error: error.message || 'Import failed' }, { status: 500 });
  }
}
```

### components/admin-nav.tsx

| Field | Value |
| --- | --- |
| Bytes | 5780 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Upload,
  Layers,
  Images,
  Grid3x3,
  Tags,
  User,
  Sparkles,
  Video,
  Users,
  ExternalLink,
  DownloadCloud,
} from 'lucide-react'

export interface AdminNavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/bulk-upload', label: 'Bulk upload', icon: Layers },
  { href: '/admin/pornpics', label: 'Pornpics Import', icon: DownloadCloud },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/users', label: 'User accounts', icon: Users },
  { href: '/admin/categories', label: 'Categories', icon: Grid3x3 },
  { href: '/admin/tags', label: 'Search Tags', icon: Tags },
  { href: '/admin/pornstars', label: 'Pornstars', icon: User },
  { href: '/admin/celebrities', label: 'Celebrities', icon: Sparkles },
  { href: '/admin/creators', label: 'Creators', icon: Video },
]

export function isNavActive(href: string, pathname: string): boolean {
  if (href === '/admin') {
    return pathname === '/admin'
  }
  if (href === '/admin/pornstars' || href === '/admin/models') {
    return pathname.startsWith('/admin/pornstars') || pathname.startsWith('/admin/models')
  }
  if (href === '/admin/users') {
    return pathname.startsWith('/admin/users') || pathname.startsWith('/admin/accounts')
  }
  return pathname.startsWith(href)
}

export function AdminSidebar({ active }: { active?: string }) {
  const currentPath = usePathname() || ''
  const effectivePath = active || currentPath

  return (
    <aside className="hidden md:flex sticky top-0 h-screen w-64 shrink-0 flex-col border-r border-border/80 bg-background/95 md:bg-[#0c0c0e]/95 backdrop-blur-md p-5 z-30 overflow-y-auto scrollbar-none select-none">
      {/* Brand Header */}
      <Link
        href="/admin"
        className="flex items-center gap-3 font-semibold transition hover:opacity-90 shrink-0 pb-1"
        style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
      >
        <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/60 shadow-md flex items-center justify-center">
          <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-base font-bold tracking-tight text-white">HotPicsHub</span>
          <span className="text-sm font-semibold tracking-wider text-white/90">Studio</span>
        </div>
      </Link>

      {/* Navigation Links */}
      <nav className="mt-7 flex flex-col gap-1 text-sm font-medium flex-1">
        {ADMIN_NAV_ITEMS.map((link) => {
          const isActive = isNavActive(link.href, effectivePath)
          const Icon = link.icon
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 transition-all duration-150 ${
                isActive
                  ? 'bg-white/15 text-white font-semibold shadow-sm backdrop-blur-sm'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`size-4.5 shrink-0 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
              <span className="truncate">{link.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer link to public gallery */}
      <div className="mt-auto pt-6 border-t border-border/50 shrink-0">
        <Link
          href="/"
          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
        >
          <span>View Public Gallery</span>
          <ExternalLink className="size-3.5" />
        </Link>
      </div>
    </aside>
  )
}

export function AdminMobileNav({ active }: { active?: string }) {
  const currentPath = usePathname() || ''
  const effectivePath = active || currentPath

  return (
    <div className="border-b border-border bg-background/95 backdrop-blur md:hidden sticky top-0 z-40">
      <div className="flex items-center justify-between p-4">
        <Link
          href="/admin"
          className="flex items-center gap-2 text-sm font-semibold"
          style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
        >
          <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-7 rounded-lg object-cover" />
          HotPicsHub Studio
        </Link>
        <Link
          href="/"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <span>Public site</span>
          <ExternalLink className="size-3" />
        </Link>
      </div>
      <nav className="flex gap-1.5 overflow-x-auto px-4 pb-3 text-xs scrollbar-none">
        {ADMIN_NAV_ITEMS.map((link) => {
          const isActive = isNavActive(link.href, effectivePath)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 font-medium transition ${
                isActive
                  ? 'bg-muted text-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
```

### components/celebrity-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 3623 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import Link from 'next/link'
import { Sparkles, User } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { VerifiedBadge } from '@/components/model-card'

export type CelebrityCardData = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description?: string | null
  image_count: number
}

export function CelebrityCard({
  celebrity,
  isPriority = false,
  isAboveTheFold = true,
}: {
  celebrity: CelebrityCardData
  isPriority?: boolean
  isAboveTheFold?: boolean
}) {
  return (
    <Link
      href={`/celebrity/${celebrity.slug}`}
      className={`group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[3/4] border border-border/40 [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-300 [@media(hover:hover)]:hover:border-foreground/20 [@media(hover:hover)]:hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'celebrity-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
      aria-label={`${celebrity.name} — ${celebrity.image_count} photos`}
    >
      {/* Celebrity Badge */}
      <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-10 flex items-center gap-1.5">
        <div
          className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] sm:text-[11px] tracking-tight bg-black/90 md:bg-amber-500/20 md:backdrop-blur-md text-amber-300 border border-amber-500/40 font-semibold shadow-md"
          title="Celebrity Profile"
        >
          <Sparkles className="size-3 text-amber-400" />
          <span>Celebrity</span>
        </div>
      </div>

      {/* Thumbnail Image */}
      {celebrity.thumbnail_url ? (
        <CldImage
          src={celebrity.thumbnail_url}
          alt={`${celebrity.name} Hot & Sexy Photos`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          priority={isPriority}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-500 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <User className="size-10 mb-1" />
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}

      {/* Gradient overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Content at the bottom */}
      <div className="absolute bottom-0 left-0 p-2 sm:p-2.5 w-full">
        <div className="flex items-center gap-1.5 min-w-0">
          <p className="text-white font-bold text-sm sm:text-base truncate drop-shadow-sm group-hover:text-primary transition-colors">
            {celebrity.name}
          </p>
          <VerifiedBadge className="size-3.5 sm:size-4" />
        </div>
        <div className="text-white/75 text-[11px] sm:text-xs font-medium mt-0.5">
          <span>
            {celebrity.image_count === 0
              ? 'No photos'
              : celebrity.image_count === 1
              ? '1 Photo'
              : `${celebrity.image_count.toLocaleString()} Photos`}
          </span>
        </div>
      </div>
    </Link>
  )
}
```

### components/celebrity-grid.tsx

| Field | Value |
| --- | --- |
| Bytes | 11103 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { CelebrityCard, type CelebrityCardData } from '@/components/celebrity-card'
import { Sparkles, Search, X, ArrowDownAZ, Image as ImageIcon, RotateCcw } from 'lucide-react'

type SortOption = 'popular' | 'alphabetical'

const ALPHABET = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), '#']

export function CelebrityGrid({
  celebrities: initialCelebrities,
}: {
  celebrities: CelebrityCardData[]
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('ALL')
  const [sortBy, setSortBy] = useState<SortOption>('alphabetical')

  // Filter & Sort
  const filteredCelebrities = useMemo(() => {
    let result = [...initialCelebrities]

    // 1. Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim()
      result = result.filter((c) => c.name.toLowerCase().includes(q))
    }

    // 2. Letter filter
    if (selectedLetter !== 'ALL') {
      if (selectedLetter === '#') {
        result = result.filter((c) => !/^[a-zA-Z]/.test(c.name.trim()))
      } else {
        result = result.filter((c) =>
          c.name.trim().toUpperCase().startsWith(selectedLetter)
        )
      }
    }

    // 3. Sorting
    switch (sortBy) {
      case 'popular':
        result.sort((a, b) => b.image_count - a.image_count)
        break
      case 'alphabetical':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
    }

    return result
  }, [initialCelebrities, searchTerm, selectedLetter, sortBy])

  // Progressive batch loading: render initial 24 celebrities to protect crawl budget & mobile memory
  const INITIAL_BATCH_SIZE = 24
  const BATCH_INCREMENT = 24
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE)

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE)
  }, [searchTerm, selectedLetter, sortBy])

  const renderedCelebrities = useMemo(() => {
    return filteredCelebrities.slice(0, visibleCount)
  }, [filteredCelebrities, visibleCount])

  const hasMoreCelebrities = visibleCount < filteredCelebrities.length
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasMoreCelebrities) return
    const sentinel = sentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredCelebrities.length))
        }
      },
      { rootMargin: '1000px 0px' }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasMoreCelebrities, filteredCelebrities.length])

  const hasActiveFilters = searchTerm.trim() !== '' || selectedLetter !== 'ALL' || sortBy !== 'alphabetical'

  function resetFilters() {
    setSearchTerm('')
    setSelectedLetter('ALL')
    setSortBy('alphabetical')
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* ── Toolbar: Sort Tabs + In-page Search ────────────────── */}
      <div className="flex flex-col gap-2.5 sm:gap-3 rounded-xl border border-border/60 bg-muted/40 md:bg-muted/25 p-2.5 sm:p-3 md:backdrop-blur-sm">
        {/* Row 1: Sort Tabs & Search Box */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-2.5">
          {/* Sorting Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none">
            <button
              type="button"
              onClick={() => setSortBy('alphabetical')}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                sortBy === 'alphabetical'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <ArrowDownAZ className="size-3.5" />
              <span>A–Z</span>
            </button>

            <button
              type="button"
              onClick={() => setSortBy('popular')}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                sortBy === 'popular'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <ImageIcon className="size-3.5" />
              <span>Most Photos</span>
            </button>
          </div>

          {/* In-page Celebrity Search */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search celebrities..."
              aria-label="Search celebrities in list"
              className="h-8 w-full rounded-lg border border-border/60 bg-background/80 py-1 pl-8 pr-7 text-xs placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Alphabet Quick-Bar */}
        <div className="flex items-center gap-1 overflow-x-auto pt-2 pb-0.5 border-t border-border/40 scrollbar-none">
          {ALPHABET.map((letter) => {
            const isSelected = selectedLetter === letter
            return (
              <button
                key={letter}
                type="button"
                onClick={() => setSelectedLetter(letter)}
                className={`flex h-6.5 min-w-[26px] sm:h-7 sm:min-w-[28px] shrink-0 items-center justify-center rounded-md px-1 text-xs font-bold transition ${
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {letter}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Results Info Bar ────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-0.5 text-xs text-muted-foreground">
        <p>
          Showing <span className="font-semibold text-foreground">{filteredCelebrities.length}</span>{' '}
          {filteredCelebrities.length === 1 ? 'celebrity' : 'celebrities'}
          {hasActiveFilters && ' (filtered)'}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1 font-medium text-primary hover:underline"
          >
            <RotateCcw className="size-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* ── Grid of Celebrities ─────────────────────────────────────── */}
      {filteredCelebrities.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-3.5 md:gap-4">
            {renderedCelebrities.map((celebrity, idx) => (
              <CelebrityCard 
                key={celebrity.id} 
                celebrity={celebrity} 
                isPriority={idx < 4}
                isAboveTheFold={idx < 6}
              />
            ))}
          </div>

          {/* ── Progressive Batch Loading Sentinel & Spinner ──────── */}
          {hasMoreCelebrities && (
            <div
              ref={sentinelRef}
              className="my-4 sm:my-6 flex flex-col items-center justify-center gap-1.5 py-2"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <span>Loading more celebrities... ({renderedCelebrities.length} of {filteredCelebrities.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredCelebrities.length))}
                className="mt-1 text-xs text-muted-foreground/80 underline hover:text-foreground sm:hidden"
              >
                Click to load more
              </button>
            </div>
          )}

          {/* Non-JS crawler fallback: crawlable links to all celebrities */}
          {filteredCelebrities.length > INITIAL_BATCH_SIZE && (
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<div class="my-6 rounded-lg border border-border/40 p-4 text-xs text-muted-foreground"><p class="mb-2 font-medium text-foreground">More celebrities in this directory:</p><div class="flex flex-wrap gap-2">${filteredCelebrities
                  .slice(INITIAL_BATCH_SIZE)
                  .map((c) => `<a href="/celebrity/${c.slug}" class="underline hover:text-foreground">${c.name}</a>`)
                  .join(' ')}</div></div>`,
              }}
            />
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-muted/20 py-16 px-4 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground mb-3">
            <Sparkles className="size-6" />
          </div>
          <h3 className="text-base font-semibold">No celebrities found</h3>
          <p className="mt-1 max-w-sm text-xs text-muted-foreground">
            {searchTerm
              ? `No celebrities match "${searchTerm}". Try a different name or clear your filters.`
              : 'There are no celebrities matching your selected letter.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow transition hover:bg-primary/90"
          >
            <RotateCcw className="size-3.5" />
            <span>Show all celebrities</span>
          </button>
        </div>
      )}
    </div>
  )
}
```

### components/celebrity-similar-nav.tsx

| Field | Value |
| --- | --- |
| Bytes | 6419 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'

export interface SimilarCelebrity {
  id: string
  name: string
  slug: string
  thumbnail_url?: string | null
}

interface CelebritySimilarNavProps {
  celebrities: SimilarCelebrity[]
}

export function CelebritySimilarNav({ celebrities }: CelebritySimilarNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 4)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll, celebrities])

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const scrollAmount = Math.min(el.clientWidth * 0.7, 360)
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  if (!celebrities || celebrities.length === 0) return null

  return (
    <div className="mt-2.5 sm:mt-3 border-t border-border/30 pt-2 sm:pt-2.5">
      <div className="flex items-center justify-between mb-1.5 px-0.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
          Other Famous Celebrities
        </span>
        <Link
          href="/celebrity"
          className="text-[11px] text-muted-foreground/70 hover:text-foreground transition-colors"
        >
          View all →
        </Link>
      </div>

      <div className="relative group/carousel">
        {/* Left Arrow Button (Desktop hover) */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute -left-3 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}

        {/* Left Gradient Fade */}
        {canScrollLeft && (
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background via-background/60 to-transparent z-20 transition-opacity duration-300" />
        )}

        {/* Horizontal Scroll Track */}
        <div
          ref={scrollRef}
          className="flex items-center gap-2.5 overflow-x-auto py-0.5 scrollbar-none touch-pan-x select-none"
          style={{
            scrollSnapType: 'x proximity',
            WebkitOverflowScrolling: 'touch',
            overscrollBehaviorX: 'contain',
            scrollBehavior: 'smooth',
          }}
        >
          {celebrities.map((rc) => (
            <Link
              key={rc.id}
              href={`/celebrity/${rc.slug}`}
              className="group relative flex flex-col items-center shrink-0 select-none cursor-pointer focus:outline-none active:scale-95 transition-transform duration-150"
              style={{
                width: 72,
                height: 100,
                scrollSnapAlign: 'start',
              }}
            >
              {/* Inner Avatar: 64x64 expanding to 64x96 capsule */}
              <div
                className="relative z-[1] flex justify-center items-center shrink-0 overflow-hidden w-[64px] h-[64px] group-hover:h-[96px] group-focus-visible:h-[96px] rounded-full before:absolute before:inset-0 before:z-[1] before:rounded-full before:border before:border-solid before:border-white/10 group-hover:before:border-white/30 transition-[height] duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.65)] will-change-[height]"
                style={{
                  transform: 'translateZ(0)',
                }}
              >
                {rc.thumbnail_url ? (
                  <CldImage
                    src={rc.thumbnail_url}
                    alt={`${rc.name} profile`}
                    fill
                    sizes="64px"
                    className="w-full h-full object-cover object-top transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground/60 bg-muted">👤</div>
                )}
              </div>

              {/* Celebrity Name */}
              <span className="absolute bottom-1 left-0 right-0 w-full text-[10.5px] font-normal text-center truncate text-muted-foreground/80 tracking-tight transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 pointer-events-none px-0.5">
                {rc.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Right Gradient Fade */}
        {canScrollRight && (
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-background via-background/60 to-transparent z-20 transition-opacity duration-300" />
        )}

        {/* Right Arrow Button (Desktop hover) */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute -right-3 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
          >
            <ChevronRight className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}
```

### components/channels-directory-view.tsx

| Field | Value |
| --- | --- |
| Bytes | 7185 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Tv, Search, Users, Image as ImageIcon, Video, ArrowRight, Sparkles } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { VerifiedBadge } from '@/components/model-card'
import type { CreatorListItem } from '@/lib/data/gallery-queries'

interface ChannelsDirectoryViewProps {
  channels: CreatorListItem[]
}

export function ChannelsDirectoryView({ channels = [] }: ChannelsDirectoryViewProps) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return channels
    return channels.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        (c.description && c.description.toLowerCase().includes(q))
    )
  }, [channels, search])

  return (
    <div className="space-y-6">
      {/* Search & Stats Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search studio channels (e.g. Brazzers, BangBros)..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card/60 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-pink-500/50"
          />
        </div>

        <div className="text-xs sm:text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{' '}
          <span className="font-semibold text-foreground">{channels.length}</span> studio channels
        </div>
      </div>

      {/* Channels Grid */}
      {channels.length === 0 ? (
        <div className="my-16 flex flex-col items-center justify-center text-center p-8 rounded-3xl border border-dashed border-border/80 bg-muted/10 max-w-xl mx-auto">
          <div className="grid size-14 place-items-center rounded-2xl bg-pink-500/10 text-pink-500 border border-pink-500/20 mb-4">
            <Tv className="size-7" />
          </div>
          <h3 className="text-xl font-bold text-foreground">No Studio Channels Imported Yet</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-md">
            Import adult studio channels (such as Brazzers, Met-Art, BangBros) with their full galleries and featured porn stars using the Pornpics Importer in the Admin dashboard.
          </p>
          <Link
            href="/admin/pornpics"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold transition shadow-md"
          >
            <Sparkles className="size-4" />
            Import Channels in Admin
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="my-16 flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-dashed border-border/80">
          <Tv className="size-12 text-muted-foreground/40 mb-3" />
          <h3 className="text-lg font-semibold text-foreground">No channels found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            No studio channels match your search &ldquo;{search}&rdquo;. Try another term.
          </p>
          <button
            type="button"
            onClick={() => setSearch('')}
            className="mt-4 px-4 py-2 rounded-xl bg-pink-600 text-white text-xs font-semibold hover:bg-pink-700 transition"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((channel) => (
            <Link
              key={channel.id}
              href={`/channels/${channel.slug}`}
              className="group relative flex flex-col rounded-2xl border border-border/60 bg-card/60 hover:bg-card p-4 transition-all duration-300 hover:border-pink-500/50 hover:shadow-xl hover:shadow-pink-500/5"
            >
              {/* Top Row: Logo & Badges */}
              <div className="flex items-start gap-3.5 mb-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border/80 bg-muted">
                  {channel.thumbnail_url ? (
                    <CldImage
                      src={channel.thumbnail_url}
                      alt={channel.name}
                      fill
                      sizes="56px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-pink-500/20 to-purple-500/20 text-pink-400">
                      <Tv className="size-6" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-bold text-base text-foreground group-hover:text-pink-400 transition-colors truncate">
                      {channel.name}
                    </h2>
                    <VerifiedBadge className="size-3.5 shrink-0" />
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1 font-medium text-foreground">
                      <ImageIcon className="size-3 text-pink-500" />
                      {channel.image_count} {channel.image_count === 1 ? 'photo' : 'photos'}
                    </span>
                    {channel.models_count ? (
                      <>
                        <span className="text-border">•</span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="size-3 text-purple-400" />
                          {channel.models_count} stars
                        </span>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Bio snippet */}
              {channel.description && (
                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                  {channel.description}
                </p>
              )}

              {/* Bottom Action */}
              <div className="mt-auto pt-3 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-pink-400 group-hover:text-pink-300 transition-colors">
                <span>View Channel &amp; Stars</span>
                <ArrowRight className="size-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
```

### components/creator-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 3562 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import Link from 'next/link'
import { Video, User } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { VerifiedBadge } from '@/components/model-card'

export type CreatorCardData = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description?: string | null
  image_count: number
}

export function CreatorCard({
  creator,
  isPriority = false,
  isAboveTheFold = true,
}: {
  creator: CreatorCardData
  isPriority?: boolean
  isAboveTheFold?: boolean
}) {
  return (
    <Link
      href={`/creator/${creator.slug}`}
      className={`group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[3/4] border border-border/40 [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-300 [@media(hover:hover)]:hover:border-foreground/20 [@media(hover:hover)]:hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'creator-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
      aria-label={`${creator.name} — ${creator.image_count} photos`}
    >
      {/* Creator Badge */}
      <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-10 flex items-center gap-1.5">
        <div
          className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] sm:text-[11px] tracking-tight bg-black/90 md:bg-pink-500/20 md:backdrop-blur-md text-pink-300 border border-pink-500/40 font-semibold shadow-md"
          title="Creator Profile"
        >
          <Video className="size-3 text-pink-400" />
          <span>Creator</span>
        </div>
      </div>

      {/* Thumbnail Image */}
      {creator.thumbnail_url ? (
        <CldImage
          src={creator.thumbnail_url}
          alt={`${creator.name} Photos`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          priority={isPriority}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-500 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <User className="size-10 mb-1" />
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}

      {/* Gradient overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Content at the bottom */}
      <div className="absolute bottom-0 left-0 p-2 sm:p-2.5 w-full">
        <div className="flex items-center gap-1.5 min-w-0">
          <p className="text-white font-bold text-sm sm:text-base truncate drop-shadow-sm group-hover:text-primary transition-colors">
            {creator.name}
          </p>
          <VerifiedBadge className="size-3.5 sm:size-4" />
        </div>
        <div className="text-white/75 text-[11px] sm:text-xs font-medium mt-0.5">
          <span>
            {creator.image_count === 0
              ? 'No photos'
              : creator.image_count === 1
              ? '1 Photo'
              : `${creator.image_count.toLocaleString()} Photos`}
          </span>
        </div>
      </div>
    </Link>
  )
}
```

### components/creator-grid.tsx

| Field | Value |
| --- | --- |
| Bytes | 10960 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { CreatorCard, type CreatorCardData } from '@/components/creator-card'
import { Video, Search, X, ArrowDownAZ, Image as ImageIcon, RotateCcw } from 'lucide-react'

type SortOption = 'popular' | 'alphabetical'

const ALPHABET = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), '#']

export function CreatorGrid({
  creators: initialCreators,
}: {
  creators: CreatorCardData[]
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('ALL')
  const [sortBy, setSortBy] = useState<SortOption>('alphabetical')

  // Filter & Sort
  const filteredCreators = useMemo(() => {
    let result = [...initialCreators]

    // 1. Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim()
      result = result.filter((c) => c.name.toLowerCase().includes(q))
    }

    // 2. Letter filter
    if (selectedLetter !== 'ALL') {
      if (selectedLetter === '#') {
        result = result.filter((c) => !/^[a-zA-Z]/.test(c.name.trim()))
      } else {
        result = result.filter((c) =>
          c.name.trim().toUpperCase().startsWith(selectedLetter)
        )
      }
    }

    // 3. Sorting
    switch (sortBy) {
      case 'popular':
        result.sort((a, b) => b.image_count - a.image_count)
        break
      case 'alphabetical':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
    }

    return result
  }, [initialCreators, searchTerm, selectedLetter, sortBy])

  // Progressive batch loading: render initial 24 creators to protect crawl budget & mobile memory
  const INITIAL_BATCH_SIZE = 24
  const BATCH_INCREMENT = 24
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE)

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE)
  }, [searchTerm, selectedLetter, sortBy])

  const renderedCreators = useMemo(() => {
    return filteredCreators.slice(0, visibleCount)
  }, [filteredCreators, visibleCount])

  const hasMoreCreators = visibleCount < filteredCreators.length
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasMoreCreators) return
    const sentinel = sentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredCreators.length))
        }
      },
      { rootMargin: '1000px 0px' }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasMoreCreators, filteredCreators.length])

  const hasActiveFilters = searchTerm.trim() !== '' || selectedLetter !== 'ALL' || sortBy !== 'alphabetical'

  function resetFilters() {
    setSearchTerm('')
    setSelectedLetter('ALL')
    setSortBy('alphabetical')
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* ── Toolbar: Sort Tabs + In-page Search ────────────────── */}
      <div className="flex flex-col gap-2.5 sm:gap-3 rounded-xl border border-border/60 bg-muted/40 md:bg-muted/25 p-2.5 sm:p-3 md:backdrop-blur-sm">
        {/* Row 1: Sort Tabs & Search Box */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-2.5">
          {/* Sorting Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none">
            <button
              type="button"
              onClick={() => setSortBy('alphabetical')}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                sortBy === 'alphabetical'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <ArrowDownAZ className="size-3.5" />
              <span>A–Z</span>
            </button>

            <button
              type="button"
              onClick={() => setSortBy('popular')}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                sortBy === 'popular'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <ImageIcon className="size-3.5" />
              <span>Most Photos</span>
            </button>
          </div>

          {/* In-page Creator Search */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search creators..."
              aria-label="Search creators in list"
              className="h-8 w-full rounded-lg border border-border/60 bg-background/80 py-1 pl-8 pr-7 text-xs placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Alphabet Quick-Bar */}
        <div className="flex items-center gap-1 overflow-x-auto pt-2 pb-0.5 border-t border-border/40 scrollbar-none">
          {ALPHABET.map((letter) => {
            const isSelected = selectedLetter === letter
            return (
              <button
                key={letter}
                type="button"
                onClick={() => setSelectedLetter(letter)}
                className={`flex h-6.5 min-w-[26px] sm:h-7 sm:min-w-[28px] shrink-0 items-center justify-center rounded-md px-1 text-xs font-bold transition ${
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {letter}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Results Info Bar ────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-0.5 text-xs text-muted-foreground">
        <p>
          Showing <span className="font-semibold text-foreground">{filteredCreators.length}</span>{' '}
          {filteredCreators.length === 1 ? 'creator' : 'creators'}
          {hasActiveFilters && ' (filtered)'}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1 font-medium text-primary hover:underline"
          >
            <RotateCcw className="size-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* ── Grid of Creators ─────────────────────────────────────── */}
      {filteredCreators.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-3.5 md:gap-4">
            {renderedCreators.map((creator, idx) => (
              <CreatorCard 
                key={creator.id} 
                creator={creator} 
                isPriority={idx < 4}
                isAboveTheFold={idx < 6}
              />
            ))}
          </div>

          {/* ── Progressive Batch Loading Sentinel & Spinner ──────── */}
          {hasMoreCreators && (
            <div
              ref={sentinelRef}
              className="my-4 sm:my-6 flex flex-col items-center justify-center gap-1.5 py-2"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <span>Loading more creators... ({renderedCreators.length} of {filteredCreators.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredCreators.length))}
                className="mt-1 text-xs text-muted-foreground/80 underline hover:text-foreground sm:hidden"
              >
                Click to load more
              </button>
            </div>
          )}

          {/* Non-JS crawler fallback: crawlable links to all creators */}
          {filteredCreators.length > INITIAL_BATCH_SIZE && (
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<div class="my-6 rounded-lg border border-border/40 p-4 text-xs text-muted-foreground"><p class="mb-2 font-medium text-foreground">More creators in this directory:</p><div class="flex flex-wrap gap-2">${filteredCreators
                  .slice(INITIAL_BATCH_SIZE)
                  .map((c) => `<a href="/creator/${c.slug}" class="underline hover:text-foreground">${c.name}</a>`)
                  .join(' ')}</div></div>`,
              }}
            />
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-muted/20 py-16 px-4 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground mb-3">
            <Video className="size-6" />
          </div>
          <h3 className="text-base font-semibold">No creators found</h3>
          <p className="mt-1 max-w-sm text-xs text-muted-foreground">
            {searchTerm
              ? `No creators match "${searchTerm}". Try a different name or clear your filters.`
              : 'There are no creators matching your selected letter.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow transition hover:bg-primary/90"
          >
            <RotateCcw className="size-3.5" />
            <span>Show all creators</span>
          </button>
        </div>
      )}
    </div>
  )
}
```

### components/creator-similar-nav.tsx

| Field | Value |
| --- | --- |
| Bytes | 6383 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'

export interface SimilarCreator {
  id: string
  name: string
  slug: string
  thumbnail_url?: string | null
}

interface CreatorSimilarNavProps {
  creators: SimilarCreator[]
}

export function CreatorSimilarNav({ creators }: CreatorSimilarNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 4)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll, creators])

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const scrollAmount = Math.min(el.clientWidth * 0.7, 360)
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  if (!creators || creators.length === 0) return null

  return (
    <div className="mt-2.5 sm:mt-3 border-t border-border/30 pt-2 sm:pt-2.5">
      <div className="flex items-center justify-between mb-1.5 px-0.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
          Other Popular Creators
        </span>
        <Link
          href="/creator"
          className="text-[11px] text-muted-foreground/70 hover:text-foreground transition-colors"
        >
          View all →
        </Link>
      </div>

      <div className="relative group/carousel">
        {/* Left Arrow Button (Desktop hover) */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute -left-3 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}

        {/* Left Gradient Fade */}
        {canScrollLeft && (
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background via-background/60 to-transparent z-20 transition-opacity duration-300" />
        )}

        {/* Horizontal Scroll Track */}
        <div
          ref={scrollRef}
          className="flex items-center gap-2.5 overflow-x-auto py-0.5 scrollbar-none touch-pan-x select-none"
          style={{
            scrollSnapType: 'x proximity',
            WebkitOverflowScrolling: 'touch',
            overscrollBehaviorX: 'contain',
            scrollBehavior: 'smooth',
          }}
        >
          {creators.map((rc) => (
            <Link
              key={rc.id}
              href={`/creator/${rc.slug}`}
              className="group relative flex flex-col items-center shrink-0 select-none cursor-pointer focus:outline-none active:scale-95 transition-transform duration-150"
              style={{
                width: 72,
                height: 100,
                scrollSnapAlign: 'start',
              }}
            >
              {/* Inner Avatar: 64x64 expanding to 64x96 capsule */}
              <div
                className="relative z-[1] flex justify-center items-center shrink-0 overflow-hidden w-[64px] h-[64px] group-hover:h-[96px] group-focus-visible:h-[96px] rounded-full before:absolute before:inset-0 before:z-[1] before:rounded-full before:border before:border-solid before:border-white/10 group-hover:before:border-white/30 transition-[height] duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.65)] will-change-[height]"
                style={{
                  transform: 'translateZ(0)',
                }}
              >
                {rc.thumbnail_url ? (
                  <CldImage
                    src={rc.thumbnail_url}
                    alt={`${rc.name} profile`}
                    fill
                    sizes="64px"
                    className="w-full h-full object-cover object-top transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground/60 bg-muted">👤</div>
                )}
              </div>

              {/* Creator Name */}
              <span className="absolute bottom-1 left-0 right-0 w-full text-[10.5px] font-normal text-center truncate text-muted-foreground/80 tracking-tight transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 pointer-events-none px-0.5">
                {rc.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Right Gradient Fade */}
        {canScrollRight && (
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-background via-background/60 to-transparent z-20 transition-opacity duration-300" />
        )}

        {/* Right Arrow Button (Desktop hover) */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute -right-3 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
          >
            <ChevronRight className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}
```

### components/image-skeleton.tsx

| Field | Value |
| --- | --- |
| Bytes | 8292 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import * as React from 'react'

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

import type { GalleryGridSize } from '@/lib/hooks/use-column-count'

// ---------------------------------------------------------------------------
// Masonry grid of image skeletons — matches real gallery columns exactly
// ---------------------------------------------------------------------------
export function ImageGridSkeleton({
  count = 12,
  className = '',
  gridSize = 'normal',
}: {
  count?: number
  className?: string
  gridSize?: GalleryGridSize
}) {
  const columnClass =
    gridSize === 'large'
      ? 'columns-1 gap-3 md:columns-2 md:gap-4 lg:columns-3 xl:columns-3'
      : gridSize === 'compact'
      ? 'columns-3 gap-3 md:columns-4 md:gap-4 lg:columns-5 xl:columns-6'
      : 'columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4 xl:columns-4'

  return (
    <div className={`${columnClass} ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <ImageSkeleton key={i} index={i} />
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
    <div className="space-y-3.5 sm:space-y-4">
      {/* Toolbar skeleton */}
      <div className="rounded-xl border border-border/40 bg-muted/20 p-2.5 sm:p-3 space-y-2">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex gap-2">
            <Skeleton className="h-7 w-20 rounded-lg" />
            <Skeleton className="h-7 w-20 rounded-lg" />
            <Skeleton className="h-7 w-20 rounded-lg hidden sm:block" />
          </div>
          <Skeleton className="h-8 w-44 rounded-lg" />
        </div>
        <Skeleton className="h-5 w-full rounded" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-3.5 md:gap-4">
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
      <div className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 md:px-8 md:py-3">
        <Skeleton className="mb-2 h-3.5 w-24" />
        <div className="mt-2 flex flex-col gap-3.5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <Skeleton className="size-16 sm:size-[72px] md:size-20 shrink-0 rounded-xl" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-7 w-40 md:h-8 md:w-56" />
              <Skeleton className="h-3.5 w-48" />
            </div>
          </div>
          <div className="sm:ml-auto flex flex-col gap-1.5 min-w-[200px] rounded-xl border border-border/40 bg-muted/30 p-2.5 sm:p-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between gap-4">
                <Skeleton className="h-3.5 w-14" />
                <Skeleton className="h-3.5 w-16" />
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

### components/model-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 6254 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import Link from 'next/link'
import { User } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'

export type ModelCardData = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description?: string | null
  image_count: number
  rank?: number | null
  pornhub_rank?: number | null
  pornhub_views?: number | null
  pornhub_slug?: string | null
  is_verified?: boolean
}

export function VerifiedBadge({ className = 'size-3.5 sm:size-4' }: { className?: string }) {
  return (
    <span
      className="inline-flex items-center justify-center shrink-0 align-middle select-none"
      title="Verified Pornstar"
      aria-label="Verified Pornstar"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]`}
      >
        <path
          d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
          fill="#0095f6"
        />
        <path
          d="m16 9-5.5 5.5L8 12"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export function ModelCard({
  model,
  isAdmin = false,
  isPriority = false,
  isAboveTheFold = true,
}: {
  model: ModelCardData
  isAdmin?: boolean
  isPriority?: boolean
  isAboveTheFold?: boolean
}) {
  const displayedRank = model.rank ?? model.pornhub_rank
  const isGold = displayedRank === 1
  const isSilver = displayedRank === 2
  const isBronze = displayedRank === 3

  return (
    <Link
      href={`/models/${model.slug}`}
      className={`group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[3/4] border border-border/40 [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-300 [@media(hover:hover)]:hover:border-foreground/20 [@media(hover:hover)]:hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'model-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
      aria-label={`${model.name}${displayedRank ? ` (Rank #${displayedRank})` : ''} — ${model.image_count} photos`}
    >
      {/* Rank Badge — consecutive site rank with gold/silver/bronze medals + global PH rank tag for admins */}
      {typeof displayedRank === 'number' && (
        <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-10 flex items-center gap-1.5 pointer-events-none">
          <div
            className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] sm:text-[11px] tracking-tight md:backdrop-blur-md border [@media(hover:hover)]:transition-transform [@media(hover:hover)]:group-hover:scale-105 ${
              isGold
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black border-yellow-200/90 font-black shadow-md'
                : isSilver
                ? 'bg-gradient-to-r from-slate-200 to-gray-300 text-slate-950 border-white font-black shadow-md'
                : isBronze
                ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white border-amber-400/70 font-black shadow-md'
                : 'bg-black/90 md:bg-black/75 text-white/90 border-white/15 font-bold shadow-sm'
            }`}
            title={`Site Rank #${displayedRank}${isAdmin && model.pornhub_rank ? ` (Pornhub #${model.pornhub_rank})` : ''}`}
          >
            {isGold && <span>👑</span>}
            <span>#{displayedRank}</span>
          </div>

          {/* Official PornHub Rank Badge — strictly visible to admins only */}
          {isAdmin && typeof model.pornhub_rank === 'number' && (
            <div
              className="flex items-center rounded-md px-1.5 py-0.5 text-[9px] font-semibold tracking-tight bg-black/90 md:bg-black/60 md:backdrop-blur-md text-white/75 border border-white/10"
              title={`Admin Only: Official Pornhub Leaderboard Rank #${model.pornhub_rank}`}
            >
              PH #{model.pornhub_rank}
            </div>
          )}
        </div>
      )}

      {/* Thumbnail Image */}
      {model.thumbnail_url ? (
        <CldImage
          src={model.thumbnail_url}
          alt={`${model.name} HD Photos`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          priority={isPriority}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-500 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <User className="size-10 mb-1" />
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}

      {/* Gradient overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-90 [@media(hover:hover)]:transition-opacity [@media(hover:hover)]:duration-300 [@media(hover:hover)]:group-hover:opacity-100" />

      {/* Content at the bottom */}
      <div className="absolute bottom-0 left-0 p-2 sm:p-2.5 w-full pointer-events-none">
        <div className="flex items-center gap-1.5 min-w-0">
          <p className="text-white font-bold text-sm sm:text-base truncate drop-shadow-sm [@media(hover:hover)]:group-hover:text-primary [@media(hover:hover)]:transition-colors">
            {model.name}
          </p>
          <VerifiedBadge className="size-3.5 sm:size-4" />
        </div>
        <div className="text-white/75 text-[11px] sm:text-xs font-medium mt-0.5">
          <span>
            {model.image_count === 0
              ? 'No photos'
              : model.image_count === 1
              ? '1 Photo'
              : `${model.image_count.toLocaleString()} Photos`}
          </span>
        </div>
      </div>
    </Link>
  )
}
```

### components/model-similar-nav.tsx

| Field | Value |
| --- | --- |
| Bytes | 6348 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'

interface SimilarModel {
  id: string
  name: string
  slug: string
  thumbnail_url?: string | null
}

interface ModelSimilarNavProps {
  models: SimilarModel[]
}

export function ModelSimilarNav({ models }: ModelSimilarNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 4)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll, models])

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const scrollAmount = Math.min(el.clientWidth * 0.7, 360)
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  if (!models || models.length === 0) return null

  return (
    <div className="mt-2.5 sm:mt-3 border-t border-border/30 pt-2 sm:pt-2.5">
      <div className="flex items-center justify-between mb-1.5 px-0.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
          Top Similar Models
        </span>
        <Link
          href="/pornstar"
          className="text-[11px] text-muted-foreground/70 hover:text-foreground transition-colors"
        >
          View all →
        </Link>
      </div>

      <div className="relative group/carousel">
        {/* Left Arrow Button (Desktop hover) */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute -left-3 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}

        {/* Left Gradient Fade */}
        {canScrollLeft && (
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background via-background/60 to-transparent z-20 transition-opacity duration-300" />
        )}

        {/* Horizontal Scroll Track */}
        <div
          ref={scrollRef}
          className="flex items-center gap-2.5 overflow-x-auto py-0.5 scrollbar-none touch-pan-x select-none"
          style={{
            scrollSnapType: 'x proximity',
            WebkitOverflowScrolling: 'touch',
            overscrollBehaviorX: 'contain',
            scrollBehavior: 'smooth',
          }}
        >
          {models.map((rm) => (
            <Link
              key={rm.id}
              href={`/models/${rm.slug}`}
              className="group relative flex flex-col items-center shrink-0 select-none cursor-pointer focus:outline-none active:scale-95 transition-transform duration-150"
              style={{
                width: 72,
                height: 100,
                scrollSnapAlign: 'start',
              }}
            >
              {/* Inner Avatar: 64x64 expanding to 64x96 capsule */}
              <div
                className="relative z-[1] flex justify-center items-center shrink-0 overflow-hidden w-[64px] h-[64px] group-hover:h-[96px] group-focus-visible:h-[96px] rounded-full before:absolute before:inset-0 before:z-[1] before:rounded-full before:border before:border-solid before:border-white/10 group-hover:before:border-white/30 transition-[height] duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.65)] will-change-[height]"
                style={{
                  transform: 'translateZ(0)',
                }}
              >
                {rm.thumbnail_url ? (
                  <CldImage
                    src={rm.thumbnail_url}
                    alt={`${rm.name} profile`}
                    fill
                    sizes="64px"
                    className="w-full h-full object-cover object-top transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground/60 bg-muted">👤</div>
                )}
              </div>

              {/* Model Name */}
              <span className="absolute bottom-1 left-0 right-0 w-full text-[10.5px] font-normal text-center truncate text-muted-foreground/80 tracking-tight transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 pointer-events-none px-0.5">
                {rm.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Right Gradient Fade */}
        {canScrollRight && (
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-background via-background/60 to-transparent z-20 transition-opacity duration-300" />
        )}

        {/* Right Arrow Button (Desktop hover) */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute -right-3 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
          >
            <ChevronRight className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}
```

### components/profile-about-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 3676 |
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
      className={`relative flex flex-col shrink-0 w-full sm:w-72 md:w-80 sm:ml-auto rounded-xl border border-border/50 bg-black/40 p-2 sm:p-2.5 shadow-sm backdrop-blur-md transition-all ${className}`}
    >
      <div className="flex items-center justify-between pb-1 mb-1 border-b border-border/40 text-xs">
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
          className="max-h-[76px] sm:max-h-[80px] overflow-y-auto pr-1 space-y-1 text-xs [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/25 hover:[&::-webkit-scrollbar-thumb]:bg-white/40"
        >
          {hasStats && (
            <div className="flex flex-col divide-y divide-border/20 text-xs">
              {Object.entries(stats).map(([key, val]) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-3 py-0.5 first:pt-0 last:pb-0"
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
            <div className={hasStats ? 'border-t border-border/30 pt-1 mt-1' : ''}>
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

### components/seo/faq-section.tsx

| Field | Value |
| --- | --- |
| Bytes | 2486 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

export interface FAQItem {
  question: string
  answer: string
}

interface FAQSectionProps {
  items: FAQItem[]
  title?: string
  className?: string
}

export function FAQSection({
  items,
  title = 'Frequently Asked Questions',
  className = '',
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (!items || items.length === 0) return null

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <section
      aria-label="Frequently Asked Questions"
      className={`mt-6 sm:mt-8 rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-5 md:p-6 ${className}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="flex items-center gap-2 text-foreground">
        <HelpCircle className="size-4 sm:size-5 text-muted-foreground" />
        <h2 className="text-base font-bold tracking-tight sm:text-lg md:text-xl">{title}</h2>
      </div>

      <div className="mt-3 divide-y divide-border/40">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={idx} className="py-2.5 sm:py-3">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between text-left text-sm font-medium text-foreground/90 transition hover:text-foreground focus:outline-none"
                aria-expanded={isOpen}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`size-4 text-muted-foreground transition-transform duration-200 shrink-0 ml-2 ${
                    isOpen ? 'rotate-180 text-foreground' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
```

### app/(public)/celebrity/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 13720 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCelebrityDetail, getGalleryImages, getCategoryList, getCelebritiesWithCounts, mapToGalleryImage } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { Sparkles } from 'lucide-react'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'
import { CelebritySimilarNav } from '@/components/celebrity-similar-nav'

export const revalidate = 3600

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
  let seoDescription = text || `Browse high-resolution hot & sexy photos, photoshoot galleries, and verified profile of ${celebrity.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${celebrity.name} hot celebrity photos & bio (${statsStr}). ${seoDescription}`
  }

  const title = celebrity.seo_title || `${celebrity.name} Hot & Sexy Photos, HD Pics & Wallpapers | HotPicsHub`
  const description = celebrity.seo_description || seoDescription.slice(0, 160)
  const imageUrl = celebrity.thumbnail_url || '/og-image.png'

  const lastUploaded = celebrity.last_uploaded_at || celebrity.created_at || undefined

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: [
      `${celebrity.name} hot photo`,
      `${celebrity.name} hot pic`,
      `${celebrity.name} hot pics`,
      `sexy ${celebrity.name}`,
      `${celebrity.name} sexy photos`,
      `${celebrity.name} hd wallpaper`,
      `${celebrity.name} hot photoshoot`,
      'hotpicshub',
    ],
    alternates: {
      canonical: `https://www.hotpicshub.online/celebrity/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/celebrity/${slug}`,
      siteName: 'HotPicsHub',
      ...(lastUploaded ? { modifiedTime: lastUploaded } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${celebrity.name} Hot & Sexy Photos | HotPicsHub`,
        },
      ],
    },
    other: {
      ...(lastUploaded ? { 'article:modified_time': lastUploaded, 'og:updated_time': lastUploaded } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: '@Aditya475737905',
      creator: '@Aditya475737905',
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

  const formattedImages = images.map(mapToGalleryImage)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `https://www.hotpicshub.online/celebrity/${slug}#webpage`,
        url: `https://www.hotpicshub.online/celebrity/${slug}`,
        name: `${celebrity.name} Hot & Sexy Photos | HotPicsHub`,
        description: text || `Browse high-resolution hot & sexy photos and photoshoot galleries of ${celebrity.name} on HotPicsHub.`,
        dateModified: celebrity.last_uploaded_at || celebrity.created_at || undefined,
        datePublished: celebrity.created_at || undefined,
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
        name: celebrity.seo_title || `${celebrity.name} Celebrity Photo Gallery`,
        url: `https://www.hotpicshub.online/celebrity/${slug}`,
        dateModified: celebrity.last_uploaded_at || celebrity.created_at || undefined,
        datePublished: celebrity.created_at || undefined,
        image: formattedImages.slice(0, 30).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${celebrity.name} hot sexy photo`,
          contentUrl: img.src,
          caption: img.title || `${celebrity.name} hot pic on HotPicsHub`,
          keywords: `${celebrity.name} hot photo, ${celebrity.name} hot pic, ${celebrity.name} hot pics, sexy ${celebrity.name}`,
          uploadDate: (img as any).created_at || undefined,
          datePublished: (img as any).created_at || undefined,
          author: {
            '@type': 'Person',
            name: celebrity.name,
          },
        })),
      },
    ],
  }

  const relatedCelebrities = (allCelebrities || []).filter((c) => c.slug !== slug).slice(0, 20)

  const celebrityHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 md:px-8 md:py-3">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Celebrities', href: '/celebrity' },
            { name: celebrity.name },
          ]}
          className="mb-1 sm:mb-1.5"
        />

        <div className="mt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4 shrink-0">
            {/* Thumbnail */}
            <div className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted size-16 sm:size-[72px] md:size-20">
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
                  <span className="text-xl sm:text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
                  {celebrity.name}
                </h1>
                <VerifiedBadge className="size-4 sm:size-5" />
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-xs text-amber-300 border border-amber-500/30 font-medium">
                  <Sparkles className="size-3 text-amber-400" />
                  Celebrity
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <span>
                  {formattedImages.length}{' '}
                  {formattedImages.length === 1 ? 'image' : 'images'}
                </span>
                {celebrity.last_uploaded_at && (
                  <>
                    <span className="text-border">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground/90">
                      <span>Updated</span>
                      <time dateTime={celebrity.last_uploaded_at}>
                        {new Intl.DateTimeFormat('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(celebrity.last_uploaded_at))}
                      </time>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* About & Stats Box */}
          <ProfileAboutCard name={celebrity.name} stats={stats} text={text} />
        </div>

        {/* Celebrity Similar Carousel Nav */}
        <CelebritySimilarNav celebrities={relatedCelebrities} />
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
      question: `How many hot and sexy photos of ${celebrity.name} are on HotPicsHub?`,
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
    <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
      {celebrityCategories.length > 0 && (
        <section className="rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 md:p-5">
          <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2 sm:mb-2.5">
            Browse {celebrity.name} by Category
          </h2>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {celebrityCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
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
| Bytes | 13010 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import {
  getCreatorDetail,
  getGalleryImages,
  getCategoryList,
  getCreatorsWithCounts,
  mapToGalleryImage,
} from '@/lib/data/public-gallery'
import { isChannelCreator } from '@/lib/data/gallery-queries'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { Video } from 'lucide-react'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'
import { CreatorSimilarNav } from '@/components/creator-similar-nav'

export const revalidate = 3600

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
  let seoDescription =
    text ||
    `View all high-resolution nude photos, leaked sex pics, and verified galleries of ${creator.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ')
    seoDescription = `${creator.name} content creator photos & bio (${statsStr}). ${seoDescription}`
  }

  const title = creator.seo_title || `${creator.name} - Leaked Photos & Sex Galleries`
  const description = creator.seo_description || seoDescription.slice(0, 160)
  const imageUrl = creator.thumbnail_url || '/og-image.png'

  const lastUploaded = creator.last_uploaded_at || creator.created_at || undefined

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
      ...(lastUploaded ? { modifiedTime: lastUploaded } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${creator.name} Leaked Photos | HotPicsHub`,
        },
      ],
    },
    other: {
      ...(lastUploaded
        ? { 'article:modified_time': lastUploaded, 'og:updated_time': lastUploaded }
        : {}),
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

  // If this entry is actually a studio channel, redirect to the dedicated /channels route
  if (isChannelCreator(creator)) {
    redirect(`/channels/${slug}`)
  }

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

  const formattedImages = images.map(mapToGalleryImage)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `https://www.hotpicshub.online/creator/${slug}#webpage`,
        url: `https://www.hotpicshub.online/creator/${slug}`,
        name: `${creator.name} Leaked Photos | HotPicsHub`,
        description:
          text ||
          `View all high-resolution nude photos and leaked sex pics of ${creator.name} on HotPicsHub.`,
        dateModified: creator.last_uploaded_at || creator.created_at || undefined,
        datePublished: creator.created_at || undefined,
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
        name: creator.seo_title || `${creator.name} Content Creator Photo Gallery`,
        url: `https://www.hotpicshub.online/creator/${slug}`,
        dateModified: creator.last_uploaded_at || creator.created_at || undefined,
        datePublished: creator.created_at || undefined,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${creator.name} photo`,
          contentUrl: img.src,
          caption: img.title || `${creator.name} photo`,
          uploadDate: (img as any).created_at || undefined,
          datePublished: (img as any).created_at || undefined,
        })),
      },
    ],
  }

  const relatedCreators = (allCreators || []).filter((c) => c.slug !== slug).slice(0, 20)

  const creatorHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-3 md:py-3.5 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Creators', href: '/creator' },
            { name: creator.name },
          ]}
          className="mb-1.5"
        />

        <div className="mt-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-6">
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
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <span>
                  {formattedImages.length}{' '}
                  {formattedImages.length === 1 ? 'image' : 'images'}
                </span>
                {creator.last_uploaded_at && (
                  <>
                    <span className="text-border">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground/90">
                      <span>Updated</span>
                      <time dateTime={creator.last_uploaded_at}>
                        {new Intl.DateTimeFormat('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(creator.last_uploaded_at))}
                      </time>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* About & Stats Box */}
          <ProfileAboutCard name={creator.name} stats={stats} text={text} />
        </div>

        {/* Creator Similar Carousel Nav */}
        <CreatorSimilarNav creators={relatedCreators} />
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
| Bytes | 17822 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn buildModelSeoOverview` (line 22)
  - `fn generateMetadata` (line 78)
  - `fn ModelPage` (line 134)


```tsx
// … lines 1–16
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelDetail, getGalleryImages, getCategoryList, getModelsWithCounts, mapToGalleryImage } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { ModelSimilarNav } from '@/components/model-similar-nav'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'
import { SponsorCta } from '@/components/sponsor-cta'
// … lines 21–26

function buildModelSeoOverview({
  modelName,
  bioText,
  stats,
  imageCount,
// … lines 75–80

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const model = await getModelDetail(slug)

  if (!model) {
// … lines 131–136

export default async function ModelPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetches: user auth, categories, model details, and top models list from cache
```

### app/api/admin/pornpics/import-channel/route.ts

| Field | Value |
| --- | --- |
| Bytes | 12445 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```ts
import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/admin-guard';
import { createAdminClient } from '@/lib/supabase/server';
import { cloudinary } from '@/lib/cloudinary';
import { getPornpicsChannel, getPornpicsGallery, downloadPornpicsImage, PornpicsGalleryImage } from '@/lib/services/pornpics';
import { invalidateAfterImageChange, invalidateAfterCreatorChange, invalidateAfterModelChange } from '@/lib/cache/invalidate';

export const dynamic = 'force-dynamic';
export const maxDuration = 60; // Allow 60s timeout on serverless

const CREATORS_FOLDER = process.env.CLOUDINARY_CREATORS_FOLDER || 'Creators/Thumbnails';
const UPLOAD_FOLDER = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/Pornpics';

/**
 * POST /api/admin/pornpics/import-channel
 *
 * Imports an entire Pornpics channel/studio:
 * 1. Creates or matches the Creator in the database.
 * 2. Fetches channel galleries and imports photos into the library.
 * 3. Supports direct CDN mode (instant, no Cloudinary) or Cloudinary mode.
 */
export async function POST(request: Request) {
  try {
    const user = await getAdminUser();
    if (!user) {
      const hasAdminEnv = !!process.env.ADMIN_USER_ID;
      return NextResponse.json(
        {
          error: hasAdminEnv
            ? 'Unauthorized: Admin access required. Please sign in with an admin account.'
            : 'Unauthorized: ADMIN_USER_ID is not configured in environment variables on this deployment.',
        },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      channelUrl,
      maxGalleries = 3,
      photosPerGallery = 5,
      categoryId,
      createCreator = true,
      uploadToCloudinary = false,
    } = body;

    if (uploadToCloudinary) {
      if (
        !process.env.CLOUDINARY_CLOUD_NAME ||
        !process.env.CLOUDINARY_API_KEY ||
        !process.env.CLOUDINARY_API_SECRET
      ) {
        return NextResponse.json(
          {
            error:
              'Cloudinary credentials are missing. Uncheck "Upload to Cloudinary" to import directly via CDN with zero dependencies.',
          },
          { status: 500 }
        );
      }
    }

    if (!channelUrl || typeof channelUrl !== 'string') {
      return NextResponse.json({ error: 'channelUrl is required' }, { status: 400 });
    }

    const galleryLimit = Math.min(Math.max(Number(maxGalleries) || 3, 1), 10);
    const photoLimit = Math.min(Math.max(Number(photosPerGallery) || 5, 1), 20);

    // 1. Fetch channel metadata and gallery listings
    const channel = await getPornpicsChannel(channelUrl, { limit: galleryLimit });
    if (!channel || channel.galleries.length === 0) {
      return NextResponse.json(
        { error: `No galleries found for channel "${channel?.name || channelUrl}"` },
        { status: 404 }
      );
    }

    const supabaseAdmin = await createAdminClient();

    // 2. Find or Create Creator in Database
    let creatorId: string | null = null;
    let creatorSlug: string = channel.slug;

    const { data: existingCreator } = await supabaseAdmin
      .from('creators')
      .select('id, name, slug')
      .or(`slug.eq.${channel.slug},name.ilike.%${channel.name}%`)
      .maybeSingle();

    if (existingCreator?.id) {
      creatorId = existingCreator.id;
      creatorSlug = existingCreator.slug;
    } else if (createCreator) {
      let uploadedLogoUrl: string | null = channel.logoUrl || null;

      if (uploadToCloudinary && channel.logoUrl) {
        try {
          const logoUpload = await cloudinary.uploader.upload(channel.logoUrl, {
            folder: CREATORS_FOLDER,
            resource_type: 'image',
          });
          uploadedLogoUrl = logoUpload.secure_url;
        } catch {
          try {
            const logoBuffer = await downloadPornpicsImage(channel.logoUrl);
            const dataUri = `data:image/png;base64,${logoBuffer.toString('base64')}`;
            const uploadRes = await cloudinary.uploader.upload(dataUri, {
              folder: CREATORS_FOLDER,
              resource_type: 'image',
            });
            uploadedLogoUrl = uploadRes.secure_url;
          } catch (logoErr) {
            console.warn('[Channel Import] Logo upload failed, continuing with direct URL:', logoErr);
          }
        }
      }

      const { data: newCreator, error: createError } = await supabaseAdmin
        .from('creators')
        .insert({
          name: channel.name,
          slug: channel.slug,
          description: channel.description || `Official channel for ${channel.name}`,
          thumbnail_url: uploadedLogoUrl,
          seo_title: `${channel.name} Photos & Galleries`,
          seo_description: `[channel] Browse latest high resolution photos from ${channel.name}`,
        })
        .select('id, name, slug')
        .single();

      if (createError) {
        console.error('[Channel Import] Failed to create creator:', createError);
      } else if (newCreator?.id) {
        creatorId = newCreator.id;
        creatorSlug = newCreator.slug;
        await invalidateAfterCreatorChange([creatorSlug]).catch(() => {});
      }
    }

    // 3. Import Galleries
    const galleriesToProcess = channel.galleries.slice(0, galleryLimit);
    const importedGalleriesReport: Array<{
      title: string;
      photosImported: number;
    }> = [];
    let totalPhotosImported = 0;

    for (const galItem of galleriesToProcess) {
      try {
        const fullGallery = await getPornpicsGallery(galItem.galleryUrl);
        if (!fullGallery || fullGallery.images.length === 0) continue;

        // Auto-match or create model if available
        let resolvedModelId: string | null = null;
        if (fullGallery.models.length > 0) {
          const m = fullGallery.models[0];
          const cleanModelSlug = m.slug || m.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
          const { data: matchedModel } = await supabaseAdmin
            .from('models')
            .select('id')
            .or(`slug.eq.${cleanModelSlug},name.ilike.%${m.name}%`)
            .maybeSingle();

          if (matchedModel?.id) {
            resolvedModelId = matchedModel.id;
          } else {
            // Auto-create model in models table so that the channel's photos link to this pornstar!
            const previewThumb = fullGallery.images[0]?.highResUrl || null;
            const { data: newModel } = await supabaseAdmin
              .from('models')
              .insert({
                name: m.name,
                slug: cleanModelSlug,
                thumbnail_url: previewThumb,
                description: `Verified gallery for pornstar ${m.name}.`,
              })
              .select('id')
              .maybeSingle();

            if (newModel?.id) {
              resolvedModelId = newModel.id;
              await invalidateAfterModelChange([cleanModelSlug]).catch(() => {});
            }
          }
        }

        // Resolve tags for this gallery
        const tagNames = [
          ...fullGallery.tags.map((t) => t.name),
          ...fullGallery.categories.map((c) => c.name),
        ];
        const uniqueTagNames = Array.from(new Set(tagNames.map((t) => t.trim().toLowerCase()).filter(Boolean)));
        const tagIds: string[] = [];

        for (const tName of uniqueTagNames) {
          const tSlug = tName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
          if (!tSlug) continue;

          const { data: existingTag } = await supabaseAdmin
            .from('tags')
            .select('id')
            .eq('slug', tSlug)
            .maybeSingle();

          if (existingTag?.id) {
            tagIds.push(existingTag.id);
          } else {
            const { data: newTag } = await supabaseAdmin
              .from('tags')
              .insert({ name: tName, slug: tSlug })
              .select('id')
              .single();
            if (newTag?.id) tagIds.push(newTag.id);
          }
        }

        const photos = fullGallery.images.slice(0, photoLimit);
        let gallerySuccessCount = 0;

        const uploadChannelPhoto = async (photo: PornpicsGalleryImage, pIdx: number) => {
          let finalImageUrl = photo.highResUrl;
          let finalPublicId: string | null = null;
          let imgWidth = photo.width || 1280;
          let imgHeight = photo.height || 853;

          if (uploadToCloudinary) {
            let uploadResult: any = null;
            try {
              uploadResult = await cloudinary.uploader.upload(photo.highResUrl, {
                folder: UPLOAD_FOLDER,
                resource_type: 'image',
              });
            } catch {
              try {
                const imgBuffer = await downloadPornpicsImage(photo.highResUrl);
                const dataUri = `data:image/jpeg;base64,${imgBuffer.toString('base64')}`;
                uploadResult = await cloudinary.uploader.upload(dataUri, {
                  folder: UPLOAD_FOLDER,
                  resource_type: 'image',
                });
              } catch (err: any) {
                console.error(`[Channel Import] Photo upload error:`, err?.message || err);
                return false;
              }
            }

            if (uploadResult?.secure_url) {
              finalImageUrl = uploadResult.secure_url;
              finalPublicId = uploadResult.public_id;
              imgWidth = uploadResult.width;
              imgHeight = uploadResult.height;
            }
          }

          const photoTitle = `${fullGallery.title} - Photo ${pIdx + 1}`;
          const { data: dbImage, error: imgError } = await supabaseAdmin
            .from('images')
            .insert({
              title: photoTitle,
              alt_text: photo.alt || photoTitle,
              image_url: finalImageUrl,
              cloudinary_public_id: finalPublicId,
              width: imgWidth,
              height: imgHeight,
              category_id: categoryId || null,
              model_id: resolvedModelId,
              content_creator_id: creatorId,
              creator_id: user.id,
              is_published: true,
            })
            .select('id')
            .single();

          if (imgError) return false;

          if (tagIds.length > 0) {
            const tagRows = tagIds.map((tid) => ({
              image_id: dbImage.id,
              tag_id: tid,
            }));
            try {
              await supabaseAdmin.from('image_tags').insert(tagRows);
            } catch {
              // Non-critical
            }
          }

          return true;
        };

        if (!uploadToCloudinary) {
          const results = await Promise.all(photos.map((p, pIdx) => uploadChannelPhoto(p, pIdx)));
          for (const s of results) {
            if (s) {
              gallerySuccessCount++;
              totalPhotosImported++;
            }
          }
        } else {
          const CONCURRENCY = 3;
          for (let pIdx = 0; pIdx < photos.length; pIdx += CONCURRENCY) {
            const batch = photos.slice(pIdx, pIdx + CONCURRENCY);
            const results = await Promise.all(
              batch.map((p, offset) => uploadChannelPhoto(p, pIdx + offset))
            );
            for (const s of results) {
              if (s) {
                gallerySuccessCount++;
                totalPhotosImported++;
              }
            }
          }
        }

        importedGalleriesReport.push({
          title: fullGallery.title,
          photosImported: gallerySuccessCount,
        });
      } catch (galErr) {
        console.error(`[Channel Import] Error processing gallery:`, galErr);
      }
    }

    // Invalidate overall image cache
    try {
      await invalidateAfterImageChange({
        creatorSlugs: creatorSlug ? [creatorSlug] : [],
        searchChanged: true,
      });
    } catch {}

    return NextResponse.json({
      success: true,
      mode: uploadToCloudinary ? 'cloudinary' : 'direct-cdn',
      channel: {
        name: channel.name,
        slug: channel.slug,
        creatorId,
      },
      importedGalleriesCount: importedGalleriesReport.length,
      totalPhotosImported,
      galleries: importedGalleriesReport,
    });
  } catch (error: any) {
    console.error('[/api/admin/pornpics/import-channel] Error:', error);
    return NextResponse.json({ error: error.message || 'Channel import failed' }, { status: 500 });
  }
}
```

### components/admin-tags.tsx

| Field | Value |
| --- | --- |
| Bytes | 14636 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn AdminTags` (line 20)
  - `fn setBusy` (line 58)
  - `fn handleAddCategory` (line 68)
  - `fn handleAddTag` (line 92)
  - `fn handleTagKeyDown` (line 135)
  - `fn handleTagInputChange` (line 142)
  - `fn handleDeleteCategory` (line 156)
  - `fn handleDeleteTag` (line 173)


```tsx
// … lines 1–24
'use client'

import { Upload, Images, Tags, Layers, Plus, Trash2, Loader2, User, Sparkles, Grid3x3, Search, ArrowRight } from 'lucide-react'
import { useState, useMemo, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import {
  offlineCreateCategory,
  offlineDeleteCategory,
  offlineCreateTag,
  offlineDeleteTag,
} from '@/lib/offline/actions'
import { cacheTags, getCachedTags, cacheCategories, getCachedCategories } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'
import Link from 'next/link'

type Taxonomy = { id: string, name: string, slug: string }

export function AdminTags({
  initialCategories = [],
  initialTags = []
}: {
  initialCategories: Taxonomy[],
// … lines 57–62

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  const filteredTags = useMemo(() => {
// … lines 67–72

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault()
    const name = categoryName.trim()
    if (!name) return
    const id = 'add-category'
// … lines 91–96

  async function handleAddTag(customName?: string) {
    const raw = (typeof customName === 'string' ? customName : tagName).trim()
    if (!raw) return

    // Support comma-separated tags if multiple are pasted or typed
// … lines 134–146

  function handleTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.keyCode === 13 || e.key === ',') {
      e.preventDefault()
      handleAddTag()
    }
  }

  function handleTagInputChange(val: string) {
    if (val.includes(',')) {
      const parts = val.split(',')
      const completed = parts.slice(0, -1).join(',')
      const remainder = parts[parts.length - 1]
// … lines 155–160

  async function handleDeleteCategory(category: Taxonomy) {
    if (!confirm('Delete this category?')) return
    setBusy(category.id, true)
    const res = await offlineDeleteCategory(category.id)
    if (res.error) {
// … lines 172–177

  async function handleDeleteTag(tag: Taxonomy) {
    if (!confirm('Delete this tag?')) return
    setBusy(tag.id, true)
    const res = await offlineDeleteTag(tag.id)
    if (res.error) {
```

### components/celebrity-management.tsx

| Field | Value |
| --- | --- |
| Bytes | 12540 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect } from 'react'
import { offlineDeleteCelebrity } from '@/lib/offline/actions'
import { cacheCelebrities, getCachedCelebrities } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { Plus, Pencil, Trash2, Loader2, Search, Sparkles, ExternalLink, User } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { Upload, Images, Tags, Layers, Grid3x3 } from 'lucide-react'
import { CelebrityForm, type CelebrityFormData } from '@/components/celebrity-form'
import Link from 'next/link'

type Celebrity = CelebrityFormData & {
  id: string
  thumbnail_url: string | null
  image_count?: number
  created_at?: string
}

import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

export function CelebrityManagement({ initialCelebrities = [] }: { initialCelebrities: Celebrity[] }) {
  const [celebrities, setCelebrities] = useState<Celebrity[]>(initialCelebrities)
  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingCelebrity, setEditingCelebrity] = useState<Celebrity | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; name: string; imageCount: number } | null>(null)

  useEffect(() => {
    if (initialCelebrities && initialCelebrities.length > 0) {
      cacheCelebrities(initialCelebrities)
    } else {
      getCachedCelebrities().then((cached: any[] | null) => {
        if (cached && cached.length > 0) {
          setCelebrities(cached)
        }
      })
    }
  }, [initialCelebrities])

  const filtered = celebrities.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  function openCreate() {
    setEditingCelebrity(null)
    setShowForm(true)
  }

  function openEdit(celebrity: Celebrity) {
    setEditingCelebrity(celebrity)
    setShowForm(true)
  }

  function handleSaved(saved: Celebrity & { id: string; thumbnail_url: string | null }) {
    setCelebrities(prev => {
      const exists = prev.some(c => c.id === saved.id)
      if (exists) return prev.map(c => c.id === saved.id ? { ...c, ...saved } : c)
      return [saved, ...prev]
    })
    setShowForm(false)
    setEditingCelebrity(null)
    toast.success(editingCelebrity ? `"${saved.name}" updated` : `"${saved.name}" created`)
  }

  async function handleDeleteClick(celebrity: Celebrity) {
    setDeletingId(celebrity.id)
    try {
      const res = await offlineDeleteCelebrity(celebrity.id)
      const data = res

      if (data.requiresConfirm) {
        setDeleteConfirm({ id: celebrity.id, name: celebrity.name, imageCount: data.imageCount || 0 })
        return
      }

      if (res.error) {
        toast.error(data.error || 'Failed to delete celebrity')
        return
      }

      setCelebrities(prev => prev.filter(c => c.id !== celebrity.id))
      toast.success(`"${celebrity.name}" deleted`)
    } finally {
      setDeletingId(null)
    }
  }

  async function handleForceDelete() {
    if (!deleteConfirm) return
    const { id, name } = deleteConfirm
    setDeleteConfirm(null)
    setDeletingId(id)
    try {
      const res = await offlineDeleteCelebrity(id, true)
      const data = res
      if (res.error) { toast.error(data.error || 'Failed to delete celebrity'); return }
      setCelebrities(prev => prev.filter(c => c.id !== id))
      toast.success(`"${name}" deleted`)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" />
      <AdminMobileNav />

      <div className="flex min-h-screen w-full">
        <AdminSidebar />

        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <div className="max-w-7xl w-full mx-auto">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Celebrities</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Create and manage celebrities for your image gallery.
              </p>
            </div>
            <button
              onClick={openCreate}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/80"
            >
              <Plus className="size-4" />
              New celebrity
            </button>
          </div>

          {/* Search */}
          <div className="mb-6 relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search celebrities..."
              className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </div>

          {/* Celebrities table */}
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-16 text-center">
              <Sparkles className="mx-auto size-10 text-muted-foreground/40" />
              <p className="mt-4 font-medium">
                {searchQuery ? 'No celebrities match your search.' : 'No celebrities yet.'}
              </p>
              {!searchQuery && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Create your first celebrity profile to get started.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Celebrity</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Slug</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground hidden md:table-cell">Images</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((celebrity, i) => (
                    <tr
                      key={celebrity.id}
                      className={`border-b border-border last:border-0 transition hover:bg-muted/20 ${i % 2 === 0 ? '' : 'bg-muted/10'}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {celebrity.thumbnail_url ? (
                            <img
                              src={celebrity.thumbnail_url}
                              alt={celebrity.name}
                              className="size-10 rounded-lg object-cover shrink-0"
                            />
                          ) : (
                            <span className="grid size-10 place-items-center rounded-lg bg-muted shrink-0">
                              <Sparkles className="size-5 text-muted-foreground" />
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="font-medium truncate">{celebrity.name}</p>
                              <EntitySyncBadge entityId={celebrity.id} />
                              <Link
                                href={`/celebrity/${celebrity.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground"
                                title="View public celebrity page"
                              >
                                <ExternalLink className="size-3" />
                              </Link>
                            </div>
                            {celebrity.description && (
                              <p className="text-xs text-muted-foreground truncate max-w-[220px]">{celebrity.description}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                        {celebrity.slug}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground hidden md:table-cell">
                        {celebrity.image_count ?? 0}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(celebrity)}
                            disabled={!!deletingId}
                            aria-label={`Edit ${celebrity.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(celebrity)}
                            disabled={!!deletingId}
                            aria-label={`Delete ${celebrity.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20 disabled:opacity-50"
                          >
                            {deletingId === celebrity.id
                              ? <Loader2 className="size-4 animate-spin" />
                              : <Trash2 className="size-4" />
                            }
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          </div>
        </main>
      </div>

      {/* Create / Edit form modal */}
      {showForm && (
        <CelebrityForm
          initial={editingCelebrity ? {
            id: editingCelebrity.id,
            name: editingCelebrity.name,
            slug: editingCelebrity.slug,
            description: editingCelebrity.description || '',
            thumbnail_url: editingCelebrity.thumbnail_url,
          } : undefined}
          onClose={() => { setShowForm(false); setEditingCelebrity(null) }}
          onSaved={handleSaved}
        />
      )}

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h2 className="text-lg font-semibold">Delete celebrity?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              <strong>"{deleteConfirm.name}"</strong> has{' '}
              <strong>{deleteConfirm.imageCount} image{deleteConfirm.imageCount !== 1 ? 's' : ''}</strong>{' '}
              associated with it. Deleting this celebrity will disassociate those images (they will not be deleted).
            </p>
            <div className="mt-5 flex gap-2 justify-end">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="h-10 rounded-xl border border-input px-4 text-sm hover:bg-muted transition"
              >
                Cancel
              </button>
              <button
                onClick={handleForceDelete}
                className="h-10 rounded-xl bg-destructive px-4 text-sm font-medium text-white hover:bg-destructive/80 transition"
              >
                Delete anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
```

### components/cloudinary-uploader.tsx

| Field | Value |
| --- | --- |
| Bytes | 12238 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect } from 'react'
import { useOffline } from '@/components/providers/offline-provider'
import { WifiOff } from 'lucide-react'
import { CheckCircle2, ImagePlus, Loader2, UploadCloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { uploadImage } from '@/lib/actions/image-actions'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

type Category = { id: string; name: string }
type Tag = TagItem

const MAX_FILE_SIZE_MB = 15

export function CloudinaryUploader({ categories = [], allTags = [] }: { categories?: Category[], allTags?: Tag[] }) {
  const { isOnline } = useOffline()
  const [files, setFiles] = useState<File[]>([])
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [altText, setAltText] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [isPublished, setIsPublished] = useState(true)
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error'>('success')
  const [uploading, setUploading] = useState(false)
  const [selectedModel, setSelectedModel] = useState<ModelOption | null>(null)
  const [selectedCelebrity, setSelectedCelebrity] = useState<CelebrityOption | null>(null)
  const [selectedCreator, setSelectedCreator] = useState<CreatorOption | null>(null)

  // Tag state (selection handled by the shared TagCombobox)
  const [tagPool, setTagPool] = useState<Tag[]>(allTags)
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])

  // Manage the object URL lifecycle to avoid memory leaks
  useEffect(() => {
    if (!files[0]) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(files[0])
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [files])

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setStatus('Only image files are allowed.')
      setStatusType('error')
      event.target.value = ''
      return
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setStatus(`File is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`)
      setStatusType('error')
      event.target.value = ''
      return
    }
    setStatus('')
    setFiles([file])
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!files[0]) {
      setStatus('Choose an image first.')
      setStatusType('error')
      return
    }
    if (!categoryId) {
      setStatus('Please select a category.')
      setStatusType('error')
      return
    }
    // Title is optional — no validation on empty title.

    setUploading(true)
    setStatus('')

    const form = new FormData()
    form.append('file', files[0])
    form.append('title', title.trim())
    form.append('altText', altText.trim())
    form.append('categoryId', categoryId)
    form.append('isPublished', isPublished.toString())
    if (selectedModel) form.append('modelId', selectedModel.id)
    if (selectedCelebrity) form.append('celebrityId', selectedCelebrity.id)
    if (selectedCreator) form.append('creatorId', selectedCreator.id)

    selectedTags.forEach(tag => {
      form.append('tags', tag.id)
    })

    const result = await uploadImage(form)

    setUploading(false)
    if (result.error) {
      setStatus(result.error)
      setStatusType('error')
      return
    }

    setStatus('Uploaded successfully.')
    setStatusType('success')
    setFiles([])
    setTitle('')
    setAltText('')
    setSelectedTags([])
    setSelectedModel(null)
    setSelectedCelebrity(null)
    setSelectedCreator(null)
    setCategoryId('')
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" />
      <AdminMobileNav />
      <div className="flex min-h-screen w-full">
        <AdminSidebar />
        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <div className="max-w-7xl w-full mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold tracking-tight">Upload a new image</h1>
            <p className="mt-2 text-sm text-muted-foreground">Cloudinary delivery — images appear in the gallery once published.</p>
          </div>
          <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl border border-border bg-card p-6">
              <label className="group flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center transition hover:border-foreground/40 hover:bg-muted/60">
                <input type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                {previewUrl ? (
                  <>
                    <img src={previewUrl} alt="Selected upload preview" className="mb-4 max-h-44 max-w-full rounded-xl object-contain" />
                    <p className="max-w-full truncate text-sm font-medium">{files[0]?.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Click to replace</p>
                  </>
                ) : (
                  <>
                    <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-background">
                      <UploadCloud className="size-5" />
                    </span>
                    <p className="font-medium">Drop an image here</p>
                    <p className="mt-1 text-sm text-muted-foreground">or click to browse, up to {MAX_FILE_SIZE_MB}MB</p>
                  </>
                )}
              </label>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6">
              <div className="flex flex-col gap-6">
                <label className="flex flex-col gap-2 text-sm">
                  <span>Title <span className="text-muted-foreground font-normal">(Optional)</span></span>
                  <input value={title} onChange={(event) => setTitle(event.target.value)} className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10" placeholder="A quiet place" />
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-medium">
                      Alt Text
                      <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-primary">SEO</span>
                      <span className="text-muted-foreground font-normal">(Optional)</span>
                    </span>
                  </div>
                  <input
                    value={altText}
                    onChange={(event) => setAltText(event.target.value)}
                    className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                    placeholder="e.g. Eva Elfie wearing black lingerie photoshoot"
                  />
                  <p className="text-xs text-muted-foreground">
                    Descriptive keywords for Google Image Search ranking and accessibility. Defaults to title &amp; model name if left blank.
                  </p>
                </label>


                <div className="space-y-5 rounded-2xl border border-border bg-muted/20 p-5">
                  <h2 className="font-semibold text-base">Add Metadata</h2>

                  <div className="flex flex-col gap-2 text-sm">
                    <span>Pornstar <span className="text-muted-foreground font-normal">(Optional)</span></span>
                    <ModelSelector
                      value={selectedModel}
                      onChange={setSelectedModel}
                      placeholder="Select pornstar"
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-sm">
                    <span>Celebrity <span className="text-muted-foreground font-normal">(Optional)</span></span>
                    <CelebritySelector
                      value={selectedCelebrity}
                      onChange={setSelectedCelebrity}
                      placeholder="Select celebrity"
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-sm">
                    <span>Creator <span className="text-muted-foreground font-normal">(Optional)</span></span>
                    <CreatorSelector
                      value={selectedCreator}
                      onChange={setSelectedCreator}
                      placeholder="Select creator"
                    />
                  </div>

                  <label className="flex flex-col gap-2 text-sm">
                    <span>Category</span>
                    <select
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                      required
                    >
                      <option value="" disabled>Select category</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      {categories.length === 0 && <option value="" disabled>No categories yet — create one under “Categories & tags”</option>}
                    </select>
                  </label>

                  <div className="flex flex-col gap-2 text-sm">
                    <span id="upload-tags-label">Search Tags <span className="text-muted-foreground font-normal">(Private — used only for search, never shown to visitors)</span></span>
                    <TagCombobox
                      allTags={tagPool}
                      selected={selectedTags}
                      onChange={setSelectedTags}
                      onTagCreated={(tag) => {
                        if (!tagPool.some(t => t.id === tag.id)) {
                          setTagPool(prev => [...prev, tag])
                        }
                      }}
                      inputId="upload-tags-input"
                      placeholder="Add search tag..."
                    />
                  </div>

                </div>

                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="rounded border-input text-primary focus:ring-primary"
                  />
                  Publish immediately
                </label>

                {status && (
                  <p role="status" className={`flex items-center gap-2 rounded-xl p-3 text-sm ${statusType === 'success' ? 'bg-green-500/10 text-green-600 dark:text-green-400' : 'bg-destructive/10 text-destructive'}`}>
                    {statusType === 'success' ? <CheckCircle2 className="size-4" /> : null}
                    {status}
                  </p>
                )}

                <Button type="submit" disabled={uploading} className="h-11 rounded-xl">
                  {uploading ? (
                    <><Loader2 className="mr-2 size-4 animate-spin" /> Uploading to Cloudinary...</>
                  ) : (
                    <><ImagePlus className="mr-2 size-4" /> Upload Image</>
                  )}
                </Button>
              </div>
            </div>
          </form>
          </div>
        </main>
      </div>
    </div>
  )
}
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

> Generated by TokenCap - 2026-10-29T18:29:55.671Z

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
| Bytes | 2181 |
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
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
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
| Bytes | 1311 |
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
    "sync:iafd": "tsx scripts/sync-iafd-data.ts",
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
| Bytes | 1066 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-10-29T18:29:55.665Z

---

## Overview

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, API, Utilities, Unclassified, Test (env).

---

## Architecture Pattern

```
Modular
```

---

## Subsystems

| Cluster | Files | Risk | Central File |
| --- | --- | --- | --- |
| **Frontend** | 97 | [HIGH] HIGH | `page.tsx` |
| **API** | 32 | [HIGH] HIGH | `route.ts` |
| **Utilities** | 28 | [LOW] LOW | `image-actions.ts` |
| **Unclassified** | 25 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **Test (env)** | 18 | [HIGH] HIGH | `env.ts` |
| **Database** | 11 | [LOW] LOW | `schema-invariants.yaml` |
| **Testing** | 11 | [LOW] LOW | `test-curl-exec.ts` |
| **Cache (logger)** | 10 | [HIGH] HIGH | `logger.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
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

### scripts/test-tools/search-logic-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 0 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs

```

### .cursor/mcp.json

| Field | Value |
| --- | --- |
| Bytes | 220 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "mcpServers": {
    "sitecritic": {
      "url": "https://www.sitecritic.ai/api/mcp",
      "headers": {
        "Authorization": "Bearer [REDACTED:KEY]"
      }
    }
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