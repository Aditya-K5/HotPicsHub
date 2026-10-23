<!-- TokenCap v1.6 Savings: baseline 514,392 tok → actual 45,613 tok (91.1% saved) -->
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
| Generated | 2026-10-23T13:43:50.030Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 40 |
| Source bytes | 219996 |
| Estimated source tokens | 58150 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | .tokencap/agent/START_HERE.md > .tokencap/agent/architecture.md > .tokencap/agent/agent-pack.md > .tokencap/agent/agent.json > .tokencap/agent/context-manifest.json |
| Primary anchors | .tokencap/agent/START_HERE.md, .tokencap/agent/architecture.md, .tokencap/agent/agent-pack.md |
| Changed files | 34 |
| TODO notes | 24 |
| File budget used | 44% |
| Source budget used | 100% |
| Token estimate | 58150 |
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
b83f3e6 The floating dropdown window on the user profile icon has been removed and now directly navigates to the /profile page.
f7af769 The Saved and Upload navigation items have been removed from the sidebar in components/sidebar.tsx
b542d8b The fake views counter (👁 24M, 👁 2100M) has been removed from the pornstar cards on the /pornstar page
7c5d605 The total image count display (X images text) next to the Surprise me button has been removed from explore-app.tsx
9737642 Summary of Fixes & Refinements : 1. Unified Navigation 2. Executive Overview Dashboard 3. Single Image Uploader 4. Taxonomy & Tags Refinements 5. Sub-page Consistency
372798f feat: add administration panels and public pages for celebrities, creators, models, and categories
70456e2 All contact references across the entire site have been updated to use exclusively hotpicshub@proton.me
318f9cd What Was Created & Configured: 1. Terms of Service 2. Privacy Policy 3. DMCA Copyright & Content Takedown 4. 18 U.S.C. § 2257 Record-Keeping Compliance 5. Contact Us & Support Cente 6. Unified Legal Page Shell 7. Site Footer Integration
```

Status:
```text
 M .tokencap/agent/START_HERE.md
 M .tokencap/agent/agent-pack.md
 M .tokencap/agent/agent.json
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
 M .tokencap/constitution/api-contracts.yaml
 M .tokencap/constitution/compliance-rules.md
 M .tokencap/constitution/constitution-graph.html
 M .tokencap/constitution/constitution.json
 M .tokencap/constitution/constitution.md
 M .tokencap/constitution/constitution.yaml
 M .tokencap/constitution/critical-flows.md
 M .tokencap/constitution/public-contracts.md
 M .tokencap/constitution/schema-invariants.yaml
 M .tokencap/constitution/security-boundaries.md
 M .tokencap/debug/notes.md
 M .tokencap/graph/summary.md
 M .tokencap/memory/current.md
 M .tokencap/memory/dev-notes.md
 M .tokencap/savings.json
 M .tokencap/snapshot.md
 M .tokencap/stats.json
 M app/(public)/profile/page.tsx
 M components/profile-view.tsx
 M tsconfig.tsbuildinfo
?? .tokencap/constitution/constitution-history/constitution-2026-10-23.json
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
app/(public)/contact/page.tsx
app/(public)/creator/[slug]/loading.tsx
app/(public)/creator/[slug]/page.tsx
app/(public)/creator/loading.tsx
app/(public)/creator/page.tsx
app/(public)/creators/page.tsx
app/(public)/dmca/page.tsx
app/(public)/favorites/loading.tsx
app/(public)/favorites/page.tsx
app/(public)/leaderboard/page.tsx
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
app/(public)/privacy/page.tsx
app/(public)/profile/page.tsx
app/(public)/register/page.tsx
app/(public)/tags/[slug]/loading.tsx
app/(public)/tags/[slug]/page.tsx
app/(public)/tags/loading.tsx
app/(public)/tags/page.tsx
app/(public)/terms/page.tsx
app/(public)/upload/page.tsx
app/(public)/user/[id]/page.tsx
app/(public)/videos/page.tsx
... 225 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| .tokencap/agent/START_HERE.md | 1242 | 225 | changed, project-metadata, high-signal-doc |
| .tokencap/agent/architecture.md | 1066 | 155 | changed, high-signal-doc |
| .tokencap/agent/agent-pack.md | 6833 | 120 | changed |
| .tokencap/agent/agent.json | 11912 | 120 | changed |
| .tokencap/agent/context-manifest.json | 6848 | 120 | changed |
| .tokencap/agent/model-instructions.md | 2471 | 120 | changed |
| .tokencap/agent/review-rules.md | 4112 | 120 | changed |
| .tokencap/agent/risk-map.md | 2475 | 120 | changed |
| .tokencap/agent/rules.md | 2128 | 120 | changed |
| .tokencap/agent/skills.md | 2067 | 120 | changed |
| .tokencap/agent/tech-stack.md | 537 | 120 | changed |
| .tokencap/brain/brain-index.json | 9335 | 120 | changed |
| .tokencap/constitution/api-contracts.yaml | 4823 | 120 | changed |
| .tokencap/constitution/compliance-rules.md | 1506 | 120 | changed |
| .tokencap/constitution/critical-flows.md | 928 | 120 | changed |
| .tokencap/constitution/public-contracts.md | 8359 | 120 | changed |
| .tokencap/constitution/schema-invariants.yaml | 649 | 120 | changed |
| .tokencap/constitution/security-boundaries.md | 1237 | 120 | changed |
| .tokencap/debug/notes.md | 499 | 120 | changed |
| .tokencap/memory/current.md | 6765 | 120 | changed |
| .tokencap/memory/dev-notes.md | 8263 | 120 | changed |
| .tokencap/savings.json | 7396 | 120 | changed |
| .tokencap/stats.json | 6692 | 120 | changed |
| app/(public)/profile/page.tsx | 2615 | 120 | changed |
| .tokencap/brain/knowledge.json | 23438 | 119 | changed |
| .tokencap/constitution/constitution.md | 21543 | 119 | changed |
| .tokencap/constitution/constitution.yaml | 22233 | 119 | changed |
| .tokencap/graph/summary.md | 17539 | 119 | changed |
| .tokencap/constitution/constitution-history/constitution-2026-10-23.json | 28541 | 118 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2181 | 70 | project-metadata |
| package.json | 1261 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| .cursor/mcp.json | 220 | 0 | context |
| .tokencap/agent/detail/index.md | 463 | 0 | context |
| .vercel/project.json | 120 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |
| public/45243ed2d3724744a0417a0c31bd4f04.txt | 33 | 0 | context |

## Changed Files

