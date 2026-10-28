<!-- TokenCap v1.6 Savings: baseline 586,100 tok → actual 53,978 tok (90.8% saved) -->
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
| Generated | 2026-10-28T13:05:00.751Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 41 |
| Source bytes | 219963 |
| Estimated source tokens | 57622 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | .tokencap/agent/START_HERE.md > .tokencap/agent/architecture.md > .tokencap/agent/agent-pack.md > .tokencap/agent/allowed-context.json > .tokencap/agent/context-manifest.json |
| Primary anchors | .tokencap/agent/START_HERE.md, .tokencap/agent/architecture.md, .tokencap/agent/agent-pack.md |
| Changed files | 32 |
| TODO notes | 24 |
| File budget used | 46% |
| Source budget used | 100% |
| Token estimate | 57622 |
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
b4105e3 I have implemented the complete offline-first admin system
dd40103 In components/admin-upload-chart.tsx, update the Y-axis calculation
8642836 I have removed the bar chart view and its toggle from the admin upload graph (components/admin-upload-chart.tsx ). I have removed the Quick Navigation section and its unused icons and links from the bottom of the /admin overview page (
458b00f I have redesigned and improved the Upload Activity Graph on the Admin Studio Dashboard (app/admin/page.tsx ).
4276bca I have added a button to change the grid size of the gallery across both the main explore gallery and model galleries.
e54034e last_uploaded_at has been added for SEO across models, categories, celebrities, creators, photos, and sitemaps
bf47f55 Created accounts are now displayed and fully manageable directly from the admin panel
1e86d37 feat: add 4K sponsor CTA component and model/photo detail pages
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
 M .tokencap/constitution/compliance-rules.md
 M .tokencap/constitution/constitution-graph.html
 M .tokencap/constitution/constitution-history/constitution-2026-10-28.json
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
 M app/layout.tsx
 M components/celebrity-selector.tsx
 M components/creator-selector.tsx
 M components/model-selector.tsx
 M tsconfig.tsbuildinfo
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
... 248 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| .tokencap/agent/START_HERE.md | 1242 | 225 | changed, project-metadata, high-signal-doc |
| .tokencap/agent/architecture.md | 1072 | 155 | changed, high-signal-doc |
| .tokencap/agent/agent-pack.md | 6786 | 120 | changed |
| .tokencap/agent/allowed-context.json | 3714 | 120 | changed |
| .tokencap/agent/context-manifest.json | 8443 | 120 | changed |
| .tokencap/agent/model-instructions.md | 2506 | 120 | changed |
| .tokencap/agent/review-rules.md | 4112 | 120 | changed |
| .tokencap/agent/risk-map.md | 3491 | 120 | changed |
| .tokencap/agent/rules.md | 2128 | 120 | changed |
| .tokencap/agent/skills.md | 2040 | 120 | changed |
| .tokencap/agent/tech-stack.md | 537 | 120 | changed |
| .tokencap/brain/brain-index.json | 10119 | 120 | changed |
| .tokencap/constitution/compliance-rules.md | 2113 | 120 | changed |
| .tokencap/debug/notes.md | 499 | 120 | changed |
| .tokencap/memory/current.md | 9255 | 120 | changed |
| .tokencap/memory/dev-notes.md | 10436 | 120 | changed |
| .tokencap/savings.json | 9753 | 120 | changed |
| .tokencap/stats.json | 8913 | 120 | changed |
| app/layout.tsx | 5998 | 120 | changed |
| components/celebrity-selector.tsx | 8099 | 120 | changed |
| components/creator-selector.tsx | 7966 | 120 | changed |
| components/model-selector.tsx | 7934 | 120 | changed |
| .tokencap/agent/agent.json | 13528 | 119 | changed |
| .tokencap/constitution/constitution.md | 22316 | 119 | changed |
| .tokencap/constitution/constitution.yaml | 23078 | 119 | changed |
| .tokencap/graph/summary.md | 19273 | 119 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2181 | 70 | project-metadata |
| package.json | 1261 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1638 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| scratch/test-mobile-ux.ts | 2290 | 18 | test |
| scripts/test-all-scrolling.ts | 8366 | 18 | test |
| scripts/test-tools/check-users.ts | 2472 | 18 | test |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| test/auth-flow.test.ts | 1434 | 18 | test |
| .cursor/mcp.json | 220 | 0 | context |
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
-  M .tokencap/constitution/compliance-rules.md
-  M .tokencap/constitution/constitution-graph.html
-  M .tokencap/constitution/constitution-history/constitution-2026-10-28.json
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
-  M app/layout.tsx
-  M components/celebrity-selector.tsx
-  M components/creator-selector.tsx
-  M components/model-selector.tsx
-  M tsconfig.tsbuildinfo

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1433–1438
++++ b/components/celebrity-selector.tsx
+@@ -96,47 +96,63 @@ export function CelebritySelector({
  
- export default async function CategoriesPage() {
--  const supabase = await createAdminClient()
--  const { data: categories } = await supabase.from('categories').select('*').order('name')
// … lines 1557–1562
-// … lines 885–890
-@@ -52,15 +67,15 @@ export function CelebrityManagement({ initialCelebrities = [] }: { initialCelebr
-   async function handleDeleteClick(celebrity: Celebrity) {
-     setDeletingId(celebrity.id)
-     try {
--      const res = await fetch(`/api/admin/celebrities/${celebrity.id}`, { method: 'DELETE' })
// … lines 1985–1990
-### app/admin/images/page.tsx
+  function handleClear(e: React.MouseEvent) {
+    e.stopPropagation()
+    onChange(null)
+  }
 
// … lines 2580–2585
-
-export function OfflineSyncIndicator() {
-  const {
-    isOnline,
-    pendingCount,
-    failedCount,
// … lines 3715–3720
+
+async function main() {
+  console.log('====================================================')
/* ↑ block repeated 3× (3 lines folded to 1) */
+
+  const browser = await chromium.launch({
// … lines 5204–5209
+
+  test('a namespace bump invalidates everything by construction', () => {
+    assert.equal(CACHE_NAMESPACE, 'gallery:v1')
+    assert.match(cacheKeys.searchImages(7, { page: 1 }), /:search:v7:images:/)
+  })
+})
// … lines 7138–7143
+
+export async function GET(request: NextRequest) {
+  try {
+    const { searchParams } = request.nextUrl
+    const cursor = searchParams.get('cursor')
+    const limit = Math.min(parseInt(searchParams.get('limit') || '20', 10), 50)
// … lines 8619–8624
 
-  function handleTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
-    if (e.key === 'Enter' || e.keyCode === 13 || e.key === ',') {
-      e.preventDefault()
-      handleAddTag()
-    }
// … lines 8901–8906
 
-  function openEdit(celebrity: Celebrity) {
-    setEditingCelebrity(celebrity)
-    setShowForm(true)
-  }
+### [HIGH] Frontend
// … lines 9624–9629
 
-  async function handleSubmit(e: React.FormEvent) {
-    e.preventDefault()
-    const trimmedName = name.trim()
-    const trimmedSlug = slug.trim()
-    if (!trimmedName) { setError('Name is required.'); return }
// … lines 10062–10067
 
-  async function handleSubmit(e: React.FormEvent) {
-    e.preventDefault()
-    const trimmedName = name.trim()
-    const trimmedSlug = slug.trim()
-    if (!trimmedName) { setError('Name is required.'); return }
// … lines 10337–10342
 
-  function cancelEdit() {
-    setEditingCategory(null)
-    setEditName('')
-    setEditSlug('')
-    setEditSeoTitle('')
// … lines 10487–10492
 
-  async function handleSaveEdit() {
-    if (!editing || saving) return
-    setSaving(true)
-    const res = await offlineUpdateImageMetadata(editing.id, {
-      title: editTitle,
// … lines 11268–11273
+++ b/components/model-selector.tsx
@@ -97,47 +97,63 @@ export function ModelSelector({
 
   return (
     <div ref={containerRef} className="relative">
-      {/* Trigger button */}

_Not shown (ask if needed): CreatorSelector, AdminCelebritiesPage, ModelSelector, AdminLayout, AdminCategories, handleDeleteCategory, AdminImagesLibrary, AdminTags, BulkUploader, CreatorForm, CreatorManagement, ModelManagement, CategoriesPage, RootLayout, MutationObserver … and 92 more._
```

## TODO / FIXME / HACK Notes

- .tokencap/memory/current.md:26 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/cur
- .tokencap/memory/current.md:27 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/cur
- .tokencap/memory/current.md:28 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/memory/cur
- .tokencap/memory/current.md:29 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/memory/cur
- .tokencap/memory/current.md:30 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/memory/cur
- .tokencap/memory/current.md:31 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/memory/cur
- .tokencap/memory/current.md:32 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/memory/cur
- .tokencap/memory/current.md:33 - .tokencap/memory/current.md:36:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/memory/cur
- .tokencap/memory/current.md:34 - .tokencap/memory/current.md:37:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:32:- .tokencap/memory/cur
- .tokencap/memory/current.md:35 - .tokencap/memory/current.md:38:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:33:- .tokencap/memory/cur
- .tokencap/memory/current.md:36 - .tokencap/memory/current.md:39:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:34:- .tokencap/memory/cur
- .tokencap/memory/current.md:37 - .tokencap/memory/current.md:40:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:35:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:27 - .tokencap/memory/current.md:26:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:29:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:28 - .tokencap/memory/current.md:27:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:30:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:29 - .tokencap/memory/current.md:28:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:31:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:30 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:32:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:31 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:33:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:32 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:34:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:33 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:35:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:34 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:36:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:35 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:37:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:36 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:38:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:37 - .tokencap/memory/current.md:36:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:39:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:38 - .tokencap/memory/current.md:37:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:40:- .tokencap/memory/cur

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

> Generated by TokenCap - 2026-10-28T13:03:48.336Z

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
| Bytes | 1072 |
| Score | 155 |
| Why | changed, high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-10-28T13:03:48.329Z

---

## Overview

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Utilities, Unclassified, API, Test (env).

---

## Architecture Pattern

```
Modular
```

---

## Subsystems

| Cluster | Files | Risk | Central File |
| --- | --- | --- | --- |
| **Frontend** | 94 | [HIGH] HIGH | `page.tsx` |
| **Utilities** | 28 | [LOW] LOW | `image-actions.ts` |
| **Unclassified** | 25 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **API** | 23 | [HIGH] HIGH | `route.ts` |
| **Test (env)** | 18 | [HIGH] HIGH | `env.ts` |
| **Database** | 11 | [MEDIUM] MEDIUM | `schema-invariants.yaml` |
| **Cache (logger)** | 10 | [HIGH] HIGH | `logger.ts` |
| **Testing** | 10 | [LOW] LOW | `test-mobile-ux.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
| **Authentication** | 7 | [HIGH] HIGH | `page.tsx` |
```

### .tokencap/agent/agent-pack.md

| Field | Value |
| --- | --- |
| Bytes | 6786 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Pack - my-project

> This file was auto-generated by **TokenCap v0.8**.
> Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
> to give the AI agent full project intelligence before it touches any code.

**Generated:** 2026-10-28T13:03:48.333Z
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

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Utilities, Unclassified, API, Test (env).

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

- [HIGH] **Frontend** - HIGH: Frontend contains 94 modules with elevated risk.
- [HIGH] **Authentication** - HIGH: Authentication controls access to the entire application. Bugs here cause security breaches.
- [HIGH] **Unclassified: app/(public)/models/[slug]** - HIGH: Unclassified: app/(public)/models/[slug] contains 1 modules with elevated risk.
- [HIGH] **Unclassified: app/(public)/models** - HIGH: Unclassified: app/(public)/models contains 1 modules with elevated risk.
- [HIGH] **API** - HIGH: API layer is the public contract. Breaking changes here break all consumers.
- [HIGH] **Test (env)** - HIGH: Test (env) contains 18 modules with elevated risk. Most-connected file: env.ts (13 importers).

---

## 6. Review Rules

When any of these files change, review ALL files in the group together:

### [HIGH] Frontend Review Group

Shared dependency chain (94 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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
| Bytes | 3714 |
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
  "utilities": [
    "lib/**"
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
    "scratch/test-mobile-ux*",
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
| Bytes | 8443 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "1.0.0",
  "generatedAt": "2026-10-28T13:03:48.337Z",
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
    "config",
    "offline-(db)",
    "test-(reputation)",
    "dashboard",
    "components-(explore-app)",
    "ui-(cld-image)",
    "actions-(auth-actions)",
    "utilities",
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
    "utilities": [
      "lib/**"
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
      "scratch/test-mobile-ux*",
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
    "database": [
      "architecture.md",
      "rules.md"
    ],
    "components-(offline-provider)": [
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

> Generated by TokenCap v1.0.0 - 2026-10-28T13:03:48.337Z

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
| Bytes | 4112 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Review Rules - my-project

> Generated by TokenCap v0.8 - 2026-10-28T13:03:48.330Z
> When reviewing changes in any of these groups, review ALL listed files together.

---

## Frontend Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (94 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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
| Bytes | 3491 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Risk Map - my-project

> Generated by TokenCap v0.8 - 2026-10-28T13:03:48.332Z

---

## Summary

[HIGH] **HIGH clusters:** Frontend, Authentication, Unclassified: app/(public)/models/[slug], Unclassified: app/(public)/models, API, Test (env), Cache (logger), Queries (keys)

---

## Risk Areas

### [HIGH] Frontend

**Risk Level:** HIGH

**Why:** Frontend contains 94 modules with elevated risk.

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

> Generated by TokenCap v0.8 - 2026-10-28T13:03:48.330Z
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
| Bytes | 2040 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Skills - my-project

> Generated by TokenCap v0.8 - 2026-10-28T13:03:48.333Z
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

> Generated by TokenCap v0.8 - 2026-10-28T13:03:48.329Z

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
| Bytes | 10119 |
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

### .tokencap/constitution/compliance-rules.md

| Field | Value |
| --- | --- |
| Bytes | 2113 |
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

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`

## 🔴 CONST-COMP-003 — CRITICAL

**Audit logging must always be written and never removed.**

> **Why:** Audit logs provide the immutable record required for compliance, forensic investigation, and regulatory review.

> **What breaks:** Compliance audit failures. Inability to investigate security incidents. Regulatory violations.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`

## 🟠 CONST-COMP-004 — HIGH

**SOC 2 — security event logging and access controls must remain intact.**

> **Why:** SOC 2 certification requires demonstrable evidence of security controls. Removing them revokes certification.

> **What breaks:** SOC 2 audit failure. Enterprise customer contracts voided.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`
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

<!-- Managed by TokenCap. Generated 2026-10-28T13:03:52.354Z. -->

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
| Bytes | 9255 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Memory

Generated: October 28, 2026 at 06:33 PM

**Branch:** `main`

## Current Task

Working on `main` with 9 uncommitted files:
- .tokencap/graph/summary.md
- .tokencap/savings.json
- .tokencap/snapshot.md
- .tokencap/stats.json
- app/layout.tsx
- components/celebrity-selector.tsx
- components/creator-selector.tsx
- components/model-selector.tsx
- tsconfig.tsbuildinfo

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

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
- app/layout.tsx
- components/celebrity-selector.tsx
- components/creator-selector.tsx
- components/model-selector.tsx
- tsconfig.tsbuildinfo

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/memory/dev-notes.md

| Field | Value |
| --- | --- |
| Bytes | 10436 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Notes

<!-- Managed by TokenCap. Generated 2026-10-28T13:03:52.353Z. -->

## Current Task

Working on `main` with 30 uncommitted files:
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

- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:22:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:23:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:25:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:26:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:27:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:28:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Recent Commits

- b4105e3 I have implemented the complete offline-first admin system
- dd40103 In components/admin-upload-chart.tsx, update the Y-axis calculation
- 8642836 I have removed the bar chart view and its toggle from the admin upload graph (components/admin-upload-chart.tsx ). I have removed the Quick Navigation section and its unused icons and links from the bottom of the /admin overview page (
- 458b00f I have redesigned and improved the Upload Activity Graph on the Admin Studio Dashboard (app/admin/page.tsx ).
- 4276bca I have added a button to change the grid size of the gallery across both the main explore gallery and model galleries.
- e54034e last_uploaded_at has been added for SEO across models, categories, celebrities, creators, photos, and sitemaps
- bf47f55 Created accounts are now displayed and fully manageable directly from the admin panel
- 1e86d37 feat: add 4K sponsor CTA component and model/photo detail pages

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
| Bytes | 9753 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "baseline": {
    "tokens": 586223,
    "dollars": 1.465558
  },
  "actual": {
    "tokens": 62659,
    "dollars": 0.156648
  },
  "savings": {
    "tokens": 523564,
    "dollars": 1.30891,
    "percent": 89.3
  },
  "generatedAt": "2026-10-28T13:03:47.474Z",
  "profile": "balanced",
  "stats": {
    "version": 2,
    "runCount": 23,
    "totalTokensSaved": 8766580,
    "lastBuildSavings": 523564,
    "lastBuildAt": "2026-10-28T13:03:47.474Z",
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
      8600000
    ],
    "newMilestones": [
      8400000,
      8600000
    ],
    "notice": "TokenCap has saved 8,766,580 context tokens across 23 builds.",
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
      }
    ]
  }
}
```

### .tokencap/stats.json

| Field | Value |
| --- | --- |
| Bytes | 8913 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": 2,
  "runCount": 23,
  "totalTokensSaved": 8766580,
  "lastBuildSavings": 523564,
  "lastBuildAt": "2026-10-28T13:03:47.474Z",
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
    8600000
  ],
  "newMilestones": [
    8400000,
    8600000
  ],
  "notice": "TokenCap has saved 8,766,580 context tokens across 23 builds.",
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
    }
  ]
}
```

### app/layout.tsx

| Field | Value |
| --- | --- |
| Bytes | 5998 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Michroma } from 'next/font/google'
import { FeedbackPanel } from '@/components/feedback-panel'
import { BackToTop } from '@/components/back-to-top'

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
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'dark',
  themeColor: '#000000',
  viewportFit: 'cover',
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
        <meta name="p:domain_verify" content="7b9acd0ad5d0a3f4d394f6b7dc99f5b4" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="alternate" type="application/rss+xml" title="HotPicsHub RSS Feed" href="/feed.xml" />
        <script
          id="strip-extension-attributes"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;
                try {
                  var origSetAttr = Element.prototype.setAttribute;
                  Element.prototype.setAttribute = function(name, value) {
                    if (name === 'bis_skin_checked' || name === 'bis_register' || name === 'cz-shortcut-listen') {
                      return;
                    }
                    return origSetAttr.apply(this, arguments);
                  };
                } catch (e) {}

                try {
                  var observer = new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      var m = mutations[i];
                      if (m.type === 'attributes' && m.attributeName) {
                        if (m.attributeName === 'bis_skin_checked' || m.attributeName === 'bis_register' || m.attributeName === 'cz-shortcut-listen') {
                          m.target.removeAttribute(m.attributeName);
                        }
                      }
                    }
                  });
                  observer.observe(document.documentElement, {
                    subtree: true,
                    attributes: true,
                    attributeFilter: ['bis_skin_checked', 'bis_register', 'cz-shortcut-listen']
                  });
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
          <BackToTop />
          {process.env.NODE_ENV === 'production' && <Analytics />}
          <SpeedInsights />
        </QueryProvider>
      </body>
    </html>
  )
}
```

### components/celebrity-selector.tsx

| Field | Value |
| --- | --- |
| Bytes | 8099 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, ChevronDown, Plus, Sparkles, Loader2 } from 'lucide-react'
import { AddCelebrityModal } from '@/components/add-celebrity-modal'

export type CelebrityOption = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
}

interface CelebritySelectorProps {
  value?: CelebrityOption | null
  onChange: (celebrity: CelebrityOption | null) => void
  placeholder?: string
  required?: boolean
}

export function CelebritySelector({
  value,
  onChange,
  placeholder = 'Select celebrity',
  required,
}: CelebritySelectorProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [celebrities, setCelebrities] = useState<CelebrityOption[]>([])
  const [loading, setLoading] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Fetch celebrities from admin API
  const fetchCelebrities = useCallback(async (q: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/celebrities?q=${encodeURIComponent(q)}`)
      if (!res.ok) throw new Error('Failed to fetch celebrities')
      const data = await res.json()
      setCelebrities(data.celebrities || [])
    } catch {
      setCelebrities([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchCelebrities(query), 250)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query, open, fetchCelebrities])

  // Focus search input when dropdown opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      setQuery('')
    }
  }, [open])

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(celebrity: CelebrityOption) {
    onChange(celebrity)
    setOpen(false)
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation()
    onChange(null)
  }

  function handleCelebrityCreated(celebrity: CelebrityOption) {
    setShowAddModal(false)
    onChange(celebrity)
    setCelebrities(prev => {
      if (prev.some(c => c.id === celebrity.id)) return prev
      return [celebrity, ...prev]
    })
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger container */}
      <div
        className={`flex h-11 w-full items-center gap-2 rounded-xl border px-3 text-sm transition ${
          open
            ? 'border-foreground/25 bg-background ring-4 ring-ring/10'
            : 'border-input bg-background hover:border-foreground/20'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left outline-none cursor-pointer"
        >
          {value ? (
            <>
              {value.thumbnail_url ? (
                <img
                  src={value.thumbnail_url}
                  alt={value.name}
                  className="size-6 rounded-full object-cover shrink-0"
                />
              ) : (
                <span className="grid size-6 place-items-center rounded-full bg-muted shrink-0">
                  <Sparkles className="size-3.5 text-muted-foreground" />
                </span>
              )}
              <span className="flex-1 text-left font-medium truncate">{value.name}</span>
            </>
          ) : (
            <>
              <Sparkles className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex-1 text-left text-muted-foreground truncate">{placeholder}</span>
            </>
          )}
        </button>

        {value ? (
          <button
            type="button"
            onClick={handleClear}
            className="grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition cursor-pointer"
            aria-label="Clear celebrity selection"
          >
            <X className="size-3" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Open celebrity selection"
            tabIndex={-1}
            className="shrink-0 text-muted-foreground cursor-pointer"
          >
            <ChevronDown className={`size-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          {/* Search */}
          <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search celebrities..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
            />
            {loading && <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />}
          </div>

          {/* Results */}
          <ul className="max-h-56 overflow-y-auto py-1">
            {celebrities.length === 0 && !loading ? (
              <li className="px-4 py-3 text-sm text-muted-foreground">
                {query ? 'No celebrities found.' : 'No celebrities yet.'}
              </li>
            ) : (
              celebrities.map(celebrity => (
                <li key={celebrity.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(celebrity)}
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition hover:bg-muted ${
                      value?.id === celebrity.id ? 'bg-muted font-medium' : ''
                    }`}
                  >
                    {celebrity.thumbnail_url ? (
                      <img
                        src={celebrity.thumbnail_url}
                        alt={celebrity.name}
                        className="size-8 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <span className="grid size-8 place-items-center rounded-full bg-muted shrink-0">
                        <Sparkles className="size-4 text-muted-foreground" />
                      </span>
                    )}
                    <span className="truncate">{celebrity.name}</span>
                  </button>
                </li>
              ))
            )}
          </ul>

          {/* Add new celebrity */}
          <div className="border-t border-border p-1">
            <button
              type="button"
              onClick={() => { setOpen(false); setShowAddModal(true) }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <Plus className="size-4 shrink-0" />
              Add new celebrity
            </button>
          </div>
        </div>
      )}

      {/* Add celebrity modal */}
      {showAddModal && (
        <AddCelebrityModal
          onClose={() => setShowAddModal(false)}
          onCreated={handleCelebrityCreated}
        />
      )}
    </div>
  )
}
```

### components/creator-selector.tsx

| Field | Value |
| --- | --- |
| Bytes | 7966 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, ChevronDown, Plus, Video, Loader2 } from 'lucide-react'
import { AddCreatorModal } from '@/components/add-creator-modal'

export type CreatorOption = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
}

interface CreatorSelectorProps {
  value?: CreatorOption | null
  onChange: (creator: CreatorOption | null) => void
  placeholder?: string
  required?: boolean
}

export function CreatorSelector({
  value,
  onChange,
  placeholder = 'Select creator',
  required,
}: CreatorSelectorProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [creators, setCreators] = useState<CreatorOption[]>([])
  const [loading, setLoading] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Fetch creators from admin API
  const fetchCreators = useCallback(async (q: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/creators?q=${encodeURIComponent(q)}`)
      if (!res.ok) throw new Error('Failed to fetch creators')
      const data = await res.json()
      setCreators(data.creators || [])
    } catch {
      setCreators([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchCreators(query), 250)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query, open, fetchCreators])

  // Focus search input when dropdown opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      setQuery('')
    }
  }, [open])

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(creator: CreatorOption) {
    onChange(creator)
    setOpen(false)
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation()
    onChange(null)
  }

  function handleCreatorCreated(creator: CreatorOption) {
    setShowAddModal(false)
    onChange(creator)
    setCreators(prev => {
      if (prev.some(c => c.id === creator.id)) return prev
      return [creator, ...prev]
    })
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger container */}
      <div
        className={`flex h-11 w-full items-center gap-2 rounded-xl border px-3 text-sm transition ${
          open
            ? 'border-foreground/25 bg-background ring-4 ring-ring/10'
            : 'border-input bg-background hover:border-foreground/20'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left outline-none cursor-pointer"
        >
          {value ? (
            <>
              {value.thumbnail_url ? (
                <img
                  src={value.thumbnail_url}
                  alt={value.name}
                  className="size-6 rounded-full object-cover shrink-0"
                />
              ) : (
                <span className="grid size-6 place-items-center rounded-full bg-muted shrink-0">
                  <Video className="size-3.5 text-muted-foreground" />
                </span>
              )}
              <span className="flex-1 text-left font-medium truncate">{value.name}</span>
            </>
          ) : (
            <>
              <Video className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex-1 text-left text-muted-foreground truncate">{placeholder}</span>
            </>
          )}
        </button>

        {value ? (
          <button
            type="button"
            onClick={handleClear}
            className="grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition cursor-pointer"
            aria-label="Clear creator selection"
          >
            <X className="size-3" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Open creator selection"
            tabIndex={-1}
            className="shrink-0 text-muted-foreground cursor-pointer"
          >
            <ChevronDown className={`size-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          {/* Search */}
          <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search creators..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
            />
            {loading && <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />}
          </div>

          {/* Results */}
          <ul className="max-h-56 overflow-y-auto py-1">
            {creators.length === 0 && !loading ? (
              <li className="px-4 py-3 text-sm text-muted-foreground">
                {query ? 'No creators found.' : 'No creators yet.'}
              </li>
            ) : (
              creators.map(creator => (
                <li key={creator.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(creator)}
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition hover:bg-muted ${
                      value?.id === creator.id ? 'bg-muted font-medium' : ''
                    }`}
                  >
                    {creator.thumbnail_url ? (
                      <img
                        src={creator.thumbnail_url}
                        alt={creator.name}
                        className="size-8 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <span className="grid size-8 place-items-center rounded-full bg-muted shrink-0">
                        <Video className="size-4 text-muted-foreground" />
                      </span>
                    )}
                    <span className="truncate">{creator.name}</span>
                  </button>
                </li>
              ))
            )}
          </ul>

          {/* Add new creator */}
          <div className="border-t border-border p-1">
            <button
              type="button"
              onClick={() => { setOpen(false); setShowAddModal(true) }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <Plus className="size-4 shrink-0" />
              Add new creator
            </button>
          </div>
        </div>
      )}

      {/* Add creator modal */}
      {showAddModal && (
        <AddCreatorModal
          onClose={() => setShowAddModal(false)}
          onCreated={handleCreatorCreated}
        />
      )}
    </div>
  )
}
```

### components/model-selector.tsx

| Field | Value |
| --- | --- |
| Bytes | 7934 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, ChevronDown, Plus, User, Loader2 } from 'lucide-react'
import { AddModelModal } from '@/components/add-model-modal'

export type ModelOption = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
}

interface ModelSelectorProps {
  value?: ModelOption | null
  onChange: (model: ModelOption | null) => void
  placeholder?: string
  required?: boolean
}

export function ModelSelector({
  value,
  onChange,
  placeholder = 'Select pornstar',
  required,
}: ModelSelectorProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [models, setModels] = useState<ModelOption[]>([])
  const [loading, setLoading] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Fetch models from admin API
  const fetchModels = useCallback(async (q: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/models?q=${encodeURIComponent(q)}`)
      if (!res.ok) throw new Error('Failed to fetch pornstars')
      const data = await res.json()
      setModels(data.models || [])
    } catch {
      setModels([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchModels(query), 250)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query, open, fetchModels])

  // Focus search input when dropdown opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      setQuery('')
    }
  }, [open])

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(model: ModelOption) {
    onChange(model)
    setOpen(false)
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation()
    onChange(null)
  }

  function handleModelCreated(model: ModelOption) {
    setShowAddModal(false)
    onChange(model)
    // Add to local list so it shows up immediately
    setModels(prev => {
      if (prev.some(m => m.id === model.id)) return prev
      return [model, ...prev]
    })
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger container */}
      <div
        className={`flex h-11 w-full items-center gap-2 rounded-xl border px-3 text-sm transition ${
          open
            ? 'border-foreground/25 bg-background ring-4 ring-ring/10'
            : 'border-input bg-background hover:border-foreground/20'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left outline-none cursor-pointer"
        >
          {value ? (
            <>
              {value.thumbnail_url ? (
                <img
                  src={value.thumbnail_url}
                  alt={value.name}
                  className="size-6 rounded-full object-cover shrink-0"
                />
              ) : (
                <span className="grid size-6 place-items-center rounded-full bg-muted shrink-0">
                  <User className="size-3.5 text-muted-foreground" />
                </span>
              )}
              <span className="flex-1 text-left font-medium truncate">{value.name}</span>
            </>
          ) : (
            <>
              <User className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex-1 text-left text-muted-foreground truncate">{placeholder}</span>
            </>
          )}
        </button>

        {value ? (
          <button
            type="button"
            onClick={handleClear}
            className="grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition cursor-pointer"
            aria-label="Clear pornstar selection"
          >
            <X className="size-3" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Open pornstar selection"
            tabIndex={-1}
            className="shrink-0 text-muted-foreground cursor-pointer"
          >
            <ChevronDown className={`size-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          {/* Search */}
          <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search pornstars..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
            />
            {loading && <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />}
          </div>

          {/* Results */}
          <ul className="max-h-56 overflow-y-auto py-1">
            {models.length === 0 && !loading ? (
              <li className="px-4 py-3 text-sm text-muted-foreground">
                {query ? 'No pornstars found.' : 'No pornstars yet.'}
              </li>
            ) : (
              models.map(model => (
                <li key={model.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(model)}
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition hover:bg-muted ${
                      value?.id === model.id ? 'bg-muted font-medium' : ''
                    }`}
                  >
                    {model.thumbnail_url ? (
                      <img
                        src={model.thumbnail_url}
                        alt={model.name}
                        className="size-8 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <span className="grid size-8 place-items-center rounded-full bg-muted shrink-0">
                        <User className="size-4 text-muted-foreground" />
                      </span>
                    )}
                    <span className="truncate">{model.name}</span>
                  </button>
                </li>
              ))
            )}
          </ul>

          {/* Add new model */}
          <div className="border-t border-border p-1">
            <button
              type="button"
              onClick={() => { setOpen(false); setShowAddModal(true) }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <Plus className="size-4 shrink-0" />
              Add new pornstar
            </button>
          </div>
        </div>
      )}

      {/* Add model modal */}
      {showAddModal && (
        <AddModelModal
          onClose={() => setShowAddModal(false)}
          onCreated={handleModelCreated}
        />
      )}
    </div>
  )
}
```

### .tokencap/agent/agent.json

| Field | Value |
| --- | --- |
| Bytes | 13528 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "0.8",
  "projectName": "my-project",
  "generatedAt": "2026-10-28T13:03:48.334Z",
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
        "size": 94,
        "risk": "HIGH",
        "centralFile": "page.tsx"
      },
      {
        "name": "Utilities",
        "size": 28,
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
      "cluster": "Frontend",
      "level": "HIGH",
      "files": [
        "app/(public)/models/[slug]/page.tsx",
        "app/(public)/models/page.tsx",
        "app/admin/models/page.tsx"
      ],
      "reason": "Frontend contains 94 modules with elevated risk."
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
      "cluster": "Database",
      "level": "MEDIUM",
      "files": [
        ".tokencap/constitution/schema-invariants.yaml",
        "components/add-model-modal.tsx",
        "components/model-card.tsx",
        "components/model-form.tsx",
        "components/model-gallery.tsx"
      ],
      "reason": "Database layer holds all persistent state. Schema changes can corrupt or lose data."
    },
    {
      "cluster": "Components (offline-provider)",
      "level": "MEDIUM",
      "files": [
        "components/offline-banner.tsx",
        "components/providers/offline-provider.tsx",
        "components/offline-sync-indicator.tsx",
        "components/ui/button.tsx"
      ],
      "reason": "Components (offline-provider) contains 4 modules with elevated risk. Most-connected file: offline-provider.tsx (2 importers)."
    },
    {
      "cluster": "Offline (db)",
      "level": "MEDIUM",
      "files": [
        "lib/offline/actions.ts",
        "lib/offline/db.ts",
        "lib/offline/types.ts",
        "lib/offline/cache-store.ts",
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
      "reason": "Shared dependency chain (94 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.",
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
    "Offline (db)"
  ],
  "agentInjectHooks": {}
}
```

### .tokencap/constitution/constitution.md

| Field | Value |
| --- | --- |
| Bytes | 22316 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```markdown
// … lines 1–29
# Repository Constitution — my-project

> Generated by TokenCap Constitution Engine v1.2 — 2026-10-28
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

## Rules (41 total)

### Schema (3)

#### 🔒 CONST-SCHEMA-003

**public(image_id, tag_id) primary key must not change type or be removed.**

| Field | Value |
// … lines 129–157
**Why:** Rate limiting prevents brute-force attacks and denial-of-service.

**What breaks:** Brute-force login attacks. API abuse. Service degradation under load.

**Derived from:** `app/api/auth/login/route.ts`, `app/api/auth/register/route.ts`, `app/api/contact/route.ts`, `app/api/feedback/route.ts`

### Compliance (4)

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

**Derived from:** `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`

#### 🔴 CONST-COMP-002

**GDPR compliance — personal data handling must preserve user rights (consent, erasure, portability).**
// … lines 257–285
| Field | Value |
|---|---|
| Severity | `HIGH` |
| Category | API |
| Source | nextjs |
| Confidence | ███████░░░ 72% |
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

**What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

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
// … lines 385–413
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
// … lines 513–541
| Source | nextjs |
| Confidence | ███████░░░ 72% |
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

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
// … lines 641–669
| Manual | No |

**Why:** Public API endpoints form the contract between this service and its consumers.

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

/* …595 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/constitution/constitution.yaml

| Field | Value |
| --- | --- |
| Bytes | 23078 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```yaml
// … lines 1–29
# TokenCap Constitution Engine
# Generated: 2026-10-28T13:03:51.135Z
# Version: 1.2

constitution:
  version: "1.2"
  generated_at: "2026-10-28T13:03:51.135Z"
  rule_count: 41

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
// … lines 107–135
      what_breaks: |-
        Compliance audit failures. Inability to investigate security incidents. Regulatory violations.
      derived_from:
        - ".tokencap/constitution/compliance-rules.md"
/* ↑ block repeated 4× (4 lines folded to 1) */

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
// … lines 213–241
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
      what_breaks: |-
        External integrations, mobile apps, or SDKs break if response shape changes.
      derived_from:
        - "app/api/admin/models/route.ts"

    - id: "CONST-API-007"
// … lines 319–347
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
// … lines 425–453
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
// … lines 531–559
      manual: false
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

/* …463 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/graph/summary.md

| Field | Value |
| --- | --- |
| Bytes | 19273 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```markdown
// … lines 1–29
# TokenCap Project Graph

Generated: 10/28/2026, 6:33:47 PM

> **Language Support Note**: The graph only parses JS/TS imports
> (`.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`). Files in other languages
> (Python, Go, Rust, etc.) appear as isolated nodes with no edges.

## Changed Files

- app/layout.tsx
- components/celebrity-selector.tsx
- components/creator-selector.tsx
- components/model-selector.tsx

## File Relationships

components/offline-banner.tsx
→ components/providers/offline-provider.tsx

components/offline-sync-indicator.tsx
→ components/providers/offline-provider.tsx
→ components/ui/button.tsx

lib/cache/counters.ts
→ lib/cache/keys.ts
→ lib/cache/logger.ts
→ lib/cache/redis.ts

// … lines 104–132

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
→ test/fake-redis.ts

test/comment-actions.test.ts
→ test/env.ts
→ lib/actions/comment-actions.ts

test/gallery-sort-randomization.test.ts
→ lib/utils.ts
// … lines 207–235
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
- app/admin/page.tsx — route
- app/admin/pornstars/page.tsx — route
- app/admin/tags/page.tsx — route
- app/admin/upload/page.tsx — route
- app/admin/users/page.tsx — route
- app/auth/callback/route.ts — route
- app/feed.xml/route.ts — route
- app/layout.tsx — route *(changed)*
// … lines 310–338
- components/model-grid.tsx — component
- components/model-management.tsx — component
- components/model-selector.tsx — component *(changed)*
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
- components/ui/cld-image.tsx — component
- components/user-edit-image-modal.tsx — component
- components/user-icon.tsx — component
- components/user-management.tsx — component
- components/user-rank-badge.tsx — component
- components/user-upload-modal.tsx — component
- lib/services/pornhub-rank-sync.ts — service
// … lines 413–441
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

### 🧩 Component (82)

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
- components/add-creator-modal.tsx
- components/add-model-modal.tsx
// … lines 516–544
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

### 📄 Unknown (82)

- .github/workflows/sync-pornhub-ranks.yml
- .tokencap/constitution/api-contracts.yaml
- .tokencap/constitution/constitution.yaml
- .tokencap/constitution/schema-invariants.yaml
- app/manifest.ts
- app/robots.ts
- app/sitemap.ts
- lib/actions/auth-actions.ts
- lib/actions/comment-actions.ts

/* …444 lines not shown — file has no detected definitions; ask for full content if needed. */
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

### scratch/test-mobile-ux.ts

| Field | Value |
| --- | --- |
| Bytes | 2290 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { chromium, devices } from 'playwright'
import fs from 'fs'
import path from 'path'

async function run() {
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

  const outDir = path.join(process.cwd(), 'scratch', 'mobile-screenshots')
  fs.mkdirSync(outDir, { recursive: true })

  const page = await context.newPage()

  try {
    console.log('Testing mobile home page...')
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(1500)
    await page.screenshot({ path: path.join(outDir, 'mobile-home.png') })
    console.log('Captured mobile-home.png')

    console.log('Testing mobile /pornstar...')
    await page.goto('http://localhost:3000/pornstar', { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(1500)
    await page.screenshot({ path: path.join(outDir, 'mobile-pornstar.png') })
    console.log('Captured mobile-pornstar.png')

    console.log('Testing mobile /categories...')
    await page.goto('http://localhost:3000/categories', { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(1500)
    await page.screenshot({ path: path.join(outDir, 'mobile-categories.png') })
    console.log('Captured mobile-categories.png')

    // Test clicking More in bottom navigation
    console.log('Testing MobileBottomNav "More" tab click...')
    const moreBtn = page.locator('button:has-text("More")')
    if (await moreBtn.isVisible()) {
      await moreBtn.click()
      await page.waitForTimeout(500)
      await page.screenshot({ path: path.join(outDir, 'mobile-drawer-open.png') })
      console.log('Captured mobile-drawer-open.png')
    }

  } catch (err) {
    console.error('Error during mobile testing:', err)
  } finally {
    await browser.close()
  }
}

run()
```

### scripts/test-all-scrolling.ts

| Field | Value |
| --- | --- |
| Bytes | 8366 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { chromium, devices } from 'playwright'
import fs from 'fs'

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'

interface PageScrollReport {
  pageName: string
  url: string
  device: string
  initialCards: number
  cardsAfterScroll1: number
  cardsAfterScroll2: number
  cardsAfterScroll3: number
  scrollDurationMs: number
  longFramesCount: number // frames taking > 32ms (~30fps drop)
  totalScrollDistance: number
  consoleErrors: string[]
  success: boolean
}

async function testPageScroll(
  browser: any,
  url: string,
  pageName: string,
  deviceConfig: any,
  deviceName: string
): Promise<PageScrollReport> {
  const context = await browser.newContext({
    ...deviceConfig,
  })

  // Set age verification cookie so age gate doesn't block testing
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
  const consoleErrors: string[] = []

  page.on('console', (msg: any) => {
    if (msg.type() === 'error') {
      const text = msg.text()
      // Ignore favicon or non-critical 404s
      if (!text.includes('favicon') && !text.includes('404')) {
        consoleErrors.push(text)
      }
    }
  })

  page.on('pageerror', (err: any) => {
    consoleErrors.push(err.message)
  })

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 })
    await page.waitForTimeout(1500)

    // Bypass age gate if modal appears
    const enterBtn = page.locator('button:has-text("I am 18 or older"), button:has-text("Enter")')
    if (await enterBtn.count() > 0 && await enterBtn.first().isVisible()) {
      await enterBtn.first().click()
      await page.waitForTimeout(500)
    }

    // 1. Check initial cards count
    const initialCards = await page.locator('article[data-image-id]').count()

    // 2. Scroll 1: moderate scroll down by 1500px
    const scroll1Metrics = await page.evaluate(async () => {
      let longFrames = 0
      let lastTime = performance.now()
      const start = performance.now()

      for (let y = 0; y <= 1500; y += 80) {
        window.scrollTo(0, y)
        const now = performance.now()
        if (now - lastTime > 32) longFrames++
        lastTime = now
        await new Promise((r) => setTimeout(r, 16))
      }

      return { longFrames, duration: performance.now() - start }
    })

    // Allow observer/chunk ingestion to settle
    await page.waitForTimeout(600)
    const cardsAfterScroll1 = await page.locator('article[data-image-id]').count()

    // 3. Scroll 2: rapid momentum flick scroll down another 2500px
    const scroll2Metrics = await page.evaluate(async () => {
      let longFrames = 0
      let lastTime = performance.now()
      const start = performance.now()
      const currentY = window.scrollY

      for (let y = currentY; y <= currentY + 2500; y += 150) {
        window.scrollTo(0, y)
        const now = performance.now()
        if (now - lastTime > 32) longFrames++
        lastTime = now
        await new Promise((r) => setTimeout(r, 16))
      }

      return { longFrames, duration: performance.now() - start }
    })

    await page.waitForTimeout(800)
    const cardsAfterScroll2 = await page.locator('article[data-image-id]').count()

    // 4. Scroll 3: scroll further to test continuous streaming
    const scroll3Metrics = await page.evaluate(async () => {
      let longFrames = 0
      let lastTime = performance.now()
      const start = performance.now()
      const currentY = window.scrollY

      for (let y = currentY; y <= currentY + 3000; y += 200) {
        window.scrollTo(0, y)
        const now = performance.now()
        if (now - lastTime > 32) longFrames++
        lastTime = now
        await new Promise((r) => setTimeout(r, 16))
      }

      return { longFrames, duration: performance.now() - start }
    })

    await page.waitForTimeout(1000)
    const cardsAfterScroll3 = await page.locator('article[data-image-id]').count()

    const totalDistance = await page.evaluate(() => window.scrollY)

    const totalDuration = scroll1Metrics.duration + scroll2Metrics.duration + scroll3Metrics.duration
    const totalLongFrames = scroll1Metrics.longFrames + scroll2Metrics.longFrames + scroll3Metrics.longFrames

    await context.close()

    return {
      pageName,
      url,
      device: deviceName,
      initialCards,
      cardsAfterScroll1,
      cardsAfterScroll2,
      cardsAfterScroll3,
      scrollDurationMs: Math.round(totalDuration),
      longFramesCount: totalLongFrames,
      totalScrollDistance: totalDistance,
      consoleErrors,
      success: consoleErrors.length === 0 && cardsAfterScroll3 >= initialCards,
    }
  } catch (err: any) {
    await context.close()
    return {
      pageName,
      url,
      device: deviceName,
      initialCards: 0,
      cardsAfterScroll1: 0,
      cardsAfterScroll2: 0,
      cardsAfterScroll3: 0,
      scrollDurationMs: 0,
      longFramesCount: 0,
      totalScrollDistance: 0,
      consoleErrors: [err.message],
      success: false,
    }
  }
}

async function main() {
  console.log('====================================================')
  console.log('   AUTOMATED SITE-WIDE SCROLLING STRESS TEST')
  console.log('====================================================\n')

  const browser = await chromium.launch({
    executablePath: fs.existsSync(edgePath) ? edgePath : undefined,
    headless: true,
  })

  const mobileConfig = {
    ...devices['iPhone 14'],
    hasTouch: true,
    isMobile: true,
  }

  const desktopConfig = {
    viewport: { width: 1440, height: 900 },
    hasTouch: false,
    isMobile: false,
  }

  const tests = [
    // 1. Home / Explore Page (Mobile)
    { url: 'http://localhost:3000/', name: 'Explore Page (Home)', config: mobileConfig, device: 'Mobile (iPhone 14)' },
    // 2. Home / Explore Page (Desktop)
    { url: 'http://localhost:3000/', name: 'Explore Page (Home)', config: desktopConfig, device: 'Desktop (1440px)' },
    // 3. Category Page (Mobile)
    { url: 'http://localhost:3000/categories/rule-34', name: 'Category: Rule-34', config: mobileConfig, device: 'Mobile (iPhone 14)' },
    // 4. Category Page (Desktop)
    { url: 'http://localhost:3000/categories/asian', name: 'Category: Asian', config: desktopConfig, device: 'Desktop (1440px)' },
    // 5. Model Detail Page (Mobile)
    { url: 'http://localhost:3000/models/angela-white', name: 'Model: Angela White', config: mobileConfig, device: 'Mobile (iPhone 14)' },
    // 6. Celebrity Detail Page (Desktop)
    { url: 'http://localhost:3000/celebrity/jacqueline-fernandez', name: 'Celebrity: Jacqueline', config: desktopConfig, device: 'Desktop (1440px)' },
    // 7. Search Feed (Mobile)
    { url: 'http://localhost:3000/?q=asian', name: 'Search: "asian"', config: mobileConfig, device: 'Mobile (iPhone 14)' },
  ]

  const results: PageScrollReport[] = []

  for (const t of tests) {
    console.log(`Testing [${t.device}] ${t.name} (${t.url})...`)
    const res = await testPageScroll(browser, t.url, t.name, t.config, t.device)
    results.push(res)
    console.log(`  -> Initial: ${res.initialCards} cards | Scroll 1: ${res.cardsAfterScroll1} | Scroll 2: ${res.cardsAfterScroll2} | Scroll 3: ${res.cardsAfterScroll3}`)
    console.log(`  -> Distance: ${res.totalScrollDistance}px | Long frames: ${res.longFramesCount} | Errors: ${res.consoleErrors.length}`)
    if (res.consoleErrors.length > 0) {
      console.log(`  -> Error details:`, res.consoleErrors)
    }
    console.log(`  -> Status: ${res.success ? 'PASSED (Smooth)' : 'FAILED'}\n`)
  }

  await browser.close()

  console.log('====================================================')
  console.log('                 FINAL TEST SUMMARY')
  console.log('====================================================')
  console.table(
    results.map((r) => ({
      Page: r.pageName,
      Device: r.device,
      'Initial Cards': r.initialCards,
      'Cards After Scroll': r.cardsAfterScroll3,
      'Scroll Dist (px)': r.totalScrollDistance,
      'Long Frames (>32ms)': r.longFramesCount,
      'Console Errors': r.consoleErrors.length,
      Result: r.success ? 'PASS' : 'FAIL',
    }))
  )
}

main().catch(console.error)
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

### scripts/test-tools/search-logic-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 0 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs

```

### test/auth-flow.test.ts

| Field | Value |
| --- | --- |
| Bytes | 1434 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import test from 'node:test'
import assert from 'node:assert/strict'
import { sanitizeRedirect } from '../lib/actions/auth-actions'

test('Authentication Flow - Redirection Security & Sanitization', async (t) => {
  await t.test('allows valid relative internal paths', async () => {
    assert.equal(await sanitizeRedirect('/favorites'), '/favorites')
    assert.equal(await sanitizeRedirect('/creator/eva-elfie'), '/creator/eva-elfie')
    assert.equal(await sanitizeRedirect('/admin/upload'), '/admin/upload')
    assert.equal(await sanitizeRedirect('/photo/123?tab=info'), '/photo/123?tab=info')
  })

  await t.test('blocks protocol-relative URLs (open redirect vector //evil.com)', async () => {
    assert.equal(await sanitizeRedirect('//evil.com'), '/')
    assert.equal(await sanitizeRedirect('//google.com/phishing'), '/')
  })

  await t.test('blocks absolute external URLs', async () => {
    assert.equal(await sanitizeRedirect('https://malicious.example.com'), '/')
    assert.equal(await sanitizeRedirect('http://attacker.com/steal-token'), '/')
    assert.equal(await sanitizeRedirect('javascript:alert(1)'), '/')
  })

  await t.test('handles empty or missing parameters gracefully', async () => {
    assert.equal(await sanitizeRedirect(''), '/')
    assert.equal(await sanitizeRedirect(null), '/')
    assert.equal(await sanitizeRedirect(undefined), '/')
    assert.equal(await sanitizeRedirect('   '), '/')
  })
})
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