<!-- TokenCap v1.6 Savings: baseline 629,826 tok → actual 60,258 tok (90.4% saved) -->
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
| Generated | 2026-10-29T14:57:49.583Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 43 |
| Source bytes | 219972 |
| Estimated source tokens | 60021 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | .tokencap/agent/START_HERE.md > package.json > .tokencap/agent/architecture.md > test/iafd-parsing.test.ts > .tokencap/agent/agent-pack.md |
| Primary anchors | .tokencap/agent/START_HERE.md, package.json, .tokencap/agent/architecture.md |
| Changed files | 51 |
| TODO notes | 24 |
| File budget used | 48% |
| Source budget used | 100% |
| Token estimate | 60021 |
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
acb0de8 chore: refresh TokenCap project intelligence and build statistics
b4105e3 I have implemented the complete offline-first admin system
dd40103 In components/admin-upload-chart.tsx, update the Y-axis calculation
8642836 I have removed the bar chart view and its toggle from the admin upload graph (components/admin-upload-chart.tsx ). I have removed the Quick Navigation section and its unused icons and links from the bottom of the /admin overview page (
458b00f I have redesigned and improved the Upload Activity Graph on the Admin Studio Dashboard (app/admin/page.tsx ).
4276bca I have added a button to change the grid size of the gallery across both the main explore gallery and model galleries.
e54034e last_uploaded_at has been added for SEO across models, categories, celebrities, creators, photos, and sitemaps
bf47f55 Created accounts are now displayed and fully manageable directly from the admin panel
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
 M .tokencap/constitution/api-contracts.yaml
 M .tokencap/constitution/compliance-rules.md
 M .tokencap/constitution/constitution-graph.html
 M .tokencap/constitution/constitution.json
 M .tokencap/constitution/constitution.md
 M .tokencap/constitution/constitution.yaml
 M .tokencap/constitution/public-contracts.md
 M .tokencap/debug/notes.md
 M .tokencap/graph/summary.md
 M .tokencap/memory/current.md
 M .tokencap/memory/dev-notes.md
 M .tokencap/savings.json
 M .tokencap/snapshot.md
 M .tokencap/stats.json
 M app/(public)/models/[slug]/page.tsx
 M app/admin/page.tsx
 M app/api/admin/upload/route.ts
 M components/admin-nav.tsx
 M components/model-form.tsx
 M components/model-management.tsx
 M lib/constants/admin-templates.ts
 M lib/utils/parse-profile-description.ts
 M next-env.d.ts
 M package.json
 D scratch/layout-analysis.json
 M tsconfig.tsbuildinfo
?? .tokencap/constitution/constitution-history/constitution-2026-10-29.json
?? app/admin/pornpics/
?? app/api/admin/models/iafd/
?? app/api/admin/pornpics/
?? app/api/pornpics/
?? components/admin-iafd-sync-card.tsx
?? components/admin-pornpics-import-page.tsx
?? lib/services/iafd-service.ts
?? lib/services/pornpics.ts
?? scripts/sync-iafd-data.ts
?? test/iafd-parsing.test.ts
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
... 273 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| .tokencap/agent/START_HERE.md | 1242 | 225 | changed, project-metadata, high-signal-doc |
| package.json | 1311 | 190 | changed, project-metadata |
| .tokencap/agent/architecture.md | 1077 | 155 | changed, high-signal-doc |
| test/iafd-parsing.test.ts | 4330 | 138 | changed, test |
| .tokencap/agent/agent-pack.md | 6794 | 120 | changed |
| .tokencap/agent/allowed-context.json | 4166 | 120 | changed |
| .tokencap/agent/context-manifest.json | 9197 | 120 | changed |
| .tokencap/agent/model-instructions.md | 2506 | 120 | changed |
| .tokencap/agent/review-rules.md | 4136 | 120 | changed |
| .tokencap/agent/risk-map.md | 4615 | 120 | changed |
| .tokencap/agent/rules.md | 2123 | 120 | changed |
| .tokencap/agent/skills.md | 2040 | 120 | changed |
| .tokencap/agent/tech-stack.md | 537 | 120 | changed |
| .tokencap/brain/brain-index.json | 10719 | 120 | changed |
| .tokencap/constitution/api-contracts.yaml | 6487 | 120 | changed |
| .tokencap/constitution/compliance-rules.md | 2101 | 120 | changed |
| .tokencap/constitution/public-contracts.md | 11199 | 120 | changed |
| .tokencap/debug/notes.md | 499 | 120 | changed |
| .tokencap/stats.json | 11215 | 120 | changed |
| app/admin/page.tsx | 3555 | 120 | changed |
| app/api/admin/upload/route.ts | 7775 | 120 | changed |
| components/admin-iafd-sync-card.tsx | 6389 | 120 | changed |
| components/admin-nav.tsx | 5048 | 120 | changed |
| lib/constants/admin-templates.ts | 187 | 120 | changed |
| lib/utils/parse-profile-description.ts | 3626 | 120 | changed |
| next-env.d.ts | 303 | 120 | changed |
| scripts/sync-iafd-data.ts | 6168 | 120 | changed |
| .tokencap/agent/agent.json | 15084 | 119 | changed |
| .tokencap/graph/summary.md | 21119 | 119 | changed |
| .tokencap/memory/current.md | 13064 | 119 | changed |
| .tokencap/memory/dev-notes.md | 12814 | 119 | changed |
| .tokencap/savings.json | 12199 | 119 | changed |
| app/(public)/models/[slug]/page.tsx | 17658 | 119 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2181 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1638 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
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
-  M .tokencap/constitution/api-contracts.yaml
-  M .tokencap/constitution/compliance-rules.md
-  M .tokencap/constitution/constitution-graph.html
-  M .tokencap/constitution/constitution.json
-  M .tokencap/constitution/constitution.md
-  M .tokencap/constitution/constitution.yaml
-  M .tokencap/constitution/public-contracts.md
-  M .tokencap/debug/notes.md
-  M .tokencap/graph/summary.md
-  M .tokencap/memory/current.md
-  M .tokencap/memory/dev-notes.md
-  M .tokencap/savings.json
-  M .tokencap/snapshot.md
-  M .tokencap/stats.json
-  M app/(public)/models/[slug]/page.tsx
-  M app/admin/page.tsx
-  M app/api/admin/upload/route.ts
-  M components/admin-nav.tsx
-  M components/model-form.tsx
-  M components/model-management.tsx
-  M lib/constants/admin-templates.ts
-  M lib/utils/parse-profile-description.ts
-  M next-env.d.ts
-  M package.json
-  D scratch/layout-analysis.json
-  M tsconfig.tsbuildinfo
- ?? .tokencap/constitution/constitution-history/constitution-2026-10-29.json
- ?? app/admin/pornpics/
- ?? app/api/admin/models/iafd/
- ?? app/api/admin/pornpics/
- ?? app/api/pornpics/
- ?? components/admin-iafd-sync-card.tsx
- ?? components/admin-pornpics-import-page.tsx
- ?? lib/services/iafd-service.ts
- ?? lib/services/pornpics.ts
- ?? scripts/sync-iafd-data.ts
- ?? test/iafd-parsing.test.ts

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–35
diff --git a/.tokencap/agent/START_HERE.md b/.tokencap/agent/START_HERE.md
index 4c86ed7..54cc97d 100644
--- a/.tokencap/agent/START_HERE.md
+++ b/.tokencap/agent/START_HERE.md
@@ -1,6 +1,6 @@
 # START HERE - my-project
 
-> Generated by TokenCap - 2026-10-28T13:05:03.692Z
+> Generated by TokenCap - 2026-10-29T14:43:30.518Z
 
 Project type: Next.js + React + TypeScript
 Architecture: Modular
diff --git a/.tokencap/agent/agent-pack.md b/.tokencap/agent/agent-pack.md
index 9b5573f..3f8d14d 100644
--- a/.tokencap/agent/agent-pack.md
+++ b/.tokencap/agent/agent-pack.md
@@ -4,7 +4,7 @@
 > Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
 > to give the AI agent full project intelligence before it touches any code.
 
-**Generated:** 2026-10-28T13:05:03.691Z
+**Generated:** 2026-10-29T14:43:30.508Z
 **Project:** my-project
 **Type:** Next.js
 
@@ -25,7 +25,7 @@
 Modular
 ```
 
-No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Utilities, Unclassified, API, Test (env).
+No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, API, Utilities, Unclassified, Test (env).
 
 ---
 
@@ -63,7 +63,7 @@ No end-to-end layered dependency chain was verified from the import graph; treat
// … lines 3483–3488
-++++ b/components/celebrity-selector.tsx
-+@@ -96,47 +96,63 @@ export function CelebritySelector({
-  
-- export default async function CategoriesPage() {
---  const supabase = await createAdminClient()
---  const { data: categories } = await supabase.from('categories').select('*').order('name')
// … lines 3557–3562
  
--  function openEdit(celebrity: Celebrity) {
--    setEditingCelebrity(celebrity)
--    setShowForm(true)
--  }
-+### [HIGH] Frontend
// … lines 3627–3632
++
++async function runTests() {
++  console.log('🧪 Running IAFD Service & Parser Tests...\n')
++
++  // 1. Birthday parsing
++  assert.strictEqual(formatIsoBirthday('January 9, 2000'), '2000-01-09')
// … lines 3693–3698
++
+ export function parseDescription(description: string) {
+   if (!description) return { stats: {}, text: '' }
+-  const lines = description.split('\n')
++  const rawLines = description.split('\n')
+   const stats: Record<string, string> = {}
// … lines 6002–6007
 
-export function CelebritySelector({
-  value,
-  onChange,
-  placeholder = 'Select celebrity',
-  required,
// … lines 6383–6388
+
+  const handleFetchPreview = async () => {
+    if (!galleryUrl.trim()) return;
+    setPreviewLoading(true);
+    setError(null);
+    setPreview(null);
// … lines 6907–6912
-  useEffect(() => {
-    function handleClickOutside(e: MouseEvent) {
-      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
-        setOpen(false)
+    // Check if line contains "Key:" or "Key: Value"
+    const colonIdx = line.indexOf(':')
// … lines 7388–7393
       {
@@ -4185,12 +5138,6 @@ export function ModelSelector({
         "risk": "HIGH",
         "centralFile": "sync-pornhub-ranks.yml"
       },
-      {
// … lines 7556–7561
     {
@@ -4455,10 +5429,7 @@ export function ModelSelector({
       "files": [
         "app/(public)/login/page.tsx",
         "app/api/auth/login/route.ts",
-        "app/api/auth/logout/route.ts",
// … lines 8501–8506
+
+export default async function ModelPage({ params }: Props) {
+  const { slug } = await params
+  const supabase = await createClient()
+
+  // Parallel fetches: user auth, categories, model details, and top models list from cache
// … lines 9229–9234
+++ b/app/(public)/models/[slug]/page.tsx
@@ -41,12 +41,19 @@ function buildModelSeoOverview({
   const measurementsList: string[] = []
   if (stats['Height']) measurementsList.push(`standing ${stats['Height']}`)
   if (stats['Weight']) measurementsList.push(`weighing ${stats['Weight']}`)
-  if (stats['Breast']) measurementsList.push(`with ${stats['Breast']} bra cup size`)
// … lines 9480–9485
 
+  async function handleSyncIafdAll() {
+    setIsIafdSyncing(true)
+    toast.info('Starting IAFD metadata sync for all pornstars...')
+    try {
+      const res = await fetch('/api/admin/models/iafd/sync-all', {
// … lines 9638–9643
+
 export function parseDescription(description: string) {
   if (!description) return { stats: {}, text: '' }
-  const lines = description.split('\n')
+  const rawLines = description.split('\n')
   const stats: Record<string, string> = {}

_Not shown (ask if needed): CelebrityManagement, handleDeleteClick, handleClear, OfflineSyncIndicator, main, bump, GET, handleTagKeyDown, handleSubmit, cancelEdit, handleSaveEdit, ModelSelector, CelebritySelector, CategoriesPage, openEdit … and 40 more._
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

> Generated by TokenCap - 2026-10-29T14:43:30.518Z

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

### package.json

| Field | Value |
| --- | --- |
| Bytes | 1311 |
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

### .tokencap/agent/architecture.md

| Field | Value |
| --- | --- |
| Bytes | 1077 |
| Score | 155 |
| Why | changed, high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-10-29T14:43:30.498Z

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
| **Frontend** | 96 | [HIGH] HIGH | `page.tsx` |
| **API** | 31 | [HIGH] HIGH | `route.ts` |
| **Utilities** | 28 | [MEDIUM] MEDIUM | `image-actions.ts` |
| **Unclassified** | 25 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **Test (env)** | 18 | [HIGH] HIGH | `env.ts` |
| **Database** | 11 | [MEDIUM] MEDIUM | `schema-invariants.yaml` |
| **Cache (logger)** | 10 | [HIGH] HIGH | `logger.ts` |
| **Testing** | 10 | [LOW] LOW | `test-download.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
| **Authentication** | 7 | [HIGH] HIGH | `page.tsx` |
```

### test/iafd-parsing.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4330 |
| Score | 138 |
| Why | changed, test |
| Status | Full content |


```ts
import assert from 'node:assert'
import {
  formatIsoBirthday,
  formatHeightString,
  formatWeightString,
  resolveCountryOfBirth,
  resolveEthnicity,
  formatIafdDescription,
} from '../lib/services/iafd-service'
import { parseDescription } from '../lib/utils/parse-profile-description'

async function runTests() {
  console.log('🧪 Running IAFD Service & Parser Tests...\n')

  // 1. Birthday parsing
  assert.strictEqual(formatIsoBirthday('January 9, 2000'), '2000-01-09')
  assert.strictEqual(formatIsoBirthday('March 4, 1985'), '1985-03-04')
  assert.strictEqual(formatIsoBirthday('Dec 25, 1999'), '1999-12-25')
  console.log('✅ formatIsoBirthday passed')

  // 2. Height parsing
  assert.strictEqual(formatHeightString('5 feet, 2 inches (157 cm)'), '157 cm (5 feet 2 inches)')
  assert.strictEqual(formatHeightString('158 cm'), '158 cm (5 feet 2 inches)')
  assert.strictEqual(formatHeightString("5'7\""), '170 cm (5 feet 7 inches)')
  console.log('✅ formatHeightString passed')

  // 3. Weight parsing
  assert.strictEqual(formatWeightString('112 lbs (51 kg)'), '51 kg (112 lbs)')
  assert.strictEqual(formatWeightString('51 kg'), '51 kg (112 lbs)')
  assert.strictEqual(formatWeightString('112 lbs'), '51 kg (112 lbs)')
  console.log('✅ formatWeightString passed')

  // 4. Country of birth resolution
  assert.strictEqual(resolveCountryOfBirth('Miami, FL'), 'United States')
  assert.strictEqual(resolveCountryOfBirth('Los Angeles, California'), 'United States')
  assert.strictEqual(resolveCountryOfBirth('Sydney, Australia'), 'Australia')
  assert.strictEqual(resolveCountryOfBirth('Prague, Czech Republic'), 'Czech Republic')
  console.log('✅ resolveCountryOfBirth passed')

  // 5. Ethnicity resolution
  assert.strictEqual(resolveEthnicity('Caucasian'), 'White')
  assert.strictEqual(resolveEthnicity('Black'), 'Black')
  assert.strictEqual(resolveEthnicity('Asian'), 'Asian')
  console.log('✅ resolveEthnicity passed')

  // 6. User sample parsing via parseDescription
  const userSample = `Aliases:
Dylann Vox, Dylan Vox, Dylan Voxe
Links:
https://www.iafd.com/person.rme/id=4bf65935-c38e-433c-a884-75e935e6d033
Gender:
Female
Country of birth:
United States
Ethnicity:
White
Nationality:
American

for pornstars


Birthday:
2000-01-09
Height:
158 cm (5 feet 2 inches)
Weight:
51 kg (112 lbs)
Hair color:
Blonde
Tattoos:
Yes
Breast size:
34DD-24-34
Breast type:
Fake Tits`

  const parsed = parseDescription(userSample)
  assert.strictEqual(parsed.stats['Aliases'], 'Dylann Vox, Dylan Vox, Dylan Voxe')
  assert.strictEqual(parsed.stats['Gender'], 'Female')
  assert.strictEqual(parsed.stats['Country of birth'], 'United States')
  assert.strictEqual(parsed.stats['Ethnicity'], 'White')
  assert.strictEqual(parsed.stats['Nationality'], 'American')
  assert.strictEqual(parsed.stats['Birthday'], '2000-01-09')
  assert.strictEqual(parsed.stats['Height'], '158 cm (5 feet 2 inches)')
  assert.strictEqual(parsed.stats['Weight'], '51 kg (112 lbs)')
  assert.strictEqual(parsed.stats['Hair Color'], 'Blonde')
  assert.strictEqual(parsed.stats['Tattoos'], 'Yes')
  assert.strictEqual(parsed.stats['Breast size'], '34DD-24-34')
  assert.strictEqual(parsed.stats['Breast type'], 'Fake Tits')
  console.log('✅ parseDescription user sample test passed')

  // 7. formatIafdDescription round-trip
  const formatted = formatIafdDescription({
    aliases: ['Dylan Vox', 'Dylan Voxe'],
    links: ['https://www.iafd.com/person.rme/id=123'],
    gender: 'Female',
    countryOfBirth: 'United States',
    ethnicity: 'White',
    nationality: 'American',
    birthday: '2000-01-09',
    height: '158 cm (5 feet 2 inches)',
    weight: '51 kg (112 lbs)',
    hairColor: 'Blonde',
    tattoos: 'Yes',
    breastSize: '34DD-24-34',
    breastType: 'Fake Tits',
  })

  const roundTripParsed = parseDescription(formatted)
  assert.strictEqual(roundTripParsed.stats['Aliases'], 'Dylan Vox, Dylan Voxe')
  assert.strictEqual(roundTripParsed.stats['Birthday'], '2000-01-09')
  assert.strictEqual(roundTripParsed.stats['Breast size'], '34DD-24-34')
  assert.strictEqual(roundTripParsed.stats['Breast type'], 'Fake Tits')
  console.log('✅ formatIafdDescription round-trip passed')

  console.log('\n🎉 ALL TESTS PASSED!\n')
}

runTests().catch((err) => {
  console.error('❌ Test failed:', err)
  process.exit(1)
})
```

### .tokencap/agent/agent-pack.md

| Field | Value |
| --- | --- |
| Bytes | 6794 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Pack - my-project

> This file was auto-generated by **TokenCap v0.8**.
> Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
> to give the AI agent full project intelligence before it touches any code.

**Generated:** 2026-10-29T14:43:30.508Z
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

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, API, Utilities, Unclassified, Test (env).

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
- `lib/offline/types.ts`
- `.github/workflows/sync-pornhub-ranks.yml`
- `.tokencap/constitution/api-contracts.yaml`
- `.tokencap/constitution/constitution.yaml`
- `.tokencap/constitution/schema-invariants.yaml`
- `app/(public)/models/[slug]/loading.tsx`

---

## 5. High-Risk Areas

- [HIGH] **Frontend** - HIGH: Frontend contains 96 modules with elevated risk.
- [HIGH] **Authentication** - HIGH: Authentication controls access to the entire application. Bugs here cause security breaches.
- [HIGH] **Unclassified: app/(public)/models/[slug]** - HIGH: Unclassified: app/(public)/models/[slug] contains 1 modules with elevated risk.
- [HIGH] **Unclassified: app/(public)/models** - HIGH: Unclassified: app/(public)/models contains 1 modules with elevated risk.
- [HIGH] **API** - HIGH: API layer is the public contract. Breaking changes here break all consumers.
- [HIGH] **Test (env)** - HIGH: Test (env) contains 18 modules with elevated risk. Most-connected file: env.ts (13 importers).

---

## 6. Review Rules

When any of these files change, review ALL files in the group together:

### [HIGH] Frontend Review Group

Shared dependency chain (96 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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

Shared dependency chain (31 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

- `app/api/admin/celebrities/[id]/route.ts`
- `app/api/admin/celebrities/route.ts`
- `app/api/admin/creators/[id]/route.ts`
- `app/api/admin/creators/route.ts`
- `app/api/admin/indexnow/route.ts`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/iafd/route.ts`
- `app/api/admin/models/iafd/sync-all/route.ts`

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
- Offline (db)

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
- `lib/offline/types.ts`

Start here. Work methodically. Ask before making assumptions about intent.
```

### .tokencap/agent/allowed-context.json

| Field | Value |
| --- | --- |
| Bytes | 4166 |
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
    "app/(public)/2257/page*",
    "app/(public)/categories/[slug]/page*",
    "app/(public)/categories/page*",
    "app/(public)/celebrities/page*",
    "app/(public)/celebrity/[slug]/page*",
    "app/(public)/celebrity/page*",
    "app/(public)/contact/page*",
    "app/(public)/creator/[slug]/page*",
    "app/(public)/creator/page*",
    "app/(public)/creators/page*",
    "app/(public)/dmca/page*",
    "app/(public)/favorites/page*",
    "app/(public)/leaderboard/page*",
    "app/(public)/models/[slug]/page*",
    "app/(public)/models/page*",
    "app/(public)/page*",
    "app/(public)/photo/[id]/page*",
    "app/(public)/pornstar/page*",
    "app/(public)/privacy/page*",
    "app/(public)/profile/page*",
    "app/(public)/register/page*",
    "app/(public)/tags/[slug]/page*",
    "app/(public)/tags/page*",
    "app/(public)/terms/page*",
    "app/(public)/upload/page*",
    "app/(public)/user/[id]/page*",
    "app/(public)/videos/page*",
    "app/admin/**",
    "app/layout*",
    "components/**"
  ],
  "authentication": [
    "app/(public)/login/page*",
    "app/api/auth/login/route*",
    "app/api/auth/logout/route*",
    "app/api/auth/register/route*",
    "app/auth/callback/route*",
    "components/auth-form*",
    "lib/auth-admin*"
  ],
  "api": [
    "app/api/admin/celebrities/[id]/route*",
    "app/api/admin/celebrities/route*",
    "app/api/admin/creators/[id]/route*",
    "app/api/admin/creators/route*",
    "app/api/admin/indexnow/route*",
    "app/api/admin/models/[id]/route*",
    "app/api/admin/models/iafd/route*",
    "app/api/admin/models/iafd/sync-all/route*",
    "app/api/admin/models/route*",
    "app/api/admin/models/sync-ranks/route*",
    "app/api/admin/upload/route*",
    "app/api/contact/route*",
    "app/api/cron/sync-pornhub-ranks/route*",
    "app/api/events/route*",
    "app/api/feedback/route*",
    "app/api/health/route*",
    "app/api/images/related/route*",
    "app/api/images/route*",
    "app/api/models/[slug]/route*",
    "app/api/models/route*",
    "app/api/pornpics/gallery/route*",
    "app/api/pornpics/image-proxy/route*",
    "app/api/pornpics/pornstar/route*",
    "app/api/pornpics/route*",
    "app/api/pornpics/search/route*",
    "app/api/recommendations/route*",
    "app/api/search/suggestions/route*",
    "app/api/upload/route*",
    "app/feed.xml/route*",
    "app/sitemap-images.xml/route*"
  ],
  "test-env": [
    "components/favorite-count-badge*",
    "lib/actions/**",
    "lib/hooks/use-image-reactions*",
    "test/**"
  ],
  "cache-logger": [
    "lib/cache/**"
  ],
  "queries-keys": [
    "lib/queries/**"
  ],
  "database": [
    ".tokencap/constitution/schema-invariants*",
    "components/**",
    "lib/actions/model-actions*",
    "scripts/test-tools/recommendation-sql-test*"
  ],
  "components-offline-provider": [
    "components/**"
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
  "offline-db": [
    "lib/offline/**"
  ],
  "test-reputation": [
    "lib/reputation*",
    "test/**"
  ],
  "services-iafd-service": [
    "lib/services/iafd-service*",
    "lib/utils/parse-profile-description*",
    "scripts/sync-iafd-data*",
    "test/iafd-parsing.test*"
  ],
  "dashboard": [
    "components/admin-upload-chart*"
  ],
  "components-explore-app": [
    "components/explore-app*",
    "lib/utils*",
    "test/gallery-sort-randomization.test*"
  ],
  "ui-cld-image": [
    "components/ui/cld-image*",
    "test/lcp-image-optimization.test*"
  ],
  "actions-auth-actions": [
    "lib/actions/auth-actions*",
    "test/auth-flow.test*"
  ],
  "recommendation-guest-profile": [
    "lib/recommendation/guest-profile*",
    "test/guest-viewer-modal.test*"
  ],
  "services-pornhub-rank-sync": [
    "lib/services/pornhub-rank-sync*",
    "scripts/sync-pornhub-ranks*"
  ],
  "testing": [
    "scratch/test-download*",
    "scripts/**"
  ],
  "services": [
    "scripts/generate-favicons*"
  ]
}
```

### .tokencap/agent/context-manifest.json

| Field | Value |
| --- | --- |
| Bytes | 9197 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "1.0.0",
  "generatedAt": "2026-10-29T14:43:30.524Z",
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
    "test-(env)",
    "cache-(logger)",
    "queries-(keys)",
    "database",
    "components-(offline-provider)",
    "utilities",
    "config",
    "offline-(db)",
    "test-(reputation)",
    "services-(iafd-service)",
    "dashboard",
    "components-(explore-app)",
    "ui-(cld-image)",
    "actions-(auth-actions)",
    "recommendation-(guest-profile)",
    "services-(pornhub-rank-sync)",
    "testing",
    "services"
  ],
  "criticalFiles": [
    "test/env.ts",
    "lib/queries/keys.ts",
    "lib/cache/logger.ts",
    "lib/cache/keys.ts",
    "lib/offline/types.ts",
    ".github/workflows/sync-pornhub-ranks.yml",
    ".tokencap/constitution/api-contracts.yaml",
    ".tokencap/constitution/constitution.yaml",
    ".tokencap/constitution/schema-invariants.yaml",
    "app/(public)/models/[slug]/loading.tsx"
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
      "cluster": "test-(env)",
      "level": "HIGH"
    },
    {
      "cluster": "cache-(logger)",
      "level": "HIGH"
    },
    {
      "cluster": "queries-(keys)",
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
      "name": "Test (env) Review Group",
      "fileCount": 11
    },
    {
      "name": "Cache (logger) Review Group",
      "fileCount": 10
    },
    {
      "name": "Queries (keys) Review Group",
      "fileCount": 8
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
      "app/(public)/2257/page*",
      "app/(public)/categories/[slug]/page*",
      "app/(public)/categories/page*",
      "app/(public)/celebrities/page*",
      "app/(public)/celebrity/[slug]/page*",
      "app/(public)/celebrity/page*",
      "app/(public)/contact/page*",
      "app/(public)/creator/[slug]/page*",
      "app/(public)/creator/page*",
      "app/(public)/creators/page*",
      "app/(public)/dmca/page*",
      "app/(public)/favorites/page*",
      "app/(public)/leaderboard/page*",
      "app/(public)/models/[slug]/page*",
      "app/(public)/models/page*",
      "app/(public)/page*",
      "app/(public)/photo/[id]/page*",
      "app/(public)/pornstar/page*",
      "app/(public)/privacy/page*",
      "app/(public)/profile/page*",
      "app/(public)/register/page*",
      "app/(public)/tags/[slug]/page*",
      "app/(public)/tags/page*",
      "app/(public)/terms/page*",
      "app/(public)/upload/page*",
      "app/(public)/user/[id]/page*",
      "app/(public)/videos/page*",
      "app/admin/**",
      "app/layout*",
      "components/**"
    ],
    "authentication": [
      "app/(public)/login/page*",
      "app/api/auth/login/route*",
      "app/api/auth/logout/route*",
      "app/api/auth/register/route*",
      "app/auth/callback/route*",
      "components/auth-form*",
      "lib/auth-admin*"
    ],
    "api": [
      "app/api/admin/celebrities/[id]/route*",
      "app/api/admin/celebrities/route*",
      "app/api/admin/creators/[id]/route*",
      "app/api/admin/creators/route*",
      "app/api/admin/indexnow/route*",
      "app/api/admin/models/[id]/route*",
      "app/api/admin/models/iafd/route*",
      "app/api/admin/models/iafd/sync-all/route*",
      "app/api/admin/models/route*",
      "app/api/admin/models/sync-ranks/route*",
      "app/api/admin/upload/route*",
      "app/api/contact/route*",
      "app/api/cron/sync-pornhub-ranks/route*",
      "app/api/events/route*",
      "app/api/feedback/route*",
      "app/api/health/route*",
      "app/api/images/related/route*",
      "app/api/images/route*",
      "app/api/models/[slug]/route*",
      "app/api/models/route*",
      "app/api/pornpics/gallery/route*",
      "app/api/pornpics/image-proxy/route*",
      "app/api/pornpics/pornstar/route*",
      "app/api/pornpics/route*",
      "app/api/pornpics/search/route*",
      "app/api/recommendations/route*",
      "app/api/search/suggestions/route*",
      "app/api/upload/route*",
      "app/feed.xml/route*",
      "app/sitemap-images.xml/route*"
    ],
    "test-env": [
      "components/favorite-count-badge*",
      "lib/actions/**",
      "lib/hooks/use-image-reactions*",
      "test/**"
    ],
    "cache-logger": [
      "lib/cache/**"
    ],
    "queries-keys": [
      "lib/queries/**"
    ],
    "database": [
      ".tokencap/constitution/schema-invariants*",
      "components/**",
      "lib/actions/model-actions*",
      "scripts/test-tools/recommendation-sql-test*"
    ],
    "components-offline-provider": [
      "components/**"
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
    "offline-db": [
      "lib/offline/**"
    ],
    "test-reputation": [
      "lib/reputation*",
      "test/**"
    ],
    "services-iafd-service": [
      "lib/services/iafd-service*",
      "lib/utils/parse-profile-description*",
      "scripts/sync-iafd-data*",
      "test/iafd-parsing.test*"
    ],
    "dashboard": [
      "components/admin-upload-chart*"
    ],
    "components-explore-app": [
      "components/explore-app*",
      "lib/utils*",
      "test/gallery-sort-randomization.test*"
    ],
    "ui-cld-image": [
      "components/ui/cld-image*",
      "test/lcp-image-optimization.test*"
    ],
    "actions-auth-actions": [
      "lib/actions/auth-actions*",
      "test/auth-flow.test*"
    ],
    "recommendation-guest-profile": [
      "lib/recommendation/guest-profile*",
      "test/guest-viewer-modal.test*"
    ],
    "services-pornhub-rank-sync": [
      "lib/services/pornhub-rank-sync*",
      "scripts/sync-pornhub-ranks*"
    ],
    "testing": [
      "scratch/test-download*",
      "scripts/**"
    ],
    "services": [
      "scripts/generate-favicons*"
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
    "test-(env)": [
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
    "unclassified:-.tokencap/constitution": [
      "architecture.md",
      "rules.md"
    ],
    "database": [
      "architecture.md",
      "rules.md"
    ],
    "components-(offline-provider)": [
      "architecture.md",
      "rules.md"
    ],
    "utilities": [
      "architecture.md",
      "rules.md"
    ],
    "config": [
      "architecture.md",
      "rules.md"
    ],
    "offline-(db)": [
      "architecture.md",
      "rules.md"
    ],
    "test-(reputation)": [
      "architecture.md",
      "rules.md"
    ],
    "services-(iafd-service)": [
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
| Bytes | 2506 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Model Instructions - my-project

> Generated by TokenCap v1.0.0 - 2026-10-29T14:43:30.522Z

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
- **Frontend** -> `app/(public)/2257/page*, app/(public)/categories/[slug]/page*`
- **Authentication** -> `app/(public)/login/page*, app/api/auth/login/route*`
- **Api** -> `app/api/admin/celebrities/[id]/route*, app/api/admin/celebrities/route*`
- **Test env** -> `components/favorite-count-badge*, lib/actions/**`
- **Cache logger** -> `lib/cache/**`
- **Queries keys** -> `lib/queries/**`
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
| Bytes | 4136 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Review Rules - my-project

> Generated by TokenCap v0.8 - 2026-10-29T14:43:30.501Z
> When reviewing changes in any of these groups, review ALL listed files together.

---

## Frontend Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (96 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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

**Reason:** Shared dependency chain (31 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

**Review Together:**

- `app/api/admin/celebrities/[id]/route.ts`
- `app/api/admin/celebrities/route.ts`
- `app/api/admin/creators/[id]/route.ts`
- `app/api/admin/creators/route.ts`
- `app/api/admin/indexnow/route.ts`
- `app/api/admin/models/[id]/route.ts`
- `app/api/admin/models/iafd/route.ts`
- `app/api/admin/models/iafd/sync-all/route.ts`
- `app/api/admin/models/route.ts`
- `app/api/admin/models/sync-ranks/route.ts`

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
| Bytes | 4615 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Risk Map - my-project

> Generated by TokenCap v0.8 - 2026-10-29T14:43:30.503Z

---

## Summary

[HIGH] **HIGH clusters:** Frontend, Authentication, Unclassified: app/(public)/models/[slug], Unclassified: app/(public)/models, API, Test (env), Cache (logger), Queries (keys)

---

## Risk Areas

### [HIGH] Frontend

**Risk Level:** HIGH

**Why:** Frontend contains 96 modules with elevated risk.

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

### [MEDIUM] Unclassified: .tokencap/constitution

**Risk Level:** MEDIUM

**Why:** Unclassified: .tokencap/constitution contains 2 modules with elevated risk.

**Key Files:**

- `.tokencap/constitution/api-contracts.yaml`
- `.tokencap/constitution/constitution.yaml`

### [MEDIUM] Database

**Risk Level:** MEDIUM

**Why:** Database layer holds all persistent state. Schema changes can corrupt or lose data.

**Key Files:**

- `.tokencap/constitution/schema-invariants.yaml`
- `components/add-model-modal.tsx`
- `components/model-card.tsx`
- `components/model-form.tsx`
- `components/model-gallery.tsx`

### [MEDIUM] Components (offline-provider)

**Risk Level:** MEDIUM

**Why:** Components (offline-provider) contains 4 modules with elevated risk. Most-connected file: offline-provider.tsx (2 importers).

**Key Files:**

- `components/offline-banner.tsx`
- `components/providers/offline-provider.tsx`
- `components/offline-sync-indicator.tsx`
- `components/ui/button.tsx`

### [MEDIUM] Utilities

**Risk Level:** MEDIUM

**Why:** Utilities contains 28 modules with elevated risk.

**Key Files:**

- `lib/actions/image-actions.ts`
- `lib/actions/taxonomy-actions.ts`
- `lib/actions/user-actions.ts`
- `lib/admin-guard.ts`
- `lib/cloudinary.ts`

### [MEDIUM] Config

**Risk Level:** MEDIUM

**Why:** Configuration controls runtime behavior. Misconfiguration causes outages.

**Key Files:**

- `lib/constants/admin-templates.ts`
- `next-env.d.ts`
- `next.config.mjs`
- `postcss.config.mjs`

### [MEDIUM] Offline (db)

**Risk Level:** MEDIUM

**Why:** Offline (db) contains 5 modules with elevated risk. Most-connected file: db.ts (3 importers).

**Key Files:**

- `lib/offline/actions.ts`
- `lib/offline/db.ts`
- `lib/offline/types.ts`
- `lib/offline/cache-store.ts`
- `lib/offline/sync-engine.ts`

### [MEDIUM] Test (reputation)

**Risk Level:** MEDIUM

**Why:** Test (reputation) contains 3 modules with elevated risk. Most-connected file: reputation.ts (2 importers).

**Key Files:**

- `lib/reputation.ts`
- `test/leaderboard.test.ts`
- `test/reputation-ranking.test.ts`

### [MEDIUM] Services (iafd-service)

**Risk Level:** MEDIUM

**Why:** Services (iafd-service) contains 4 modules with elevated risk. Most-connected file: iafd-service.ts (2 importers).

**Key Files:**

- `lib/services/iafd-service.ts`
- `lib/utils/parse-profile-description.ts`
- `scripts/sync-iafd-data.ts`
- `test/iafd-parsing.test.ts`
```

### .tokencap/agent/rules.md

| Field | Value |
| --- | --- |
| Bytes | 2123 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Project Rules - my-project

> Generated by TokenCap v0.8 - 2026-10-29T14:43:30.499Z
> These rules are inferred automatically from the project structure and tech stack.

---

## Folder Conventions

### `services/`

**Rule:** Business logic belongs in services

**Example:** `lib/services/iafd-service.ts`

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
| Bytes | 2040 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Skills - my-project

> Generated by TokenCap v0.8 - 2026-10-29T14:43:30.505Z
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
- Offline (db)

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
- `lib/offline/types.ts`
- `.github/workflows/sync-pornhub-ranks.yml`
- `.tokencap/constitution/api-contracts.yaml`
- `.tokencap/constitution/constitution.yaml`
- `.tokencap/constitution/schema-invariants.yaml`
- `app/(public)/models/[slug]/loading.tsx`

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

> Generated by TokenCap v0.8 - 2026-10-29T14:43:30.496Z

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
| Bytes | 10719 |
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
    "app/admin/accounts/page.tsx",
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
    "app/admin/users/page.tsx",
    "app/layout.tsx",
    "components/add-celebrity-modal.tsx",
    "components/add-creator-modal.tsx",
    "components/admin-categories.tsx",
    "components/admin-iafd-sync-card.tsx",
    "components/admin-images.tsx",
    "components/admin-nav.tsx",
    "components/admin-pornpics-import-card.tsx",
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
    "components/grid-size-selector.tsx",
    "components/image-skeleton.tsx",
    "components/image-viewer-modal.tsx",
    "components/legal/legal-page-shell.tsx",
    "components/matrix-coming-soon.tsx",
    "components/photo-engagement-bar.tsx",
    "components/photo-owner-edit-button.tsx",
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
    "components/sponsor-cta.tsx",
    "components/tag-combobox.tsx",
    "components/user-edit-image-modal.tsx",
    "components/user-icon.tsx",
    "components/user-management.tsx",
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
    "app/api/admin/models/iafd/route.ts",
    "app/api/admin/models/iafd/sync-all/route.ts",
    "app/api/admin/models/route.ts",
    "app/api/admin/models/sync-ranks/route.ts",
    "app/api/admin/pornpics/import/route.ts",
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
    "app/api/pornpics/gallery/route.ts",
    "app/api/pornpics/image-proxy/route.ts",
    "app/api/pornpics/pornstar/route.ts",
    "app/api/pornpics/route.ts",
    "app/api/pornpics/search/route.ts",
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
  "components (offline-provider)": [
    "components/offline-banner.tsx",
    "components/providers/offline-provider.tsx",
    "components/offline-sync-indicator.tsx",
    "components/ui/button.tsx"
  ],
  "utilities": [
    "lib/actions/image-actions.ts",
    "lib/actions/taxonomy-actions.ts",
    "lib/actions/user-actions.ts",
    "lib/admin-guard.ts",
    "lib/cloudinary.ts",
    "lib/data/avatar-styles.ts",
    "lib/data/gallery-queries.ts",
    "lib/data/public-gallery.ts",
    "lib/event-buffer.ts",
    "lib/hooks/use-column-count.ts",
    "lib/hooks/use-dwell-tracker.ts",
    "lib/hooks/use-favorite-counts.ts",
    "lib/normalize.ts",
    "lib/offline/network-status.ts",
    "lib/recommendation/diversity.ts",
    "lib/recommendation/feed-merge.ts",
    "lib/recommendation/personalized-feed.ts",
    "lib/recommendation/types.ts",
    "lib/search-history.ts",
    "lib/seo/image-seo.ts",
    "lib/seo/indexnow.ts",
    "lib/services/pornpics.ts",
    "lib/services/search-personalization.ts",
    "lib/services/search-ranking.ts",
    "lib/supabase/client.ts",
    "lib/supabase/public.ts",
    "lib/supabase/server.ts",
    "lib/supabase/unwrap.ts"
  ],
  "config": [
    "lib/constants/admin-templates.ts",
    "next-env.d.ts",
    "next.config.mjs",
    "postcss.config.mjs"
  ],
  "offline (db)": [
    "lib/offline/actions.ts",
    "lib/offline/db.ts",
    "lib/offline/types.ts",
    "lib/offline/cache-store.ts",
    "lib/offline/sync-engine.ts"
  ],
  "test (reputation)": [
    "lib/reputation.ts",
    "test/leaderboard.test.ts",
    "test/reputation-ranking.test.ts"
  ],
  "services (iafd-service)": [
    "lib/services/iafd-service.ts",
    "lib/utils/parse-profile-description.ts",
    "scripts/sync-iafd-data.ts",
    "test/iafd-parsing.test.ts"
  ],
  "dashboard": [
    "components/admin-upload-chart.tsx"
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
  "recommendation (guest-profile)": [
    "lib/recommendation/guest-profile.ts",
    "test/guest-viewer-modal.test.ts"
  ],
  "services (pornhub-rank-sync)": [
    "lib/services/pornhub-rank-sync.ts",
    "scripts/sync-pornhub-ranks.ts"
  ],
  "testing": [
    "scratch/test-download.ts",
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
| Bytes | 6487 |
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

CONST-API-006: /api/admin/models/iafd public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/iafd/route.ts

CONST-API-007: /api/admin/models/iafd/sync-all public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/iafd/sync-all/route.ts

CONST-API-008: /api/admin/models public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/route.ts

CONST-API-009: /api/admin/models/sync-ranks public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/sync-ranks/route.ts

CONST-API-010: /api/admin/models/[id] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/models/[id]/route.ts

CONST-API-011: /api/admin/pornpics/import public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/pornpics/import/route.ts

CONST-API-012: /api/admin/upload public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/admin/upload/route.ts

CONST-API-013: /api/auth/login public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/login/route.ts

CONST-API-014: /api/auth/logout public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/logout/route.ts

CONST-API-015: /api/auth/register public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/auth/register/route.ts

CONST-API-016: /api/contact public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/contact/route.ts

CONST-API-017: /api/cron/sync-pornhub-ranks public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/cron/sync-pornhub-ranks/route.ts

CONST-API-018: /api/events public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/events/route.ts

CONST-API-019: /api/feedback public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/feedback/route.ts

CONST-API-020: /api/health public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/health/route.ts

CONST-API-021: /api/images/related public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/related/route.ts

CONST-API-022: /api/images public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/route.ts

CONST-API-023: /api/models public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/route.ts

CONST-API-024: /api/models/[slug] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/[slug]/route.ts

CONST-API-025: /api/pornpics/gallery public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/pornpics/gallery/route.ts

CONST-API-026: /api/pornpics/image-proxy public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/pornpics/image-proxy/route.ts

CONST-API-027: /api/pornpics/pornstar public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/pornpics/pornstar/route.ts

CONST-API-028: /api/pornpics public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/pornpics/route.ts

CONST-API-029: /api/pornpics/search public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/pornpics/search/route.ts

CONST-API-030: /api/recommendations public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/recommendations/route.ts

CONST-API-031: /api/search/suggestions public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/search/suggestions/route.ts

CONST-API-032: /api/upload public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/upload/route.ts
```

### .tokencap/constitution/compliance-rules.md

| Field | Value |
| --- | --- |
| Bytes | 2101 |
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

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`

## 🔴 CONST-COMP-002 — CRITICAL

**GDPR compliance — personal data handling must preserve user rights (consent, erasure, portability).**

> **Why:** GDPR requires explicit consent for data collection, the right to erasure, and data portability. Removing these breaks legal compliance.

> **What breaks:** GDPR violation. Regulatory fines. User data rights cannot be exercised.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `app/(public)/dmca/page.tsx`

## 🔴 CONST-COMP-003 — CRITICAL

**Audit logging must always be written and never removed.**

> **Why:** Audit logs provide the immutable record required for compliance, forensic investigation, and regulatory review.

> **What breaks:** Compliance audit failures. Inability to investigate security incidents. Regulatory violations.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`

## 🟠 CONST-COMP-004 — HIGH

**SOC 2 — security event logging and access controls must remain intact.**

> **Why:** SOC 2 certification requires demonstrable evidence of security controls. Removing them revokes certification.

> **What breaks:** SOC 2 audit failure. Enterprise customer contracts voided.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `app/(public)/privacy/page.tsx`
```

### .tokencap/constitution/public-contracts.md

| Field | Value |
| --- | --- |
| Bytes | 11199 |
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

**/api/admin/models/iafd public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/iafd/route.ts`

## 🟠 CONST-API-007 — HIGH

**/api/admin/models/iafd/sync-all public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/iafd/sync-all/route.ts`

## 🟠 CONST-API-008 — HIGH

**/api/admin/models public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/route.ts`

## 🟠 CONST-API-009 — HIGH

**/api/admin/models/sync-ranks public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/sync-ranks/route.ts`

## 🟠 CONST-API-010 — HIGH

**/api/admin/models/[id] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/models/[id]/route.ts`

## 🟠 CONST-API-011 — HIGH

**/api/admin/pornpics/import public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/pornpics/import/route.ts`

## 🟠 CONST-API-012 — HIGH

**/api/admin/upload public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/admin/upload/route.ts`

## 🟠 CONST-API-013 — HIGH

**/api/auth/login public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/login/route.ts`

## 🟠 CONST-API-014 — HIGH

**/api/auth/logout public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/logout/route.ts`

## 🟠 CONST-API-015 — HIGH

**/api/auth/register public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/auth/register/route.ts`

## 🟠 CONST-API-016 — HIGH

**/api/contact public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/contact/route.ts`

## 🟠 CONST-API-017 — HIGH

**/api/cron/sync-pornhub-ranks public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/cron/sync-pornhub-ranks/route.ts`

## 🟠 CONST-API-018 — HIGH

**/api/events public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/events/route.ts`

## 🟠 CONST-API-019 — HIGH

**/api/feedback public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/feedback/route.ts`

## 🟠 CONST-API-020 — HIGH

**/api/health public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/health/route.ts`

## 🟠 CONST-API-021 — HIGH

**/api/images/related public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/related/route.ts`

## 🟠 CONST-API-022 — HIGH

**/api/images public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/route.ts`

## 🟠 CONST-API-023 — HIGH

**/api/models public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/route.ts`

## 🟠 CONST-API-024 — HIGH

**/api/models/[slug] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/[slug]/route.ts`

## 🟠 CONST-API-025 — HIGH

**/api/pornpics/gallery public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/pornpics/gallery/route.ts`

## 🟠 CONST-API-026 — HIGH

**/api/pornpics/image-proxy public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/pornpics/image-proxy/route.ts`

## 🟠 CONST-API-027 — HIGH

**/api/pornpics/pornstar public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/pornpics/pornstar/route.ts`

## 🟠 CONST-API-028 — HIGH

**/api/pornpics public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/pornpics/route.ts`

## 🟠 CONST-API-029 — HIGH

**/api/pornpics/search public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/pornpics/search/route.ts`

## 🟠 CONST-API-030 — HIGH

**/api/recommendations public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/recommendations/route.ts`

## 🟠 CONST-API-031 — HIGH

**/api/search/suggestions public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/search/suggestions/route.ts`

## 🟠 CONST-API-032 — HIGH

**/api/upload public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/upload/route.ts`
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

<!-- Managed by TokenCap. Generated 2026-10-29T14:43:37.705Z. -->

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

### .tokencap/stats.json

| Field | Value |
| --- | --- |
| Bytes | 11215 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": 2,
  "runCount": 29,
  "totalTokensSaved": 12086194,
  "lastBuildSavings": 561809,
  "lastBuildAt": "2026-10-29T14:43:28.704Z",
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
    5800000,
    6000000,
    6200000,
    6400000,
    6600000,
    6800000,
    7000000,
    7200000,
    7400000,
    7600000,
    7800000,
    8000000,
    8200000,
    8400000,
    8600000,
    8800000,
    9000000,
    9200000,
    9400000,
    9600000,
    9800000,
    10000000,
    10200000,
    10400000,
    10600000,
    10800000,
    11000000,
    11200000,
    11400000,
    11600000,
    11800000,
    12000000
  ],
  "newMilestones": [
    11600000,
    11800000,
    12000000
  ],
  "notice": "TokenCap has saved 12,086,194 context tokens across 29 builds.",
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
    },
    {
      "generatedAt": "2026-10-23T13:43:56.359Z",
      "profile": "balanced",
      "baselineTokens": 514392,
      "snapshotTokens": 45613,
      "savedTokens": 468779,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-23T14:26:29.624Z",
      "profile": "balanced",
      "baselineTokens": 520058,
      "snapshotTokens": 63865,
      "savedTokens": 456193,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-23T14:46:54.659Z",
      "profile": "balanced",
      "baselineTokens": 521581,
      "snapshotTokens": 64947,
      "savedTokens": 456634,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-28T05:35:43.781Z",
      "profile": "balanced",
      "baselineTokens": 555854,
      "snapshotTokens": 59687,
      "savedTokens": 496167,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-28T06:16:52.310Z",
      "profile": "balanced",
      "baselineTokens": 583453,
      "snapshotTokens": 28040,
      "savedTokens": 555413,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-28T13:03:47.474Z",
      "profile": "balanced",
      "baselineTokens": 586223,
      "snapshotTokens": 62659,
      "savedTokens": 523564,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-28T13:05:02.869Z",
      "profile": "balanced",
      "baselineTokens": 586100,
      "snapshotTokens": 53978,
      "savedTokens": 532122,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-29T14:13:20.089Z",
      "profile": "balanced",
      "baselineTokens": 598573,
      "snapshotTokens": 52191,
      "savedTokens": 546382,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-29T14:16:16.344Z",
      "profile": "balanced",
      "baselineTokens": 614057,
      "snapshotTokens": 56102,
      "savedTokens": 557955,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-29T14:31:01.990Z",
      "profile": "balanced",
      "baselineTokens": 616036,
      "snapshotTokens": 56466,
      "savedTokens": 559570,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-29T14:38:22.592Z",
      "profile": "balanced",
      "baselineTokens": 617707,
      "snapshotTokens": 55931,
      "savedTokens": 561776,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-10-29T14:43:28.704Z",
      "profile": "balanced",
      "baselineTokens": 621897,
      "snapshotTokens": 60088,
      "savedTokens": 561809,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    }
  ]
}
```

### app/admin/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 3555 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AdminDashboard } from '@/components/explore-app'
import { createAdminClient } from '@/lib/supabase/server'

import { IndexNowAdminCard } from '@/components/seo/indexnow-admin-card'
import { PornstarRankSyncCard } from '@/components/admin-pornstar-rank-sync-card'
import { IafdSyncCard } from '@/components/admin-iafd-sync-card'

import type { UploadActivityDay } from '@/components/admin-upload-chart'

export default async function AdminPage() {
  const supabase = await createAdminClient()

  // Calculate 30-day window upfront
  const now = new Date()
  const thirtyDaysAgo = new Date(now)
  thirtyDaysAgo.setDate(now.getDate() - 29)
  thirtyDaysAgo.setHours(0, 0, 0, 0)

  // Fetch counts and recent 30-day activity in parallel
  const [
    { count: publishedCount },
    { count: takenDownCount },
    { count: categoriesCount },
    { count: modelsCount },
    { count: celebritiesCount },
    { count: creatorsCount },
    { count: tagsCount },
    { count: usersCount },
    { data: recentImages },
  ] = await Promise.all([
    supabase.from('images').select('*', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('images').select('*', { count: 'exact', head: true }).eq('is_published', false),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('models').select('*', { count: 'exact', head: true }),
    supabase.from('celebrities').select('*', { count: 'exact', head: true }),
    supabase.from('creators').select('*', { count: 'exact', head: true }),
    supabase.from('tags').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('images').select('created_at').eq('is_published', true).gte('created_at', thirtyDaysAgo.toISOString()),
  ])

  // Pre-fill all 30 days in chronological order with exact dates
  const dayBuckets: Record<string, number> = {}
  const dateKeys: string[] = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(now.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    dayBuckets[key] = 0
    dateKeys.push(key)
  }

  ;(recentImages || []).forEach((img: any) => {
    if (img.created_at) {
      const key = new Date(img.created_at).toISOString().slice(0, 10)
      if (typeof dayBuckets[key] === 'number') {
        dayBuckets[key] += 1
      }
    }
  })

  const activityData: UploadActivityDay[] = dateKeys.map((dateStr) => {
    const d = new Date(dateStr + 'T12:00:00Z')
    const isToday = dateStr === now.toISOString().slice(0, 10)
    return {
      date: dateStr,
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      dayOfWeek: d.toLocaleDateString('en-US', { weekday: 'short' }),
      count: dayBuckets[dateStr] || 0,
      isToday,
    }
  })

  const maxCount = Math.max(...activityData.map((d) => d.count), 1)
  const libraryActivity = activityData.map((d) => Math.round((d.count / maxCount) * 100))

  const stats = {
    published: publishedCount || 0,
    takenDown: takenDownCount || 0,
    categories: categoriesCount || 0,
    models: modelsCount || 0,
    celebrities: celebritiesCount || 0,
    creators: creatorsCount || 0,
    tags: tagsCount || 0,
    users: usersCount || 0,
  }

  return (
    <AdminDashboard stats={stats} libraryActivity={libraryActivity} activityData={activityData}>
      <div className="mt-8 space-y-6">
        <IafdSyncCard />
        <PornstarRankSyncCard />
        <IndexNowAdminCard />
      </div>
    </AdminDashboard>
  )
}
```

### app/api/admin/upload/route.ts

| Field | Value |
| --- | --- |
| Bytes | 7775 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { getAdminUser } from '@/lib/admin-guard'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'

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
  'image/avif',
])

