<!-- TokenCap v1.6 Savings: baseline 383,253 tok → actual 41,955 tok (89.1% saved) -->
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
| Generated | 2026-10-03T14:34:03.493Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 34 |
| Source bytes | 219981 |
| Estimated source tokens | 56136 |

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
| Changed files | 32 |
| TODO notes | 20 |
| File budget used | 38% |
| Source budget used | 100% |
| Token estimate | 56136 |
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
b2420f8 feat: add feedback API route and interactive feedback panel component
42d17d6 feat: add AdminImagesLibrary component for managing and filtering images
0e4dad1 feat: add admin image management library and celebrity/creator directory pages and components
6eec3eb feat: add footer component and token cap constitution history file
029c7ae feat: add explore-app component and clean up recommendation system database migration
ece0242 feat: add search personalization, recommendations, event tracking, and explore components
027f270 feat: add public gallery pages, data queries, and explore components
c7abf38 feat: add public profile pages, UI components, utility hooks, and tokencap configurations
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
 M .tokencap/constitution/public-contracts.md
 M .tokencap/constitution/security-boundaries.md
 M .tokencap/debug/notes.md
 M .tokencap/graph/summary.md
 M .tokencap/memory/current.md
 M .tokencap/memory/dev-notes.md
 M .tokencap/savings.json
 M .tokencap/snapshot.md
 M .tokencap/stats.json
 M components/age-gate.tsx
 M components/feedback-panel.tsx
 M tsconfig.tsbuildinfo
?? .tokencap/constitution/constitution-history/constitution-2026-10-03.json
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
app/api/recommendations/route.ts
... 160 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| .tokencap/agent/START_HERE.md | 1242 | 225 | changed, project-metadata, high-signal-doc |
| .tokencap/agent/architecture.md | 1062 | 155 | changed, high-signal-doc |
| .tokencap/agent/agent-pack.md | 6766 | 120 | changed |
| .tokencap/agent/agent.json | 10940 | 120 | changed |
| .tokencap/agent/context-manifest.json | 6896 | 120 | changed |
| .tokencap/agent/model-instructions.md | 2471 | 120 | changed |
| .tokencap/agent/review-rules.md | 4034 | 120 | changed |
| .tokencap/agent/risk-map.md | 2197 | 120 | changed |
| .tokencap/agent/rules.md | 2128 | 120 | changed |
| .tokencap/agent/skills.md | 2073 | 120 | changed |
| .tokencap/agent/tech-stack.md | 537 | 120 | changed |
| .tokencap/brain/brain-index.json | 7777 | 120 | changed |
| .tokencap/constitution/api-contracts.yaml | 4451 | 120 | changed |
| .tokencap/constitution/compliance-rules.md | 1132 | 120 | changed |
| .tokencap/constitution/public-contracts.md | 7693 | 120 | changed |
| .tokencap/constitution/security-boundaries.md | 1231 | 120 | changed |
| .tokencap/debug/notes.md | 499 | 120 | changed |
| .tokencap/memory/current.md | 1579 | 120 | changed |
| .tokencap/memory/dev-notes.md | 2967 | 120 | changed |
| .tokencap/savings.json | 2717 | 120 | changed |
| .tokencap/stats.json | 2274 | 120 | changed |
| components/age-gate.tsx | 6148 | 120 | changed |
| components/feedback-panel.tsx | 10100 | 120 | changed |
| .tokencap/brain/knowledge.json | 20593 | 119 | changed |
| .tokencap/constitution/constitution.md | 20002 | 119 | changed |
| .tokencap/constitution/constitution.yaml | 20638 | 119 | changed |
| .tokencap/graph/summary.md | 14509 | 119 | changed |
| .tokencap/constitution/constitution-history/constitution-2026-10-03.json | 26459 | 118 | changed |
| .tokencap/constitution/constitution.json | 26459 | 118 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| package.json | 1261 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |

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
-  M .tokencap/constitution/public-contracts.md
-  M .tokencap/constitution/security-boundaries.md
-  M .tokencap/debug/notes.md
-  M .tokencap/graph/summary.md
-  M .tokencap/memory/current.md
-  M .tokencap/memory/dev-notes.md
-  M .tokencap/savings.json
-  M .tokencap/snapshot.md
-  M .tokencap/stats.json
-  M components/age-gate.tsx
-  M components/feedback-panel.tsx
-  M tsconfig.tsbuildinfo
- ?? .tokencap/constitution/constitution-history/constitution-2026-10-03.json

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–26
diff --git a/.tokencap/agent/START_HERE.md b/.tokencap/agent/START_HERE.md
index 2ba104f..63b13e9 100644
--- a/.tokencap/agent/START_HERE.md
+++ b/.tokencap/agent/START_HERE.md
@@ -1,6 +1,6 @@
 # START HERE - my-project
 
