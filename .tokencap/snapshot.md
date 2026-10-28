<!-- TokenCap v1.6 Savings: baseline 583,453 tok → actual 28,040 tok (95.2% saved) -->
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
| Generated | 2026-10-28T06:16:47.839Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 30 |
| Source bytes | 219994 |
| Estimated source tokens | 49826 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | app/admin/categories/page.tsx > app/admin/celebrities/page.tsx > app/admin/creators/page.tsx > app/admin/images/page.tsx > app/admin/layout.tsx |
| Primary anchors | app/admin/categories/page.tsx, app/admin/celebrities/page.tsx, app/admin/creators/page.tsx |
| Changed files | 24 |
| TODO notes | 0 |
| File budget used | 33% |
| Source budget used | 100% |
| Token estimate | 49826 |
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
dd40103 In components/admin-upload-chart.tsx, update the Y-axis calculation
8642836 I have removed the bar chart view and its toggle from the admin upload graph (components/admin-upload-chart.tsx ). I have removed the Quick Navigation section and its unused icons and links from the bottom of the /admin overview page (
458b00f I have redesigned and improved the Upload Activity Graph on the Admin Studio Dashboard (app/admin/page.tsx ).
4276bca I have added a button to change the grid size of the gallery across both the main explore gallery and model galleries.
e54034e last_uploaded_at has been added for SEO across models, categories, celebrities, creators, photos, and sitemaps
bf47f55 Created accounts are now displayed and fully manageable directly from the admin panel
1e86d37 feat: add 4K sponsor CTA component and model/photo detail pages
f227a24 I have addressed the mobile smoothness and scrolling stutter issues across all pages. Here is a summary of the root causes identified and the fixes applied
```

Status:
```text
 M app/admin/categories/page.tsx
 M app/admin/celebrities/page.tsx
 M app/admin/creators/page.tsx
 M app/admin/images/page.tsx
 M app/admin/layout.tsx
 M app/admin/models/page.tsx
 M app/admin/tags/page.tsx
 M components/admin-categories.tsx
 M components/admin-images.tsx
 M components/admin-tags.tsx
 M components/bulk-uploader.tsx
 M components/celebrity-form.tsx
 M components/celebrity-management.tsx
 M components/cloudinary-uploader.tsx
 M components/creator-form.tsx
 M components/creator-management.tsx
 M components/model-form.tsx
 M components/model-management.tsx
 M next-env.d.ts
 M tsconfig.tsbuildinfo
?? components/offline-banner.tsx
?? components/offline-sync-indicator.tsx
?? components/providers/offline-provider.tsx
?? lib/offline/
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
| app/admin/categories/page.tsx | 554 | 120 | changed |
| app/admin/celebrities/page.tsx | 1572 | 120 | changed |
| app/admin/creators/page.tsx | 1555 | 120 | changed |
| app/admin/images/page.tsx | 1701 | 120 | changed |
| app/admin/layout.tsx | 726 | 120 | changed |
| app/admin/models/page.tsx | 1529 | 120 | changed |
| app/admin/tags/page.tsx | 641 | 120 | changed |
| components/offline-banner.tsx | 1092 | 120 | changed |
| components/offline-sync-indicator.tsx | 8720 | 120 | changed |
| components/providers/offline-provider.tsx | 5746 | 120 | changed |
| next-env.d.ts | 295 | 120 | changed |
| components/admin-tags.tsx | 14557 | 119 | changed |
| components/celebrity-form.tsx | 15350 | 119 | changed |
| components/celebrity-management.tsx | 12461 | 119 | changed |
| components/cloudinary-uploader.tsx | 12159 | 119 | changed |
| components/creator-form.tsx | 15250 | 119 | changed |
| components/creator-management.tsx | 12262 | 119 | changed |
| components/model-form.tsx | 14708 | 119 | changed |
| components/model-management.tsx | 21569 | 119 | changed |
| components/admin-categories.tsx | 28837 | 118 | changed |
| components/admin-images.tsx | 41694 | 117 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| .tokencap/agent/START_HERE.md | 1242 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2181 | 70 | project-metadata |
| package.json | 1261 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .tokencap/agent/architecture.md | 1066 | 35 | high-signal-doc |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| .vercel/project.json | 120 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |

## Changed Files

-  M app/admin/categories/page.tsx
-  M app/admin/celebrities/page.tsx
-  M app/admin/creators/page.tsx
-  M app/admin/images/page.tsx
-  M app/admin/layout.tsx
-  M app/admin/models/page.tsx
-  M app/admin/tags/page.tsx
-  M components/admin-categories.tsx
-  M components/admin-images.tsx
-  M components/admin-tags.tsx
-  M components/bulk-uploader.tsx
-  M components/celebrity-form.tsx
-  M components/celebrity-management.tsx
-  M components/cloudinary-uploader.tsx
-  M components/creator-form.tsx
-  M components/creator-management.tsx
-  M components/model-form.tsx
-  M components/model-management.tsx
-  M next-env.d.ts
-  M tsconfig.tsbuildinfo
- ?? components/offline-banner.tsx
- ?? components/offline-sync-indicator.tsx
- ?? components/providers/offline-provider.tsx
- ?? lib/offline/

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–60
diff --git a/app/admin/categories/page.tsx b/app/admin/categories/page.tsx
index 196142c..c74b234 100644
--- a/app/admin/categories/page.tsx
+++ b/app/admin/categories/page.tsx
@@ -2,8 +2,13 @@ import { AdminCategories } from '@/components/admin-categories'
 import { createAdminClient } from '@/lib/supabase/server'
 
 export default async function CategoriesPage() {
-  const supabase = await createAdminClient()
-  const { data: categories } = await supabase.from('categories').select('*').order('name')
+  try {
+    const supabase = await createAdminClient()
+    const { data: categories } = await supabase.from('categories').select('*').order('name')
 
-  return <AdminCategories initialCategories={categories || []} />
+    return <AdminCategories initialCategories={categories || []} />
+  } catch (err) {
+    console.warn('[AdminCategoriesPage] Server fetch failed (offline fallback):', err)
+    return <AdminCategories initialCategories={[]} />
+  }
 }
diff --git a/app/admin/celebrities/page.tsx b/app/admin/celebrities/page.tsx
index 6aa623a..c79ec50 100644
--- a/app/admin/celebrities/page.tsx
+++ b/app/admin/celebrities/page.tsx
@@ -10,32 +10,37 @@ export default async function AdminCelebritiesPage() {
   const { data: { user } } = await supabase.auth.getUser()
   if (!isUserAdmin(user)) redirect('/')
 
-  // Fetch celebrities for initial render
-  const { data: celebrities } = await supabase
-    .from('celebrities')
-    .select('id, name, slug, description, seo_title, seo_description, thumbnail_url, created_at')
-    .order('created_at', { ascending: false })
-
-  const celebrityIds = (celebrities || []).map(c => c.id)
-  let countMap: Record<string, number> = {}
-
-  if (celebrityIds.length > 0) {
-    const { data: imageCounts } = await supabase
-      .from('images')
-      .select('celebrity_id')
-      .in('celebrity_id', celebrityIds)
-
-    for (const row of imageCounts || []) {
-      if (row.celebrity_id) {
-        countMap[row.celebrity_id] = (countMap[row.celebrity_id] || 0) + 1
+  try {
+    // Fetch celebrities for initial render
+    const { data: celebrities } = await supabase
+      .from('celebrities')
+      .select('id, name, slug, description, seo_title, seo_description, thumbnail_url, created_at')
+      .order('created_at', { ascending: false })
+
+    const celebrityIds = (celebrities || []).map(c => c.id)
+    let countMap: Record<string, number> = {}
+
+    if (celebrityIds.length > 0) {
+      const { data: imageCounts } = await supabase
+        .from('images')
// … lines 232–237
   const supabase = await createClient()
@@ -8,5 +11,12 @@ export default async function AdminLayout({ children }: { children: React.ReactN
   if (!isUserAdmin(user)) {
     redirect('/')
   }
-  return children
// … lines 384–389
         toast.error(res.error)
@@ -147,15 +167,23 @@ export function AdminCategories({
         if (file) {
           const form = new FormData()
           form.append('file', file)
-          const uploadRes = await uploadCategoryThumbnail(res.category.id, form)
// … lines 439–444
@@ -262,12 +290,16 @@ export function AdminCategories({
   async function handleDeleteCategory(category: Category) {
     if (!confirm('Delete this category? This will not delete the images inside it, but will remove them from this category.')) return
     setBusy(category.id, true)
-    const res = await deleteCategory(category.id)
+    const res = await offlineDeleteCategory(category.id)
// … lines 517–522
       categoryId: editCategoryId || null,
@@ -306,7 +329,11 @@ export function AdminImagesLibrary({ initialImages = [], categories = [] }: { in
       for (const t of serverTags) pool.set(t.id, t)
       return Array.from(pool.values())
     })
-    toast.success(`“${displayTitle({ title: editTitle })}” updated`)
// … lines 603–608
   }
@@ -583,7 +626,8 @@ export function AdminImagesLibrary({ initialImages = [], categories = [] }: { in
                   
                   {/* Top badges */}
                   <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between pointer-events-none">
-                    <div>
// … lines 687–692
   }
@@ -76,7 +108,7 @@ export function AdminTags({
         continue
       }
 
-      const res = await createTag(name)
// … lines 734–739
   }
@@ -219,6 +259,7 @@ export function AdminTags({
                       <div className="min-w-0 pr-2">
                         <span className="font-medium text-sm text-foreground">{tag.name}</span>
                         <span className="text-xs text-muted-foreground ml-3 font-mono">{tag.slug}</span>
+                        <span className="ml-2"><EntitySyncBadge entityId={tag.id} /></span>
// … lines 780–785
             onDragLeave={event => { event.preventDefault(); setIsDragging(false) }}
@@ -817,7 +820,7 @@ export function BulkUploader({ categories = [], allTags = [] }: { categories?: C
                     <X className="mr-2 size-4" /> Cancel
                   </Button>
                 ) : (
-                  <Button type="button" className="rounded-xl" onClick={startUpload} disabled={stats.ready === 0}>
// … lines 885–890
@@ -52,15 +67,15 @@ export function CelebrityManagement({ initialCelebrities = [] }: { initialCelebr
   async function handleDeleteClick(celebrity: Celebrity) {
     setDeletingId(celebrity.id)
     try {
-      const res = await fetch(`/api/admin/celebrities/${celebrity.id}`, { method: 'DELETE' })
-      const data = await res.json()
// … lines 960–965
   return name
@@ -114,29 +116,30 @@ export function CreatorForm({ initial, onClose, onSaved }: CreatorFormProps) {
       if (thumbnailFile) formData.append('thumbnail', thumbnailFile)
       if (removeThumbnail) formData.append('removeThumbnail', 'true')
 
-      let res: Response
// … lines 1076–1081
     } finally {
@@ -170,6 +185,7 @@ export function CreatorManagement({ initialCreators = [] }: { initialCreators: C
                           <div className="min-w-0">
                             <div className="flex items-center gap-1.5">
                               <p className="font-medium truncate">{creator.name}</p>
+                              <EntitySyncBadge entityId={creator.id} />
// … lines 1212–1217
     } finally {
@@ -359,6 +373,7 @@ export function ModelManagement({ initialModels = [] }: { initialModels: Model[]
                           <div className="min-w-0">
                             <div className="flex items-center gap-1.5">
                               <p className="font-medium truncate">{model.name}</p>
+                              <EntitySyncBadge entityId={model.id} />

_Not shown (ask if needed): AdminCreatorsPage, ImagesPage, AdminLayout, AdminModelsPage, TagsPage, AdminCategories, AdminImagesLibrary, handleSaveEdit, handleTogglePublish, handleTakeDown, handleRestore, AdminTags, setBusy, handleDeleteCategory, handleDeleteTag … and 10 more._
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### app/admin/categories/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 554 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AdminCategories } from '@/components/admin-categories'
import { createAdminClient } from '@/lib/supabase/server'

export default async function CategoriesPage() {
  try {
    const supabase = await createAdminClient()
    const { data: categories } = await supabase.from('categories').select('*').order('name')

    return <AdminCategories initialCategories={categories || []} />
  } catch (err) {
    console.warn('[AdminCategoriesPage] Server fetch failed (offline fallback):', err)
    return <AdminCategories initialCategories={[]} />
  }
}
```

### app/admin/celebrities/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 1572 |
| Score | 120 |
| Why | changed |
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

  try {
    // Fetch celebrities for initial render
    const { data: celebrities } = await supabase
      .from('celebrities')
      .select('id, name, slug, description, seo_title, seo_description, thumbnail_url, created_at')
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
  } catch (err) {
    console.warn('[AdminCelebritiesPage] Server fetch failed (offline fallback):', err)
    return <CelebrityManagement initialCelebrities={[]} />
  }
}
```

### app/admin/creators/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 1555 |
| Score | 120 |
| Why | changed |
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

  try {
    // Fetch creators for initial render
    const { data: creators } = await supabase
      .from('creators')
      .select('id, name, slug, description, seo_title, seo_description, thumbnail_url, created_at')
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
  } catch (err) {
    console.warn('[AdminCreatorsPage] Server fetch failed (offline fallback):', err)
    return <CreatorManagement initialCreators={[]} />
  }
}
```

### app/admin/images/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 1701 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AdminImagesLibrary } from '@/components/admin-images'
import { createAdminClient } from '@/lib/supabase/server'

export default async function ImagesPage() {
  try {
    const supabase = await createAdminClient()
    const { data: images } = await supabase
      .from('images')
      .select('*, category:categories(id, name), model:models(id, name, slug, thumbnail_url), celebrity:celebrities(id, name, slug, thumbnail_url), creator:creators(id, name, slug, thumbnail_url), image_tags(tag:tags(id, name, slug))')
      .order('created_at', { ascending: false })
    const { data: categories } = await supabase.from('categories').select('id, name').order('name')

    // Collect unique uploader IDs to fetch profile details
    const uploaderIds = Array.from(new Set((images || []).map(img => img.creator_id).filter(Boolean))) as string[]

    let profileMap = new Map<string, { id: string; email: string; name: string | null; role: string; avatar_url: string | null }>()
    if (uploaderIds.length > 0) {
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, email, name, role, avatar_url')
        .in('id', uploaderIds)

      if (profiles) {
        profileMap = new Map(profiles.map(p => [p.id, p]))
      }
    }

    const enrichedImages = (images || []).map(img => ({
      ...img,
      uploader: img.creator_id ? profileMap.get(img.creator_id) || null : null,
    }))

    return <AdminImagesLibrary initialImages={enrichedImages} categories={categories || []} />
  } catch (err) {
    console.warn('[AdminImagesPage] Server fetch failed (offline fallback):', err)
    return <AdminImagesLibrary initialImages={[]} categories={[]} />
  }
}
```

### app/admin/layout.tsx

| Field | Value |
| --- | --- |
| Bytes | 726 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { isUserAdmin } from '@/lib/auth-admin'
import { OfflineProvider } from '@/components/providers/offline-provider'
import { OfflineBanner } from '@/components/offline-banner'
import { OfflineSyncIndicator } from '@/components/offline-sync-indicator'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) {
    redirect('/')
  }

  return (
    <OfflineProvider>
      <OfflineBanner />
      {children}
      <OfflineSyncIndicator />
    </OfflineProvider>
  )
}
```

### app/admin/models/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 1529 |
| Score | 120 |
| Why | changed |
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

  try {
    // Fetch models for initial render
    const { data: models } = await supabase
      .from('models')
      .select('id, name, slug, description, seo_title, seo_description, thumbnail_url, created_at, pornhub_rank, pornhub_views, pornhub_slug, rank_updated_at')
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
  } catch (err) {
    console.warn('[AdminModelsPage] Server fetch failed (offline fallback):', err)
    return <ModelManagement initialModels={[]} />
  }
}
```

### app/admin/tags/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 641 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AdminTags } from '@/components/admin-tags'
import { createAdminClient } from '@/lib/supabase/server'

export default async function TagsPage() {
  try {
    const supabase = await createAdminClient()
    const { data: categories } = await supabase.from('categories').select('*').order('name')
    const { data: tags } = await supabase.from('tags').select('*').order('name')

    return <AdminTags initialCategories={categories || []} initialTags={tags || []} />
  } catch (err) {
    console.warn('[AdminTagsPage] Server fetch failed (offline fallback):', err)
    return <AdminTags initialCategories={[]} initialTags={[]} />
  }
}
```

### components/offline-banner.tsx

| Field | Value |
| --- | --- |
| Bytes | 1092 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import React from 'react'
import { WifiOff, RefreshCw } from 'lucide-react'
import { useOffline } from './providers/offline-provider'

export function OfflineBanner() {
  const { isOnline, pendingCount } = useOffline()

  if (isOnline) return null

  return (
    <div className="relative z-50 flex items-center justify-between border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-300 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <WifiOff className="size-4 shrink-0 text-amber-400 animate-pulse" />
        <span>
          <strong className="font-semibold text-amber-200">Offline Mode Active.</strong> You can edit photos, create categories, and update taxonomy. Changes are saved locally and will auto-sync when online.
        </span>
      </div>

      {pendingCount > 0 && (
        <span className="shrink-0 rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">
          {pendingCount} pending {pendingCount === 1 ? 'change' : 'changes'}
        </span>
      )}
    </div>
  )
}
```

### components/offline-sync-indicator.tsx

| Field | Value |
| --- | --- |
| Bytes | 8720 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import React, { useState } from 'react'
import {
  Wifi,
  WifiOff,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  ChevronUp,
  ChevronDown,
  Trash2,
  X,
  Clock,
  Layers,
} from 'lucide-react'
import { useOffline } from './providers/offline-provider'
import { Button } from './ui/button'

export function OfflineSyncIndicator() {
  const {
    isOnline,
    pendingCount,
    failedCount,
    totalCount,
    isSyncing,
    lastSyncAt,
    operations,
    triggerSync,
    retryFailed,
    discardOp,
  } = useOffline()

  const [expanded, setExpanded] = useState(false)

  // Don't render floating indicator if online and 0 operations in queue
  if (isOnline && totalCount === 0 && !isSyncing) {
    return null
  }

  const formatTime = (isoString: string) => {
    try {
      const d = new Date(isoString)
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    } catch {
      return isoString
    }
  }

  const formatOpTitle = (type: string) => {
    return type
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase())
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Detailed Operations Popover */}
      {expanded && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl border border-border bg-card/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Offline Changes Queue</h4>
            </div>
            <button
              onClick={() => setExpanded(false)}
              className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-3 max-h-60 overflow-y-auto space-y-2 pr-1">
            {operations.map((op) => (
              <div
                key={op.id}
                className={`rounded-xl border p-2.5 text-xs transition ${
                  op.status === 'failed'
                    ? 'border-rose-500/30 bg-rose-500/10'
                    : op.status === 'syncing'
                    ? 'border-amber-500/30 bg-amber-500/10'
                    : 'border-border bg-muted/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-foreground truncate">
                        {formatOpTitle(op.type)}
                      </span>
                      <span className="rounded bg-muted px-1.5 py-0.2 text-[10px] font-mono text-muted-foreground uppercase">
                        {op.entityType}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock className="size-3" />
                      <span>{formatTime(op.createdAt)}</span>
                      {op.status === 'failed' && (
                        <span className="font-semibold text-rose-400">· Failed</span>
                      )}
                      {op.status === 'syncing' && (
                        <span className="font-semibold text-amber-400">· Syncing...</span>
                      )}
                    </div>

                    {op.errorMessage && (
                      <p className="mt-1 text-[11px] text-rose-400 font-mono break-all line-clamp-2">
                        {op.errorMessage}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => discardOp(op.id)}
                    className="shrink-0 p-1 text-muted-foreground hover:text-rose-400 transition"
                    title="Discard change"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {operations.length === 0 && (
              <p className="py-4 text-center text-xs text-muted-foreground">
                No offline changes in queue.
              </p>
            )}
          </div>

          {/* Action Footer */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/80 pt-3">
            <span className="text-[11px] text-muted-foreground">
              {failedCount > 0 ? `${failedCount} failed` : `${pendingCount} pending`}
            </span>

            <div className="flex items-center gap-2">
              {failedCount > 0 && isOnline && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={retryFailed}
                  disabled={isSyncing}
                  className="h-7 text-xs border-rose-500/30 text-rose-400 hover:bg-rose-500/10"
                >
                  <RefreshCw className={`mr-1 size-3 ${isSyncing ? 'animate-spin' : ''}`} />
                  Retry Failed
                </Button>
              )}

              {isOnline && pendingCount > 0 && (
                <Button
                  size="sm"
                  onClick={triggerSync}
                  disabled={isSyncing}
                  className="h-7 text-xs"
                >
                  <RefreshCw className={`mr-1 size-3 ${isSyncing ? 'animate-spin' : ''}`} />
                  Sync Now
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Status Pill */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`group flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98] ${
          !isOnline
            ? 'border-amber-500/40 bg-background/90 text-amber-400 ring-2 ring-amber-500/20'
            : isSyncing
            ? 'border-blue-500/40 bg-background/90 text-blue-400 ring-2 ring-blue-500/20'
            : failedCount > 0
            ? 'border-rose-500/40 bg-background/90 text-rose-400 ring-2 ring-rose-500/20'
            : 'border-emerald-500/40 bg-background/90 text-emerald-400'
        }`}
      >
        {!isOnline ? (
          <>
            <WifiOff className="size-3.5 text-amber-400 animate-pulse" />
            <span>Offline</span>
            {pendingCount > 0 && (
              <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-mono text-amber-300">
                {pendingCount}
              </span>
            )}
          </>
        ) : isSyncing ? (
          <>
            <RefreshCw className="size-3.5 animate-spin text-blue-400" />
            <span>Syncing changes...</span>
          </>
        ) : failedCount > 0 ? (
          <>
            <AlertCircle className="size-3.5 text-rose-400" />
            <span>{failedCount} sync error{failedCount === 1 ? '' : 's'}</span>
          </>
        ) : (
          <>
            <CheckCircle2 className="size-3.5 text-emerald-400" />
            <span>{pendingCount} pending to sync</span>
          </>
        )}

        {expanded ? (
          <ChevronDown className="size-3.5 text-muted-foreground group-hover:text-foreground" />
        ) : (
          <ChevronUp className="size-3.5 text-muted-foreground group-hover:text-foreground" />
        )}
      </button>
    </div>
  )
}

/**
 * Reusable badge to indicate entity sync state on cards or tables
 */
export function EntitySyncBadge({ entityId }: { entityId: string }) {
  const { getEntityStatus } = useOffline()
  const status = getEntityStatus(entityId)

  if (!status) return null

  if (status === 'pending') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[10px] font-bold text-amber-400 shadow-xs backdrop-blur-xs">
        <span className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
        PENDING SYNC
      </span>
    )
  }

  if (status === 'failed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold text-rose-400 shadow-xs backdrop-blur-xs">
        <AlertCircle className="size-2.5 text-rose-400" />
        SYNC FAILED
      </span>
    )
  }

  return null
}
```

### components/providers/offline-provider.tsx

| Field | Value |
| --- | --- |
| Bytes | 5746 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import { useNetworkStatus, useOnReconnect } from '@/lib/offline/network-status'
import {
  getOperationsCount,
  getEntityOfflineStatusMap,
  getAllOperations,
  removeOperation,
  isIndexedDBAvailable,
} from '@/lib/offline/db'
import { syncEngine, SyncProgressEvent } from '@/lib/offline/sync-engine'
import { OfflineOperation, OfflineEntityType } from '@/lib/offline/types'
import { toast } from 'sonner'

export interface OfflineContextValue {
  isOnline: boolean
  wasOffline: boolean
  pendingCount: number
  failedCount: number
  totalCount: number
  isSyncing: boolean
  lastSyncAt: Date | null
  operations: OfflineOperation[]
  entityStatusMap: Map<string, 'pending' | 'failed'>
  triggerSync: () => Promise<void>
  retryFailed: () => Promise<void>
  discardOp: (id: string) => Promise<void>
  refreshStatus: () => Promise<void>
  getEntityStatus: (id: string) => 'pending' | 'failed' | null
}

const OfflineContext = createContext<OfflineContextValue | null>(null)

export function OfflineProvider({ children }: { children: React.ReactNode }) {
  const { isOnline, wasOffline } = useNetworkStatus()
  const [counts, setCounts] = useState({ pending: 0, failed: 0, total: 0 })
  const [isSyncing, setIsSyncing] = useState(false)
  const [lastSyncAt, setLastSyncAt] = useState<Date | null>(null)
  const [operations, setOperations] = useState<OfflineOperation[]>([])
  const [entityStatusMap, setEntityStatusMap] = useState<Map<string, 'pending' | 'failed'>>(new Map())

  const refreshStatus = useCallback(async () => {
    if (!isIndexedDBAvailable()) return
    try {
      const [newCounts, newStatusMap, allOps] = await Promise.all([
        getOperationsCount(),
        getEntityOfflineStatusMap(),
        getAllOperations(),
      ])
      setCounts(newCounts)
      setEntityStatusMap(newStatusMap)
      setOperations(allOps)
      setIsSyncing(syncEngine.getSyncingStatus())
    } catch (err) {
      console.warn('[OfflineProvider] Failed to refresh offline status:', err)
    }
  }, [])

  // Auto-sync handler
  const handleAutoSync = useCallback(async () => {
    if (!navigator.onLine) return
    setIsSyncing(true)
    try {
      const summary = await syncEngine.syncAll()
      if (summary.totalProcessed > 0) {
        if (summary.failed === 0) {
          toast.success(`Successfully synced ${summary.succeeded} offline change${summary.succeeded === 1 ? '' : 's'}`)
        } else {
          toast.error(`Synced ${summary.succeeded} changes, but ${summary.failed} failed.`)
        }
      }
      setLastSyncAt(new Date())
    } catch (err: any) {
      toast.error(err?.message || 'Offline sync encountered an error.')
    } finally {
      setIsSyncing(false)
      await refreshStatus()
    }
  }, [refreshStatus])

  // Reconnect listener triggers auto-sync
  useOnReconnect(() => {
    toast.info('Back online! Syncing your offline changes...')
    handleAutoSync()
  })

  // Subscribe to progress events from syncEngine
  useEffect(() => {
    const unsubscribe = syncEngine.subscribe((event: SyncProgressEvent) => {
      refreshStatus()
    })
    return unsubscribe
  }, [refreshStatus])

  // Periodic and event-driven status refresh
  useEffect(() => {
    refreshStatus()

    const interval = setInterval(refreshStatus, 4000)
    const onFocus = () => refreshStatus()
    window.addEventListener('focus', onFocus)

    return () => {
      clearInterval(interval)
      window.removeEventListener('focus', onFocus)
    }
  }, [refreshStatus])

  // Run initial sync on load if online and operations are pending
  useEffect(() => {
    if (isOnline && counts.pending > 0 && !isSyncing) {
      handleAutoSync()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOnline])

  const triggerSync = useCallback(async () => {
    await handleAutoSync()
  }, [handleAutoSync])

  const retryFailed = useCallback(async () => {
    setIsSyncing(true)
    try {
      const summary = await syncEngine.retryFailed()
      if (summary.failed === 0) {
        toast.success(`Retry complete! ${summary.succeeded} changes synced.`)
      } else {
        toast.error(`Retry finished: ${summary.succeeded} succeeded, ${summary.failed} still failing.`)
      }
      setLastSyncAt(new Date())
    } finally {
      setIsSyncing(false)
      await refreshStatus()
    }
  }, [refreshStatus])

  const discardOp = useCallback(
    async (id: string) => {
      await removeOperation(id)
      toast.info('Offline operation discarded.')
      await refreshStatus()
    },
    [refreshStatus]
  )

  const getEntityStatus = useCallback(
    (id: string): 'pending' | 'failed' | null => {
      return entityStatusMap.get(id) || null
    },
    [entityStatusMap]
  )

  const value = useMemo<OfflineContextValue>(
    () => ({
      isOnline,
      wasOffline,
      pendingCount: counts.pending,
      failedCount: counts.failed,
      totalCount: counts.total,
      isSyncing,
      lastSyncAt,
      operations,
      entityStatusMap,
      triggerSync,
      retryFailed,
      discardOp,
      refreshStatus,
      getEntityStatus,
    }),
    [
      isOnline,
      wasOffline,
      counts,
      isSyncing,
      lastSyncAt,
      operations,
      entityStatusMap,
      triggerSync,
      retryFailed,
      discardOp,
      refreshStatus,
      getEntityStatus,
    ]
  )

  return <OfflineContext.Provider value={value}>{children}</OfflineContext.Provider>
}

export function useOffline(): OfflineContextValue {
  const context = useContext(OfflineContext)
  if (!context) {
    throw new Error('useOffline must be used within an OfflineProvider')
  }
  return context
}
```

### next-env.d.ts

| Field | Value |
| --- | --- |
| Bytes | 295 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
import "./.next/types/routes.d.ts";
import "./.next/types/root-params.d.ts";

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

### components/admin-tags.tsx

| Field | Value |
| --- | --- |
| Bytes | 14557 |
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

### components/celebrity-form.tsx

| Field | Value |
| --- | --- |
| Bytes | 15350 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn generateSlug` (line 9)
  - `interface CelebrityFormProps` (line 30)
  - `fn CelebrityForm` (line 36)
  - `fn onKey` (line 69)
  - `fn handleFileChange` (line 83)
  - `fn handleRemoveThumbnail` (line 93)
  - `fn handleSubmit` (line 99)


```tsx
// … lines 1–51
'use client'

import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, Loader2, Sparkles, Trash2 } from 'lucide-react'
import { DEFAULT_ABOUT_TEMPLATE } from '@/lib/constants/admin-templates'
import { offlineSaveCelebrity } from '@/lib/offline/actions'
import { toast } from 'sonner'

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export type CelebrityFormData = {
  id?: string
  name: string
  slug: string
  description: string
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url?: string | null
  thumbnail_public_id?: string | null
}

interface CelebrityFormProps {
  initial?: CelebrityFormData
  onClose: () => void
  onSaved: (celebrity: CelebrityFormData & { id: string; thumbnail_url: string | null }) => void
}

export function CelebrityForm({ initial, onClose, onSaved }: CelebrityFormProps) {
  const isEdit = !!initial?.id
  const [name, setName] = useState(initial?.name || '')
  const [slug, setSlug] = useState(initial?.slug || '')
  const [description, setDescription] = useState(initial?.description || DEFAULT_ABOUT_TEMPLATE)
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title || '')
  const [seoDescription, setSeoDescription] = useState(initial?.seo_description || '')
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(initial?.thumbnail_url || null)
  const [removeThumbnail, setRemoveThumbnail] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [slugEdited, setSlugEdited] = useState(isEdit)
  const nameRef = useRef<HTMLInputElement>(null)

  // Auto-generate slug from name if not manually edited
// … lines 68–73
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !saving) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
// … lines 82–87

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Only image files allowed.'); return }
    if (file.size > 10 * 1024 * 1024) { setError('Max 10MB file size.'); return }
// … lines 92–103

  function handleRemoveThumbnail() {
    setThumbnailFile(null)
    setThumbnailPreview(null)
    setRemoveThumbnail(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedSlug = slug.trim()
    if (!trimmedName) { setError('Name is required.'); return }
```

### components/celebrity-management.tsx

| Field | Value |
| --- | --- |
| Bytes | 12461 |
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

      <div className="mx-auto flex max-w-7xl">
        <AdminSidebar />

        <main className="min-w-0 flex-1 p-5 md:p-10">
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
| Bytes | 12159 |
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
      <div className="mx-auto flex max-w-7xl">
        <AdminSidebar />
        <main className="min-w-0 flex-1 p-5 md:p-10">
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
        </main>
      </div>
    </div>
  )
}
```

### components/creator-form.tsx

| Field | Value |
| --- | --- |
| Bytes | 15250 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn generateSlug` (line 9)
  - `interface CreatorFormProps` (line 30)
  - `fn CreatorForm` (line 36)
  - `fn onKey` (line 69)
  - `fn handleFileChange` (line 83)
  - `fn handleRemoveThumbnail` (line 93)
  - `fn handleSubmit` (line 99)


```tsx
// … lines 1–51
'use client'

import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, Loader2, Video, Trash2 } from 'lucide-react'
import { DEFAULT_ABOUT_TEMPLATE } from '@/lib/constants/admin-templates'
import { offlineSaveCreator } from '@/lib/offline/actions'
import { toast } from 'sonner'

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export type CreatorFormData = {
  id?: string
  name: string
  slug: string
  description: string
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url?: string | null
  thumbnail_public_id?: string | null
}

interface CreatorFormProps {
  initial?: CreatorFormData
  onClose: () => void
  onSaved: (creator: CreatorFormData & { id: string; thumbnail_url: string | null }) => void
}

export function CreatorForm({ initial, onClose, onSaved }: CreatorFormProps) {
  const isEdit = !!initial?.id
  const [name, setName] = useState(initial?.name || '')
  const [slug, setSlug] = useState(initial?.slug || '')
  const [description, setDescription] = useState(initial?.description || DEFAULT_ABOUT_TEMPLATE)
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title || '')
  const [seoDescription, setSeoDescription] = useState(initial?.seo_description || '')
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(initial?.thumbnail_url || null)
  const [removeThumbnail, setRemoveThumbnail] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [slugEdited, setSlugEdited] = useState(isEdit)
  const nameRef = useRef<HTMLInputElement>(null)

  // Auto-generate slug from name if not manually edited
// … lines 68–73
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !saving) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
// … lines 82–87

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Only image files allowed.'); return }
    if (file.size > 10 * 1024 * 1024) { setError('Max 10MB file size.'); return }
// … lines 92–103

  function handleRemoveThumbnail() {
    setThumbnailFile(null)
    setThumbnailPreview(null)
    setRemoveThumbnail(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedSlug = slug.trim()
    if (!trimmedName) { setError('Name is required.'); return }
```

### components/creator-management.tsx

| Field | Value |
| --- | --- |
| Bytes | 12262 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect } from 'react'
import { offlineDeleteCreator } from '@/lib/offline/actions'
import { cacheCreators, getCachedCreators } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { Plus, Pencil, Trash2, Loader2, Search, Video, ExternalLink, User, Sparkles } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { Upload, Images, Tags, Layers, Grid3x3 } from 'lucide-react'
import { CreatorForm, type CreatorFormData } from '@/components/creator-form'
import Link from 'next/link'

type Creator = CreatorFormData & {
  id: string
  thumbnail_url: string | null
  image_count?: number
  created_at?: string
}

import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

export function CreatorManagement({ initialCreators = [] }: { initialCreators: Creator[] }) {
  const [creators, setCreators] = useState<Creator[]>(initialCreators)
  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingCreator, setEditingCreator] = useState<Creator | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; name: string; imageCount: number } | null>(null)

  useEffect(() => {
    if (initialCreators && initialCreators.length > 0) {
      cacheCreators(initialCreators)
    } else {
      getCachedCreators().then((cached: any[] | null) => {
        if (cached && cached.length > 0) {
          setCreators(cached)
        }
      })
    }
  }, [initialCreators])

  const filtered = creators.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  function openCreate() {
    setEditingCreator(null)
    setShowForm(true)
  }

  function openEdit(creator: Creator) {
    setEditingCreator(creator)
    setShowForm(true)
  }

  function handleSaved(saved: Creator & { id: string; thumbnail_url: string | null }) {
    setCreators(prev => {
      const exists = prev.some(c => c.id === saved.id)
      if (exists) return prev.map(c => c.id === saved.id ? { ...c, ...saved } : c)
      return [saved, ...prev]
    })
    setShowForm(false)
    setEditingCreator(null)
    toast.success(editingCreator ? `"${saved.name}" updated` : `"${saved.name}" created`)
  }

  async function handleDeleteClick(creator: Creator) {
    setDeletingId(creator.id)
    try {
      const res = await offlineDeleteCreator(creator.id)
      const data = res

      if (data.requiresConfirm) {
        setDeleteConfirm({ id: creator.id, name: creator.name, imageCount: data.imageCount || 0 })
        return
      }

      if (res.error) {
        toast.error(data.error || 'Failed to delete creator')
        return
      }

      setCreators(prev => prev.filter(c => c.id !== creator.id))
      toast.success(`"${creator.name}" deleted`)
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
      const res = await offlineDeleteCreator(id, true)
      const data = res
      if (res.error) { toast.error(data.error || 'Failed to delete creator'); return }
      setCreators(prev => prev.filter(c => c.id !== id))
      toast.success(`"${name}" deleted`)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" />
      <AdminMobileNav />

      <div className="mx-auto flex max-w-7xl">
        <AdminSidebar />

        <main className="min-w-0 flex-1 p-5 md:p-10">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Creators</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Create and manage creators for your image gallery.
              </p>
            </div>
            <button
              onClick={openCreate}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/80"
            >
              <Plus className="size-4" />
              New creator
            </button>
          </div>

          {/* Search */}
          <div className="mb-6 relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search creators..."
              className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </div>

          {/* Creators table */}
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-16 text-center">
              <Video className="mx-auto size-10 text-muted-foreground/40" />
              <p className="mt-4 font-medium">
                {searchQuery ? 'No creators match your search.' : 'No creators yet.'}
              </p>
              {!searchQuery && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Create your first creator profile to get started.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Creator</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Slug</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground hidden md:table-cell">Images</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((creator, i) => (
                    <tr
                      key={creator.id}
                      className={`border-b border-border last:border-0 transition hover:bg-muted/20 ${i % 2 === 0 ? '' : 'bg-muted/10'}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {creator.thumbnail_url ? (
                            <img
                              src={creator.thumbnail_url}
                              alt={creator.name}
                              className="size-10 rounded-lg object-cover shrink-0"
                            />
                          ) : (
                            <span className="grid size-10 place-items-center rounded-lg bg-muted shrink-0">
                              <Video className="size-5 text-muted-foreground" />
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="font-medium truncate">{creator.name}</p>
                              <EntitySyncBadge entityId={creator.id} />
                              <Link
                                href={`/creator/${creator.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground"
                                title="View public creator page"
                              >
                                <ExternalLink className="size-3" />
                              </Link>
                            </div>
                            {creator.description && (
                              <p className="text-xs text-muted-foreground truncate max-w-[220px]">{creator.description}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                        {creator.slug}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground hidden md:table-cell">
                        {creator.image_count ?? 0}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(creator)}
                            disabled={!!deletingId}
                            aria-label={`Edit ${creator.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(creator)}
                            disabled={!!deletingId}
                            aria-label={`Delete ${creator.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20 disabled:opacity-50"
                          >
                            {deletingId === creator.id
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
        </main>
      </div>

      {/* Create / Edit form modal */}
      {showForm && (
        <CreatorForm
          initial={editingCreator ? {
            id: editingCreator.id,
            name: editingCreator.name,
            slug: editingCreator.slug,
            description: editingCreator.description || '',
            thumbnail_url: editingCreator.thumbnail_url,
          } : undefined}
          onClose={() => { setShowForm(false); setEditingCreator(null) }}
          onSaved={handleSaved}
        />
      )}

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h2 className="text-lg font-semibold">Delete creator?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              <strong>"{deleteConfirm.name}"</strong> has{' '}
              <strong>{deleteConfirm.imageCount} image{deleteConfirm.imageCount !== 1 ? 's' : ''}</strong>{' '}
              associated with it. Deleting this creator will disassociate those images (they will not be deleted).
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

### components/model-form.tsx

| Field | Value |
| --- | --- |
| Bytes | 14708 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn generateSlug` (line 9)
  - `interface ModelFormProps` (line 30)
  - `fn ModelForm` (line 36)
  - `fn onKey` (line 69)
  - `fn handleFileChange` (line 83)
  - `fn handleRemoveThumbnail` (line 93)
  - `fn handleSubmit` (line 99)


```tsx
// … lines 1–51
'use client'

import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, Loader2, User, Trash2 } from 'lucide-react'
import { DEFAULT_ABOUT_TEMPLATE } from '@/lib/constants/admin-templates'
import { offlineSaveModel } from '@/lib/offline/actions'
import { toast } from 'sonner'
// Slug generator
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export type ModelFormData = {
  id?: string
  name: string
  slug: string
  description: string
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url?: string | null
  thumbnail_public_id?: string | null
}

interface ModelFormProps {
  initial?: ModelFormData
  onClose: () => void
  onSaved: (model: ModelFormData & { id: string; thumbnail_url: string | null }) => void
}

export function ModelForm({ initial, onClose, onSaved }: ModelFormProps) {
  const isEdit = !!initial?.id
  const [name, setName] = useState(initial?.name || '')
  const [slug, setSlug] = useState(initial?.slug || '')
  const [description, setDescription] = useState(initial?.description || DEFAULT_ABOUT_TEMPLATE)
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title || '')
  const [seoDescription, setSeoDescription] = useState(initial?.seo_description || '')
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(initial?.thumbnail_url || null)
  const [removeThumbnail, setRemoveThumbnail] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [slugEdited, setSlugEdited] = useState(isEdit)
  const nameRef = useRef<HTMLInputElement>(null)

  // Auto-generate slug from name if not manually edited
// … lines 68–73
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !saving) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
// … lines 82–87

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Only image files allowed.'); return }
    if (file.size > 10 * 1024 * 1024) { setError('Max 10MB file size.'); return }
// … lines 92–103

  function handleRemoveThumbnail() {
    setThumbnailFile(null)
    setThumbnailPreview(null)
    setRemoveThumbnail(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedSlug = slug.trim()
    if (!trimmedName) { setError('Name is required.'); return }
```

### components/model-management.tsx

| Field | Value |
| --- | --- |
| Bytes | 21569 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn ModelManagement` (line 27)
  - `fn toggleSort` (line 95)
  - `fn openCreate` (line 105)
  - `fn openEdit` (line 110)
  - `fn handleSaved` (line 115)
  - `fn handleSyncRankings` (line 126)
  - `fn handleDeleteClick` (line 178)
  - `fn handleForceDelete` (line 201)


```tsx
// … lines 1–31
'use client'

import { useState, useMemo, useEffect } from 'react'
import { offlineDeleteModel } from '@/lib/offline/actions'
import { cacheModels, getCachedModels } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { Plus, Pencil, Trash2, User, Loader2, Search, Sparkles, RefreshCw, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { Upload, Images, Tags, Layers } from 'lucide-react'
import { ModelForm, type ModelFormData } from '@/components/model-form'

type Model = ModelFormData & {
  id: string
  thumbnail_url: string | null
  image_count?: number
  created_at?: string
  pornhub_rank?: number | null
  pornhub_views?: number | null
  pornhub_slug?: string | null
  rank_updated_at?: string | null
}

export type SortOption = 'alpha-asc' | 'alpha-desc' | 'rank-asc' | 'rank-desc' | 'images-desc' | 'recent'

import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

export function ModelManagement({ initialModels = [] }: { initialModels: Model[] }) {
  const [models, setModels] = useState<Model[]>(initialModels)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('rank-asc')
  const [showForm, setShowForm] = useState(false)
// … lines 94–99

  function toggleSort(field: 'alpha' | 'rank' | 'images') {
    if (field === 'alpha') {
      setSortBy(prev => (prev === 'alpha-asc' ? 'alpha-desc' : 'alpha-asc'))
    } else if (field === 'rank') {
      setSortBy(prev => (prev === 'rank-asc' ? 'rank-desc' : 'rank-asc'))
// … lines 104–119

  function openCreate() {
    setEditingModel(null)
    setShowForm(true)
  }

  function openEdit(model: Model) {
    setEditingModel(model)
    setShowForm(true)
  }

  function handleSaved(saved: Model & { id: string; thumbnail_url: string | null }) {
    setModels(prev => {
      const exists = prev.some(m => m.id === saved.id)
      if (exists) return prev.map(m => m.id === saved.id ? { ...m, ...saved } : m)
      return [saved, ...prev]
// … lines 125–130

  async function handleSyncRankings() {
    setIsSyncing(true)
    try {
      const res = await fetch('/api/admin/models/sync-ranks', {
        method: 'POST',
// … lines 177–182

  async function handleDeleteClick(model: Model) {
    setDeletingId(model.id)
    try {
      const res = await offlineDeleteModel(model.id)
      const data = res
// … lines 200–205

  async function handleForceDelete() {
    if (!deleteConfirm) return
    const { id, name } = deleteConfirm
    setDeleteConfirm(null)
    setDeletingId(id)
```

### components/admin-categories.tsx

| Field | Value |
| --- | --- |
| Bytes | 28837 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn AdminCategories` (line 32)
  - `fn setBusy` (line 85)
  - `fn handleFileChange` (line 89)
  - `fn handleRemoveThumbnail` (line 107)
  - `fn startEdit` (line 115)
  - `fn cancelEdit` (line 128)
  - `fn handleCreate` (line 140)
  - `fn handleUpdate` (line 205)
  - `fn handleDeleteCategory` (line 290)


```tsx
// … lines 1–36
'use client'

import { Upload, Images, Tags, Layers, Plus, Trash2, Loader2, User, Sparkles, ImagePlus, CheckCircle2, Grid3x3 } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import {
  offlineCreateCategory,
  offlineUpdateCategory,
  offlineUploadCategoryThumbnail,
  offlineRemoveCategoryThumbnail,
  offlineDeleteCategory,
} from '@/lib/offline/actions'
import { cacheCategories, getCachedCategories } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { CldImage } from '@/components/ui/cld-image'

type Category = {
  id: string
  name: string
  slug: string
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url: string | null
  is_top_category: boolean
}

const MAX_FILE_SIZE_MB = 15

import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

export function AdminCategories({
  initialCategories = []
}: {
  initialCategories: Category[]
}) {
// … lines 84–93

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0]
    if (!selected) return
    if (!selected.type.startsWith('image/')) {
      toast.error('Only image files are allowed.')
// … lines 106–119

  function handleRemoveThumbnail(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    setFile(null)
    setRemoveThumbnail(true)
    setPreviewUrl(null)
  }

  function startEdit(cat: Category) {
    setEditingCategory(cat)
    setEditName(cat.name)
    setEditSlug(cat.slug)
    setEditSeoTitle(cat.seo_title || '')
// … lines 127–132

  function cancelEdit() {
    setEditingCategory(null)
    setEditName('')
    setEditSlug('')
    setEditSeoTitle('')
// … lines 139–144

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const name = categoryName.trim()
    if (!name) return
    const id = 'add-category'
// … lines 204–209

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!editingCategory) return

    const name = editName.trim()
// … lines 289–294

  async function handleDeleteCategory(category: Category) {
    if (!confirm('Delete this category? This will not delete the images inside it, but will remove them from this category.')) return
    setBusy(category.id, true)
    const res = await offlineDeleteCategory(category.id)
    if (res.error) {
```

### components/admin-images.tsx

| Field | Value |
| --- | --- |
| Bytes | 41694 |
| Score | 117 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn uniquePeople` (line 65)
  - `fn byModelName` (line 76)
  - `fn displayTitle` (line 86)
  - `fn AdminImagesLibrary` (line 92)
  - `fn matchesName` (line 150)
  - `fn uploadedAt` (line 188)
  - `fn resetFilters` (line 219)
  - `fn onKeyDown` (line 236)
  - `fn openEdit` (line 247)
  - `fn closeEdit` (line 281)
  - `fn handleSaveEdit` (line 286)
  - `fn setBusy` (line 340)
  - `fn handleDelete` (line 344)
  - `fn handleTogglePublish` (line 362)
  - `fn handleTakeDown` (line 378)
  - `fn handleRestore` (line 394)


```tsx
// … lines 1–20
'use client'

import { Upload, Images, Tags, Layers, Trash2, Eye, EyeOff, Loader2, Pencil, X, User, Sparkles, Video, Grid3x3, Search, ArrowUpDown, Filter, ExternalLink, ShieldCheck, ShieldAlert } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { Toaster, toast } from 'sonner'
import {
  offlineDeleteImage,
  offlineTogglePublishImage,
  offlineUpdateImageMetadata,
  offlineTakeDownImage,
  offlineRestoreImage,
} from '@/lib/offline/actions'
import { cacheImages, getCachedImages, cacheCategories } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { Button } from '@/components/ui/button'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'
import { CldImage } from '@/components/ui/cld-image'
// … lines 64–69
/** Collapse models / celebrities / creators into unique filter options sorted by name. */
function uniquePeople(people: (PersonRef | null | undefined)[]): PersonRef[] {
  const byId = new Map<string, PersonRef>()
  for (const person of people) {
    if (person) byId.set(person.id, person)
  }
// … lines 75–80
/** Comparator for the "model name" sorts — images without a model sink to the bottom. */
function byModelName(a: AdminImage, b: AdminImage): number {
  const aName = a.model?.name
  const bName = b.model?.name
  if (!aName && !bName) return 0
  if (!aName) return 1
// … lines 85–96
/** Display-only label for untitled images (stored value stays empty). */
function displayTitle(image: Pick<AdminImage, 'title'>): string {
  return image.title?.trim() || 'Untitled'
}

import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

export function AdminImagesLibrary({ initialImages = [], categories = [] }: { initialImages: AdminImage[], categories?: Category[] }) {
  const [images, setImages] = useState<AdminImage[]>(initialImages)
  const [loading, setLoading] = useState<Record<string, boolean>>({})

  useEffect(() => {
// … lines 149–154
    const q = searchQuery.toLowerCase().trim()
    const matchesName = (value: string | null | undefined) => (value || '').toLowerCase().includes(q)

    const result = images.filter(image => {
      // Source filter
      if (filterSource === 'community') {
// … lines 187–192

    const uploadedAt = (image: AdminImage) => (image.created_at ? new Date(image.created_at).getTime() : 0)

    return result.sort((a, b) => {
      switch (sortBy) {
        case 'oldest': {
// … lines 218–223

  function resetFilters() {
    setSearchQuery('')
    setFilterModel('')
    setFilterCelebrity('')
    setFilterCreator('')
// … lines 235–240
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeEdit()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
// … lines 246–251

  function openEdit(image: AdminImage) {
    setEditing(image)
    setEditTitle(image.title || '')
    setEditAltText(image.alt_text || '')
    setEditCategoryId(image.category_id || '')
// … lines 280–290

  function closeEdit() {
    if (saving) return
    setEditing(null)
  }

  async function handleSaveEdit() {
    if (!editing || saving) return
    setSaving(true)
    const res = await offlineUpdateImageMetadata(editing.id, {
      title: editTitle,
// … lines 339–344

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  async function handleDelete(image: AdminImage) {
// … lines 392–397

  async function handleRestore(image: AdminImage) {
    setBusy(image.id, true)
    const res = await offlineRestoreImage(image.id)
    if (res.error) {
      toast.error(res.error)

_Not shown (ask if needed): handleTogglePublish, handleTakeDown._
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

> Generated by TokenCap - 2026-10-28T05:35:46.960Z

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

### .tokencap/agent/architecture.md

| Field | Value |
| --- | --- |
| Bytes | 1066 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-10-28T05:35:46.934Z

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
| **Frontend** | 95 | [HIGH] HIGH | `page.tsx` |
| **Utilities** | 27 | [LOW] LOW | `image-actions.ts` |
| **Unclassified** | 25 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **API** | 23 | [HIGH] HIGH | `route.ts` |
| **Test (env)** | 18 | [HIGH] HIGH | `env.ts` |
| **Database** | 11 | [LOW] LOW | `schema-invariants.yaml` |
| **Cache (logger)** | 10 | [HIGH] HIGH | `logger.ts` |
| **Testing** | 10 | [LOW] LOW | `test-mobile-ux.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
| **Authentication** | 7 | [HIGH] HIGH | `page.tsx` |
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