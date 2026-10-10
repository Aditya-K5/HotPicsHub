<!-- TokenCap v1.6 Savings: baseline 406,607 tok → actual 49,568 tok (87.8% saved) -->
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
| Generated | 2026-10-10T16:06:40.304Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 38 |
| Source bytes | 219967 |
| Estimated source tokens | 57838 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | .tokencap/agent/START_HERE.md > .tokencap/agent/architecture.md > .tokencap/agent/agent-pack.md > .tokencap/agent/agent.json > .tokencap/agent/allowed-context.json |
| Primary anchors | .tokencap/agent/START_HERE.md, .tokencap/agent/architecture.md, .tokencap/agent/agent-pack.md |
| Changed files | 31 |
| TODO notes | 24 |
| File budget used | 42% |
| Source budget used | 100% |
| Token estimate | 57838 |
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
702d325 feat: add public celebrity profile and gallery page components
f8d237f feat: add layout, ExploreApp component, and public page for image gallery platform
2d4d1e0 feat: add tag pages, dynamic sitemaps, and photo view route
1255056 feat: add root layout component with metadata, providers, and analytics
405fb40 feat: add age verification gate, SEO utilities, and celebrity gallery pages
fe77fbf feat: add image sitemap route and photo detail page
e333832 feat: add public routes for celebrities, pornstars, photos, and core application layout components
035b147 feat: add public pages, celebrity/creator components, and image sitemap route
```

Status:
```text
 M .tokencap/agent/START_HERE.md
 M .tokencap/agent/agent-pack.md
 M .tokencap/agent/agent.json
 M .tokencap/agent/allowed-context.json
 M .tokencap/agent/architecture.md
 M .tokencap/agent/context-manifest.json
 M .tokencap/agent/model-instructions.md
 M .tokencap/agent/review-rules.md
 M .tokencap/agent/risk-map.md
 M .tokencap/agent/rules.md
 M .tokencap/agent/skills.md
 M .tokencap/agent/tech-stack.md
 M .tokencap/brain/brain-index.json
 M .tokencap/brain/knowledge.json
 M .tokencap/constitution/constitution-graph.html
 M .tokencap/constitution/constitution.json
 M .tokencap/constitution/constitution.md
 M .tokencap/constitution/constitution.yaml
 M .tokencap/debug/notes.md
 M .tokencap/graph/summary.md
 M .tokencap/memory/current.md
 M .tokencap/memory/dev-notes.md
 M .tokencap/savings.json
 M .tokencap/snapshot.md
 M .tokencap/stats.json
 M app/(public)/page.tsx
 M app/layout.tsx
 M components/explore-app.tsx
 M components/footer.tsx
?? .cursor/
?? .tokencap/constitution/constitution-history/constitution-2026-10-10.json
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
... 166 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| .tokencap/agent/START_HERE.md | 1242 | 225 | changed, project-metadata, high-signal-doc |
| .tokencap/agent/architecture.md | 1062 | 155 | changed, high-signal-doc |
| .tokencap/agent/agent-pack.md | 6766 | 120 | changed |
| .tokencap/agent/agent.json | 11259 | 120 | changed |
| .tokencap/agent/allowed-context.json | 2643 | 120 | changed |
| .tokencap/agent/context-manifest.json | 6848 | 120 | changed |
| .tokencap/agent/model-instructions.md | 2471 | 120 | changed |
| .tokencap/agent/review-rules.md | 4034 | 120 | changed |
| .tokencap/agent/risk-map.md | 2466 | 120 | changed |
| .tokencap/agent/rules.md | 2128 | 120 | changed |
| .tokencap/agent/skills.md | 2073 | 120 | changed |
| .tokencap/agent/tech-stack.md | 537 | 120 | changed |
| .tokencap/brain/brain-index.json | 7816 | 120 | changed |
| .tokencap/debug/notes.md | 499 | 120 | changed |
| .tokencap/memory/current.md | 6951 | 120 | changed |
| .tokencap/memory/dev-notes.md | 6998 | 120 | changed |
| .tokencap/savings.json | 6613 | 120 | changed |
| .tokencap/stats.json | 5943 | 120 | changed |
| app/(public)/page.tsx | 7006 | 120 | changed |
| app/layout.tsx | 5795 | 120 | changed |
| components/footer.tsx | 10386 | 120 | changed |
| .tokencap/brain/knowledge.json | 21058 | 119 | changed |
| .tokencap/constitution/constitution.md | 20002 | 119 | changed |
| .tokencap/constitution/constitution.yaml | 20638 | 119 | changed |
| .tokencap/graph/summary.md | 14727 | 119 | changed |
| .tokencap/constitution/constitution-history/constitution-2026-10-10.json | 26459 | 118 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2012 | 70 | project-metadata |
| package.json | 1261 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1638 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| scripts/test-alt-text.ts | 5766 | 18 | test |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| .vercel/project.json | 120 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |
| public/45243ed2d3724744a0417a0c31bd4f04.txt | 33 | 0 | context |

## Changed Files