-  M .tokencap/agent/START_HERE.md
-  M .tokencap/agent/agent-pack.md
-  M .tokencap/agent/agent.json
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
-  M .tokencap/constitution/api-contracts.yaml
-  M .tokencap/constitution/compliance-rules.md
-  M .tokencap/constitution/constitution-graph.html
-  M .tokencap/constitution/constitution.json
-  M .tokencap/constitution/constitution.md
-  M .tokencap/constitution/constitution.yaml
-  M .tokencap/constitution/critical-flows.md
-  M .tokencap/constitution/public-contracts.md
-  M .tokencap/constitution/schema-invariants.yaml
-  M .tokencap/constitution/security-boundaries.md
-  M .tokencap/debug/notes.md
-  M .tokencap/graph/summary.md
-  M .tokencap/memory/current.md
-  M .tokencap/memory/dev-notes.md
-  M .tokencap/savings.json
-  M .tokencap/snapshot.md
-  M .tokencap/stats.json
-  M app/(public)/profile/page.tsx
-  M components/profile-view.tsx
-  M tsconfig.tsbuildinfo
- ?? .tokencap/constitution/constitution-history/constitution-2026-10-23.json

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–35
diff --git a/.tokencap/agent/START_HERE.md b/.tokencap/agent/START_HERE.md
index 40a44e0..5246f6e 100644
--- a/.tokencap/agent/START_HERE.md
+++ b/.tokencap/agent/START_HERE.md
@@ -1,6 +1,6 @@
 # START HERE - my-project
 
-> Generated by TokenCap - 2026-10-10T16:06:42.787Z
+> Generated by TokenCap - 2026-10-23T13:40:33.674Z
 
 Project type: Next.js + React + TypeScript
 Architecture: Modular
diff --git a/.tokencap/agent/agent-pack.md b/.tokencap/agent/agent-pack.md
index 7a35866..f72b424 100644
--- a/.tokencap/agent/agent-pack.md
+++ b/.tokencap/agent/agent-pack.md
@@ -4,7 +4,7 @@
 > Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
 > to give the AI agent full project intelligence before it touches any code.
 
-**Generated:** 2026-10-10T16:06:42.784Z
+**Generated:** 2026-10-23T13:40:33.665Z
 **Project:** my-project
 **Type:** Next.js
 
@@ -25,7 +25,7 @@
 Modular
 ```
 
-No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Utilities, Unclassified, API, Database.
+No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Unclassified, Utilities, API, Test (env).
 
 ---
 
@@ -63,12 +63,12 @@ No end-to-end layered dependency chain was verified from the import graph; treat
// … lines 3345–3350
-- }
--@@ -100,9 +100,9 @@ export default async function CelebrityDirectoryPage() {
--   return (
--     <>
--       <JsonLd data={jsonLd} />
---      <ExploreApp 
// … lines 3401–3406
--    const second = new URLSearchParams('limit=20&category=curvy&page=1')
--    const toFilters = (params: URLSearchParams) => ({
--      page: params.get('page'),
--      category: params.get('category'),
--      limit: params.get('limit'),
--    })
// … lines 3450–3455
-               <span className="font-semibold text-foreground block mb-1">Content Notice</span>
-@@ -214,7 +214,7 @@ export function Footer() {
-         {/* Bottom Bar */}
-         <div className="mt-8 border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
-           <div className="flex flex-wrap items-center gap-3">
--            <p>© {new Date().getFullYear()} HotPicsHub. Free Porn Pics &amp; Sex Photos. All rights reserved.</p>
// … lines 3702–3707
+
+export function ProfileView({
+  profile,
+  initialUploads,
+  initialLikedImages = [],
+  initialSavedImages = [],
// … lines 3989–3994
+  },
+  async redirects() {
+    return [
+      {
+        source: '/models',
+        destination: '/pornstar',
// … lines 5338–5343
-### .tokencap/agent/review-rules.md
+async function run() {
+  console.log('=== Starting Alt Text SEO Ranking Test ===')
 
-| Field | Value |
-| --- | --- |
// … lines 5973–5978
-### [HIGH] Unclassified: app/(public)/models/[slug]
+function positionsOf(output, recs) {
+  const wanted = new Set(recs.map((r) => r.id))
+  return output.map((img, i) => (wanted.has(img.id) ? i : -1)).filter((i) => i >= 0)
+}
 
// … lines 7206–7211
-## Languages
+function makeStore(redis: FakeRedis | null) {
+  return createCacheStore({
+    getClient: () => redis,
+    namespace: 'gallery:v1',
+  })
// … lines 8454–8459
+    // Step 2: Navigate to next image
+    function navigate(newIdx: number) {
+      viewerIndex = newIdx
+      const active = viewerImages[newIdx]
+      if (active) viewerImageId = active.id
+    }
// … lines 9406–9411
+  test('tab resolution falls back cleanly to default tabs', () => {
+    function resolveTabs(tabParam?: string, subParam?: string) {
+      const tab = tabParam === 'activity' || tabParam === 'settings' ? tabParam : 'uploads'
+      const sub = subParam === 'saved' ? 'saved' : 'liked'
+      return { tab, sub }
+    }
// … lines 10856–10861
       "TypeScript"
@@ -3767,232 +5681,127 @@ export function Footer() {
       "React"
     ],
     "databases": [],
-/* ↑ block repeated 3× (3 lines folded to 1) */
// … lines 11253–11258
     {
@@ -4135,10 +5960,15 @@ export function Footer() {
         "lib/cache/logger.ts",
/* ↑ block repeated 3× (3 lines folded to 1) */
-/* ↑ block repeated 3× (9 lines folded to 3) */
+        "lib/cache/policy.ts",
// … lines 13209–13214
                 <Link
@@ -364,7 +336,7 @@ export function ProfileView({
                     className: 'rounded-xl h-9 bg-primary text-primary-foreground font-semibold flex items-center justify-center',
                   })}
                 >
-                  <Upload className="size-4 mr-1.5" /> Upload Now

_Not shown (ask if needed): run, RootLayout, ProfileView, positionsOf, closeViewer, verifyAdminUser, rewrites, CreatorDetailLoading, HomeLoading, ExploreApp, ProfilePage, ProfileViewProps, handleUnlike, handleUnsave, handleDelete … and 31 more._
```

## TODO / FIXME / HACK Notes

- .tokencap/memory/current.md:24 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/cur
- .tokencap/memory/current.md:25 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/cur
- .tokencap/memory/current.md:26 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/cur
- .tokencap/memory/current.md:27 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/cur
- .tokencap/memory/current.md:28 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/cur
- .tokencap/memory/current.md:29 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/cur
- .tokencap/memory/current.md:30 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/cur
- .tokencap/memory/current.md:31 - .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/cur
- .tokencap/memory/current.md:32 - .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/cur
- .tokencap/memory/current.md:33 - .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/cur
- .tokencap/memory/current.md:34 - .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/cur
- .tokencap/memory/current.md:35 - .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:27 - .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:28 - .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:29 - .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:30 - .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:31 - .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:32 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:33 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:34 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:35 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:36 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:37 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:38 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/cur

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

> Generated by TokenCap - 2026-10-23T13:40:33.674Z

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
| Bytes | 1066 |
| Score | 155 |
| Why | changed, high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-10-23T13:40:33.654Z

---

## Overview

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Unclassified, Utilities, API, Test (env).

---

## Architecture Pattern

```
Modular
```

---

## Subsystems

| Cluster | Files | Risk | Central File |
| --- | --- | --- | --- |
| **Frontend** | 88 | [HIGH] HIGH | `page.tsx` |
| **Unclassified** | 25 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **Utilities** | 25 | [LOW] LOW | `image-actions.ts` |
| **API** | 23 | [HIGH] HIGH | `route.ts` |
| **Test (env)** | 18 | [HIGH] HIGH | `env.ts` |
| **Database** | 11 | [LOW] LOW | `schema-invariants.yaml` |
| **Cache (logger)** | 10 | [HIGH] HIGH | `logger.ts` |
| **Testing** | 10 | [LOW] LOW | `test-mobile-ux.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
| **Authentication** | 7 | [HIGH] HIGH | `page.tsx` |
```