export async function POST(request: Request) {
  try {
    // Same admin check as the server actions
    const user = await getAdminUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const title = ((formData.get('title') as string | null) ?? '').trim()
    const altText = ((formData.get('altText') as string | null) ?? '').trim()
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
        alt_text: altText || null,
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

### components/admin-iafd-sync-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 6389 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState } from 'react'
import { Sparkles, CheckCircle2, AlertCircle, Loader2, RefreshCw, Terminal, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ModelUpdate {
  name: string
  slug: string
  id: string
}

interface IafdSyncResult {
  success: boolean
  message: string
  totalModels?: number
  updatedCount?: number
  skippedCount?: number
  failedCount?: number
  timestamp?: string
  updatedModels?: ModelUpdate[]
  error?: string
}

export function IafdSyncCard() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<IafdSyncResult | null>(null)

  const handleSyncAll = async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/models/iafd/sync-all', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ forceAll: false }),
      })
      const data = await res.json()
      setResult(data)
    } catch (err: any) {
      setResult({
        success: false,
        message: err?.message || 'Failed to communicate with IAFD sync endpoint',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Sparkles className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground">IAFD Performer Metadata Sync</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/10 px-2 py-0.5 text-xs font-medium text-purple-400 border border-purple-500/20">
                <Database className="size-3" /> www.iafd.com
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Syncs pornstar aliases, birthdays, height, weight, hair color, tattoos, breast size, breast type, and nationality from the Internet Adult Film Database.
            </p>
          </div>
        </div>

        <Button
          onClick={handleSyncAll}
          disabled={loading}
          className="shrink-0 gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md transition"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Syncing with IAFD...
            </>
          ) : (
            <>
              <RefreshCw className="size-4" /> Sync IAFD (All)
            </>
          )}
        </Button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs border-t border-border/60 pt-4">
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Terminal className="size-3.5 text-muted-foreground/70" /> Terminal CLI Command
          </span>
          <code className="text-purple-400 font-mono text-[11px] bg-purple-500/10 px-1.5 py-0.5 rounded">
            npm run sync:iafd -- --sync-all
          </code>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Database className="size-3.5 text-muted-foreground/70" /> Target Database
          </span>
          <span className="text-muted-foreground font-mono text-[11px]">
            Supabase Models (Descriptions &amp; Stats)
          </span>
        </div>
      </div>

      {result && (
        <div
          className={`mt-4 rounded-xl border p-3.5 text-xs ${
            result.success
              ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400'
              : 'border-destructive/20 bg-destructive/5 text-destructive'
          }`}
        >
          <div className="flex items-start gap-2">
            {result.success ? (
              <CheckCircle2 className="size-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="size-4 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="font-medium text-foreground">{result.message}</p>
              {result.success && typeof result.updatedCount === 'number' && (
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                  <span>Total Models: <strong className="text-foreground">{result.totalModels}</strong></span>
                  <span>Updated with IAFD: <strong className="text-purple-400">{result.updatedCount}</strong></span>
                  <span>Already Up-to-Date: <strong className="text-foreground">{result.skippedCount}</strong></span>
                  {result.failedCount ? (
                    <span>Not on IAFD: <strong className="text-amber-400">{result.failedCount}</strong></span>
                  ) : null}
                </div>
              )}
              {result.updatedModels && result.updatedModels.length > 0 && (
                <div className="mt-2 pt-2 border-t border-border/40">
                  <p className="text-[11px] font-medium text-foreground mb-1">Updated Performers:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.updatedModels.slice(0, 10).map((m) => (
                      <span
                        key={m.id}
                        className="rounded bg-purple-500/10 px-2 py-0.5 text-[11px] text-purple-300 font-mono"
                      >
                        {m.name}
                      </span>
                    ))}
                    {result.updatedModels.length > 10 && (
                      <span className="text-[11px] text-muted-foreground self-center">
                        +{result.updatedModels.length - 10} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
```

### components/admin-nav.tsx

| Field | Value |
| --- | --- |
| Bytes | 5048 |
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
    <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-border p-6 md:flex">
      <Link
        href="/admin"
        className="flex items-center gap-2 font-semibold transition hover:opacity-90"
        style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
      >
        <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />
        HotPicsHub Studio
      </Link>

      <nav className="mt-10 flex flex-col gap-1.5 text-sm">
        {ADMIN_NAV_ITEMS.map((link) => {
          const isActive = isNavActive(link.href, effectivePath)
          const Icon = link.icon
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium transition ${
                isActive
                  ? 'bg-muted text-foreground font-semibold shadow-sm'
                  : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
              }`}
            >
              <Icon className="size-4 shrink-0" />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto pt-8 border-t border-border/60">
        <Link
          href="/"
          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-muted/50 hover:text-foreground"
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

### lib/constants/admin-templates.ts

| Field | Value |
| --- | --- |
| Bytes | 187 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
export const DEFAULT_ABOUT_TEMPLATE = `Aliases:
Gender: Female
Country of birth:
Ethnicity:
Nationality:
Birthday:
Height:
Weight:
Hair color:
Tattoos:
Breast size:
Breast type:
Links:
`
```

### lib/utils/parse-profile-description.ts

| Field | Value |
| --- | --- |
| Bytes | 3626 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
export function getCanonicalStatKey(candidateKey: string): string {
  if (/^figure\s*measurements?$/i.test(candidateKey)) {
    return 'Figure Measurements'
  }
  if (/^(body\s*measurements?|measurements?)$/i.test(candidateKey)) {
    return 'Body Measurements'
  }
  if (/^(breast\s*size|bra\s*size)$/i.test(candidateKey)) {
    return 'Breast size'
  }
  if (/^(breast\s*type|boob\s*type)$/i.test(candidateKey)) {
    return 'Breast type'
  }
  if (/^(hair\s*color|hair)$/i.test(candidateKey)) {
    return 'Hair Color'
  }
  if (/^(eye\s*color|eyes)$/i.test(candidateKey)) {
    return 'Eye Color'
  }
  if (/^(country\s*of\s*birth|birthplace|birth\s*place)$/i.test(candidateKey)) {
    return 'Country of birth'
  }
  if (/^(date\s*of\s*birth|dob|birthday)$/i.test(candidateKey)) {
    return 'Birthday'
  }
  if (/^(aliases|aka|also\s*known\s*as)$/i.test(candidateKey)) {
    return 'Aliases'
  }
  if (/^(gender|sex)$/i.test(candidateKey)) {
    return 'Gender'
  }
  if (/^ethnicity$/i.test(candidateKey)) {
    return 'Ethnicity'
  }
  if (/^nationality$/i.test(candidateKey)) {
    return 'Nationality'
  }
  if (/^tattoos?$/i.test(candidateKey)) {
    return 'Tattoos'
  }
  if (/^piercings?$/i.test(candidateKey)) {
    return 'Piercings'
  }
  if (/^(links?|website|social)$/i.test(candidateKey)) {
    return 'Links'
  }
  if (/^known\s*for$/i.test(candidateKey)) {
    return 'Known For'
  }
  return candidateKey
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
}

export function parseDescription(description: string) {
  if (!description) return { stats: {}, text: '' }
  const rawLines = description.split('\n')
  const stats: Record<string, string> = {}
  const textLines: string[] = []

  let pendingKey: string | null = null

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i].trim()
    if (!line) {
      pendingKey = null
      continue
    }

    // Check if line contains "Key:" or "Key: Value"
    const colonIdx = line.indexOf(':')
    if (colonIdx > 0 && colonIdx <= 35) {
      const candidateKey = line.substring(0, colonIdx).trim()
      let val = line.substring(colonIdx + 1).trim()

      const isBioHeader = /^(about|bio|biography|description|info|information|summary|overview)$/i.test(candidateKey)
      const isValidKey = /^[A-Za-z\s_-]+$/.test(candidateKey)

      if (!isBioHeader && isValidKey) {
        if (val) {
          // Strip helper/hint text like "(bust-waist-hips)", "(breast-waist-hips)", etc.
          val = val.replace(/\((?:breast|bust|waist|hips)[^)]*\)/gi, '').trim()
          if (val) {
            const canonicalKey = getCanonicalStatKey(candidateKey)
            stats[canonicalKey] = val
            pendingKey = null
            continue
          }
        } else {
          // Value is on the next line(s)
          pendingKey = candidateKey
          continue
        }
      }
    }

    // If there is a pending key from previous line (e.g. "Aliases:\nDylann Vox...")
    if (pendingKey) {
      const canonicalKey = getCanonicalStatKey(pendingKey)
      if (canonicalKey === 'Links') {
        stats['Links'] = stats['Links'] ? `${stats['Links']}, ${line}` : line
      } else {
        stats[canonicalKey] = line
        pendingKey = null
      }
      continue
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

### scripts/sync-iafd-data.ts

| Field | Value |
| --- | --- |
| Bytes | 6168 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
/**
 * scripts/sync-iafd-data.ts
 *
 * Standalone Node.js CLI script to fetch and sync performer metadata from www.iafd.com.
 *
 * Usage:
 *   npx tsx scripts/sync-iafd-data.ts "Dylan Vox"
 *   npx tsx scripts/sync-iafd-data.ts "Angela White" --update-db
 *   npx tsx scripts/sync-iafd-data.ts --sync-all
 */

import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'
import { searchIafd, fetchPerformerBio, syncAllIafdModels } from '../lib/services/iafd-service'

// ---------------------------------------------------------------------------
// 1. Environment Loading (.env.local fallback)
// ---------------------------------------------------------------------------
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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

function getSupabase() {
  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error('Supabase URL or Service Key missing in environment.')
  }
  return createClient(supabaseUrl, supabaseServiceKey)
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}

async function main() {
  const args = process.argv.slice(2)
  const isSyncAll = args.includes('--sync-all')
  const shouldUpdateDb = args.includes('--update-db') || isSyncAll
  const queryArgs = args.filter((a) => !a.startsWith('--'))
  const query = queryArgs.join(' ').trim()

  console.log('='.repeat(65))
  console.log('🌟 IAFD Performer Metadata Sync Tool')
  console.log('='.repeat(65))

  if (!query && !isSyncAll) {
    console.log(`
Usage:
  npx tsx scripts/sync-iafd-data.ts "<Performer Name>" [--update-db]
  npx tsx scripts/sync-iafd-data.ts --sync-all

Examples:
  npx tsx scripts/sync-iafd-data.ts "Dylan Vox"
  npx tsx scripts/sync-iafd-data.ts "Angela White" --update-db
  npx tsx scripts/sync-iafd-data.ts --sync-all
`)
    process.exit(0)
  }

  if (isSyncAll) {
    const forceAll = args.includes('--force') || args.includes('--force-all')
    console.log(`\nFetching models and syncing from IAFD (forceAll: ${forceAll})...\n`)

    const res = await syncAllIafdModels({
      forceAll,
      supabaseUrl,
      supabaseKey: supabaseServiceKey,
      onProgress: (msg) => console.log(`   ${msg}`),
    })

    console.log(`\n🎉 Sync complete! Total: ${res.totalModels}, Updated: ${res.updatedCount}, Already Up-to-Date: ${res.skippedCount}, Failed: ${res.failedCount}`)
    return
  }

  // Single query mode
  console.log(`\nSearching IAFD for: "${query}"...`)
  const results = await searchIafd(query)

  if (!results || results.length === 0) {
    console.log(`\n❌ No performer results found on IAFD for "${query}".`)
    return
  }

  console.log(`\nFound ${results.length} results:`)
  results.forEach((r, idx) => {
    console.log(
      `  [${idx + 1}] ${r.name} (${r.gender.toUpperCase()}, ${r.titlesCount} titles)${
        r.aka ? ` - AKA: ${r.aka}` : ''
      }`
    )
    console.log(`      ${r.url}`)
  })

  const top = results[0]
  console.log(`\nFetching bio for top match: ${top.name}...`)
  const bio = await fetchPerformerBio(top.url)

  if (!bio) {
    console.log('\n❌ Failed to extract performer bio.')
    return
  }

  console.log('\n' + '='.repeat(65))
  console.log(`✨ EXTRACTED IAFD METADATA FOR: ${bio.name}`)
  console.log('='.repeat(65))
  console.log(`Aliases          : ${bio.aliases.join(', ') || 'None'}`)
  console.log(`Gender           : ${bio.gender}`)
  console.log(`Country of birth : ${bio.countryOfBirth || 'Unknown'}`)
  console.log(`Ethnicity        : ${bio.ethnicity || 'Unknown'}`)
  console.log(`Nationality      : ${bio.nationality || 'Unknown'}`)
  console.log(`Birthday         : ${bio.birthday || 'Unknown'}`)
  console.log(`Height           : ${bio.height || 'Unknown'}`)
  console.log(`Weight           : ${bio.weight || 'Unknown'}`)
  console.log(`Hair color       : ${bio.hairColor || 'Unknown'}`)
  console.log(`Tattoos          : ${bio.tattoos}`)
  console.log(`Breast size      : ${bio.breastSize || 'Unknown'}`)
  console.log(`Breast type      : ${bio.breastType || 'Unknown'}`)
  console.log(`Links            :\n  ${bio.links.join('\n  ')}`)
  if (bio.headshotUrl) {
    console.log(`Headshot URL     : ${bio.headshotUrl}`)
  }

  console.log('\n' + '='.repeat(65))
  console.log('📋 FORMATTED BIO TEMPLATE:')
  console.log('='.repeat(65))
  console.log(bio.formattedDescription)

  if (shouldUpdateDb) {
    const supabase = getSupabase()
    console.log(`\nChecking database for model matching "${query}" or "${top.name}"...`)
    const { data: dbModels } = await supabase
      .from('models')
      .select('id, name, slug')
      .or(`name.ilike.%${query}%,name.ilike.%${top.name}%`)
      .limit(5)

    if (dbModels && dbModels.length > 0) {
      const target = dbModels[0]
      console.log(`Found model in DB: "${target.name}" (${target.id})`)
      const { error: updErr } = await supabase
        .from('models')
        .update({
          description: bio.formattedDescription,
          updated_at: new Date().toISOString(),
        })
        .eq('id', target.id)

      if (updErr) {
        console.error(`❌ DB update failed: ${updErr.message}`)
      } else {
        console.log(`✅ Model "${target.name}" successfully updated with IAFD bio!`)
      }
    } else {
      console.log(`ℹ️  No matching model found in DB to update. Run with specific model name.`)
    }
  }
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
```

### .tokencap/agent/agent.json

| Field | Value |
| --- | --- |
| Bytes | 15084 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```json
{
  "version": "0.8",
/* ↑ block repeated 4× (4 lines folded to 1) */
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
/* ↑ block repeated 3× (9 lines folded to 3) */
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
        "size": 96,
        "risk": "HIGH",
        "centralFile": "page.tsx"
      },
      {
        "name": "API",
        "size": 31,
        "risk": "HIGH",
        "centralFile": "route.ts"
      },
      {
        "name": "Utilities",
        "size": 28,
        "risk": "MEDIUM",
        "centralFile": "image-actions.ts"
      },
      {
        "name": "Unclassified",
        "size": 25,
        "risk": "HIGH",
        "centralFile": "sync-pornhub-ranks.yml"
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
        "risk": "MEDIUM",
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
        "centralFile": "test-download.ts"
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
        "name": "Offline (db)",
        "size": 5,
        "risk": "MEDIUM",
        "centralFile": "db.ts"
      },
      {
        "name": "Components (offline-provider)",
        "size": 4,
        "risk": "MEDIUM",
        "centralFile": "offline-provider.tsx"
      },
      {
        "name": "Config",
        "size": 4,
        "risk": "MEDIUM",
        "centralFile": "admin-templates.ts"
      },
      {
        "name": "Services (iafd-service)",
        "size": 4,
        "risk": "MEDIUM",
        "centralFile": "iafd-service.ts"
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
        "name": "Dashboard",
        "size": 1,
        "risk": "LOW",
        "centralFile": "admin-upload-chart.tsx"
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
/* ↑ block repeated 3× (9 lines folded to 3) */
    "app/(public)/models/[slug]/loading.tsx"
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
      "reason": "Frontend contains 96 modules with elevated risk."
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
        "app/api/admin/models/iafd/route.ts",
        "app/api/admin/models/iafd/sync-all/route.ts"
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
      "cluster": "Unclassified: .tokencap/constitution",
      "level": "MEDIUM",
      "files": [
        ".tokencap/constitution/api-contracts.yaml",
        ".tokencap/constitution/constitution.yaml"
      ],
      "reason": "Unclassified: .tokencap/constitution contains 2 modules with elevated risk."
    },
    {
      "cluster": "Database",
      "level": "MEDIUM",
      "files": [
        ".tokencap/constitution/schema-invariants.yaml",
/* ↑ block repeated 4× (4 lines folded to 1) */
        "components/model-gallery.tsx"
      ],
      "reason": "Database layer holds all persistent state. Schema changes can corrupt or lose data."
    },
    {
      "cluster": "Components (offline-provider)",
      "level": "MEDIUM",
      "files": [
        "components/offline-banner.tsx",
/* ↑ block repeated 3× (3 lines folded to 1) */
        "components/ui/button.tsx"
      ],
      "reason": "Components (offline-provider) contains 4 modules with elevated risk. Most-connected file: offline-provider.tsx (2 importers)."
    },
    {
      "cluster": "Utilities",
      "level": "MEDIUM",
      "files": [
        "lib/actions/image-actions.ts",
/* ↑ block repeated 4× (4 lines folded to 1) */
        "lib/cloudinary.ts"
      ],
      "reason": "Utilities contains 28 modules with elevated risk."
    },
    {
      "cluster": "Config",
      "level": "MEDIUM",
      "files": [
        "lib/constants/admin-templates.ts",
/* ↑ block repeated 3× (3 lines folded to 1) */
        "postcss.config.mjs"
      ],
      "reason": "Configuration controls runtime behavior. Misconfiguration causes outages."
    },
    {
      "cluster": "Offline (db)",
      "level": "MEDIUM",
      "files": [
        "lib/offline/actions.ts",
/* ↑ block repeated 4× (4 lines folded to 1) */
        "lib/offline/sync-engine.ts"
      ],
      "reason": "Offline (db) contains 5 modules with elevated risk. Most-connected file: db.ts (3 importers)."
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
    },
    {
      "cluster": "Services (iafd-service)",
      "level": "MEDIUM",
      "files": [
        "lib/services/iafd-service.ts",
/* ↑ block repeated 3× (3 lines folded to 1) */
        "test/iafd-parsing.test.ts"
      ],
      "reason": "Services (iafd-service) contains 4 modules with elevated risk. Most-connected file: iafd-service.ts (2 importers)."
    }
  ],
  "reviewGroups": [
    {
      "name": "Frontend Review Group",
      "files": [
        "app/(public)/2257/page.tsx",
        "app/(public)/categories/[slug]/page.tsx",
        "app/(public)/categories/page.tsx",
/* ↑ block repeated 3× (9 lines folded to 3) */
        "app/(public)/creators/page.tsx"
      ],
      "reason": "Shared dependency chain (96 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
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
/* ↑ block repeated 3× (9 lines folded to 3) */
        "app/api/admin/models/sync-ranks/route.ts"
      ],
      "reason": "Shared dependency chain (31 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
      "risk": "HIGH"
    },
    {
      "name": "Test (env) Review Group",
      "files": [
        "test/env.ts",
        "test/fake-redis.ts",
        "components/favorite-count-badge.tsx",
/* ↑ block repeated 3× (9 lines folded to 3) */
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
/* ↑ block repeated 3× (9 lines folded to 3) */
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
/* ↑ block repeated 3× (6 lines folded to 2) */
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
/* ↑ block repeated 3× (9 lines folded to 3) */
    "E2E tests use Playwright - live in e2e/ or playwright/ directory",
    "Use TypeScript strictly - avoid `any` types",
    "Write tests for all service-layer functions"
  ],
  "coreFeatures": [
    "Frontend",
    "API",
/* ↑ block repeated 3× (6 lines folded to 2) */
    "Authentication",
    "Offline (db)"
  ],
  "agentInjectHooks": {}
}
```

### .tokencap/graph/summary.md

| Field | Value |
| --- | --- |
| Bytes | 21119 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```markdown
// … lines 1–29
# TokenCap Project Graph

Generated: 10/29/2026, 8:13:29 PM

> **Language Support Note**: The graph only parses JS/TS imports
> (`.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`). Files in other languages
> (Python, Go, Rust, etc.) appear as isolated nodes with no edges.

## Changed Files

- .tokencap/constitution/api-contracts.yaml
- .tokencap/constitution/constitution.yaml
- app/(public)/models/[slug]/page.tsx
- app/admin/page.tsx
- app/api/admin/upload/route.ts
- components/admin-iafd-sync-card.tsx
- components/admin-pornpics-import-card.tsx
- components/model-form.tsx
- components/model-management.tsx
- lib/constants/admin-templates.ts
- lib/services/iafd-service.ts
- lib/services/pornpics.ts
- lib/utils/parse-profile-description.ts
- next-env.d.ts
- scripts/sync-iafd-data.ts
- test/iafd-parsing.test.ts

## File Relationships

// … lines 111–139
lib/queries/related-images.ts
→ lib/queries/keys.ts

lib/queries/search.ts
→ lib/queries/keys.ts

scripts/sync-iafd-data.ts
→ lib/services/iafd-service.ts

scripts/sync-pornhub-ranks.ts
→ lib/services/pornhub-rank-sync.ts

test/admin-invalidation-wiring.test.ts
→ test/env.ts

test/auth-flow.test.ts
→ lib/actions/auth-actions.ts

test/cache-invalidation.test.ts
→ test/env.ts

test/cache-keys.test.ts
→ test/env.ts

test/cache-policy.test.ts
→ test/env.ts

test/cache-store.test.ts
→ test/env.ts
// … lines 221–249
- app/(public)/contact/page.tsx — route
- app/(public)/creator/[slug]/page.tsx — route
- app/(public)/creator/page.tsx — route
- app/(public)/creators/page.tsx — route
- app/(public)/dmca/page.tsx — route
- app/(public)/favorites/page.tsx — route
- app/(public)/leaderboard/page.tsx — route
- app/(public)/login/page.tsx — route
- app/(public)/page.tsx — route
- app/(public)/photo/[id]/page.tsx — route
- app/(public)/pornstar/page.tsx — route
- app/(public)/privacy/page.tsx — route
- app/(public)/profile/page.tsx — route
- app/(public)/register/page.tsx — route
- app/(public)/tags/[slug]/page.tsx — route
- app/(public)/tags/page.tsx — route
- app/(public)/terms/page.tsx — route
- app/(public)/upload/page.tsx — route
- app/(public)/user/[id]/page.tsx — route
- app/(public)/videos/page.tsx — route
- app/admin/accounts/page.tsx — route
- app/admin/bulk-upload/page.tsx — route
- app/admin/categories/page.tsx — route
- app/admin/celebrities/page.tsx — route
- app/admin/creators/page.tsx — route
- app/admin/images/page.tsx — route
- app/admin/layout.tsx — route
- app/admin/page.tsx — route *(changed)*
- app/admin/pornstars/page.tsx — route
// … lines 331–359
- components/image-skeleton.tsx — component
- components/image-viewer-modal.tsx — component
- components/legal/legal-page-shell.tsx — component
- components/matrix-coming-soon.tsx — component
- components/model-card.tsx — component
- components/model-form.tsx — component *(changed)*
- components/model-gallery.tsx — component
- components/model-grid.tsx — component
- components/model-management.tsx — component *(changed)*
- components/model-selector.tsx — component
- components/model-similar-nav.tsx — component
- components/offline-banner.tsx — component
- components/offline-sync-indicator.tsx — component
- components/photo-engagement-bar.tsx — component
- components/photo-owner-edit-button.tsx — component
- components/photo-share-button.tsx — component
- components/pinch-zoom-image.tsx — component
- components/profile-about-card.tsx — component
- components/profile-view.tsx — component
- components/providers/offline-provider.tsx — component
- components/providers/query-provider.tsx — component
- components/seo/breadcrumbs.tsx — component
- components/seo/faq-section.tsx — component
- components/seo/indexnow-admin-card.tsx — component
- components/seo/json-ld.tsx — component
- components/sidebar.tsx — component
- components/sponsor-cta.tsx — component
- components/tag-combobox.tsx — component
- components/ui/button.tsx — component
// … lines 441–469
- app/api/admin/indexnow/route.ts
- app/api/admin/pornpics/import/route.ts
- app/api/admin/upload/route.ts *(changed)*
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
- app/api/pornpics/gallery/route.ts
- app/api/pornpics/image-proxy/route.ts
- app/api/pornpics/pornstar/route.ts
- app/api/pornpics/route.ts
- app/api/pornpics/search/route.ts
- app/api/recommendations/route.ts
- app/api/search/suggestions/route.ts
- app/api/upload/route.ts

### 🧩 Component (84)

- app/(public)/categories/[slug]/loading.tsx
- app/(public)/categories/loading.tsx
- app/(public)/celebrity/[slug]/loading.tsx
- app/(public)/celebrity/loading.tsx
- app/(public)/creator/[slug]/loading.tsx
// … lines 551–579

- lib/services/iafd-service.ts *(changed)*
- lib/services/pornhub-rank-sync.ts
- lib/services/pornpics.ts *(changed)*
- lib/services/search-personalization.ts
- lib/services/search-ranking.ts

### 🗄️ Database (12)

- app/(public)/models/[slug]/loading.tsx
- app/(public)/models/[slug]/page.tsx *(changed)*
- app/(public)/models/loading.tsx
- app/(public)/models/page.tsx
- app/admin/models/page.tsx
- app/api/admin/models/[id]/route.ts
- app/api/admin/models/iafd/route.ts
- app/api/admin/models/iafd/sync-all/route.ts
- app/api/admin/models/route.ts
- app/api/admin/models/sync-ranks/route.ts
- app/api/models/[slug]/route.ts
- app/api/models/route.ts

### 🔧 Config (2)

- next.config.mjs
- postcss.config.mjs

### 📄 Unknown (83)


/* …489 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/memory/current.md

| Field | Value |
| --- | --- |
| Bytes | 13064 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Memory

Generated: October 29, 2026 at 08:13 PM

**Branch:** `main`

## Current Task

Working on `main` with 48 uncommitted files:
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

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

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
- .tokencap/constitution/api-contracts.yaml
- .tokencap/constitution/constitution-graph.html
- .tokencap/constitution/constitution.json
- .tokencap/constitution/constitution.md
- .tokencap/constitution/constitution.yaml
- .tokencap/constitution/public-contracts.md
- .tokencap/debug/notes.md
- .tokencap/graph/summary.md
- .tokencap/memory/current.md
- .tokencap/memory/dev-notes.md
- .tokencap/savings.json
- .tokencap/snapshot.md
- .tokencap/stats.json
- app/(public)/models/[slug]/page.tsx
- app/admin/page.tsx
- app/api/admin/upload/route.ts
- components/model-form.tsx
- components/model-management.tsx
- lib/constants/admin-templates.ts
- lib/utils/parse-profile-description.ts
- next-env.d.ts
- package.json
- scratch/layout-analysis.json
- tsconfig.tsbuildinfo
- .tokencap/constitution/constitution-history/constitution-2026-10-29.json
- app/api/admin/models/iafd/
- app/api/admin/pornpics/
- app/api/pornpics/
- components/admin-iafd-sync-card.tsx
- components/admin-pornpics-import-card.tsx
- lib/services/iafd-service.ts
- lib/services/pornpics.ts
- scripts/sync-iafd-data.ts
- test/iafd-parsing.test.ts

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/memory/dev-notes.md

| Field | Value |
| --- | --- |
| Bytes | 12814 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Notes

<!-- Managed by TokenCap. Generated 2026-10-29T14:43:37.704Z. -->

## Current Task

Working on `main` with 49 uncommitted files:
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

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Recent Commits

- acb0de8 chore: refresh TokenCap project intelligence and build statistics
- b4105e3 I have implemented the complete offline-first admin system
- dd40103 In components/admin-upload-chart.tsx, update the Y-axis calculation
- 8642836 I have removed the bar chart view and its toggle from the admin upload graph (components/admin-upload-chart.tsx ). I have removed the Quick Navigation section and its unused icons and links from the bottom of the /admin overview page (
- 458b00f I have redesigned and improved the Upload Activity Graph on the Admin Studio Dashboard (app/admin/page.tsx ).
- 4276bca I have added a button to change the grid size of the gallery across both the main explore gallery and model galleries.
- e54034e last_uploaded_at has been added for SEO across models, categories, celebrities, creators, photos, and sitemaps
- bf47f55 Created accounts are now displayed and fully manageable directly from the admin panel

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
| Bytes | 12199 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```json
{
  "baseline": {
    "tokens": 621897,
    "dollars": 1.554743
  },
  "actual": {
    "tokens": 60088,
    "dollars": 0.15022
  },
  "savings": {
    "tokens": 561809,
    "dollars": 1.404523,
    "percent": 90.3
  },
  "generatedAt": "2026-10-29T14:43:28.704Z",
  "profile": "balanced",
  "stats": {
    "version": 2,
    "runCount": 29,
    "totalTokensSaved": 12086194,
    "lastBuildSavings": 561809,
    "lastBuildAt": "2026-10-29T14:43:28.704Z",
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
      5800000,
      6000000,
      6200000,
      6400000,
      6600000,
      6800000,
      7000000,
      7200000,
      7400000,
      7600000,
      7800000,
      8000000,
      8200000,
      8400000,
      8600000,
      8800000,
      9000000,
      9200000,
      9400000,
      9600000,
      9800000,
      10000000,
      10200000,
      10400000,
      10600000,
      10800000,
      11000000,
      11200000,
      11400000,
      11600000,
      11800000,
      12000000
    ],
    "newMilestones": [
      11600000,
      11800000,
      12000000
    ],
    "notice": "TokenCap has saved 12,086,194 context tokens across 29 builds.",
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
      },
      {
        "generatedAt": "2026-10-23T13:43:56.359Z",
        "profile": "balanced",
        "baselineTokens": 514392,
        "snapshotTokens": 45613,
        "savedTokens": 468779,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-23T14:26:29.624Z",
        "profile": "balanced",
        "baselineTokens": 520058,
        "snapshotTokens": 63865,
        "savedTokens": 456193,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-23T14:46:54.659Z",
        "profile": "balanced",
        "baselineTokens": 521581,
        "snapshotTokens": 64947,
        "savedTokens": 456634,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-28T05:35:43.781Z",
        "profile": "balanced",
        "baselineTokens": 555854,
        "snapshotTokens": 59687,
        "savedTokens": 496167,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-28T06:16:52.310Z",
        "profile": "balanced",
        "baselineTokens": 583453,
        "snapshotTokens": 28040,
        "savedTokens": 555413,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-28T13:03:47.474Z",
        "profile": "balanced",
        "baselineTokens": 586223,
        "snapshotTokens": 62659,
        "savedTokens": 523564,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-28T13:05:02.869Z",
        "profile": "balanced",
        "baselineTokens": 586100,
        "snapshotTokens": 53978,
        "savedTokens": 532122,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-29T14:13:20.089Z",
        "profile": "balanced",
        "baselineTokens": 598573,
        "snapshotTokens": 52191,
        "savedTokens": 546382,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-29T14:16:16.344Z",
        "profile": "balanced",
        "baselineTokens": 614057,
        "snapshotTokens": 56102,
        "savedTokens": 557955,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-29T14:31:01.990Z",
        "profile": "balanced",
        "baselineTokens": 616036,
        "snapshotTokens": 56466,
        "savedTokens": 559570,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-29T14:38:22.592Z",
        "profile": "balanced",
        "baselineTokens": 617707,
        "snapshotTokens": 55931,
        "savedTokens": 561776,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-10-29T14:43:28.704Z",
        "profile": "balanced",
        "baselineTokens": 621897,
        "snapshotTokens": 60088,
        "savedTokens": 561809,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      }
    ]
  }
}
```

### app/(public)/models/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 17658 |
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