-> Generated by TokenCap - 2026-09-26T06:10:12.830Z
+> Generated by TokenCap - 2026-10-03T14:33:26.469Z
 
 Project type: Next.js + React + TypeScript
 Architecture: Modular
diff --git a/.tokencap/agent/agent-pack.md b/.tokencap/agent/agent-pack.md
index ff43f9a..619f0c8 100644
--- a/.tokencap/agent/agent-pack.md
+++ b/.tokencap/agent/agent-pack.md
@@ -4,7 +4,7 @@
 > Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
 > to give the AI agent full project intelligence before it touches any code.
 
-**Generated:** 2026-09-26T06:10:12.827Z
+**Generated:** 2026-10-03T14:33:26.466Z
 **Project:** my-project
 **Type:** Next.js
 
@@ -63,7 +63,7 @@ No end-to-end layered dependency chain was verified from the import graph; treat
// … lines 1811–1816
-+++ b/app/(public)/celebrity/[slug]/page.tsx
-@@ -31,7 +31,7 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
+// … lines 1–24
+diff --git a/components/age-gate.tsx b/components/age-gate.tsx
+index 6d218c9..1feb01b 100644
+--- a/components/age-gate.tsx
// … lines 2118–2123
- // Base shimmer block — accepts both className AND style
-@@ -39,10 +43,28 @@ export function ImageSkeleton({ index = 0 }: { index?: number }) {
- // Masonry grid of image skeletons — matches real gallery columns exactly
- // ---------------------------------------------------------------------------
- export function ImageGridSkeleton({ count = 12 }: { count?: number }) {
-+  const columnCount = useColumnCount()
// … lines 2407–2412
-+ */
-+export function heightRatio(image: AspectRatioInput): number {
-+  if (image.width && image.height && image.width > 0 && image.height > 0) {
-+    return image.height / image.width
-+  }
-+  if (image.ratio === 'aspect-[4/3]') return LANDSCAPE_HEIGHT_RATIO
// … lines 2740–2745
-// ---------------------------------------------------------------------------
-export function AppShellSkeleton({ children }: { children: React.ReactNode }) {
-  return (
-    <div className="min-h-screen bg-canvas text-foreground">
-      {/* Header */}
-      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
// … lines 3419–3424
-```ts
-export function parseDescription(description: string) {
-  if (!description) return { stats: {}, text: '' }
-  const lines = description.split('\n')
-  const stats: Record<string, string> = {}
-  const textLines: string[] = []
// … lines 4929–4934
 
-export default async function ModelPage({ params }: Props) {
-  const { slug } = await params
-  const supabase = await createClient()
-
-  // Parallel fetches: user auth, categories, model details, and top models list from cache
// … lines 5854–5859
 
-function pushImageUrl(imgId: string | null) {
-  if (typeof window === 'undefined') return
-  const url = new URL(window.location.href)
-  if (imgId) {
-    url.searchParams.set('img', imgId)
// … lines 6600–6605
+let failures = 0
+function check(name, condition) {
+  if (condition) console.log(`  ✓ ${name}`)
+  else {
+    console.error(`  ✗ ${name}`)
+    failures++
// … lines 8180–8185
 
-async function main() {
-  // First, check if there are users
-  const { data: users, error } = await supabase.auth.admin.listUsers()
-  if (error) {
-    console.error('Error fetching users:', error)
// … lines 9063–9068
 
-function img(id, model, cat, score) {
-  return {
-    image_id: id,
-    final_score: score,
-    category_id: cat,
// … lines 13086–13091
 
-  test('a namespace bump invalidates everything by construction', () => {
-    assert.equal(CACHE_NAMESPACE, 'gallery:v1')
-    assert.match(cacheKeys.searchImages(7, { page: 1 }), /:search:v7:images:/)
-  })
-})
// … lines 13466–13471
-
-function hasSeenPrompt(): boolean {
-  try {
-    return window.sessionStorage.getItem(PROMPT_SEEN_KEY) === 'true'
-  } catch {
-    // sessionStorage unavailable (private mode etc.) — fall back to prompting
// … lines 13493–13498
-  useEffect(() => {
-    const openIfEligible = () => {
-      if (hasSeenPrompt()) return
-      markPromptSeen()
-      setOpen(true)
-    }

_Not shown (ask if needed): AgeGate, CelebrityProfilePage, generateMetadata, CreatorProfilePage, ModelPage, ExploreApp, ModelGallery, handleSurpriseMe, ProfileAboutCardProps, ProfileAboutCard, handleScroll, isAgeVerified, hasSeenPrompt, markPromptSeen, FeedbackPanel … and 73 more._
```

## TODO / FIXME / HACK Notes

- .tokencap/memory/current.md:24 - .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:25 - .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:26 - .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:27 - .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:28 - .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:29 - .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30 - .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31 - .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:27 - .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:28 - .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:29 - .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/dev-notes.md:30 - .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/dev-notes.md:31 - .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:32 - .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:33 - .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:34 - .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:35 - .tokencap/memory/dev-notes.md:22:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:36 - .tokencap/memory/dev-notes.md:23:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:37 - .tokencap/memory/dev-notes.md:24:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/dev-notes.md:38 - .tokencap/memory/dev-notes.md:25:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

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

> Generated by TokenCap - 2026-10-03T14:33:26.469Z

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

> Generated by TokenCap v0.8 - 2026-10-03T14:33:26.462Z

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

**Generated:** 2026-10-03T14:33:26.466Z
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
| Bytes | 10940 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "0.8",
  "projectName": "my-project",
  "generatedAt": "2026-10-03T14:33:26.467Z",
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

### .tokencap/agent/context-manifest.json

| Field | Value |
| --- | --- |
| Bytes | 6896 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "1.0.0",
  "generatedAt": "2026-10-03T14:33:26.471Z",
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
    "database": [
      "architecture.md",
      "rules.md"
    ],
    "utilities": [
      "architecture.md",
      "rules.md"
    ],
    "unclassified:-scripts": [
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

> Generated by TokenCap v1.0.0 - 2026-10-03T14:33:26.470Z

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

> Generated by TokenCap v0.8 - 2026-10-03T14:33:26.463Z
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
| Bytes | 2197 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Risk Map - my-project

> Generated by TokenCap v0.8 - 2026-10-03T14:33:26.464Z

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

> Generated by TokenCap v0.8 - 2026-10-03T14:33:26.463Z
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

> Generated by TokenCap v0.8 - 2026-10-03T14:33:26.465Z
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

> Generated by TokenCap v0.8 - 2026-10-03T14:33:26.461Z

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

### .tokencap/constitution/api-contracts.yaml

| Field | Value |
| --- | --- |
| Bytes | 4451 |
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
| Bytes | 1132 |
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
```

### .tokencap/constitution/public-contracts.md

| Field | Value |
| --- | --- |
| Bytes | 7693 |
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

### .tokencap/constitution/security-boundaries.md

| Field | Value |
| --- | --- |
| Bytes | 1231 |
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
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Debug Notes

<!-- Managed by TokenCap. Generated 2026-10-03T14:33:29.461Z. -->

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
| Bytes | 1579 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Memory

Generated: October 3, 2026 at 08:03 PM

**Branch:** `main`

## Current Task

Working on `main` with 7 uncommitted files:
- .tokencap/graph/summary.md
- .tokencap/savings.json
- .tokencap/snapshot.md
- .tokencap/stats.json
- components/age-gate.tsx
- components/feedback-panel.tsx
- tsconfig.tsbuildinfo

## Developer Intent

Not inferred from local repository evidence.

## Known Issues

- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.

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
- components/age-gate.tsx
- components/feedback-panel.tsx
- tsconfig.tsbuildinfo

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/memory/dev-notes.md

| Field | Value |
| --- | --- |
| Bytes | 2967 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Notes

<!-- Managed by TokenCap. Generated 2026-10-03T14:33:29.460Z. -->

## Current Task

Working on `main` with 30 uncommitted files:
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

- .tokencap/memory/current.md:24:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:25:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:476:- .tokencap/memory/current.md:29 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:29:- .tokencap/snapshot.md:477:- .tokencap/memory/dev-notes.md:27 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/snapshot.md:6618:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/snapshot.md:6688:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:22:- .tokencap/memory/current.md:29:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:23:- .tokencap/memory/dev-notes.md:27:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/dev-notes.md:24:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/dev-notes.md:25:- .tokencap/snapshot.md:474:## TODO / FIXME / HACK Notes

## Recent Commits

- b2420f8 feat: add feedback API route and interactive feedback panel component
- 42d17d6 feat: add AdminImagesLibrary component for managing and filtering images
- 0e4dad1 feat: add admin image management library and celebrity/creator directory pages and components
- 6eec3eb feat: add footer component and token cap constitution history file
- 029c7ae feat: add explore-app component and clean up recommendation system database migration
- ece0242 feat: add search personalization, recommendations, event tracking, and explore components
- 027f270 feat: add public gallery pages, data queries, and explore components
- c7abf38 feat: add public profile pages, UI components, utility hooks, and tokencap configurations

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
| Bytes | 2717 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "baseline": {
    "tokens": 376655,
    "dollars": 0.941638
  },
  "actual": {
    "tokens": 63073,
    "dollars": 0.157683
  },
  "savings": {
    "tokens": 313582,
    "dollars": 0.783955,
    "percent": 83.3
  },
  "generatedAt": "2026-10-03T14:33:25.567Z",
  "profile": "balanced",
  "stats": {
    "version": 2,
    "runCount": 5,
    "totalTokensSaved": 1513651,
    "lastBuildSavings": 313582,
    "lastBuildAt": "2026-10-03T14:33:25.567Z",
    "notifiedMilestones": [
      50000,
      100000,
      200000,
      400000,
      600000,
      800000,
      1000000,
      1200000,
      1400000
    ],
    "newMilestones": [
      1400000
    ],
    "notice": "TokenCap has saved 1,513,651 context tokens across 5 builds.",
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
      }
    ]
  }
}
```

### .tokencap/stats.json

| Field | Value |
| --- | --- |
| Bytes | 2274 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": 2,
  "runCount": 5,
  "totalTokensSaved": 1513651,
  "lastBuildSavings": 313582,
  "lastBuildAt": "2026-10-03T14:33:25.567Z",
  "notifiedMilestones": [
    50000,
    100000,
    200000,
    400000,
    600000,
    800000,
    1000000,
    1200000,
    1400000
  ],
  "newMilestones": [
    1400000
  ],
  "notice": "TokenCap has saved 1,513,651 context tokens across 5 builds.",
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
    }
  ]
}
```

### components/age-gate.tsx

| Field | Value |
| --- | --- |
| Bytes | 6148 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useCallback, useEffect, useState } from 'react'
import { Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * Age Verification Gate
 *
 * IMPORTANT: This is an age-gating *interface*, not proof of age. The
 * verification state is a plain client-side flag (cookie + localStorage).
 * Anyone can clear or forge it, and it does not verify anyone's actual age.
 * If legally meaningful age assurance is required, integrate a dedicated
 * age-assurance provider and follow the applicable laws and platform rules.
 */

const AGE_COOKIE_NAME = 'age_verified'
const AGE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365 // 1 year
const LEAVE_SITE_URL = 'https://www.google.com'

type GateStatus =
  | 'verified' // user is verified — render the site
  | 'checking' // reconciling client-side persistence before deciding (renders nothing)
  | 'gate' // show the "Are you 18+?" question
  | 'denied' // user said they are under 18 — blocked

function persistVerification() {
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:'
  document.cookie = `${AGE_COOKIE_NAME}=true; path=/; max-age=${AGE_COOKIE_MAX_AGE_SECONDS}; samesite=lax${secure ? '; secure' : ''
    }`
  try {
    window.localStorage.setItem(AGE_COOKIE_NAME, 'true')
  } catch {
    // localStorage unavailable (private mode etc.) — the cookie is enough
  }
}

export function AgeGate({
  verified,
  children,
}: {
  /** Server-read cookie state, determined before any HTML is sent. */
  verified: boolean
  children: React.ReactNode
}) {
  // Seed from the server so verified visitors never see the gate and
  // unverified visitors never receive rendered gallery content (no flash).
  const [status, setStatus] = useState<GateStatus>(verified ? 'verified' : 'checking')

  useEffect(() => {
    if (verified) return
    // Fallback: cookie may have been cleared/expired while localStorage still
    // holds the flag — self-heal the cookie instead of re-asking.
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(AGE_COOKIE_NAME)
    } catch {
      // ignore
    }
    if (stored === 'true') {
      persistVerification()
      setStatus('verified')
    } else {
      setStatus('gate')
    }
  }, [verified])

  // Lock page scroll while the gate or blocked screen is showing.
  useEffect(() => {
    if (status === 'verified') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [status])

  const confirmAge = useCallback(() => {
    persistVerification()
    setStatus('verified')
  }, [])

  const denyAge = useCallback(() => setStatus('denied'), [])

  const leaveSite = useCallback(() => {
    window.location.replace(LEAVE_SITE_URL)
  }, [])

  return (
    <>
      <div className={status !== 'verified' ? 'pointer-events-none select-none' : undefined}>
        {children}
      </div>

      {status === 'checking' && (
        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm" aria-hidden="true" />
      )}

      {status === 'denied' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background p-4">
          <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-2xl sm:p-8">
            <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-destructive/10 text-destructive">
              <Shield className="size-6" />
            </span>
            <h2 className="text-xl font-semibold tracking-tight">Access restricted</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This website contains adult content and is restricted to visitors who are 18
              years of age or older.
            </p>
            <Button variant="destructive" className="mt-6 h-10 w-full" onClick={leaveSite}>
              Leave Site
            </Button>
          </div>
        </div>
      )}

      {status === 'gate' && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
          aria-describedby="age-gate-description"
        >
          {/* Dimmed + blurred backdrop — intentionally has no dismiss handler */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" aria-hidden="true" />

          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-2xl sm:p-8">
            <span
              className="text-sm font-semibold tracking-tight uppercase text-muted-foreground"
              style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            >
              HotPicsHub
            </span>

            <h2 id="age-gate-title" className="mt-4 text-xl font-semibold tracking-tight">
              Are you 18 years old or older?
            </h2>
            <p id="age-gate-description" className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This website contains adult content intended only for adults. Please confirm
              your age to continue.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <Button className="h-10 w-full" onClick={confirmAge} autoFocus>
                Yes, I am 18+
              </Button>
              <Button variant="outline" className="h-10 w-full" onClick={denyAge}>
                No, I am under 18
              </Button>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              This is a self-declared age check, not proof of age. By entering, you confirm
              you are of legal age in your jurisdiction.
            </p>
          </div>
        </div>
      )}
    </>
  )
}
```

### components/feedback-panel.tsx

| Field | Value |
| --- | --- |
| Bytes | 10100 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { CheckCircle2, Loader2, MessageSquare, Send, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * Public Feedback & Suggestion panel.
 *
 * A tab pinned to the right edge of the viewport that slides out a sign-up-free
 * survey with two questions:
 *   1. "Do you want to become an image uploading admin?"
 *   2. "Feedback & suggestion"
 *
 * Submissions are POSTed to /api/feedback, which emails them to the operator.
 * The panel only opens when the visitor clicks the right-edge tab.
 */

const MAX_ADMIN_LENGTH = 1000
const MAX_FEEDBACK_LENGTH = 4000

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function FeedbackPanel() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [adminInterest, setAdminInterest] = useState('')
  const [feedback, setFeedback] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const feedbackRef = useRef<HTMLTextAreaElement>(null)

  const close = useCallback(() => setOpen(false), [])

  // Escape closes the panel and page scroll is locked while it is open.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, close])

  // Move focus into the form when the panel opens for keyboard users.
  useEffect(() => {
    if (open && status !== 'success') feedbackRef.current?.focus()
  }, [open, status])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return

    const trimmedAdmin = adminInterest.trim()
    const trimmedFeedback = feedback.trim()

    if (!trimmedAdmin && !trimmedFeedback) {
      setStatus('error')
      setError('Please answer at least one of the questions before sending.')
      return
    }

    setStatus('submitting')
    setError('')

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminInterest: trimmedAdmin,
          feedback: trimmedFeedback,
          pageUrl: window.location.href,
          company: honeypot,
        }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        setStatus('error')
        setError(data?.error || 'Could not send your message. Please try again.')
        return
      }

      setAdminInterest('')
      setFeedback('')
      setHoneypot('')
      setStatus('success')
    } catch {
      setStatus('error')
      setError('Network error. Please check your connection and try again.')
    }
  }

  // The admin dashboard is not a public surface for the survey.
  if (pathname?.startsWith('/admin')) return null

  return (
    <>
      {/* Right-edge tab — always available to reopen the survey */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open feedback and suggestion form"
          className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-l-xl border border-r-0 border-border bg-card px-2 py-3 text-muted-foreground shadow-lg transition-colors hover:bg-muted hover:text-foreground"
        >
          <MessageSquare className="size-4" />
          <span className="text-[11px] font-semibold uppercase tracking-wider [writing-mode:vertical-rl]">
            Feedback
          </span>
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[45]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-title"
          aria-describedby="feedback-description"
        >
          {/* Backdrop — clicking it closes the panel */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm sm:bg-black/20"
            onClick={close}
            aria-hidden="true"
          />

          <div className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-border bg-card shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex items-start justify-between gap-3 border-b border-border p-5">
              <div>
                <h2 id="feedback-title" className="text-base font-semibold tracking-tight">
                  Feedback &amp; suggestions
                </h2>
                <p
                  id="feedback-description"
                  className="mt-1 text-xs leading-relaxed text-muted-foreground"
                >
                  No sign-up needed — tell us what you think.
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close feedback form"
                className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {status === 'success' ? (
                <div className="flex flex-col items-center gap-3 py-10 text-center">
                  <span className="grid size-12 place-items-center rounded-2xl bg-green-500/10 text-green-600 dark:text-green-400">
                    <CheckCircle2 className="size-6" />
                  </span>
                  <p className="text-sm font-medium">Thanks — your message was sent!</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    We read every submission. If you asked about becoming an image uploading admin,
                    we&apos;ll get back to you.
                  </p>
                  <div className="mt-2 flex gap-2">
                    <Button variant="outline" onClick={() => setStatus('idle')}>
                      Send another
                    </Button>
                    <Button onClick={close}>Close</Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {status === 'error' && error && (
                    <p
                      className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium">
                      Do you want to become an image uploading admin?
                    </span>
                    <input
                      name="adminInterest"
                      value={adminInterest}
                      onChange={(event) => setAdminInterest(event.target.value)}
                      maxLength={MAX_ADMIN_LENGTH}
                      placeholder="Yes — and how we can reach you"
                      disabled={status === 'submitting'}
                      className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 disabled:opacity-60"
                    />
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium">Feedback &amp; suggestion</span>
                    <textarea
                      ref={feedbackRef}
                      name="feedback"
                      value={feedback}
                      onChange={(event) => setFeedback(event.target.value)}
                      maxLength={MAX_FEEDBACK_LENGTH}
                      rows={6}
                      placeholder="What should we improve? Any suggestions?"
                      disabled={status === 'submitting'}
                      className="resize-y rounded-xl border border-input bg-background px-3 py-2.5 outline-none focus:ring-4 focus:ring-ring/10 disabled:opacity-60"
                    />
                  </label>

                  {/* Honeypot — invisible to people, catches naive bots */}
                  <input
                    type="text"
                    name="company"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <Button
                    type="submit"
                    className="h-11 rounded-xl"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="mr-2 animate-spin" data-icon="inline-start" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send data-icon="inline-start" />
                        Send feedback
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
```

### .tokencap/brain/knowledge.json

| Field | Value |
| --- | --- |
| Bytes | 20593 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```json
{
  "version": "0.9",
  "generatedAt": "2026-10-03T14:33:29.649Z",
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
/* ↑ block repeated 4× (16 lines folded to 4) */
        "app/api/models/route.ts",
/* ↑ block repeated 3× (3 lines folded to 1) */
        "app/feed.xml/route.ts"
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
      "reason": "Shared dependency chain (20 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk — review all listed files together.",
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
    "filesChanged": 30,
    "riskLevel": "CRITICAL",
    "featuresAdded": [
      "Authentication System: Constitution 2026 10 03"
    ],
    "featuresModified": [
      "Authentication System",
      "Authentication System",
/* ↑ block repeated 3× (6 lines folded to 2) */
      "Frontend Layer: Components",
      "Configuration: Tsconfig"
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

> Generated by TokenCap Constitution Engine v1.2 — 2026-10-03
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
# Generated: 2026-10-03T14:33:28.188Z
# Version: 1.2

constitution:
  version: "1.2"
  generated_at: "2026-10-03T14:33:28.188Z"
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
| Bytes | 14509 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |


```markdown
// … lines 1–29
# TokenCap Project Graph

Generated: 10/3/2026, 8:03:25 PM

> **Language Support Note**: The graph only parses JS/TS imports
> (`.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`). Files in other languages
> (Python, Go, Rust, etc.) appear as isolated nodes with no edges.

## Changed Files

- components/age-gate.tsx
- components/feedback-panel.tsx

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
// … lines 79–107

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
→ test/env.ts

// … lines 157–185
- app/feed.xml/route.ts — route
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
- app/(public)/pornstar/loading.tsx — component
- app/(public)/tags/[slug]/loading.tsx — component
// … lines 235–263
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

Total: 205 JS/TS files scanned.

### 🛣️ Route (28)

- app/(public)/categories/[slug]/page.tsx
- app/(public)/categories/page.tsx
- app/(public)/celebrities/page.tsx
- app/(public)/celebrity/[slug]/page.tsx
// … lines 313–341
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
- components/age-gate.tsx *(changed)*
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
- components/creator-form.tsx
// … lines 391–419
- app/api/models/route.ts

### 🔧 Config (2)

- next.config.mjs
- postcss.config.mjs

### 📄 Unknown (69)

- .github/workflows/sync-pornhub-ranks.yml
- .tokencap/constitution/api-contracts.yaml
- .tokencap/constitution/constitution.yaml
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

/* …295 lines not shown — file has no detected definitions; ask for full content if needed. */
```

### .tokencap/constitution/constitution-history/constitution-2026-10-03.json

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
  "generatedAt": "2026-10-03T14:33:28.188Z",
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

### .tokencap/constitution/constitution.json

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
  "generatedAt": "2026-10-03T14:33:28.188Z",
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

### scripts/test-tools/search-logic-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 0 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs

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