### .tokencap/agent/agent-pack.md

| Field | Value |
| --- | --- |
| Bytes | 6833 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Pack - my-project

> This file was auto-generated by **TokenCap v0.8**.
> Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
> to give the AI agent full project intelligence before it touches any code.

**Generated:** 2026-10-23T13:40:33.665Z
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

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Unclassified, Utilities, API, Test (env).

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

- [HIGH] **Frontend** - HIGH: Frontend contains 88 modules with elevated risk.
- [HIGH] **Authentication** - HIGH: Authentication controls access to the entire application. Bugs here cause security breaches.
- [HIGH] **Unclassified: app/(public)/models/[slug]** - HIGH: Unclassified: app/(public)/models/[slug] contains 1 modules with elevated risk.
- [HIGH] **Unclassified: app/(public)/models** - HIGH: Unclassified: app/(public)/models contains 1 modules with elevated risk.
- [HIGH] **API** - HIGH: API layer is the public contract. Breaking changes here break all consumers.
- [HIGH] **Test (env)** - HIGH: Test (env) contains 18 modules with elevated risk. Most-connected file: env.ts (13 importers).

---

## 6. Review Rules

When any of these files change, review ALL files in the group together:

### [HIGH] Frontend Review Group

Shared dependency chain (88 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/(public)/2257/page.tsx`
- `app/(public)/categories/[slug]/page.tsx`
- `app/(public)/categories/page.tsx`
- `app/(public)/celebrities/page.tsx`
- `app/(public)/celebrity/[slug]/page.tsx`
- `app/(public)/celebrity/page.tsx`
- `app/(public)/contact/page.tsx`
- `app/(public)/creator/[slug]/page.tsx`

### [HIGH] Authentication Review Group

Shared dependency chain (7 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/(public)/login/page.tsx`
- `app/api/auth/login/route.ts`
- `app/api/auth/logout/route.ts`
- `app/api/auth/register/route.ts`
- `app/auth/callback/route.ts`
- `components/auth-form.tsx`
- `lib/auth-admin.ts`

### [HIGH] Unclassified: app/(public)/models/[slug] Review Group

Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/(public)/models/[slug]/loading.tsx`

### [HIGH] Unclassified: app/(public)/models Review Group

Shared dependency chain (1 files). Central file: loading.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/(public)/models/loading.tsx`

### [HIGH] API Review Group

Shared dependency chain (23 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/api/admin/celebrities/[id]/route.ts`
- `app/api/admin/celebrities/route.ts`
- `app/api/admin/creators/[id]/route.ts`
- `app/api/admin/creators/route.ts`
- `app/api/admin/indexnow/route.ts`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/route.ts`
- `app/api/admin/models/sync-ranks/route.ts`

### [HIGH] Test (env) Review Group

Shared dependency chain (18 files). Central file: env.ts with 13 importers. Changes here affect 1 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.

- `test/env.ts`
- `test/fake-redis.ts`
- `components/favorite-count-badge.tsx`
- `lib/actions/comment-actions.ts`
- `lib/actions/profile-actions.ts`
- `lib/hooks/use-image-reactions.ts`
- `test/admin-invalidation-wiring.test.ts`
- `test/cache-invalidation.test.ts`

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

---

## 7. Core Features

- Frontend
- API
- Test (env)
- Database
- Cache (logger)
- Queries (keys)
- Authentication
- Components (explore-app)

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
| Bytes | 11912 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "0.8",
  "projectName": "my-project",
  "generatedAt": "2026-10-23T13:40:33.668Z",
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
        "size": 88,
        "risk": "HIGH",
        "centralFile": "page.tsx"
      },
      {
        "name": "Unclassified",
        "size": 25,
        "risk": "HIGH",
        "centralFile": "sync-pornhub-ranks.yml"
      },
      {
        "name": "Utilities",
        "size": 25,
        "risk": "LOW",
        "centralFile": "image-actions.ts"
      },
      {
        "name": "API",
        "size": 23,
        "risk": "HIGH",
        "centralFile": "route.ts"
      },
      {
        "name": "Test (env)",
        "size": 18,
        "risk": "HIGH",
        "centralFile": "env.ts"
      },
      {
        "name": "Database",
        "size": 11,
        "risk": "LOW",
        "centralFile": "schema-invariants.yaml"
      },
      {
        "name": "Cache (logger)",
        "size": 10,
        "risk": "HIGH",
        "centralFile": "logger.ts"
      },
      {
        "name": "Testing",
        "size": 10,
        "risk": "LOW",
        "centralFile": "test-mobile-ux.ts"
      },
      {
        "name": "Queries (keys)",
        "size": 8,
        "risk": "HIGH",
        "centralFile": "keys.ts"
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
        "name": "Components (explore-app)",
        "size": 3,
        "risk": "LOW",
        "centralFile": "explore-app.tsx"
      },
      {
        "name": "Test (reputation)",
        "size": 3,
        "risk": "MEDIUM",
        "centralFile": "reputation.ts"
      },
      {
        "name": "Ui (cld-image)",
        "size": 2,
        "risk": "LOW",
        "centralFile": "cld-image.tsx"
      },
      {
        "name": "Actions (auth-actions)",
        "size": 2,
        "risk": "LOW",
        "centralFile": "auth-actions.ts"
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
      "reason": "Frontend contains 88 modules with elevated risk."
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
      "cluster": "Test (env)",
      "level": "HIGH",
      "files": [
        "test/env.ts"
      ],
      "reason": "Test (env) contains 18 modules with elevated risk. Most-connected file: env.ts (13 importers)."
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
      "cluster": "Test (reputation)",
      "level": "MEDIUM",
      "files": [
        "lib/reputation.ts",
        "test/leaderboard.test.ts",
        "test/reputation-ranking.test.ts"
      ],
      "reason": "Test (reputation) contains 3 modules with elevated risk. Most-connected file: reputation.ts (2 importers)."
    }
  ],
  "reviewGroups": [
    {
      "name": "Frontend Review Group",
      "files": [
        "app/(public)/2257/page.tsx",
        "app/(public)/categories/[slug]/page.tsx",
        "app/(public)/categories/page.tsx",
        "app/(public)/celebrities/page.tsx",
        "app/(public)/celebrity/[slug]/page.tsx",
        "app/(public)/celebrity/page.tsx",
        "app/(public)/contact/page.tsx",
        "app/(public)/creator/[slug]/page.tsx",
        "app/(public)/creator/page.tsx",
        "app/(public)/creators/page.tsx"
      ],
      "reason": "Shared dependency chain (88 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Authentication Review Group",
      "files": [
        "app/(public)/login/page.tsx",
        "app/api/auth/login/route.ts",
        "app/api/auth/logout/route.ts",
        "app/api/auth/register/route.ts",
        "app/auth/callback/route.ts",
        "components/auth-form.tsx",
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
        "app/api/contact/route.ts"
      ],
      "reason": "Shared dependency chain (23 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Test (env) Review Group",
      "files": [
        "test/env.ts",
        "test/fake-redis.ts",
        "components/favorite-count-badge.tsx",
        "lib/actions/comment-actions.ts",
        "lib/actions/profile-actions.ts",
        "lib/hooks/use-image-reactions.ts",
        "test/admin-invalidation-wiring.test.ts",
        "test/cache-invalidation.test.ts",
        "test/cache-keys.test.ts",
        "test/cache-policy.test.ts",
        "test/reputation-ranking.test.ts"
      ],
      "reason": "Shared dependency chain (18 files). Central file: env.ts with 13 importers. Changes here affect 1 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.",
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
    "Test (env)",
    "Database",
    "Cache (logger)",
    "Queries (keys)",
    "Authentication",
    "Components (explore-app)"
  ],
  "agentInjectHooks": {}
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
  "generatedAt": "2026-10-23T13:40:33.685Z",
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

> Generated by TokenCap v1.0.0 - 2026-10-23T13:40:33.679Z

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
| Bytes | 4112 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Review Rules - my-project

> Generated by TokenCap v0.8 - 2026-10-23T13:40:33.659Z
> When reviewing changes in any of these groups, review ALL listed files together.

---

## Frontend Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (88 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/(public)/2257/page.tsx`
- `app/(public)/categories/[slug]/page.tsx`
- `app/(public)/categories/page.tsx`
- `app/(public)/celebrities/page.tsx`
- `app/(public)/celebrity/[slug]/page.tsx`
- `app/(public)/celebrity/page.tsx`
- `app/(public)/contact/page.tsx`
- `app/(public)/creator/[slug]/page.tsx`
- `app/(public)/creator/page.tsx`
- `app/(public)/creators/page.tsx`

---

## Authentication Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (7 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/(public)/login/page.tsx`
- `app/api/auth/login/route.ts`
- `app/api/auth/logout/route.ts`
- `app/api/auth/register/route.ts`
- `app/auth/callback/route.ts`
- `components/auth-form.tsx`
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

**Reason:** Shared dependency chain (23 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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
- `app/api/contact/route.ts`

---

## Test (env) Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (18 files). Central file: env.ts with 13 importers. Changes here affect 1 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `test/env.ts`
- `test/fake-redis.ts`
- `components/favorite-count-badge.tsx`
- `lib/actions/comment-actions.ts`
- `lib/actions/profile-actions.ts`
- `lib/hooks/use-image-reactions.ts`
- `test/admin-invalidation-wiring.test.ts`
- `test/cache-invalidation.test.ts`
- `test/cache-keys.test.ts`
- `test/cache-policy.test.ts`
- `test/reputation-ranking.test.ts`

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
```

### .tokencap/agent/risk-map.md

| Field | Value |
| --- | --- |
| Bytes | 2475 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Risk Map - my-project

> Generated by TokenCap v0.8 - 2026-10-23T13:40:33.661Z

---

## Summary

[HIGH] **HIGH clusters:** Frontend, Authentication, Unclassified: app/(public)/models/[slug], Unclassified: app/(public)/models, API, Test (env), Cache (logger), Queries (keys)

---

## Risk Areas

### [HIGH] Frontend

**Risk Level:** HIGH

**Why:** Frontend contains 88 modules with elevated risk.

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

### [HIGH] Test (env)

**Risk Level:** HIGH

**Why:** Test (env) contains 18 modules with elevated risk. Most-connected file: env.ts (13 importers).

**Key Files:**

- `test/env.ts`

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

### [MEDIUM] Test (reputation)

**Risk Level:** MEDIUM

**Why:** Test (reputation) contains 3 modules with elevated risk. Most-connected file: reputation.ts (2 importers).

**Key Files:**

- `lib/reputation.ts`
- `test/leaderboard.test.ts`
- `test/reputation-ranking.test.ts`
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

> Generated by TokenCap v0.8 - 2026-10-23T13:40:33.656Z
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
| Bytes | 2067 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Skills - my-project

> Generated by TokenCap v0.8 - 2026-10-23T13:40:33.663Z
> This file teaches an AI agent the essential knowledge needed to work on this project.

---

## Project Type

You are working on a **Next.js** project.

---

## Core Features

- Frontend
- API
- Test (env)
- Database
- Cache (logger)
- Queries (keys)
- Authentication
- Components (explore-app)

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
- [HIGH] **Test (env)** - HIGH
- [HIGH] **Cache (logger)** - HIGH
- [HIGH] **Queries (keys)** - HIGH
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

> Generated by TokenCap v0.8 - 2026-10-23T13:40:33.651Z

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
| Bytes | 9335 |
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
    "app/(public)/2257/page.tsx",
    "app/(public)/categories/[slug]/page.tsx",
    "app/(public)/categories/page.tsx",
    "app/(public)/celebrities/page.tsx",
    "app/(public)/celebrity/[slug]/page.tsx",
    "app/(public)/celebrity/page.tsx",
    "app/(public)/contact/page.tsx",
    "app/(public)/creator/[slug]/page.tsx",
    "app/(public)/creator/page.tsx",
    "app/(public)/creators/page.tsx",
    "app/(public)/dmca/page.tsx",
    "app/(public)/favorites/page.tsx",
    "app/(public)/leaderboard/page.tsx",
    "app/(public)/models/[slug]/page.tsx",
    "app/(public)/models/page.tsx",
    "app/(public)/page.tsx",
    "app/(public)/photo/[id]/page.tsx",
    "app/(public)/pornstar/page.tsx",
    "app/(public)/privacy/page.tsx",
    "app/(public)/profile/page.tsx",
    "app/(public)/register/page.tsx",
    "app/(public)/tags/[slug]/page.tsx",
    "app/(public)/tags/page.tsx",
    "app/(public)/terms/page.tsx",
    "app/(public)/upload/page.tsx",
    "app/(public)/user/[id]/page.tsx",
    "app/(public)/videos/page.tsx",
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
    "components/admin-nav.tsx",
    "components/admin-pornstar-rank-sync-card.tsx",
    "components/admin-tags.tsx",
    "components/age-gate.tsx",
    "components/back-to-top.tsx",
    "components/bulk-uploader.tsx",
    "components/celebrity-card.tsx",
    "components/celebrity-form.tsx",
    "components/celebrity-grid.tsx",
    "components/celebrity-management.tsx",
    "components/celebrity-selector.tsx",
    "components/celebrity-similar-nav.tsx",
    "components/cloudinary-uploader.tsx",
    "components/comments-panel.tsx",
    "components/contact-form.tsx",
    "components/creator-card.tsx",
    "components/creator-form.tsx",
    "components/creator-grid.tsx",
    "components/creator-management.tsx",
    "components/creator-selector.tsx",
    "components/creator-similar-nav.tsx",
    "components/dots-ring.tsx",
    "components/feedback-panel.tsx",
    "components/footer.tsx",
    "components/gallery-card.tsx",
    "components/image-skeleton.tsx",
    "components/image-viewer-modal.tsx",
    "components/legal/legal-page-shell.tsx",
    "components/matrix-coming-soon.tsx",
    "components/photo-engagement-bar.tsx",
    "components/photo-share-button.tsx",
    "components/pinch-zoom-image.tsx",
    "components/profile-about-card.tsx",
    "components/profile-view.tsx",
    "components/providers/query-provider.tsx",
    "components/seo/breadcrumbs.tsx",
    "components/seo/faq-section.tsx",
    "components/seo/indexnow-admin-card.tsx",
    "components/seo/json-ld.tsx",
    "components/sidebar.tsx",
    "components/tag-combobox.tsx",
    "components/ui/button.tsx",
    "components/user-icon.tsx",
    "components/user-rank-badge.tsx",
    "components/user-upload-modal.tsx"
  ],
  "authentication": [
    "app/(public)/login/page.tsx",
    "app/api/auth/login/route.ts",
    "app/api/auth/logout/route.ts",
    "app/api/auth/register/route.ts",
    "app/auth/callback/route.ts",
    "components/auth-form.tsx",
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
    "app/api/contact/route.ts",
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
    "app/api/upload/route.ts",
    "app/feed.xml/route.ts",
    "app/sitemap-images.xml/route.ts"
  ],
  "test (env)": [
    "components/favorite-count-badge.tsx",
    "lib/actions/comment-actions.ts",
    "lib/actions/profile-actions.ts",
    "lib/hooks/use-image-reactions.ts",
    "test/admin-invalidation-wiring.test.ts",
    "test/env.ts",
    "test/cache-invalidation.test.ts",
    "test/cache-keys.test.ts",
    "test/cache-policy.test.ts",
    "test/cache-store.test.ts",
    "test/fake-redis.ts",
    "test/comment-actions.test.ts",
    "test/likes-dislikes-views.test.ts",
    "test/profile-activity.test.ts",
    "test/rate-limit-and-counters.test.ts",
    "test/react-query.test.ts",
    "test/redis-failure-observability.test.ts",
    "test/search-ranking.test.ts"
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
  "test (reputation)": [
    "lib/reputation.ts",
    "test/leaderboard.test.ts",
    "test/reputation-ranking.test.ts"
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
  "components (explore-app)": [
    "components/explore-app.tsx",
    "lib/utils.ts",
    "test/gallery-sort-randomization.test.ts"
  ],
  "ui (cld-image)": [
    "components/ui/cld-image.tsx",
    "test/lcp-image-optimization.test.ts"
  ],
  "actions (auth-actions)": [
    "lib/actions/auth-actions.ts",
    "test/auth-flow.test.ts"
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
  "testing": [
    "scratch/test-mobile-ux.ts",
    "scripts/test-all-scrolling.ts",
    "scripts/test-alt-text.ts",
    "scripts/test-pinch-zoom.ts",
    "scripts/test-tools/check-users.ts",
    "scripts/test-tools/feed-merge-test.mjs",
    "scripts/test-tools/guest-recommendation-test.mjs",
    "scripts/test-tools/recommendation-test.mjs",
    "scripts/test-tools/search-logic-test.mjs",
    "scripts/test-tools/verify-fix.cjs"
  ],
  "services": [
    "scripts/generate-favicons.mjs"
  ]
}
```

### .tokencap/constitution/api-contracts.yaml

| Field | Value |
| --- | --- |
| Bytes | 4823 |
| Score | 120 |
| Why | changed |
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

CONST-API-013: /api/contact public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/contact/route.ts

CONST-API-014: /api/cron/sync-pornhub-ranks public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/cron/sync-pornhub-ranks/route.ts

CONST-API-015: /api/events public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/events/route.ts

CONST-API-016: /api/feedback public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/feedback/route.ts

CONST-API-017: /api/health public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/health/route.ts

CONST-API-018: /api/images/related public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/related/route.ts

CONST-API-019: /api/images public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/route.ts

CONST-API-020: /api/models public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/route.ts

CONST-API-021: /api/models/[slug] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/[slug]/route.ts

CONST-API-022: /api/recommendations public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/recommendations/route.ts

CONST-API-023: /api/search/suggestions public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/search/suggestions/route.ts

CONST-API-024: /api/upload public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/upload/route.ts
```

### .tokencap/constitution/compliance-rules.md

| Field | Value |
| --- | --- |
| Bytes | 1506 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Compliance Rules

> TokenCap Constitution Engine

## 🔴 CONST-COMP-001 — CRITICAL

**Payment processing (PCI-DSS) — all Stripe/payment code requires compliance review.**

> **Why:** PCI-DSS requires that all payment card data handling meets security standards. Any change to payment flows must be reviewed.

> **What breaks:** PCI compliance violation. Payment processor account suspension. Legal liability.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `app/(public)/leaderboard/page.tsx`

## 🔴 CONST-COMP-002 — CRITICAL

**GDPR compliance — personal data handling must preserve user rights (consent, erasure, portability).**

> **Why:** GDPR requires explicit consent for data collection, the right to erasure, and data portability. Removing these breaks legal compliance.

> **What breaks:** GDPR violation. Regulatory fines. User data rights cannot be exercised.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/memory/dev-notes.md`

## 🟠 CONST-COMP-003 — HIGH

**SOC 2 — security event logging and access controls must remain intact.**

> **Why:** SOC 2 certification requires demonstrable evidence of security controls. Removing them revokes certification.

> **What breaks:** SOC 2 audit failure. Enterprise customer contracts voided.

*Files:* `app/(public)/privacy/page.tsx`
```

### .tokencap/constitution/critical-flows.md

| Field | Value |
| --- | --- |
| Bytes | 928 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Critical Flows

> TokenCap Constitution Engine

## 🔴 CONST-FLOW-001 — CRITICAL

**Authentication Flow is repository-critical and must remain intact end-to-end.**

> **Why:** Every protected page and authenticated feature depends on this flow working correctly.

> **What breaks:** Users cannot log in. All authenticated features become unreachable. Sessions invalidated.

*Files:* `app/(public)/login/page.tsx`, `app/api/auth/login/route.ts`, `app/api/auth/logout/route.ts`, `app/api/auth/register/route.ts`, `app/auth/callback/route.ts`

## 🔴 CONST-FLOW-002 — CRITICAL

**User Registration Flow must remain functional. New users must be able to create accounts.**

> **Why:** Registration is the entry point for all new users. Breaking it stops user growth.

> **What breaks:** New users cannot create accounts. User acquisition blocked.

*Files:* `app/(public)/register/page.tsx`, `app/api/auth/register/route.ts`
```

### .tokencap/constitution/public-contracts.md

| Field | Value |
| --- | --- |
| Bytes | 8359 |
| Score | 120 |
| Why | changed |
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

**/api/contact public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/contact/route.ts`

## 🟠 CONST-API-014 — HIGH

**/api/cron/sync-pornhub-ranks public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/cron/sync-pornhub-ranks/route.ts`

## 🟠 CONST-API-015 — HIGH

**/api/events public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/events/route.ts`

## 🟠 CONST-API-016 — HIGH

**/api/feedback public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/feedback/route.ts`

## 🟠 CONST-API-017 — HIGH

**/api/health public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/health/route.ts`

## 🟠 CONST-API-018 — HIGH

**/api/images/related public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/related/route.ts`

## 🟠 CONST-API-019 — HIGH

**/api/images public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/route.ts`

## 🟠 CONST-API-020 — HIGH

**/api/models public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/route.ts`

## 🟠 CONST-API-021 — HIGH

**/api/models/[slug] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/[slug]/route.ts`

## 🟠 CONST-API-022 — HIGH

**/api/recommendations public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/recommendations/route.ts`

## 🟠 CONST-API-023 — HIGH

**/api/search/suggestions public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/search/suggestions/route.ts`

## 🟠 CONST-API-024 — HIGH

**/api/upload public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/upload/route.ts`
```

### .tokencap/constitution/schema-invariants.yaml

| Field | Value |
| --- | --- |
| Bytes | 649 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```yaml
# Schema Invariants
# TokenCap Constitution Engine

CONST-SCHEMA-001: UNIQUE constraint on (user_id, image_id) must not be removed without data audit.
  severity:   HIGH
  confidence: 0.85
  derivedFrom: scripts/migrations/likes-dislikes-views-migration.sql

CONST-SCHEMA-002: UNIQUE constraint on (user_id, event_key) must not be removed without data audit.
  severity:   HIGH
  confidence: 0.85
  derivedFrom: scripts/migrations/recommendation-migration.sql

CONST-SCHEMA-003: public(image_id, tag_id) primary key must not change type or be removed.
  severity:   IMMUTABLE
  confidence: 0.95
  derivedFrom: scripts/migrations/supabase-schema.sql
```

### .tokencap/constitution/security-boundaries.md

| Field | Value |
| --- | --- |
| Bytes | 1237 |
| Score | 120 |
| Why | changed |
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

*Files:* `app/api/auth/login/route.ts`, `app/api/auth/register/route.ts`, `app/api/contact/route.ts`, `app/api/feedback/route.ts`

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
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Debug Notes

<!-- Managed by TokenCap. Generated 2026-10-23T13:40:39.198Z. -->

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
| Bytes | 6765 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Memory

Generated: October 23, 2026 at 07:10 PM

**Branch:** `main`

## Current Task

Working on `main` with 7 uncommitted files:
- .tokencap/graph/summary.md
- .tokencap/savings.json
- .tokencap/snapshot.md
- .tokencap/stats.json
- app/(public)/profile/page.tsx
- components/profile-view.tsx
- tsconfig.tsbuildinfo

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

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
- app/(public)/profile/page.tsx
- components/profile-view.tsx
- tsconfig.tsbuildinfo

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/memory/dev-notes.md

| Field | Value |
| --- | --- |
| Bytes | 8263 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Notes

<!-- Managed by TokenCap. Generated 2026-10-23T13:40:39.197Z. -->

## Current Task

Working on `main` with 32 uncommitted files:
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
- .tokencap/constitution/api-contracts.yaml

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Recent Commits

- b83f3e6 The floating dropdown window on the user profile icon has been removed and now directly navigates to the /profile page.
- f7af769 The Saved and Upload navigation items have been removed from the sidebar in components/sidebar.tsx
- b542d8b The fake views counter (👁 24M, 👁 2100M) has been removed from the pornstar cards on the /pornstar page
- 7c5d605 The total image count display (X images text) next to the Surprise me button has been removed from explore-app.tsx
- 9737642 Summary of Fixes & Refinements : 1. Unified Navigation 2. Executive Overview Dashboard 3. Single Image Uploader 4. Taxonomy & Tags Refinements 5. Sub-page Consistency
- 372798f feat: add administration panels and public pages for celebrities, creators, models, and categories
- 70456e2 All contact references across the entire site have been updated to use exclusively hotpicshub@proton.me
- 318f9cd What Was Created & Configured: 1. Terms of Service 2. Privacy Policy 3. DMCA Copyright & Content Takedown 4. 18 U.S.C. § 2257 Record-Keeping Compliance 5. Contact Us & Support Cente 6. Unified Legal Page Shell 7. Site Footer Integration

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
| Bytes | 7396 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "baseline": {
    "tokens": 503601,
    "dollars": 1.259002
  },
  "actual": {
    "tokens": 55268,
    "dollars": 0.13817
  },
  "savings": {
    "tokens": 448333,
    "dollars": 1.120832,
    "percent": 89
  },
  "generatedAt": "2026-10-23T13:40:31.874Z",
  "profile": "balanced",
  "stats": {
    "version": 2,
    "runCount": 17,
    "totalTokensSaved": 5809830,
    "lastBuildSavings": 448333,
    "lastBuildAt": "2026-10-23T13:40:31.874Z",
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
      5000000,
      5200000,
      5400000,
      5600000,
      5800000
    ],
    "newMilestones": [
      5400000,
      5600000,
      5800000
    ],
    "notice": "TokenCap has saved 5,809,830 context tokens across 17 builds.",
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
      },
      {
        "generatedAt": "2026-10-10T16:06:41.937Z",
        "profile": "balanced",
        "baselineTokens": 406607,
        "snapshotTokens": 49568,
        "savedTokens": 357039,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-23T13:40:31.874Z",
        "profile": "balanced",
        "baselineTokens": 503601,
        "snapshotTokens": 55268,
        "savedTokens": 448333,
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
| Bytes | 6692 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": 2,
  "runCount": 17,
  "totalTokensSaved": 5809830,
  "lastBuildSavings": 448333,
  "lastBuildAt": "2026-10-23T13:40:31.874Z",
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
    5000000,
    5200000,
    5400000,
    5600000,
    5800000
  ],
  "newMilestones": [
    5400000,
    5600000,
    5800000
  ],
  "notice": "TokenCap has saved 5,809,830 context tokens across 17 builds.",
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
    },
    {
      "generatedAt": "2026-10-10T16:06:41.937Z",
      "profile": "balanced",
      "baselineTokens": 406607,
      "snapshotTokens": 49568,
      "savedTokens": 357039,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-23T13:40:31.874Z",
      "profile": "balanced",
      "baselineTokens": 503601,
      "snapshotTokens": 55268,
      "savedTokens": 448333,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    }
  ]
}
```

### app/(public)/profile/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 2615 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { ExploreApp } from '@/components/explore-app'
import { ProfileView } from '@/components/profile-view'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { getUserProfile, getUserUploads, getUserLikedImages, getUserSavedImages } from '@/lib/actions/profile-actions'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Profile & Activity | HotPicsHub',
  description: 'Manage your profile, track your create, and review your liked and saved photos on HotPicsHub.',
  robots: { index: false, follow: false },
}

type ProfilePageProps = {
  searchParams?: Promise<{ tab?: string; sub?: string }>
}

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {}
  const tab = resolvedSearchParams.tab === 'activity' || resolvedSearchParams.tab === 'settings' 
    ? resolvedSearchParams.tab 
    : 'uploads'
  const sub = resolvedSearchParams.sub === 'saved' ? 'saved' : 'liked'

  const supabase = await createClient()

  const [{ data: userResp }, categories] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
  ])

  const user = userResp?.user
  if (!user) {
    redirect('/login?redirectTo=/profile')
  }

  const isAdmin = isUserAdmin(user)

  // Fetch current user's profile data, uploads, liked photos, and saved photos in parallel
  const [
    { data: profile, error: profileErr },
    { images: uploads },
    { images: likedImages },
    { images: savedImages },
  ] = await Promise.all([
    getUserProfile(user.id),
    getUserUploads(user.id, 1, 60),
    getUserLikedImages(user.id, 1, 60),
    getUserSavedImages(user.id, 1, 60),
  ])

  if (!profile || profileErr) {
    redirect('/login?redirectTo=/profile')
  }

  return (
    <ExploreApp
      initialCategories={categories}
      isLoggedIn={true}
      isAdmin={isAdmin}
    >
      <div className="mx-auto w-full max-w-6xl p-4 md:p-8 flex flex-col gap-6">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'My Profile' },
          ]}
        />

        <ProfileView
          profile={profile}
          initialUploads={uploads}
          initialLikedImages={likedImages}
          initialSavedImages={savedImages}
          initialTab={tab}
          initialSubTab={sub}
        />
      </div>
    </ExploreApp>
  )
}
```

### .tokencap/brain/knowledge.json

| Field | Value |
| --- | --- |
| Bytes | 23438 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```json
// … lines 1–29
{
  "version": "0.9",
  "generatedAt": "2026-10-23T13:40:39.462Z",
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
// … lines 82–110
/* ↑ block repeated 5× (20 lines folded to 4) */
        "app/api/upload/route.ts",
        "app/feed.xml/route.ts",
        "app/sitemap-images.xml/route.ts"
      ],
      "risk": "HIGH",
      "centralFile": "app/api/admin/celebrities/[id]/route.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Test (env)",
      "files": [
        "components/favorite-count-badge.tsx",
        "lib/actions/comment-actions.ts",
        "lib/actions/profile-actions.ts",
        "lib/hooks/use-image-reactions.ts",
/* ↑ block repeated 4× (16 lines folded to 4) */
        "test/redis-failure-observability.test.ts",
        "test/search-ranking.test.ts"
      ],
      "risk": "HIGH",
      "centralFile": "test/env.ts",
      "dependsOn": [],
      "usedBy": [
        "Test (reputation)"
      ]
    },
    {
// … lines 163–191
      "centralFile": ".tokencap/constitution/schema-invariants.yaml",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Components (explore-app)",
      "files": [
        "components/explore-app.tsx",
        "lib/utils.ts",
        "test/gallery-sort-randomization.test.ts"
      ],
      "risk": "LOW",
      "centralFile": "components/explore-app.tsx",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Ui (cld-image)",
      "files": [
        "components/ui/cld-image.tsx",
        "test/lcp-image-optimization.test.ts"
      ],
      "risk": "LOW",
      "centralFile": "components/ui/cld-image.tsx",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Actions (auth-actions)",
// … lines 244–272
      ],
      "risk": "LOW",
      "centralFile": "lib/services/pornhub-rank-sync.ts",
      "dependsOn": [],
      "usedBy": []
    },
    {
      "name": "Testing",
      "files": [
        "scratch/test-mobile-ux.ts",
        "scripts/test-all-scrolling.ts",
        "scripts/test-alt-text.ts",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "scripts/test-tools/verify-fix.cjs"
      ],
      "risk": "LOW",
      "centralFile": "scratch/test-mobile-ux.ts",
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
// … lines 325–353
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
      "cluster": "Test (env)",
      "level": "HIGH",
      "files": [
        "test/env.ts"
      ],
      "reason": "Test (env) contains 18 modules with elevated risk. Most-connected file: env.ts (13 importers)."
    },
    {
      "cluster": "Cache (logger)",
      "level": "HIGH",
      "files": [
        "lib/cache/logger.ts",
// … lines 406–434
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
        "app/api/contact/route.ts"
      ],
      "reason": "Shared dependency chain (23 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk — review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Test (env) Review Group",
      "files": [
        "test/env.ts",
        "test/fake-redis.ts",
        "components/favorite-count-badge.tsx",

/* …316 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/constitution/constitution.md

| Field | Value |
| --- | --- |
| Bytes | 21543 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```markdown
// … lines 1–29
# Repository Constitution — my-project

> Generated by TokenCap Constitution Engine v1.2 — 2026-10-23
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

## Rules (40 total)

### Schema (3)

#### 🔒 CONST-SCHEMA-003

**public(image_id, tag_id) primary key must not change type or be removed.**

| Field | Value |
// … lines 126–154
| Confidence | ████████░░ 82% |
| Manual | No |

**Why:** Rate limiting prevents brute-force attacks and denial-of-service.

**What breaks:** Brute-force login attacks. API abuse. Service degradation under load.

**Derived from:** `app/api/auth/login/route.ts`, `app/api/auth/register/route.ts`, `app/api/contact/route.ts`, `app/api/feedback/route.ts`

### Compliance (3)

#### 🔴 CONST-COMP-001

**Payment processing (PCI-DSS) — all Stripe/payment code requires compliance review.**

| Field | Value |
|---|---|
| Severity | `CRITICAL` |
| Category | Compliance |
| Source | heuristic |
| Confidence | █████████░ 90% |
| Manual | No |

**Why:** PCI-DSS requires that all payment card data handling meets security standards. Any change to payment flows must be reviewed.

**What breaks:** PCI compliance violation. Payment processor account suspension. Legal liability.

**Derived from:** `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `app/(public)/leaderboard/page.tsx`

// … lines 251–279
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
// … lines 376–404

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

#### 🟠 CONST-API-010

**/api/auth/login public response structure must remain backward compatible.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | API |
// … lines 501–529
**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

**Derived from:** `app/api/events/route.ts`

#### 🟠 CONST-API-016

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

#### 🟠 CONST-API-017

**/api/health public response structure must remain backward compatible.**

| Field | Value |
|---|---|
| Severity | `HIGH` |
// … lines 626–654

**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

**Derived from:** `app/api/recommendations/route.ts`

#### 🟠 CONST-API-023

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

**Derived from:** `app/api/search/suggestions/route.ts`

#### 🟠 CONST-API-024

**/api/upload public response structure must remain backward compatible.**

| Field | Value |
|---|---|

/* …577 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/constitution/constitution.yaml

| Field | Value |
| --- | --- |
| Bytes | 22233 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```yaml
// … lines 1–29
# TokenCap Constitution Engine
# Generated: 2026-10-23T13:40:37.183Z
# Version: 1.2

constitution:
  version: "1.2"
  generated_at: "2026-10-23T13:40:37.183Z"
  rule_count: 40

  score:
    total:            96
    architecture:     100
    api_stability:    100
    schema_integrity: 100
    security:         85
    compliance:       100

  rules:
    - id: "CONST-SCHEMA-003"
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
// … lines 104–132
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
        Registration is the entry point for all new users. Breaking it stops user growth.
      what_breaks: |-
        New users cannot create accounts. User acquisition blocked.
      derived_from:
        - "app/(public)/register/page.tsx"
        - "app/api/auth/register/route.ts"
      relationships:
        - "dependsOn:CONST-SEC-001"
// … lines 207–235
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
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/admin/models/route.ts"

    - id: "CONST-API-007"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/admin/models/sync-ranks public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
// … lines 310–338
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/auth/register/route.ts"

    - id: "CONST-API-013"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/contact public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/contact/route.ts"

    - id: "CONST-API-014"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/cron/sync-pornhub-ranks public response structure must remain backward compatible.
      reason: |-
// … lines 413–441
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/images/route.ts"

    - id: "CONST-API-020"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
        /api/models public response structure must remain backward compatible.
      reason: |-
        Public API endpoints form the contract between this service and its consumers.
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/models/route.ts"

    - id: "CONST-API-021"
      category: "API"
      severity: "HIGH"
      confidence: 0.72
      source: "nextjs"
      manual: false
      description: |-
// … lines 516–544
      description: |-
        UNIQUE constraint on (user_id, event_key) must not be removed without data audit.
      reason: |-
        SQL UNIQUE constraint prevents duplicate values in these columns.
      what_breaks: |-
        Data integrity violations. Duplicate values allowed.
      derived_from:
        - "scripts/migrations/recommendation-migration.sql"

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
      what_breaks: |-
        Server-side services gain browser-only dependencies. Unit tests for services fail. SSR breaks.

    - id: "CONST-ARCH-002"
      category: "Architecture"
      severity: "HIGH"
      confidence: 0.72
      source: "heuristic"
      manual: false
      description: |-

/* …446 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/graph/summary.md

| Field | Value |
| --- | --- |
| Bytes | 17539 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```markdown
// … lines 1–29
# TokenCap Project Graph

Generated: 10/23/2026, 7:10:32 PM

> **Language Support Note**: The graph only parses JS/TS imports
> (`.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`). Files in other languages
> (Python, Go, Rust, etc.) appear as isolated nodes with no edges.

## Changed Files

- app/(public)/profile/page.tsx
- components/profile-view.tsx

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
→ lib/cache/policy.ts
→ lib/cache/redis.ts
→ lib/cache/store.ts
// … lines 94–122

test/cache-policy.test.ts
→ test/env.ts

test/cache-store.test.ts
→ test/env.ts
→ test/fake-redis.ts

test/comment-actions.test.ts
→ test/env.ts
→ lib/actions/comment-actions.ts

test/gallery-sort-randomization.test.ts
→ lib/utils.ts
→ components/explore-app.tsx

test/guest-viewer-modal.test.ts
→ lib/recommendation/guest-profile.ts

test/lcp-image-optimization.test.ts
→ components/ui/cld-image.tsx

test/leaderboard.test.ts
→ lib/reputation.ts

test/likes-dislikes-views.test.ts
→ test/env.ts
→ lib/hooks/use-image-reactions.ts
→ components/favorite-count-badge.tsx
// … lines 187–215
- app/(public)/privacy/page.tsx — route
- app/(public)/profile/page.tsx — route *(changed)*
- app/(public)/register/page.tsx — route
- app/(public)/tags/[slug]/page.tsx — route
- app/(public)/tags/page.tsx — route
- app/(public)/terms/page.tsx — route
- app/(public)/upload/page.tsx — route
- app/(public)/user/[id]/page.tsx — route
- app/(public)/videos/page.tsx — route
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
- app/auth/callback/route.ts — route
- app/feed.xml/route.ts — route
- app/layout.tsx — route
- app/sitemap-images.xml/route.ts — route
- app/api/admin/celebrities/[id]/route.ts — api
- app/api/admin/celebrities/route.ts — api
- app/api/admin/creators/[id]/route.ts — api
- app/api/admin/creators/route.ts — api
- app/api/admin/indexnow/route.ts — api
- app/api/admin/upload/route.ts — api
// … lines 280–308
- components/model-gallery.tsx — component
- components/model-grid.tsx — component
- components/model-management.tsx — component
- components/model-selector.tsx — component
- components/model-similar-nav.tsx — component
- components/photo-engagement-bar.tsx — component
- components/photo-share-button.tsx — component
- components/pinch-zoom-image.tsx — component
- components/profile-about-card.tsx — component
- components/profile-view.tsx — component *(changed)*
- components/providers/query-provider.tsx — component
- components/seo/breadcrumbs.tsx — component
- components/seo/faq-section.tsx — component
- components/seo/indexnow-admin-card.tsx — component
- components/seo/json-ld.tsx — component
- components/sidebar.tsx — component
- components/tag-combobox.tsx — component
- components/ui/button.tsx — component
- components/ui/cld-image.tsx — component
- components/user-icon.tsx — component
- components/user-rank-badge.tsx — component
- components/user-upload-modal.tsx — component
- lib/services/pornhub-rank-sync.ts — service
- lib/services/search-personalization.ts — service
- lib/services/search-ranking.ts — service
- app/(public)/models/[slug]/loading.tsx — database
- app/(public)/models/[slug]/page.tsx — database
- app/(public)/models/loading.tsx — database
- app/(public)/models/page.tsx — database
// … lines 373–401
- app/api/auth/login/route.ts
- app/api/auth/logout/route.ts
- app/api/auth/register/route.ts
- app/api/contact/route.ts
- app/api/cron/sync-pornhub-ranks/route.ts
- app/api/events/route.ts
- app/api/feedback/route.ts
- app/api/health/route.ts
- app/api/images/related/route.ts
- app/api/images/route.ts
- app/api/recommendations/route.ts
- app/api/search/suggestions/route.ts
- app/api/upload/route.ts

### 🧩 Component (73)

- app/(public)/categories/[slug]/loading.tsx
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
// … lines 466–494
- lib/services/search-personalization.ts
- lib/services/search-ranking.ts

### 🗄️ Database (10)

- app/(public)/models/[slug]/loading.tsx
- app/(public)/models/[slug]/page.tsx
- app/(public)/models/loading.tsx
- app/(public)/models/page.tsx
- app/admin/models/page.tsx
- app/api/admin/models/[id]/route.ts
- app/api/admin/models/route.ts
- app/api/admin/models/sync-ranks/route.ts
- app/api/models/[slug]/route.ts
- app/api/models/route.ts

### 🔧 Config (2)

- next.config.mjs
- postcss.config.mjs

### 📄 Unknown (74)

- .github/workflows/sync-pornhub-ranks.yml
- .tokencap/constitution/api-contracts.yaml
- .tokencap/constitution/constitution.yaml
- .tokencap/constitution/schema-invariants.yaml
- app/manifest.ts
- app/robots.ts

/* …389 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/constitution/constitution-history/constitution-2026-10-23.json

| Field | Value |
| --- | --- |
| Bytes | 28541 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |


```json
// … lines 1–29
{
  "version": "1.2",
  "generatedAt": "2026-10-23T13:40:37.183Z",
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
// … lines 104–132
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
    {
      "id": "CONST-API-009",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/admin/upload."
// … lines 207–235
        "Do not remove or rename fields from the response of /api/cron/sync-pornhub-ranks."
      ],
      "derivedFrom": [
        "app/api/cron/sync-pornhub-ranks/route.ts"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-API-015",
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
      "id": "CONST-API-016",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
// … lines 310–338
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
      "id": "CONST-API-022",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
      "source": "nextjs",
/* ↑ block repeated 4× (4 lines folded to 1) */
      "examples": [
        "Do not remove or rename fields from the response of /api/recommendations."
      ],
      "derivedFrom": [
        "app/api/recommendations/route.ts"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-API-023",
/* ↑ block repeated 3× (3 lines folded to 1) */
      "confidence": 0.72,
// … lines 413–441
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
      "source": "heuristic",
/* ↑ block repeated 4× (4 lines folded to 1) */
// … lines 516–544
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
      "derivedFrom": [
        ".tokencap/constitution/compliance-rules.md",
/* ↑ block repeated 3× (3 lines folded to 1) */
        "app/(public)/leaderboard/page.tsx"
      ],
      "relationships": [],
      "manual": false
    },
    {
      "id": "CONST-COMP-002",

/* …445 lines not shown — file has no detected definitions; ask for full content if needed. */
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