-  M .tokencap/agent/START_HERE.md
-  M .tokencap/agent/agent-pack.md
-  M .tokencap/agent/agent.json
-  M .tokencap/agent/allowed-context.json
-  M .tokencap/agent/architecture.md
-  M .tokencap/agent/context-manifest.json
-  M .tokencap/agent/model-instructions.md
-  M .tokencap/agent/review-rules.md
-  M .tokencap/agent/risk-map.md
-  M .tokencap/agent/rules.md
-  M .tokencap/agent/skills.md
-  M .tokencap/agent/tech-stack.md
-  M .tokencap/brain/brain-index.json
-  M .tokencap/brain/knowledge.json
-  M .tokencap/constitution/constitution-graph.html
-  M .tokencap/constitution/constitution.json
-  M .tokencap/constitution/constitution.md
-  M .tokencap/constitution/constitution.yaml
-  M .tokencap/debug/notes.md
-  M .tokencap/graph/summary.md
-  M .tokencap/memory/current.md
-  M .tokencap/memory/dev-notes.md
-  M .tokencap/savings.json
-  M .tokencap/snapshot.md
-  M .tokencap/stats.json
-  M app/(public)/page.tsx
-  M app/layout.tsx
-  M components/explore-app.tsx
-  M components/footer.tsx
- ?? .cursor/
- ?? .tokencap/constitution/constitution-history/constitution-2026-10-10.json

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1173–1178
- }
-@@ -100,9 +100,9 @@ export default async function CelebrityDirectoryPage() {
-   return (
-     <>
-       <JsonLd data={jsonLd} />
--      <ExploreApp 
// … lines 1215–1220
+ 
+-async function run() {
+-  console.log('--- Starting Mobile Pinch-to-Zoom Test ---')
++> Generated by TokenCap v0.8 - 2026-10-10T16:02:39.609Z
++> When reviewing changes in any of these groups, review ALL listed files together.
+ 
// … lines 1257–1262
+-### app/(public)/celebrity/loading.tsx
++async function run() {
++  console.log('=== Starting Alt Text SEO Ranking Test ===')
+ 
+-| Field | Value |
+-| --- | --- |
// … lines 1816–1821
-
-export default async function RootLayout({
-  children,
-}: Readonly<{
-  children: React.ReactNode
-}>) {
// … lines 3263–3268
 
-async function run() {
-  console.log('--- Starting Mobile Pinch-to-Zoom Test ---')
+> Generated by TokenCap v0.8 - 2026-10-10T16:04:57.307Z
+> When reviewing changes in any of these groups, review ALL listed files together.
 
// … lines 3717–3722
 
-function positionsOf(output, recs) {
-  const wanted = new Set(recs.map((r) => r.id))
-  return output.map((img, i) => (wanted.has(img.id) ? i : -1)).filter((i) => i >= 0)
-}
+---
// … lines 4649–4654
-    const second = new URLSearchParams('limit=20&category=curvy&page=1')
-    const toFilters = (params: URLSearchParams) => ({
-      page: params.get('page'),
-      category: params.get('category'),
-      limit: params.get('limit'),
-    })
// … lines 5294–5299
-    // Step 3: Close viewer
-    function closeViewer() {
-      viewerIndex = null
-      viewerImageId = null
-      viewerImages = []
-    }
// … lines 6749–6754
-
-export async function verifyAdminUser(): Promise<boolean> {
-  const supabase = await createClient()
-  const { data: { user }, error } = await supabase.auth.getUser()
-
-  if (error || !user) {
// … lines 10795–10800
+  },
+  async rewrites() {
+    return [
       {
-        "generatedAt": "2026-10-03T14:34:07.315Z",
-        "profile": "balanced",
// … lines 11424–11429
 
-export default function CreatorDetailLoading() {
-  return (
-    <AppShellSkeleton>
-      <ModelHeaderSkeleton />
-      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
// … lines 11630–11635
 
-export default function HomeLoading() {
-  return (
-    <AppShellSkeleton>
-      <main className="px-4 pb-16 pt-4 md:px-6 md:pt-6">
-        <ImageGridSkeleton count={16} />
// … lines 11994–11999
+++ b/components/explore-app.tsx
@@ -1141,12 +1141,9 @@ export function ExploreApp({
                     </div>
                   ) : !headerContent ? (
                     <div>
-                      <h1 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
// … lines 12022–12027
               <span className="font-semibold text-foreground block mb-1">Content Notice</span>
@@ -214,7 +214,7 @@ export function Footer() {
         {/* Bottom Bar */}
         <div className="mt-8 border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
           <div className="flex flex-wrap items-center gap-3">
-            <p>© {new Date().getFullYear()} HotPicsHub. Free Porn Pics &amp; Sex Photos. All rights reserved.</p>

_Not shown (ask if needed): CelebrityDirectoryPage, run, CelebrityLoading, RootLayout, positionsOf, toFilters, closeViewer, verifyAdminUser, rewrites, main, ModelsPage, Footer, Page, setTimeout, redirects … and 28 more._
```

## TODO / FIXME / HACK Notes

- .tokencap/memory/current.md:29 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/cur
- .tokencap/memory/current.md:30 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/cur
- .tokencap/memory/current.md:31 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/cur
- .tokencap/memory/current.md:32 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/cur
- .tokencap/memory/current.md:33 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/cur
- .tokencap/memory/current.md:34 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/cur
- .tokencap/memory/current.md:35 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/cur
- .tokencap/memory/current.md:36 - .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/cur
- .tokencap/memory/current.md:37 - .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/cur
- .tokencap/memory/current.md:38 - .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/cur
- .tokencap/memory/current.md:39 - .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/cur
- .tokencap/memory/current.md:40 - .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:27 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:28 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:29 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:30 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:31 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:32 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:33 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:34 - .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:35 - .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:36 - .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:37 - .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:38 - .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/cur

## Selected File Context

### .tokencap/agent/START_HERE.md

| Field | Value |
| --- | --- |
| Bytes | 1242 |
| Score | 225 |
| Why | changed, project-metadata, high-signal-doc |
| Status | Full content |


```markdown
# START HERE - my-project

> Generated by TokenCap - 2026-10-10T16:05:33.936Z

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

### .tokencap/agent/architecture.md

| Field | Value |
| --- | --- |
| Bytes | 1062 |
| Score | 155 |
| Why | changed, high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-10-10T16:05:33.929Z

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
| **API** | 21 | [HIGH] HIGH | `route.ts` |
| **Database** | 11 | [LOW] LOW | `schema-invariants.yaml` |
| **Test (env)** | 11 | [HIGH] HIGH | `env.ts` |
| **Cache (logger)** | 10 | [HIGH] HIGH | `logger.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
| **Testing** | 8 | [LOW] LOW | `test-alt-text.ts` |
| **Authentication** | 7 | [HIGH] HIGH | `page.tsx` |
```

### .tokencap/agent/agent-pack.md

| Field | Value |
| --- | --- |
| Bytes | 6766 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Pack - my-project

> This file was auto-generated by **TokenCap v0.8**.
> Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
> to give the AI agent full project intelligence before it touches any code.

**Generated:** 2026-10-10T16:05:33.934Z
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

Shared dependency chain (21 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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
| Bytes | 11259 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "0.8",
  "projectName": "my-project",
  "generatedAt": "2026-10-10T16:05:33.934Z",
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
        "size": 21,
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
        "risk": "LOW",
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
      "cluster": "Unclassified: .tokencap/constitution",
      "level": "MEDIUM",
      "files": [
        ".tokencap/constitution/api-contracts.yaml",
        ".tokencap/constitution/constitution.yaml"
      ],
      "reason": "Unclassified: .tokencap/constitution contains 2 modules with elevated risk."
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
      "reason": "Shared dependency chain (21 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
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
| Bytes | 2643 |
| Score | 120 |
| Why | changed |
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
    "app/feed.xml/route*",
    "app/sitemap-images.xml/route*"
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
| Bytes | 6848 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "1.0.0",
  "generatedAt": "2026-10-10T16:05:33.937Z",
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
      "app/feed.xml/route*",
      "app/sitemap-images.xml/route*"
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

### .tokencap/agent/model-instructions.md

| Field | Value |
| --- | --- |
| Bytes | 2471 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Model Instructions - my-project

> Generated by TokenCap v1.0.0 - 2026-10-10T16:05:33.936Z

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
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Review Rules - my-project

> Generated by TokenCap v0.8 - 2026-10-10T16:05:33.931Z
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

**Reason:** Shared dependency chain (21 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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
| Bytes | 2466 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Risk Map - my-project

> Generated by TokenCap v0.8 - 2026-10-10T16:05:33.931Z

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

### [MEDIUM] Unclassified: .tokencap/constitution

**Risk Level:** MEDIUM

**Why:** Unclassified: .tokencap/constitution contains 2 modules with elevated risk.

**Key Files:**

- `.tokencap/constitution/api-contracts.yaml`
- `.tokencap/constitution/constitution.yaml`
```

### .tokencap/agent/rules.md

| Field | Value |
| --- | --- |
| Bytes | 2128 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Project Rules - my-project

> Generated by TokenCap v0.8 - 2026-10-10T16:05:33.930Z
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
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Skills - my-project

> Generated by TokenCap v0.8 - 2026-10-10T16:05:33.933Z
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
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Tech Stack - my-project

> Generated by TokenCap v0.8 - 2026-10-10T16:05:33.928Z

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
| Bytes | 7816 |
| Score | 120 |
| Why | changed |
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
    "app/feed.xml/route.ts",
    "app/sitemap-images.xml/route.ts"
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
  "config": [
    "lib/constants/admin-templates.ts",
    "next-env.d.ts",
    "next.config.mjs",
    "postcss.config.mjs"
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

### .tokencap/debug/notes.md

| Field | Value |
| --- | --- |
| Bytes | 499 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Debug Notes

<!-- Managed by TokenCap. Generated 2026-10-10T16:05:36.473Z. -->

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
| Bytes | 6951 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Memory

Generated: October 10, 2026 at 09:35 PM

**Branch:** `main`

## Current Task

Working on `main` with 31 uncommitted files:
- .tokencap/agent/START_HERE.md
- .tokencap/agent/agent-pack.md
- .tokencap/agent/agent.json
- .tokencap/agent/allowed-context.json
- .tokencap/agent/architecture.md
- .tokencap/agent/context-manifest.json
- .tokencap/agent/model-instructions.md
- .tokencap/agent/review-rules.md
- .tokencap/agent/risk-map.md
- .tokencap/agent/rules.md
- .tokencap/agent/skills.md
- .tokencap/agent/tech-stack.md

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Constraints

- No additional constraints inferred.

## Decisions Made

- No decisions inferred from the current repository state.

## Recent Changed Files

- .tokencap/agent/START_HERE.md
- .tokencap/agent/agent-pack.md
- .tokencap/agent/agent.json
- .tokencap/agent/allowed-context.json
- .tokencap/agent/architecture.md
- .tokencap/agent/context-manifest.json
- .tokencap/agent/model-instructions.md
- .tokencap/agent/review-rules.md
- .tokencap/agent/risk-map.md
- .tokencap/agent/rules.md
- .tokencap/agent/skills.md
- .tokencap/agent/tech-stack.md
- .tokencap/brain/brain-index.json
- .tokencap/brain/knowledge.json
- .tokencap/constitution/constitution-graph.html
- .tokencap/constitution/constitution.json
- .tokencap/constitution/constitution.md
- .tokencap/constitution/constitution.yaml
- .tokencap/debug/notes.md
- .tokencap/graph/summary.md
- .tokencap/memory/current.md
- .tokencap/memory/dev-notes.md
- .tokencap/savings.json
- .tokencap/snapshot.md
- .tokencap/stats.json
- app/(public)/page.tsx
- app/layout.tsx
- components/explore-app.tsx
- components/footer.tsx
- .cursor/
- .tokencap/constitution/constitution-history/constitution-2026-10-10.json

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/memory/dev-notes.md

| Field | Value |
| --- | --- |
| Bytes | 6998 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Notes

<!-- Managed by TokenCap. Generated 2026-10-10T16:05:36.473Z. -->

## Current Task

Working on `main` with 31 uncommitted files:
- .tokencap/agent/START_HERE.md
- .tokencap/agent/agent-pack.md
- .tokencap/agent/agent.json
- .tokencap/agent/allowed-context.json
- .tokencap/agent/architecture.md
- .tokencap/agent/context-manifest.json
- .tokencap/agent/model-instructions.md
- .tokencap/agent/review-rules.md
- .tokencap/agent/risk-map.md
- .tokencap/agent/rules.md
- .tokencap/agent/skills.md
- .tokencap/agent/tech-stack.md

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Recent Commits

- 702d325 feat: add public celebrity profile and gallery page components
- f8d237f feat: add layout, ExploreApp component, and public page for image gallery platform
- 2d4d1e0 feat: add tag pages, dynamic sitemaps, and photo view route
- 1255056 feat: add root layout component with metadata, providers, and analytics
- 405fb40 feat: add age verification gate, SEO utilities, and celebrity gallery pages
- fe77fbf feat: add image sitemap route and photo detail page
- e333832 feat: add public routes for celebrities, pornstars, photos, and core application layout components
- 035b147 feat: add public pages, celebrity/creator components, and image sitemap route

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
| Bytes | 6613 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "baseline": {
    "tokens": 406152,
    "dollars": 1.01538
  },
  "actual": {
    "tokens": 49481,
    "dollars": 0.123703
  },
  "savings": {
    "tokens": 356671,
    "dollars": 0.8916769999999999,
    "percent": 87.8
  },
  "generatedAt": "2026-10-10T16:05:33.030Z",
  "profile": "balanced",
  "stats": {
    "version": 2,
    "runCount": 15,
    "totalTokensSaved": 5004458,
    "lastBuildSavings": 356671,
    "lastBuildAt": "2026-10-10T16:05:33.030Z",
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
      2000000,
      2200000,
      2400000,
      2600000,
      2800000,
      3000000,
      3200000,
      3400000,
      3600000,
      3800000,
      4000000,
      4200000,
      4400000,
      4600000,
      4800000,
      5000000
    ],
    "newMilestones": [
      4800000,
      5000000
    ],
    "notice": "TokenCap has saved 5,004,458 context tokens across 15 builds.",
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
      },
      {
        "generatedAt": "2026-10-08T18:55:31.889Z",
        "profile": "balanced",
        "baselineTokens": 387012,
        "snapshotTokens": 66005,
        "savedTokens": 321007,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-10T14:44:03.505Z",
        "profile": "balanced",
        "baselineTokens": 396814,
        "snapshotTokens": 44592,
        "savedTokens": 352222,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-10T14:45:23.988Z",
        "profile": "balanced",
        "baselineTokens": 403288,
        "snapshotTokens": 48860,
        "savedTokens": 354428,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-10T14:56:46.395Z",
        "profile": "balanced",
        "baselineTokens": 404316,
        "snapshotTokens": 49296,
        "savedTokens": 355020,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-10T16:01:56.223Z",
        "profile": "balanced",
        "baselineTokens": 404766,
        "snapshotTokens": 49404,
        "savedTokens": 355362,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-10T16:02:38.714Z",
        "profile": "balanced",
        "baselineTokens": 405237,
        "snapshotTokens": 49364,
        "savedTokens": 355873,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-10T16:04:56.528Z",
        "profile": "balanced",
        "baselineTokens": 405689,
        "snapshotTokens": 49525,
        "savedTokens": 356164,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-10T16:05:33.030Z",
        "profile": "balanced",
        "baselineTokens": 406152,
        "snapshotTokens": 49481,
        "savedTokens": 356671,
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
| Bytes | 5943 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": 2,
  "runCount": 15,
  "totalTokensSaved": 5004458,
  "lastBuildSavings": 356671,
  "lastBuildAt": "2026-10-10T16:05:33.030Z",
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
    2000000,
    2200000,
    2400000,
    2600000,
    2800000,
    3000000,
    3200000,
    3400000,
    3600000,
    3800000,
    4000000,
    4200000,
    4400000,
    4600000,
    4800000,
    5000000
  ],
  "newMilestones": [
    4800000,
    5000000
  ],
  "notice": "TokenCap has saved 5,004,458 context tokens across 15 builds.",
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
    },
    {
      "generatedAt": "2026-10-08T18:55:31.889Z",
      "profile": "balanced",
      "baselineTokens": 387012,
      "snapshotTokens": 66005,
      "savedTokens": 321007,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-10T14:44:03.505Z",
      "profile": "balanced",
      "baselineTokens": 396814,
      "snapshotTokens": 44592,
      "savedTokens": 352222,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-10T14:45:23.988Z",
      "profile": "balanced",
      "baselineTokens": 403288,
      "snapshotTokens": 48860,
      "savedTokens": 354428,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-10T14:56:46.395Z",
      "profile": "balanced",
      "baselineTokens": 404316,
      "snapshotTokens": 49296,
      "savedTokens": 355020,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-10T16:01:56.223Z",
      "profile": "balanced",
      "baselineTokens": 404766,
      "snapshotTokens": 49404,
      "savedTokens": 355362,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-10T16:02:38.714Z",
      "profile": "balanced",
      "baselineTokens": 405237,
      "snapshotTokens": 49364,
      "savedTokens": 355873,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-10T16:04:56.528Z",
      "profile": "balanced",
      "baselineTokens": 405689,
      "snapshotTokens": 49525,
      "savedTokens": 356164,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-10T16:05:33.030Z",
      "profile": "balanced",
      "baselineTokens": 406152,
      "snapshotTokens": 49481,
      "savedTokens": 356671,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    }
  ]
}
```

### app/(public)/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 7006 |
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
    absolute: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
  },
  description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD sexy photos, celebrity pics, and nude model galleries. Explore 1,000 of high-resolution photos of your favorite models, actresses, pornstars, and celebrities updated daily.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/',
  },
  keywords: [
    'HotPicsHub',
    'Hot Pics Hub',
    'hot pics hub',
    'hotpicshub',
    'free hd adult photos',
    'celebrity pics',
    'porn pics',
    'free porn pictures',
    'nude models',
    'celebrity hot photo',
    'hot pics hd',
  ],
  openGraph: {
    title: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
    description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD adult photos, celebrity pics, and nude model galleries. Explore exclusive high-resolution photos of your favorite models, pornstars, and celebrities updated daily.',
    url: 'https://www.hotpicshub.online/',
    siteName: 'HotPicsHub',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
    description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD adult photos, celebrity pics, and nude model galleries. Explore 1000 of high-resolution photos of your favorite models, pornstars, and celebrities updated daily.',
    images: ['/og-image.png'],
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
        legalName: 'HotPicsHub (Hot Pics Hub)',
        alternateName: ['Hot Pics Hub', 'hotpicshub', 'hotpicshub.online', 'HotPicsHub Online'],
        url: 'https://www.hotpicshub.online/',
        logo: 'https://www.hotpicshub.online/icon.png',
        sameAs: [
          'https://x.com/Aditya475737905',
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': 'https://www.hotpicshub.online/#gallery',
        name: 'HotPicsHub Free HD Adult Photo Gallery',
        url: 'https://www.hotpicshub.online/',
        description: 'Curated high definition gallery of models and themes on HotPicsHub',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.hotpicshub.online/',
        },
        image: formattedImages.slice(0, 30).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${img.model_name ? img.model_name + ' ' : ''}${img.category} hot photo`,
          contentUrl: img.src,
          caption: `${img.title || (img.model_name ? img.model_name + ' Hot Photo' : 'HD Photo')} on HotPicsHub`,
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
              About HotPicsHub (Hot Pics Hub): Free HD Adult Photos &amp; Celebrity Pics
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
              Welcome to <strong>HotPicsHub</strong> (also known as <strong>Hot Pics Hub</strong>) &mdash; your premier destination for the finest collection of free HD adult photos, celebrity pics, and nude model galleries updated daily. Explore exclusive high-resolution photos of your favorite models, pornstars, and celebrities across 1000s of handpicked photo sets. Whether you are looking for stunning celebrity glamour photoshoots or categorized adult galleries, HotPicsHub provides fast, high-quality, and completely free access across mobile and desktop.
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
| Bytes | 5795 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Michroma } from 'next/font/google'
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
    default: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
    template: '%s | HotPicsHub',
  },
  description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD adult photos, celebrity pics, and nude model galleries. Explore exclusive high-resolution photos of your favorite models, pornstars, and celebrities updated daily.',
  keywords: ['HotPicsHub', 'Hot Pics Hub', 'hot pics hub', 'hotpicshub', 'free hd adult photos', 'celebrity pics', 'porn pics', 'sex photos', 'free porn pictures', 'nude models', 'pornstars', 'celebrity hot photo', 'hot pics hd'],
  generator: 'v0.app',
  other: {
    bingbot: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.hotpicshub.online',
    siteName: 'HotPicsHub',
    title: 'Free Hot and Sexy Pics of Pornstar & Celebrity Photo Galleries | HotPicsHub',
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
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'Free Hot and Sexy Pics of Pornstar & Celebrity Photo Galleries | HotPicsHub',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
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
          {children}
          <FeedbackPanel />
          {process.env.NODE_ENV === 'production' && <Analytics />}
          <SpeedInsights />
        </QueryProvider>
      </body>
    </html>
  )
}
```

### components/footer.tsx

| Field | Value |
| --- | --- |
| Bytes | 10386 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'

export function Footer() {
  const categories = [
    { name: 'Asian Porn Pics', slug: 'asian' },
    { name: 'JAV Sex Photos', slug: 'jav' },
    { name: 'Top Pornstars', slug: 'pornstars' },
    { name: 'Anime & Hentai', slug: 'anime' },
    { name: 'E-Girl Nude Galleries', slug: 'e-girl' },
    { name: 'Desi Sex Photos', slug: 'desi-' },
    { name: 'Hollywood Babes', slug: 'hollywood' },
    { name: 'Hot Bollywood Pics', slug: 'bollywood' },
  ]

  const models = [
    { name: 'Eva Elfie Photos', slug: 'eva-elfie' },
    { name: 'Lana Rhoades Photos', slug: 'lana-rhoades' },
    { name: 'Alyx Star Sex Photos', slug: 'alyx-star' },
    { name: 'Blake Blossom XXX', slug: 'blake-blossom' },
    { name: 'Sweetie Fox Nudes', slug: 'sweetie-fox' },
    { name: 'Mia Melano Galleries', slug: 'mia-melano' },
    { name: 'Leah Gotti Hot Pics', slug: 'leah-gotti' },
    { name: 'Rae Lil Black Naked', slug: 'rae-lil-black' },
    { name: 'Savannah Bond Photos', slug: 'savannah-bond' },
    { name: 'Scarlett Jones Nudes', slug: 'scarlett-jones' },

    { name: 'Jewelz Blu XXX', slug: 'jewelz-blu' },
    { name: 'Leana Lovings Pics', slug: 'leana-lovings' },
    { name: 'Gigi Allens Galleries', slug: 'gigi-allens' },
    { name: 'Comatozze Hot Photos', slug: 'comatozze' },
  ]

  const popularTags = [
    { name: 'Sexy', slug: 'sexy' },
    { name: 'Big Boobs', slug: 'big-boobs' },
    { name: 'Anime', slug: 'anime' },
    { name: 'Brunette', slug: 'brunette' },
    { name: 'Blonde', slug: 'blonde' },
    { name: 'Hot', slug: 'hot' },
    { name: 'Busty', slug: 'busty' },
    { name: 'Asian', slug: 'asian' },
    { name: 'Porn Star', slug: 'porn-star' },
    { name: 'Cosplay', slug: 'cosplay' },
    { name: 'Lingerie', slug: 'lingerie' },
    { name: 'Petite', slug: 'petite' },
  ]

  return (
    <footer className="mt-16 border-t border-border/60 bg-muted/20 text-foreground" aria-label="Site footer">
      <div className="mx-auto max-w-[1500px] px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: About & Compliance */}
          <div className="flex flex-col gap-3">
            <div
              className="text-lg font-bold tracking-tight uppercase"
              style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            >
              Hot Pics Hub
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Hot Pics Hub (HotPicsHub) is your premiere destination for free Hot & sexy HD photos, celebrity pics, and nude model galleries. Explore 10,000 of high-resolution photos of your favorite models, pornstars, celebrities, and actresses updated daily.
            </p>
            <div className="mt-2 rounded-lg border border-border/60 bg-background/60 p-3 text-[11px] text-muted-foreground leading-normal">
              <span className="font-semibold text-foreground block mb-1">Content Notice</span>
              This website contains mature glamour and photoshoot material intended for consenting adults (or legal age in your jurisdiction).
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Popular Categories
            </h3>
            <ul className="flex flex-col gap-2 text-xs">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/categories/${c.slug}`}
                    className="text-muted-foreground hover:text-foreground transition-colors hover:underline"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/categories"
                  className="font-semibold text-foreground/90 hover:text-foreground transition-colors"
                >
                  View All Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Models */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Top Pornstars
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2 text-xs">
              {models.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/models/${m.slug}`}
                    className="text-muted-foreground hover:text-foreground transition-colors hover:underline truncate block"
                  >
                    {m.name}
                  </Link>
                </li>
              ))}
              <li className="col-span-full pt-1">
                <Link
                  href="/pornstar"
                  className="font-semibold text-foreground/90 hover:text-foreground transition-colors"
                >
                  View All Pornstars Directory →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links & Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Directory & Legal
            </h3>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Home Feed
                </Link>
              </li>
              <li>
                <a
                  href={process.env.NEXT_PUBLIC_VIDEO_SITE_URL || 'https://videos.hotpicshub.online'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-red-400 hover:text-red-300 transition-colors"
                >
                  <span>HotPicsHub HD Videos</span>
                  <span className="rounded bg-red-600/30 border border-red-500/40 px-1 py-[1px] text-[9px] font-bold text-red-300">
                    NEW
                  </span>
                </a>
              </li>
              <li>
                <Link href="/categories" className="text-muted-foreground hover:text-foreground transition-colors">
                  Categories Directory
                </Link>
              </li>
              <li>
                <Link href="/pornstar" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pornstars Directory
                </Link>
              </li>
              <li>
                <Link href="/tags" className="text-muted-foreground hover:text-foreground transition-colors">
                  Tags & Themes Directory
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Image Sitemap (XML)
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/Aditya475737905"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <svg className="size-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span>Follow on X (@Aditya475737905)</span>
                </a>
              </li>
            </ul>
            <div className="mt-5 text-[11px] text-muted-foreground/80 leading-relaxed border-t border-border/40 pt-3">
              <p>All records required by 18 U.S.C. 2257 are maintained by respective content keepers. All models were at least 18 years old at the time of creation.</p>
            </div>
          </div>
        </div>

        {/* Popular Tags Row */}
        <div className="mt-8 border-t border-border/40 pt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Trending Tags:</span>
            {popularTags.map((tag) => (
              <Link
                key={tag.slug}
                href={`/tags/${tag.slug}`}
                className="rounded-full border border-border/50 bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground transition hover:border-foreground/30 hover:text-foreground hover:bg-muted/40"
              >
                #{tag.name}
              </Link>
            ))}
            <Link
              href="/tags"
              className="text-xs font-semibold text-foreground/80 hover:text-foreground transition-colors ml-1"
            >
              All Tags →
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-3">
            <p>© {new Date().getFullYear()} HotPicsHub. Free HD Adult Photos &amp; Actresses Pics. All rights reserved.</p>
            <a
              href="https://x.com/Aditya475737905"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              title="Official X Profile"
            >
              <svg className="size-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span>@Aditya475737905</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

### .tokencap/brain/knowledge.json

| Field | Value |
| --- | --- |
| Bytes | 21058 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```json
{
  "version": "0.9",
  "generatedAt": "2026-10-10T16:05:36.667Z",
  "techStack": {
    "languages": [
      "TypeScript"
    ],
    "frameworks": [
      "Next.js",
      "React"
    ],
    "databases": [],
/* ↑ block repeated 3× (3 lines folded to 1) */
    "testing": [
      "Playwright"
    ],
/* ↑ block repeated 3× (9 lines folded to 3) */
    "payments": [],
    "other": [
      "@base-ui/react",
      "@supabase/ssr",
/* ↑ block repeated 3× (6 lines folded to 2) */
      "@vercel/speed-insights",
      "class-variance-authority"
    ],
    "packageManager": "npm",
    "summary": "TypeScript  Next.js  React"
  },
  "clusters": [
    {
      "name": "Other",
      "files": [
        ".github/workflows/sync-pornhub-ranks.yml",
        ".tokencap/constitution/api-contracts.yaml",
        ".tokencap/constitution/constitution.yaml",
        "app/(public)/categories/[slug]/loading.tsx",
/* ↑ block repeated 6× (24 lines folded to 4) */
        "scripts/indexnow-submit.mjs"
      ],
      "risk": "HIGH",
      "centralFile": ".github/workflows/sync-pornhub-ranks.yml",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Frontend",
      "files": [
        "app/(public)/categories/[slug]/page.tsx",
        "app/(public)/categories/page.tsx",
        "app/(public)/celebrities/page.tsx",
        "app/(public)/celebrity/[slug]/page.tsx",
/* ↑ block repeated 17× (68 lines folded to 4) */
        "components/ui/cld-image.tsx",
        "components/user-icon.tsx"
      ],
      "risk": "HIGH",
      "centralFile": "app/(public)/categories/[slug]/page.tsx",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Authentication",
      "files": [
        "app/(public)/login/page.tsx",
        "app/api/auth/login/route.ts",
/* ↑ block repeated 3× (6 lines folded to 2) */
        "lib/auth-admin.ts"
      ],
      "risk": "HIGH",
      "centralFile": "app/(public)/login/page.tsx",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "API",
      "files": [
        "app/api/admin/celebrities/[id]/route.ts",
        "app/api/admin/celebrities/route.ts",
        "app/api/admin/creators/[id]/route.ts",
        "app/api/admin/creators/route.ts",
/* ↑ block repeated 5× (20 lines folded to 4) */
        "app/sitemap-images.xml/route.ts"
      ],
      "risk": "HIGH",
      "centralFile": "app/api/admin/celebrities/[id]/route.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Cache (logger)",
      "files": [
        "lib/cache/counters.ts",
        "lib/cache/keys.ts",
        "lib/cache/logger.ts",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "lib/cache/invalidate.ts"
      ],
      "risk": "HIGH",
      "centralFile": "lib/cache/logger.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Queries (keys)",
      "files": [
        "lib/queries/categories.ts",
        "lib/queries/keys.ts",
/* ↑ block repeated 3× (6 lines folded to 2) */
        "lib/queries/models.ts",
        "lib/queries/recommendations.ts"
      ],
      "risk": "HIGH",
      "centralFile": "lib/queries/keys.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Test (env)",
      "files": [
        "test/admin-invalidation-wiring.test.ts",
        "test/env.ts",
        "test/cache-invalidation.test.ts",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "test/redis-failure-observability.test.ts",
        "test/search-ranking.test.ts"
      ],
      "risk": "HIGH",
      "centralFile": "test/env.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Database",
      "files": [
        ".tokencap/constitution/schema-invariants.yaml",
        "components/add-model-modal.tsx",
        "components/model-card.tsx",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "lib/actions/model-actions.ts",
        "scripts/test-tools/recommendation-sql-test.mjs"
      ],
      "risk": "LOW",
      "centralFile": ".tokencap/constitution/schema-invariants.yaml",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Utilities",
      "files": [
        "lib/actions/image-actions.ts",
        "lib/actions/taxonomy-actions.ts",
        "lib/admin-guard.ts",
        "lib/cloudinary.ts",
/* ↑ block repeated 6× (24 lines folded to 4) */
        "lib/utils.ts",
        "lib/utils/parse-profile-description.ts"
      ],
      "risk": "LOW",
      "centralFile": "lib/actions/image-actions.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Config",
      "files": [
        "lib/constants/admin-templates.ts",
/* ↑ block repeated 3× (3 lines folded to 1) */
        "postcss.config.mjs"
      ],
      "risk": "LOW",
      "centralFile": "lib/constants/admin-templates.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Recommendation (guest-profile)",
      "files": [
        "lib/recommendation/guest-profile.ts",
        "test/guest-viewer-modal.test.ts"
      ],
      "risk": "LOW",
      "centralFile": "lib/recommendation/guest-profile.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Services (pornhub-rank-sync)",
      "files": [
        "lib/services/pornhub-rank-sync.ts",
        "scripts/sync-pornhub-ranks.ts"
      ],
      "risk": "LOW",
      "centralFile": "lib/services/pornhub-rank-sync.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Services",
      "files": [
        "scripts/generate-favicons.mjs"
      ],
      "risk": "LOW",
      "centralFile": "scripts/generate-favicons.mjs",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Testing",
      "files": [
        "scripts/test-alt-text.ts",
        "scripts/test-pinch-zoom.ts",
/* ↑ block repeated 3× (6 lines folded to 2) */
        "scripts/test-tools/search-logic-test.mjs",
        "scripts/test-tools/verify-fix.cjs"
      ],
      "risk": "LOW",
      "centralFile": "scripts/test-alt-text.ts",
      "dependsOn": [],
      "usedBy": []
    }
  ],
  "criticalFiles": [
    "test/env.ts",
    "lib/queries/keys.ts",
    "lib/cache/logger.ts",
    "lib/cache/keys.ts",
/* ↑ block repeated 3× (12 lines folded to 4) */
    "app/admin/models/page.tsx",
    "app/api/admin/celebrities/[id]/route.ts",
    "app/api/admin/celebrities/route.ts"
  ],
  "architecture": {
    "style": "Modular",
    "layers": [
      "Modular"
    ],
    "criticalChains": []
  },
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
/* ↑ block repeated 3× (6 lines folded to 2) */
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
      "cluster": "Unclassified: .tokencap/constitution",
      "level": "MEDIUM",
      "files": [
        ".tokencap/constitution/api-contracts.yaml",
        ".tokencap/constitution/constitution.yaml"
      ],
      "reason": "Unclassified: .tokencap/constitution contains 2 modules with elevated risk."
    }
  ],
  "reviewGroups": [
    {
      "name": "Frontend Review Group",
      "files": [
        "app/(public)/categories/[slug]/page.tsx",
        "app/(public)/categories/page.tsx",
        "app/(public)/celebrities/page.tsx",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "app/(public)/models/[slug]/page.tsx"
      ],
      "reason": "Shared dependency chain (70 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Authentication Review Group",
      "files": [
        "app/(public)/login/page.tsx",
        "app/api/auth/login/route.ts",
/* ↑ block repeated 3× (6 lines folded to 2) */
        "lib/auth-admin.ts"
      ],
      "reason": "Shared dependency chain (7 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Unclassified: app/(public)/models/[slug] Review Group",
      "files": [
        "app/(public)/models/[slug]/loading.tsx"
      ],
      "reason": "Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Unclassified: app/(public)/models Review Group",
      "files": [
        "app/(public)/models/loading.tsx"
      ],
      "reason": "Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "API Review Group",
      "files": [
        "app/api/admin/celebrities/[id]/route.ts",
        "app/api/admin/celebrities/route.ts",
        "app/api/admin/creators/[id]/route.ts",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "app/api/cron/sync-pornhub-ranks/route.ts"
      ],
      "reason": "Shared dependency chain (21 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Cache (logger) Review Group",
      "files": [
        "lib/cache/logger.ts",
        "lib/cache/keys.ts",
        "lib/cache/redis.ts",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "lib/cache/invalidate.ts"
      ],
      "reason": "Shared dependency chain (10 files). Central file: logger.ts with 6 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Queries (keys) Review Group",
      "files": [
        "lib/queries/keys.ts",
        "lib/queries/categories.ts",
/* ↑ block repeated 3× (6 lines folded to 2) */
        "lib/queries/recommendations.ts",
        "lib/queries/index.ts"
      ],
      "reason": "Shared dependency chain (8 files). Central file: keys.ts with 7 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Test (env) Review Group",
      "files": [
        "test/env.ts",
        "test/fake-redis.ts",
        "test/admin-invalidation-wiring.test.ts",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "test/redis-failure-observability.test.ts"
      ],
      "reason": "Shared dependency chain (11 files). Central file: env.ts with 9 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    }
  ],
  "recentChanges": {
    "branch": "main",
    "filesChanged": 31,
    "riskLevel": "CRITICAL",
    "featuresAdded": [
      "Authentication System: Constitution 2026 10 10",
      "Application Logic: .Cursor"
    ],
    "featuresModified": [
      "Authentication System",
      "Authentication System: Brain",
      "Authentication System",
/* ↑ block repeated 3× (9 lines folded to 3) */
      "Frontend Layer: Components"
    ]
  },
  "rules": [
    "Business logic belongs in services",
    "Data models are defined in models/ — do not write SQL/ORM queries elsewhere",
    "Custom React hooks live in hooks/ — prefix with 'use'",
/* ↑ block repeated 3× (9 lines folded to 3) */
    "E2E tests use Playwright — live in e2e/ or playwright/ directory",
    "Use TypeScript strictly — avoid `any` types",
    "Write tests for all service-layer functions"
  ]
}
```

### .tokencap/constitution/constitution.md

| Field | Value |
| --- | --- |
| Bytes | 20002 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```markdown
// … lines 1–29
# Repository Constitution — my-project

> Generated by TokenCap Constitution Engine v1.2 — 2026-10-10
> ⬡ Every AI coding agent reads this before editing.

---

## Constitution Score

| Category | Score |
|---|---|
| **Overall** | **96 / 100** |
| Architecture | 100 |
| API Stability | 100 |
| Schema Integrity | 100 |
| Security | 85 |
| Compliance | 100 |

---

## Rules (37 total)

### Schema (3)

#### 🔒 CONST-SCHEMA-002

**public(image_id, tag_id) primary key must not change type or be removed.**

| Field | Value |
// … lines 117–145
#### 🟠 CONST-SEC-002

**Rate limiting must not be removed from public endpoints.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | Security |
| Source | heuristic |
| Confidence | ████████░░ 82% |
| Manual | No |

**Why:** Rate limiting prevents brute-force attacks and denial-of-service.

**What breaks:** Brute-force login attacks. API abuse. Service degradation under load.

**Derived from:** `app/api/auth/login/route.ts`, `app/api/auth/register/route.ts`, `app/api/feedback/route.ts`, `lib/cache/index.ts`

### Compliance (2)

#### 🔴 CONST-COMP-001

**Payment processing (PCI-DSS) — all Stripe/payment code requires compliance review.**

| Field | Value |
|---|---|
| Severity | `CRITICAL` |
| Category | Compliance |
| Source | heuristic |
// … lines 233–261
**Derived from:** `app/api/admin/celebrities/route.ts`

#### 🟠 CONST-API-002

**/api/admin/celebrities/[id] public response structure must remain backward compatible.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | API |
| Source | nextjs |
| Confidence | ███████░░░ 72% |
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

**Derived from:** `app/api/admin/celebrities/[id]/route.ts`

#### 🟠 CONST-API-003

**/api/admin/creators public response structure must remain backward compatible.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | API |
| Source | nextjs |
// … lines 349–377
| Severity | `HIGH` |
| Category | API |
| Source | nextjs |
| Confidence | ███████░░░ 72% |
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

**Derived from:** `app/api/admin/models/[id]/route.ts`

#### 🟠 CONST-API-009

**/api/admin/upload public response structure must remain backward compatible.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | API |
| Source | nextjs |
| Confidence | ███████░░░ 72% |
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

**Derived from:** `app/api/admin/upload/route.ts`
// … lines 465–493
**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

**Derived from:** `app/api/events/route.ts`

#### 🟠 CONST-API-015

**/api/feedback public response structure must remain backward compatible.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | API |
| Source | nextjs |
| Confidence | ███████░░░ 72% |
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

**Derived from:** `app/api/feedback/route.ts`

#### 🟠 CONST-API-016

**/api/health public response structure must remain backward compatible.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
// … lines 581–609
| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | API |
| Source | nextjs |
| Confidence | ███████░░░ 72% |
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

**Derived from:** `app/api/recommendations/route.ts`

#### 🟠 CONST-API-022

**/api/search/suggestions public response structure must remain backward compatible.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | API |
| Source | nextjs |
| Confidence | ███████░░░ 72% |
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

/* …523 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/constitution/constitution.yaml

| Field | Value |
| --- | --- |
| Bytes | 20638 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```yaml
// … lines 1–29
# TokenCap Constitution Engine
# Generated: 2026-10-10T16:05:34.943Z
# Version: 1.2

constitution:
  version: "1.2"
  generated_at: "2026-10-10T16:05:34.943Z"
  rule_count: 37

  score:
    total:            96
    architecture:     100
    api_stability:    100
    schema_integrity: 100
    security:         85
    compliance:       100

  rules:
    - id: "CONST-SCHEMA-002"
      category: "Schema"
      severity: "IMMUTABLE"
      confidence: 0.95
      source: "sql"
      manual: false
      description: |-
        public(image_id, tag_id) primary key must not change type or be removed.
      reason: |-
        SQL PRIMARY KEY. Changing it requires full table migration and breaks all foreign keys.
      what_breaks: |-
// … lines 96–124

    - id: "CONST-FLOW-001"
      category: "CriticalFlow"
      severity: "CRITICAL"
      confidence: 0.95
      source: "heuristic"
      manual: false
      description: |-
        Authentication Flow is repository-critical and must remain intact end-to-end.
      reason: |-
        Every protected page and authenticated feature depends on this flow working correctly.
      what_breaks: |-
        Users cannot log in. All authenticated features become unreachable. Sessions invalidated.
      derived_from:
        - "app/(public)/login/page.tsx"
/* ↑ block repeated 5× (5 lines folded to 1) */
      relationships:
        - "dependsOn:CONST-SEC-001"
/* ↑ block repeated 5× (5 lines folded to 1) */

    - id: "CONST-FLOW-002"
      category: "CriticalFlow"
      severity: "CRITICAL"
      confidence: 0.92
      source: "heuristic"
      manual: false
      description: |-
        User Registration Flow must remain functional. New users must be able to create accounts.
      reason: |-
// … lines 191–219
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/admin/creators/[id]/route.ts"

    - id: "CONST-API-005"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/admin/indexnow public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/admin/indexnow/route.ts"

    - id: "CONST-API-006"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/admin/models public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
// … lines 286–314
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/auth/logout public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/auth/logout/route.ts"

    - id: "CONST-API-012"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/auth/register public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/auth/register/route.ts"

// … lines 381–409
      description: |-
        /api/images/related public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/images/related/route.ts"

    - id: "CONST-API-018"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/images public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/images/route.ts"

    - id: "CONST-API-019"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
// … lines 476–504
        Data integrity violations. Duplicate values allowed.
      derived_from:
        - "scripts/migrations/recommendation-migration.sql"

    - id: "CONST-SCHEMA-003"
      category: "Schema"
      severity: "HIGH"
      confidence: 0.85
      source: "sql"
      manual: false
      description: |-
        UNIQUE constraint on (user_id, image_id) must not be removed without data audit.
      reason: |-
        SQL UNIQUE constraint prevents duplicate values in these columns.
      what_breaks: |-
        Data integrity violations. Duplicate values allowed.
      derived_from:
        - "scripts/migrations/supabase-schema.sql"

    - id: "CONST-ARCH-001"
      category: "Architecture"
      severity: "HIGH"
      confidence: 0.72
      source: "heuristic"
      manual: false
      description: |-
        Services cannot import UI components.
      reason: |-
        Importing UI components into services couples server-side logic to browser rendering. This breaks SSR, testability, and separation of concerns.

/* …401 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/graph/summary.md

| Field | Value |
| --- | --- |
| Bytes | 14727 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```markdown
// … lines 1–29
# TokenCap Project Graph

Generated: 10/10/2026, 9:35:33 PM

> **Language Support Note**: The graph only parses JS/TS imports
> (`.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`). Files in other languages
> (Python, Go, Rust, etc.) appear as isolated nodes with no edges.

## Changed Files

- .tokencap/constitution/constitution.yaml
- app/(public)/page.tsx
- app/layout.tsx
- components/explore-app.tsx
- components/footer.tsx

## File Relationships

lib/cache/counters.ts
→ lib/cache/keys.ts
→ lib/cache/logger.ts
→ lib/cache/redis.ts

lib/cache/http.ts
→ lib/cache/policy.ts

lib/cache/index.ts
→ lib/cache/keys.ts
→ lib/cache/logger.ts
// … lines 80–108
lib/queries/search.ts
→ lib/queries/keys.ts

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

test/guest-viewer-modal.test.ts
→ lib/recommendation/guest-profile.ts

test/rate-limit-and-counters.test.ts
→ test/env.ts

test/react-query.test.ts
// … lines 159–187
- app/admin/upload/page.tsx — route
- app/feed.xml/route.ts — route
- app/layout.tsx — route *(changed)*
- app/sitemap-images.xml/route.ts — route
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
- app/api/feedback/route.ts — api
- app/api/health/route.ts — api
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
// … lines 238–266
- components/tag-combobox.tsx — component
- components/ui/button.tsx — component
- components/ui/cld-image.tsx — component
- components/user-icon.tsx — component
- lib/services/pornhub-rank-sync.ts — service
- lib/services/search-personalization.ts — service
- lib/services/search-ranking.ts — service
- app/(public)/models/[slug]/loading.tsx — database
- app/(public)/models/[slug]/page.tsx — database
- app/(public)/models/loading.tsx — database
- app/(public)/models/page.tsx — database
- app/admin/models/page.tsx — database
- app/api/admin/models/[id]/route.ts — database
- app/api/admin/models/route.ts — database
- app/api/admin/models/sync-ranks/route.ts — database
- app/api/models/[slug]/route.ts — database
- app/api/models/route.ts — database
- next.config.mjs — config
- postcss.config.mjs — config

## All Scanned Files

Total: 206 JS/TS files scanned.

### 🛣️ Route (29)

- app/(public)/categories/[slug]/page.tsx
- app/(public)/categories/page.tsx
- app/(public)/celebrities/page.tsx
// … lines 317–345
- app/(public)/categories/loading.tsx
- app/(public)/celebrity/[slug]/loading.tsx
- app/(public)/celebrity/loading.tsx
- app/(public)/creator/[slug]/loading.tsx
- app/(public)/creator/loading.tsx
- app/(public)/favorites/loading.tsx
- app/(public)/loading.tsx
- app/(public)/pornstar/loading.tsx
- app/(public)/tags/[slug]/loading.tsx
- app/(public)/tags/loading.tsx
- app/not-found.tsx
- components/add-celebrity-modal.tsx
- components/add-creator-modal.tsx
- components/add-model-modal.tsx
- components/admin-categories.tsx
- components/admin-images.tsx
- components/admin-pornstar-rank-sync-card.tsx
- components/admin-tags.tsx
- components/age-gate.tsx
- components/auth-form.tsx
- components/bulk-uploader.tsx
- components/celebrity-card.tsx
- components/celebrity-form.tsx
- components/celebrity-grid.tsx
- components/celebrity-management.tsx
- components/celebrity-selector.tsx
- components/celebrity-similar-nav.tsx
- components/cloudinary-uploader.tsx
- components/creator-card.tsx
// … lines 396–424
- app/api/models/route.ts

### 🔧 Config (2)

- next.config.mjs
- postcss.config.mjs

### 📄 Unknown (69)

- .github/workflows/sync-pornhub-ranks.yml
- .tokencap/constitution/api-contracts.yaml
- .tokencap/constitution/constitution.yaml *(changed)*
- .tokencap/constitution/schema-invariants.yaml
- app/manifest.ts
- app/robots.ts
- app/sitemap.ts
- lib/actions/auth-actions.ts
- lib/actions/image-actions.ts
- lib/actions/model-actions.ts
- lib/actions/taxonomy-actions.ts
- lib/admin-guard.ts
- lib/auth-admin.ts
- lib/cache/counters.ts
- lib/cache/http.ts
- lib/cache/index.ts
- lib/cache/invalidate.ts
- lib/cache/keys.ts
- lib/cache/logger.ts
- lib/cache/policy.ts

/* …300 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/constitution/constitution-history/constitution-2026-10-10.json

| Field | Value |
| --- | --- |
| Bytes | 26459 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |


```json
// … lines 1–29
{
  "version": "1.2",
  "generatedAt": "2026-10-10T16:05:34.943Z",
  "rules": [
    {
      "id": "CONST-API-001",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/admin/celebrities."
      ],
      "derivedFrom": [
        "app/api/admin/celebrities/route.ts"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-API-002",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/admin/celebrities/[id]."
      ],
      "derivedFrom": [
// … lines 96–124
      "id": "CONST-API-007",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/admin/models/sync-ranks."
      ],
      "derivedFrom": [
        "app/api/admin/models/sync-ranks/route.ts"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-API-008",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/admin/models/[id]."
      ],
      "derivedFrom": [
        "app/api/admin/models/[id]/route.ts"
      ],
      "relationships": [],
      "manual": false
    },
// … lines 191–219
      "examples": [
        "Do not remove or rename fields from the response of /api/cron/sync-pornhub-ranks."
      ],
      "derivedFrom": [
        "app/api/cron/sync-pornhub-ranks/route.ts"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-API-014",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/events."
      ],
      "derivedFrom": [
        "app/api/events/route.ts"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-API-015",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
// … lines 286–314
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-API-020",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/models/[slug]."
      ],
      "derivedFrom": [
        "app/api/models/[slug]/route.ts"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-API-021",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/recommendations."
      ],
      "derivedFrom": [
// … lines 381–409
      "id": "CONST-ARCH-001",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "heuristic",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Respect the layer boundary described."
      ],
      "derivedFrom": [],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-ARCH-002",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "heuristic",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Respect the layer boundary described."
      ],
      "derivedFrom": [],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-ARCH-003",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
// … lines 476–504
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-SEC-003",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.99,
      "source": "heuristic",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Ensure .env is in .gitignore.",
        "Use a secrets manager for production."
      ],
      "derivedFrom": [
        ".env.local"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-COMP-001",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.9,
      "source": "heuristic",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Always review PCI-related code before merging.",
        "Found in: .tokencap/constitution/compliance-rules.md, .tokencap/constitution/constitution.md"
      ],

/* …399 lines not shown — file has no detected definitions; ask for full content if needed. */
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

### scripts/test-tools/search-logic-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 0 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs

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

### public/45243ed2d3724744a0417a0c31bd4f04.txt

| Field | Value |
| --- | --- |
| Bytes | 33 |
| Score | 0 |
| Why | context |
| Status | Full content |


```txt
45243ed2d3724744a0417a0c31bd4f04
```