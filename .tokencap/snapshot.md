<!-- TokenCap v1.6 Savings: baseline 999,064 tok → actual 30,401 tok (97% saved) -->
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
| Generated | 2026-12-03T07:45:19.264Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 29 |
| Source bytes | 219980 |
| Estimated source tokens | 52267 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | app/api/admin/upload/route.ts > app/api/images/route.ts > app/api/upload/route.ts > components/gallery-card.tsx > components/photo-set-viewer.tsx |
| Primary anchors | app/api/admin/upload/route.ts, app/api/images/route.ts, app/api/upload/route.ts |
| Changed files | 20 |
| TODO notes | 0 |
| File budget used | 32% |
| Source budget used | 100% |
| Token estimate | 52267 |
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
6f3e7c6 feat: add public collections and community pages and components
b92ff38 feat: add community collections explorer and detail view components
6fa85d4 feat: add collections feature with explorer, detail views, and database migrations
7f42285 feat: add collection detail and explorer components with sidebar navigation
39b86c6 feat: add new collections, photo detail view, sitemap, and sidebar components
d01f09f feat: add collections feature with explorer, detail view, and upload API
9b7b1ba feat: add instagram importer extension and admin sync integration
64b64b7 feat: add explore app and sidebar components
```

Status:
```text
 M app/(public)/photo/[id]/page.tsx
 M app/api/admin/upload/route.ts
 M app/api/images/route.ts
 M app/api/upload/route.ts
 M components/bulk-uploader.tsx
 M components/cloudinary-uploader.tsx
 M components/explore-app.tsx
 M components/gallery-card.tsx
 M components/image-viewer-modal.tsx
 M components/user-upload-modal.tsx
 M lib/actions/image-actions.ts
 M lib/actions/profile-actions.ts
 M lib/data/gallery-queries.ts
 M lib/data/public-gallery.ts
 M tsconfig.tsbuildinfo
?? components/photo-set-viewer.tsx
?? lib/cloudinary-batch.ts
?? lib/utils/gallery-photos.ts
?? lib/utils/image-optimize.ts
?? scripts/migrations/images-carousel-migration.sql
```

## Project Map

```text
.agents/
.agents/rules/
.agents/skills/
.agents/skills/hallmark/
.agents/skills/hallmark/agents/
.agents/skills/hallmark/references/
.agents/skills/hallmark/references/genres/
.agents/skills/hallmark/references/macrostructures/
.agents/skills/hallmark/references/themes/
.agents/skills/hallmark/scripts/
.agents/skills/hallmark/scripts/fixtures/
.agents/skills/hallmark/scripts/fixtures/exemplars/
.agents/skills/hallmark/scripts/fixtures/eyebrow-fail/
.agents/skills/hallmark/scripts/fixtures/eyebrow-pass/
.agents/skills/hallmark/scripts/fixtures/kept/
.agents/skills/hallmark/scripts/fixtures/tailwind-fail/
.agents/skills/hallmark/scripts/fixtures/tailwind-pass/
.agents/skills/hallmark/scripts/fixtures/waiver/
.agents/skills/security-audit/
.context/
.context/decisions/
.cursor/
.github/
.github/workflows/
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
app/(public)/collections/
app/(public)/collections/[slug]/
app/(public)/community/
app/(public)/community/[slug]/
app/(public)/contact/
app/(public)/creator/
app/(public)/creator/[slug]/
app/(public)/creators/
app/(public)/dmca/
app/(public)/favorites/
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
app/admin/
app/admin/accounts/
app/admin/bulk-upload/
app/admin/categories/
app/admin/celebrities/
app/admin/creators/
app/admin/images/
app/admin/instagram/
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
app/api/admin/instagram/
app/api/admin/instagram/bootstrap/
app/api/admin/instagram/categories/
app/api/admin/instagram/import-photo/
app/api/admin/instagram/sync-entity/
app/api/admin/models/
app/api/admin/models/[id]/
app/api/admin/models/iafd/
app/api/admin/models/iafd/sync-all/
app/api/admin/models/proxy-image/
app/api/admin/models/sync-ranks/
app/api/admin/pornpics/
app/api/admin/pornpics/import/
app/api/admin/pornpics/import-channel/
app/api/admin/upload/
app/api/auth/
app/api/auth/login/
app/api/auth/logout/
app/api/auth/register/
app/api/collections/
app/api/collections/upload/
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
app/api/pornpics/pornstars/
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
components/collections/
components/legal/
components/providers/
components/seo/
components/ui/
extensions/
extensions/instagram-importer/
extensions/instagram-importer/background/
extensions/instagram-importer/content/
extensions/instagram-importer/shared/
extensions/instagram-importer/sidepanel/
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
.agents/skills/hallmark/SKILL.md
.agents/skills/hallmark/agents/openai.yaml
.agents/skills/hallmark/references/anatomy.md
.agents/skills/hallmark/references/brand-truth.md
.agents/skills/hallmark/references/comp.md
.agents/skills/hallmark/references/craft.md
.agents/skills/hallmark/references/dark-mode.md
.agents/skills/hallmark/references/data-viz.md
.agents/skills/hallmark/references/design-md.md
.agents/skills/hallmark/references/direction.md
.agents/skills/hallmark/references/export-formats.md
.agents/skills/hallmark/references/flow.md
.agents/skills/hallmark/references/fonts.md
.agents/skills/hallmark/references/gates.md
.agents/skills/hallmark/references/genres/atmospheric.md
.agents/skills/hallmark/references/genres/editorial.md
.agents/skills/hallmark/references/genres/modern-minimal.md
.agents/skills/hallmark/references/genres/playful.md
.agents/skills/hallmark/references/imagery.md
.agents/skills/hallmark/references/interaction-and-states.md
.agents/skills/hallmark/references/layout.md
.agents/skills/hallmark/references/macrostructures.md
.agents/skills/hallmark/references/macrostructures/01-bento-grid.md
.agents/skills/hallmark/references/macrostructures/02-long-document.md
.agents/skills/hallmark/references/macrostructures/03-marquee-hero.md
.agents/skills/hallmark/references/macrostructures/04-stat-led.md
.agents/skills/hallmark/references/macrostructures/05-workbench.md
.agents/skills/hallmark/references/macrostructures/06-conversational-faq.md
.agents/skills/hallmark/references/macrostructures/07-manifesto.md
.agents/skills/hallmark/references/macrostructures/08-photographic.md
.agents/skills/hallmark/references/macrostructures/09-quote-led.md
.agents/skills/hallmark/references/macrostructures/10-specimen.md
.agents/skills/hallmark/references/macrostructures/11-catalogue.md
.agents/skills/hallmark/references/macrostructures/12-letter.md
.agents/skills/hallmark/references/macrostructures/13-index-first.md
.agents/skills/hallmark/references/macrostructures/14-narrative-workflow.md
.agents/skills/hallmark/references/macrostructures/15-split-studio.md
.agents/skills/hallmark/references/macrostructures/16-feature-stack.md
.agents/skills/hallmark/references/macrostructures/17-type-specimen.md
.agents/skills/hallmark/references/macrostructures/18-portfolio-grid.md
.agents/skills/hallmark/references/macrostructures/19-map-diagram.md
.agents/skills/hallmark/references/macrostructures/20-ecosystem-index.md
.agents/skills/hallmark/references/macrostructures/21-component-playground.md
.agents/skills/hallmark/references/microinteractions.md
.agents/skills/hallmark/references/patterns.md
.agents/skills/hallmark/references/redesign.md
.agents/skills/hallmark/references/responsive.md
.agents/skills/hallmark/references/review-finish.md
.agents/skills/hallmark/references/review-hero.md
.agents/skills/hallmark/references/scroll-choreography.md
.agents/skills/hallmark/references/texture.md
.agents/skills/hallmark/references/themes/README.md
.agents/skills/hallmark/references/themes/almanac.md
.agents/skills/hallmark/references/themes/arcade.md
.agents/skills/hallmark/references/themes/atelier.md
.agents/skills/hallmark/references/themes/bloom.md
.agents/skills/hallmark/references/themes/blueprint.md
.agents/skills/hallmark/references/themes/broadside.md
.agents/skills/hallmark/references/themes/brutal.md
.agents/skills/hallmark/references/themes/carnival.md
.agents/skills/hallmark/references/themes/cobalt.md
... 449 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| app/api/admin/upload/route.ts | 8641 | 120 | changed |
| app/api/images/route.ts | 6352 | 120 | changed |
| app/api/upload/route.ts | 8351 | 120 | changed |
| components/gallery-card.tsx | 11531 | 120 | changed |
| components/photo-set-viewer.tsx | 3638 | 120 | changed |
| lib/cloudinary-batch.ts | 1949 | 120 | changed |
| lib/utils/gallery-photos.ts | 1335 | 120 | changed |
| lib/utils/image-optimize.ts | 1970 | 120 | changed |
| scripts/migrations/images-carousel-migration.sql | 290 | 120 | changed |
| components/cloudinary-uploader.tsx | 21017 | 119 | changed |
| lib/data/public-gallery.ts | 13884 | 119 | changed |
| app/(public)/photo/[id]/page.tsx | 28872 | 118 | changed |
| components/user-upload-modal.tsx | 30718 | 118 | changed |
| lib/actions/image-actions.ts | 30772 | 118 | changed |
| lib/actions/profile-actions.ts | 25196 | 118 | changed |
| .agents/skills/hallmark/references/themes/README.md | 7649 | 105 | project-metadata, high-signal-doc |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| extensions/instagram-importer/README.md | 3180 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2865 | 70 | project-metadata |
| package.json | 1311 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .agents/skills/hallmark/scripts/theme.test.mjs | 1248 | 18 | test |
| scripts/test-tools/check-users.ts | 2472 | 18 | test |
| scripts/test-tools/recommendation-sql-test.mjs | 2110 | 18 | test |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| .agents/skills/hallmark/agents/openai.yaml | 399 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |
| public/45243ed2d3724744a0417a0c31bd4f04.txt | 33 | 0 | context |

## Changed Files

-  M app/(public)/photo/[id]/page.tsx
-  M app/api/admin/upload/route.ts
-  M app/api/images/route.ts
-  M app/api/upload/route.ts
-  M components/bulk-uploader.tsx
-  M components/cloudinary-uploader.tsx
-  M components/explore-app.tsx
-  M components/gallery-card.tsx
-  M components/image-viewer-modal.tsx
-  M components/user-upload-modal.tsx
-  M lib/actions/image-actions.ts
-  M lib/actions/profile-actions.ts
-  M lib/data/gallery-queries.ts
-  M lib/data/public-gallery.ts
-  M tsconfig.tsbuildinfo
- ?? components/photo-set-viewer.tsx
- ?? lib/cloudinary-batch.ts
- ?? lib/utils/gallery-photos.ts
- ?? lib/utils/image-optimize.ts
- ?? scripts/migrations/images-carousel-migration.sql

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–18
diff --git a/app/(public)/photo/[id]/page.tsx b/app/(public)/photo/[id]/page.tsx
index 140509d..6860b3a 100644
--- a/app/(public)/photo/[id]/page.tsx
+++ b/app/(public)/photo/[id]/page.tsx
@@ -7,6 +7,8 @@ import { JsonLd } from '@/components/seo/json-ld'
 import { Footer } from '@/components/footer'
 import { CldImage } from '@/components/ui/cld-image'
 import { PinchZoomImage } from '@/components/pinch-zoom-image'
+import { PhotoSetViewer } from '@/components/photo-set-viewer'
+import { getGalleryPhotoList } from '@/lib/utils/gallery-photos'
 import {
   ChevronLeft,
   ChevronRight,
@@ -336,36 +338,32 @@ export default async function PhotoDetailPage({ params }: Props) {
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
             {/* Left: Image Viewer Display */}
             <div className="lg:col-span-8 flex flex-col items-center">
-              <div className="relative w-full rounded-2xl overflow-hidden border border-border/80 bg-black/60 shadow-2xl flex items-center justify-center min-h-[420px] max-h-[85vh]">
// … lines 454–459
           .select('id')
@@ -135,7 +176,6 @@ export async function POST(request: Request) {
         if (existingTag?.id) {
           resolvedTagIds.push(existingTag.id)
         } else {
-          // Create new tag in database
// … lines 522–527
-      if (!item) {
+  const patchItems = (ids: string[], patch: Partial<QueueItem>) => {
+    const idSet = new Set(ids)
+    commit(itemsRef.current.map(item => (idSet.has(item.id) ? { ...item, ...patch } : item)))
+  }
+
// … lines 705–710
+      const pending = [...queue]
+      const worker = async () => {
+        while (pending.length > 0 && !cancelRef.current) {
+          const id = pending.shift()!
+          await uploadOne(id)
+        }
// … lines 854–859
 
-  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
-    const file = event.target.files?.[0]
-    if (!file) return
-    if (!file.type.startsWith('image/')) {
-      setStatus('Only image files are allowed.')
// … lines 1211–1216
             <div className="rounded-3xl border border-border bg-card p-6">
@@ -259,11 +460,11 @@ export function CloudinaryUploader({ categories = [], allTags = [] }: { categori
                   </p>
                 )}
 
-                <Button type="submit" disabled={uploading} className="h-11 rounded-xl">
// … lines 1456–1461
     setTouchDeltaX(0)
@@ -482,11 +494,14 @@ export function ImageViewerModal({
   // Navigation helpers
   // ---------------------------------------------------------------------------
   // When visualOrder is provided, navigate by visual position; otherwise by array index.
-  const hasPrev = visualOrder && visualIndexInOrder !== -1 ? visualIndexInOrder > 0 : currentIndex > 0
// … lines 1660–1665
-  }, [])
+  const removePhotoAt = (idx: number) => {
+    setSelectedPhotos((prev) => {
+      const target = prev[idx]
+      if (target) URL.revokeObjectURL(target.previewUrl)
+      return prev.filter((_, i) => i !== idx)
// … lines 1753–1758
               onDragOver={handleDragOver}
@@ -408,53 +448,97 @@ export function UserUploadForm({
                   : 'border-border/80 bg-muted/20 hover:bg-muted/40 hover:border-foreground/20'
               }`}
             >
-              <input
// … lines 2081–2086
+++ b/lib/actions/profile-actions.ts
@@ -514,7 +514,7 @@ export async function deleteUserImage(imageId: string): Promise<{ success?: bool
     // Verify ownership
     const { data: image, error: fetchErr } = await supabaseAdmin
       .from('images')
-      .select('id, creator_id, cloudinary_public_id, category:categories(slug), model:models(slug), celebrity:celebrities(slug), creator:creators(slug)')
// … lines 2191–2196
   created_at: string
@@ -1026,6 +1038,7 @@ export async function fetchImageDetail(id: string): Promise<ImageDetailData | nu
       description,
       image_url,
       cloudinary_public_id,
+      extra_images,
// … lines 2320–2325
       id: row.id,
@@ -1277,6 +1336,7 @@ export async function fetchModelImagesPage(
       description: row.description,
       image_url: row.image_url,
       cloudinary_public_id: row.cloudinary_public_id,
+      extra_images: normalizeExtraImages((row as any).extra_images),
// … lines 2332–2337
+++ b/lib/data/public-gallery.ts
@@ -399,6 +399,7 @@ export function mapToGalleryImage(img: queries.PublicImageRow): GalleryImage {
     uploader_rank_title: img.uploader?.rank_title ?? null,
     comments_count: img.comments_count ?? 0,
     src: img.image_url,
+    extra_images: (img as any).extra_images || undefined,

_Not shown (ask if needed): POST, getCachedSeededImages, BulkUploader, moveItem, clearAll, finish, startUpload, worker, batchWorker, CloudinaryUploader, appendFiles, handleFileChange, removeFileAt, moveFile, submit … and 19 more._
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### app/api/admin/upload/route.ts

| Field | Value |
| --- | --- |
| Bytes | 8641 |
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
import { uploadPhotosToCloudinary, destroyCloudinaryAssets } from '@/lib/cloudinary-batch'

/**
 * Admin upload endpoint used by the Bulk Upload queue.
 *
 * Supports both single-image uploads (`file`) and multi-photo carousel uploads (`files`),
 * uploading concurrently to Cloudinary and storing extra slides in `images.extra_images`.
 */

const MAX_FILE_SIZE_MB = 15
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
const MAX_CAROUSEL_PHOTOS = 20
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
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
    const rawFiles = formData
      .getAll('files')
      .filter((entry): entry is File => entry instanceof File && entry.size > 0)
    const singleFile = formData.get('file')
    const files =
      rawFiles.length > 0
        ? rawFiles
        : singleFile instanceof File && singleFile.size > 0
          ? [singleFile]
          : []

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
    if (files.length === 0) {
      return NextResponse.json({ error: 'File is required' }, { status: 400 })
    }
    if (files.length > MAX_CAROUSEL_PHOTOS) {
      return NextResponse.json({ error: `Maximum ${MAX_CAROUSEL_PHOTOS} photos allowed per post` }, { status: 400 })
    }
    for (const f of files) {
      if (!ALLOWED_MIME_TYPES.has(f.type)) {
        return NextResponse.json({ error: `Unsupported file type: ${f.type || 'unknown'}` }, { status: 400 })
      }
      if (f.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json({ error: `File "${f.name}" is too large (max ${MAX_FILE_SIZE_MB} MB)` }, { status: 400 })
      }
    }

    const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'
    const supabaseAdmin = await createAdminClient()

    let uploadedPhotos
    try {
      uploadedPhotos = await uploadPhotosToCloudinary(files, uploadFolder, 3)
    } catch (error: any) {
      console.error('Bulk upload storage error:', error)
      return NextResponse.json({ error: `Storage error: ${error?.message || 'failed to upload file'}` }, { status: 502 })
    }

    const uploadedPublicIds = uploadedPhotos.map((p) => p.public_id)
    const primary = uploadedPhotos[0]
    const extraImages = uploadedPhotos.slice(1).map((p) => ({
      url: p.secure_url,
      public_id: p.public_id,
      width: p.width,
      height: p.height,
    }))

    const basePayload = {
      title,
      alt_text: altText || null,
      description: description || null,
      image_url: primary.secure_url,
      cloudinary_public_id: primary.public_id,
      width: primary.width,
      height: primary.height,
      category_id: categoryId || null,
      model_id: modelId || null,
      celebrity_id: celebrityId || null,
      content_creator_id: creatorId || null,
      creator_id: user!.id,
      is_published: isPublished,
    }

    // Insert the image record (gracefully handle unmigrated extra_images column)
    let { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        ...basePayload,
        ...(extraImages.length > 0 ? { extra_images: extraImages } : {}),
      })
      .select()
      .single()

    if (imageError && imageError.message?.includes('extra_images')) {
      const retry = await supabaseAdmin
        .from('images')
        .insert(basePayload)
        .select()
        .single()
      image = retry.data
      imageError = retry.error
      if (!imageError && extraImages.length > 0) {
        await destroyCloudinaryAssets(extraImages.map((item) => item.public_id))
      }
    }

    if (imageError || !image) {
      // Cleanup Cloudinary if the DB insert fails
      await destroyCloudinaryAssets(uploadedPublicIds)
      console.error('Bulk upload database error:', imageError)
      return NextResponse.json({ error: `Database error: ${imageError?.message || 'Insert failed'}` }, { status: 500 })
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
        await destroyCloudinaryAssets(uploadedPublicIds)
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

### app/api/images/route.ts

| Field | Value |
| --- | --- |
| Bytes | 6352 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { getOrSetCache } from '@/lib/cache'
import { cacheKeys, CACHE_TAG } from '@/lib/cache/keys'
import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { CACHE_TTL, HTTP_CACHE } from '@/lib/cache/policy'
import { getImageBrowsePage, getSearchImagePage, getGalleryImages } from '@/lib/data/public-gallery'
import { loadSearchPersonalization } from '@/lib/services/search-personalization'
import { createClient } from '@/lib/supabase/server'
import { seededShuffleArray } from '@/lib/utils'

/** In-memory memoization for seeded feeds to make next-page pagination instantaneous (<5ms) */
const SEEDED_FEED_TTL_MS = 60_000
const seededFeedCache = new Map<string, { images: any[]; expiresAt: number }>()

async function getCachedSeededImages(seed: string, categorySlug?: string | null) {
  const memoKey = `${seed}:${categorySlug || ''}`
  const now = Date.now()
  const hit = seededFeedCache.get(memoKey)
  if (hit && hit.expiresAt > now) {
    return hit.images
  }

  const allImages = await getGalleryImages({ categorySlug: categorySlug ?? undefined })
  const baseImages = allImages.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    const cel = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
    const cre = Array.isArray(img.creator) ? img.creator[0] : img.creator
    return {
      id: img.id,
      title: img.title,
      alt_text: (img as any).alt_text || undefined,
      description: img.description || '',
      category: cat?.name || 'Uncategorized',
      category_slug: cat?.slug || undefined,
      model_name: mdl?.name || undefined,
      model_slug: mdl?.slug || undefined,
      celebrity_name: cel?.name || undefined,
      celebrity_slug: cel?.slug || undefined,
      creator_name: cre?.name || undefined,
      creator_slug: cre?.slug || undefined,
      image_url: img.image_url,
      src: img.image_url,
      extra_images: (img as any).extra_images || undefined,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
      dislikes_count: (img as any).dislikes_count ?? 0,
      views: (img as any).views ?? 0,
      created_at: img.created_at,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
    }
  })
  const shuffled = seededShuffleArray(baseImages, seed)
  seededFeedCache.set(memoKey, { images: shuffled, expiresAt: now + SEEDED_FEED_TTL_MS })
  return shuffled
}

/**
 * Public images API.
 *
 * GET /api/images?q=<query>&page=<n>&limit=<n>&category=<slug>
 *
 * Caching
 * -------
 * The response depends only on the query parameters — never on the caller's
 * identity, session, favorites or permissions — so it is safe to serve from a
 * shared cache:
 *
 *   * Redis mirrors the Supabase result for 60s and is invalidated by the admin
 *     mutations (`images` tag, plus the category/model tags involved).
 *   * Vercel's CDN keeps the JSON for 30s and revalidates in the background.
 *   * The request is answered with a cookie-less anon client, so the response
 *     cannot vary by user and cannot set cookies.
 *
 * Tags are internal search metadata managed from the admin dashboard. They are
 * intentionally excluded from this API's response — the `q` search matches
 * against hidden tags server-side (via the image_tags join), but the tag data
 * itself never leaves the database.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  // Guard against NaN / out-of-range values from malformed query params
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
  const categorySlug = searchParams.get('category')
  const rawQuery = searchParams.get('q') ?? ''
  const maxLimit = rawQuery.trim() ? 300 : 100
  const limit = Math.min(maxLimit, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20))

  try {
    // Normalise: collapse whitespace, strip PostgREST/LIKE special chars.
    // Both branches share the same cached accessors, so a search and a browse
    // request can never disagree about pagination or ordering.
    if (rawQuery.trim()) {
      // Authentication is checked only for search. Anonymous results remain
      // publicly cacheable; signed-in ranking is isolated by user in Redis and
      // is never allowed into a shared browser/CDN cache.
      const supabase = await createClient()
      const { data: { user } } = await supabase.auth.getUser()
      const personalization = user ? await loadSearchPersonalization(user.id) : null
      const payload = await getSearchImagePage({
        page,
        limit,
        categorySlug,
        query: rawQuery,
        userId: user?.id,
        personalization,
      })

      return user
        ? jsonNoStore(payload)
        : jsonPublic(payload, HTTP_CACHE.images)
    }

    const seed = searchParams.get('seed')
    if (seed) {
      const cacheKey = cacheKeys.imagesBrowse({ page, limit, seed, category: categorySlug ?? '' })
      const tags = [CACHE_TAG.images, ...(categorySlug ? [CACHE_TAG.category(categorySlug)] : [])]

      const payload = await getOrSetCache(
        cacheKey,
        CACHE_TTL.imagesBrowse,
        async () => {
          const shuffled = await getCachedSeededImages(seed, categorySlug)
          const from = (page - 1) * limit
          const to = from + limit
          return {
            images: shuffled.slice(from, to),
            pagination: {
              page,
              limit,
              total: shuffled.length,
              totalPages: Math.ceil(shuffled.length / limit),
              hasMore: to < shuffled.length,
            },
          }
        },
        { tags }
      )

      return jsonPublic(payload, HTTP_CACHE.images)
    }

    const payload = await getImageBrowsePage({ page, limit, categorySlug })
    return jsonPublic(payload, HTTP_CACHE.images)
  } catch (error) {
    console.error('[/api/images] error:', error)
    return jsonNoStore(
      { error: error instanceof Error ? error.message : 'Failed to load images' },
      { status: 500 }
    )
  }
}
```

### app/api/upload/route.ts

| Field | Value |
| --- | --- |
| Bytes | 8351 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { uploadPhotosToCloudinary, destroyCloudinaryAssets } from '@/lib/cloudinary-batch'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { invalidateAfterImageChange, invalidateAfterTagChange } from '@/lib/cache/invalidate'
import { unwrapJoin } from '@/lib/supabase/unwrap'

const MAX_FILE_SIZE_MB = 15
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
const MAX_FILES_PER_POST = 20
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
])

export async function POST(request: Request) {
  try {
    // 1. Authenticate user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { error: 'You must be logged in to upload images.' },
        { status: 401 }
      )
    }

    // 2. Parse form data (supports both single `file` and multi-photo `files`)
    const formData = await request.formData()
    const rawMulti = formData.getAll('files').filter((f): f is File => f instanceof File && f.size > 0)
    const singleFile = formData.get('file')
    const files: File[] =
      rawMulti.length > 0
        ? rawMulti
        : singleFile instanceof File && singleFile.size > 0
        ? [singleFile]
        : []

    let title = ((formData.get('title') as string | null) ?? '').trim()
    const categoryId = ((formData.get('categoryId') as string | null) ?? '').trim()
    const rawTags = Array.from(new Set(formData.getAll('tags').map(String).map((t) => t.trim()).filter(Boolean)))

    // 3. Validation
    if (files.length === 0) {
      return NextResponse.json({ error: 'Please select at least one image to upload.' }, { status: 400 })
    }
    if (files.length > MAX_FILES_PER_POST) {
      return NextResponse.json(
        { error: `Maximum ${MAX_FILES_PER_POST} photos per carousel post.` },
        { status: 400 }
      )
    }

    for (const file of files) {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: `Unsupported file format (${file.type || 'unknown'}) for ${file.name}. Use JPG, PNG, WEBP, or GIF.` },
          { status: 400 }
        )
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { error: `${file.name} is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.` },
          { status: 400 }
        )
      }
    }

    // Default title if empty: use humanized first file name
    if (!title && files[0].name) {
      title = files[0].name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim()
    }

    // 4. Upload all photos to Cloudinary concurrently (batches of 3)
    const uploadFolder = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/UserUploads'
    let uploaded: Awaited<ReturnType<typeof uploadPhotosToCloudinary>>
    try {
      uploaded = await uploadPhotosToCloudinary(files, uploadFolder, 3)
    } catch (uploadError: any) {
      console.error('[API /upload] Cloudinary error:', uploadError)
      return NextResponse.json(
        { error: `Upload storage failed: ${uploadError?.message || 'network error'}` },
        { status: 502 }
      )
    }

    const primary = uploaded[0]
    const extraImages = uploaded.slice(1).map((u) => ({
      url: u.secure_url,
      public_id: u.public_id,
      width: u.width,
      height: u.height,
    }))

    // 5. Insert record into Supabase using admin client
    const supabaseAdmin = await createAdminClient()

    let { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        title: title || 'Untitled',
        alt_text: title || null,
        description: null,
        image_url: primary.secure_url,
        cloudinary_public_id: primary.public_id,
        extra_images: extraImages,
        width: primary.width,
        height: primary.height,
        category_id: categoryId || null,
        creator_id: user.id,
        is_published: true,
      })
      .select('*, category:categories(slug)')
      .single()

    // Fallback if extra_images migration hasn't been applied yet
    if (imageError && imageError.message?.includes('extra_images')) {
      if (extraImages.length > 0) {
        await destroyCloudinaryAssets(extraImages.map((e) => e.public_id))
      }
      const retry = await supabaseAdmin
        .from('images')
        .insert({
          title: title || 'Untitled',
          alt_text: title || null,
          description: null,
          image_url: primary.secure_url,
          cloudinary_public_id: primary.public_id,
          width: primary.width,
          height: primary.height,
          category_id: categoryId || null,
          creator_id: user.id,
          is_published: true,
        })
        .select('*, category:categories(slug)')
        .single()
      image = retry.data
      imageError = retry.error
    }

    if (imageError || !image) {
      console.error('[API /upload] Database insert error:', imageError)
      await destroyCloudinaryAssets(uploaded.map((u) => u.public_id))
      return NextResponse.json(
        { error: `Database error: ${imageError?.message || 'Insert failed'}` },
        { status: 500 }
      )
    }

    // 6. Associate tags if provided
    let hadNewTag = false
    if (rawTags.length > 0) {
      const resolvedTagIds: string[] = []
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

      for (const rawTag of rawTags) {
        if (uuidRegex.test(rawTag)) {
          resolvedTagIds.push(rawTag)
          continue
        }

        const normalizedName = rawTag.toLowerCase().replace(/\s+/g, ' ')
        const slug = normalizedName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        if (!slug) continue

        const { data: existingTag } = await supabaseAdmin
          .from('tags')
          .select('id')
          .eq('slug', slug)
          .maybeSingle()

        if (existingTag?.id) {
          resolvedTagIds.push(existingTag.id)
        } else {
          const { data: newTag, error: tagInsertErr } = await supabaseAdmin
            .from('tags')
            .insert({ name: normalizedName, slug })
            .select('id')
            .single()

          if (newTag?.id) {
            resolvedTagIds.push(newTag.id)
            hadNewTag = true
          } else {
            console.warn('[API /upload] Tag creation error:', tagInsertErr)
          }
        }
      }

      const uniqueTagIds = Array.from(new Set(resolvedTagIds))
      if (uniqueTagIds.length > 0) {
        const tagRecords = uniqueTagIds.map((tId) => ({
          image_id: image.id,
          tag_id: tId,
        }))
        try {
          await supabaseAdmin.from('image_tags').upsert(tagRecords, {
            onConflict: 'image_id,tag_id',
            ignoreDuplicates: true,
          })
        } catch (tErr) {
          console.warn('[API /upload] Tag association warning:', tErr)
        }
      }
    }

    if (hadNewTag) {
      await invalidateAfterTagChange()
    }

    // 7. Revalidate and invalidate caches
    const catSlug = (unwrapJoin(image.category) as any)?.slug
    revalidatePath('/')
    revalidatePath('/profile')
    revalidatePath(`/user/${user.id}`)
    revalidatePath('/admin/images')
    if (catSlug) {
      revalidatePath(`/categories/${catSlug}`)
    }

    await invalidateAfterImageChange({
      categorySlugs: catSlug ? [catSlug] : [],
      modelSlugs: [],
      celebritySlugs: [],
      creatorSlugs: [],
      relatedChanged: false,
      searchChanged: true,
    })

    return NextResponse.json({
      success: true,
      image: {
        id: image.id,
        title: image.title,
        description: image.description || '',
        image_url: image.image_url,
        extra_images: (image as any).extra_images || extraImages,
        category_id: image.category_id,
        category: unwrapJoin(image.category) as any,
        created_at: image.created_at,
        tags: rawTags,
      },
    })
  } catch (err: any) {
    console.error('[API /upload] Unhandled error:', err)
    return NextResponse.json(
      { error: err?.message || 'An unexpected error occurred during upload.' },
      { status: 500 }
    )
  }
}
```

### components/gallery-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 11531 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Bookmark, ChevronLeft, ChevronRight, Images } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { FavoriteCountBadge } from '@/components/favorite-count-badge'
import { UserRankBadge } from '@/components/user-rank-badge'
import { formatImageAltText } from '@/lib/seo/image-seo'
import { getGalleryPhotoList } from '@/lib/utils/gallery-photos'
import type { GalleryImage } from '@/components/explore-app'

export interface GalleryCardProps {
  image: GalleryImage
  idx: number
  isAboveTheFold: boolean
  isLcp: boolean
  isFavorite: boolean
  favoriteCount: number
  onOpenImage: (image: GalleryImage) => void
  onToggleFavorite: (id: string) => void
}

export const GalleryCard = React.memo(function GalleryCard({
  image,
  idx,
  isAboveTheFold,
  isLcp,
  isFavorite,
  favoriteCount,
  onOpenImage,
  onToggleFavorite,
}: GalleryCardProps) {
  const photos = getGalleryPhotoList(image.src, image.extra_images, image.width, image.height)
  const [slideIdx, setSlideIdx] = useState(0)
  const safeSlideIdx = Math.min(slideIdx, Math.max(0, photos.length - 1))
  const currentPhoto = photos[safeSlideIdx] || {
    url: image.src,
    width: image.width,
    height: image.height,
  }
  const hasCarousel = photos.length > 1

  const activeW = currentPhoto.width || image.width
  const activeH = currentPhoto.height || image.height

  const itemAspectRatio =
    activeW && activeH && activeW > 0 && activeH > 0
      ? `${activeW} / ${activeH}`
      : image.ratio === 'aspect-[4/3]'
        ? '4 / 3'
        : '3 / 4'

  const descriptiveAlt = formatImageAltText({
    altText: image.alt_text,
    title: image.title,
    modelName: image.model_name,
    categoryName: image.category,
    celebrityName: image.celebrity_name,
    creatorName: image.creator_name,
    id: image.id,
  })

  // Cap thumbnail dimension for gallery masonry cards (~175px mobile, max ~320px desktop).
  // Even at 2x DPR, 600px width delivers razor-sharp HD while preventing multi-megabyte payloads.
  const thumbWidth = Math.min(activeW || 600, 600)
  const thumbHeight =
    activeW && activeH
      ? Math.round(thumbWidth * (activeH / activeW))
      : image.ratio === 'aspect-[4/3]'
        ? Math.round(thumbWidth * 0.75)
        : Math.round(thumbWidth * 1.33)

  return (
    <article
      data-idx={idx}
      data-image-id={image.id}
      className={`group relative mb-3 break-inside-avoid overflow-hidden rounded-[16px] border border-border/60 [@media(hover:hover)]:transition-colors [@media(hover:hover)]:duration-200 [@media(hover:hover)]:hover:border-foreground/15 md:mb-4 ${
        !isAboveTheFold ? 'gallery-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
    >
      <Link
        href={`/photo/${image.id}`}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) {
            return
          }
          event.preventDefault()
          onOpenImage(image)
        }}
        aria-label={`View ${descriptiveAlt}`}
        title={descriptiveAlt}
        className="relative block w-full cursor-pointer bg-muted/20 p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"
        style={{ aspectRatio: itemAspectRatio }}
      >
        <CldImage
          src={currentPhoto.url}
          alt={hasCarousel ? `${descriptiveAlt} (${safeSlideIdx + 1} of ${photos.length})` : descriptiveAlt}
          width={thumbWidth}
          height={thumbHeight}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 320px"
          className="h-full w-full object-contain [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-200 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
          priority={isLcp && safeSlideIdx === 0}
          loading={isAboveTheFold && safeSlideIdx === 0 ? 'eager' : 'lazy'}
          decoding="async"
          format="auto"
          quality="auto"
        />
      </Link>

      {/* Multi-photo carousel controls (when post has 2+ photos) */}
      {hasCarousel && (
        <>
          <span
            className="pointer-events-none absolute right-13 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/80 px-2 py-1 text-[10px] font-semibold text-white tabular-nums"
            aria-label={`Photo ${safeSlideIdx + 1} of ${photos.length}`}
          >
            <Images className="size-3" />
            {safeSlideIdx + 1}/{photos.length}
          </span>

          <button
            type="button"
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              setSlideIdx((prev) => (prev <= 0 ? photos.length - 1 : prev - 1))
            }}
            aria-label="Previous photo in set"
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 grid size-7 sm:size-8 place-items-center rounded-full bg-black/75 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-black/95 transition cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              setSlideIdx((prev) => (prev >= photos.length - 1 ? 0 : prev + 1))
            }}
            aria-label="Next photo in set"
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 grid size-7 sm:size-8 place-items-center rounded-full bg-black/75 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-black/95 transition cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>

          <div className="pointer-events-auto absolute bottom-11 left-1/2 z-10 -translate-x-1/2 flex items-center gap-1 rounded-full bg-black/65 px-2 py-1">
            {photos.slice(0, 8).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                aria-label={`Show photo ${dotIdx + 1}`}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  setSlideIdx(dotIdx)
                }}
                className={`size-1.5 rounded-full transition cursor-pointer ${
                  dotIdx === safeSlideIdx ? 'bg-white' : 'bg-white/40 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}

      {/* Community Uploader attribution pill */}
      {image.uploader_id && image.uploader_name && (
        <Link
          href={`/user/${image.uploader_id}`}
          onClick={(e) => e.stopPropagation()}
          className="absolute left-2.5 top-2.5 sm:left-3 sm:top-3 z-10 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/90 md:bg-black/65 md:backdrop-blur-md px-2 py-1 text-xs font-medium text-white shadow-sm transition hover:bg-black/85 hover:border-white/40 max-w-[140px] sm:max-w-[175px] group/uploader"
          title={`Uploaded by ${image.uploader_name}`}
        >
          {image.uploader_avatar ? (
            <img
              src={image.uploader_avatar}
              alt={image.uploader_name}
              className="size-4 rounded-full object-cover shrink-0 ring-1 ring-white/30"
            />
          ) : (
            <span className="size-4 rounded-full bg-gradient-to-tr from-rose-500 to-amber-500 text-[9px] text-white flex items-center justify-center font-bold shrink-0">
              {image.uploader_name[0].toUpperCase()}
            </span>
          )}
          <span className="truncate text-[10px] sm:text-[11px] font-medium text-white/95 group-hover/uploader:text-rose-300 transition-colors">
            {image.uploader_name}
          </span>
          {image.uploader_rank_tier ? (
            <UserRankBadge
              tier={image.uploader_rank_tier}
              title={image.uploader_rank_title ?? undefined}
              size="xs"
              className="hidden sm:inline-flex shrink-0 !py-0 !px-1 text-[8px]"
            />
          ) : null}
        </Link>
      )}

      <button
        onClick={(event) => {
          event.stopPropagation()
          onToggleFavorite(image.id)
        }}
        aria-label={isFavorite ? 'Remove from saved' : 'Save photo'}
        title={isFavorite ? 'Saved' : 'Save'}
        className={`absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-border/40 bg-background/95 md:bg-background/85 md:backdrop-blur transition duration-200 focus-visible:opacity-100 ${
          isFavorite
            ? 'text-amber-500 opacity-100 shadow-sm'
            : 'text-foreground opacity-100 hover:text-amber-500 md:opacity-60 md:group-hover:opacity-100'
        }`}
      >
        <Bookmark className={`size-4 ${isFavorite ? 'fill-current text-amber-500' : ''}`} />
      </button>

      {/* Instagram-style favorite counter + contextual person (celebrity, creator, model) links */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-1.5 pointer-events-none">
        <FavoriteCountBadge
          count={favoriteCount}
          views={image.views ?? 0}
          dislikes={image.dislikes_count ?? 0}
          comments={image.comments_count ?? 0}
          className="pointer-events-auto"
        />
        {(image.model_name || image.celebrity_name || image.creator_name) && (
          <div className="flex items-center gap-1 overflow-hidden pointer-events-auto">
            {image.celebrity_name && image.celebrity_slug && (
              <Link
                href={`/celebrity/${image.celebrity_slug}`}
                onClick={(e) => e.stopPropagation()}
                className="rounded-md bg-background/95 md:bg-background/85 md:backdrop-blur px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-foreground hover:bg-background transition border border-border/50 truncate max-w-[72px] sm:max-w-[100px]"
                title={image.celebrity_name}
              >
                {image.celebrity_name}
              </Link>
            )}
            {image.creator_name && image.creator_slug && (
              <Link
                href={`/creator/${image.creator_slug}`}
                onClick={(e) => e.stopPropagation()}
                className="rounded-md bg-background/95 md:bg-background/85 md:backdrop-blur px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-foreground hover:bg-background transition border border-border/50 truncate max-w-[72px] sm:max-w-[100px]"
                title={image.creator_name}
              >
                {image.creator_name}
              </Link>
            )}
            {image.model_name && image.model_slug && (
              <Link
                href={`/models/${image.model_slug}`}
                onClick={(e) => e.stopPropagation()}
                className="rounded-md bg-background/95 md:bg-background/85 md:backdrop-blur px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-foreground hover:bg-background transition border border-border/50 truncate max-w-[72px] sm:max-w-[100px]"
                title={image.model_name}
              >
                {image.model_name}
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  )
})
```

### components/photo-set-viewer.tsx

| Field | Value |
| --- | --- |
| Bytes | 3638 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Images } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { PinchZoomImage } from '@/components/pinch-zoom-image'
import type { ExtraImageItem } from '@/lib/utils/gallery-photos'

export function PhotoSetViewer({
  photos,
  alt,
}: {
  photos: ExtraImageItem[]
  alt: string
}) {
  const [index, setIndex] = useState(0)
  const safeIdx = Math.min(index, Math.max(0, photos.length - 1))
  const current = photos[safeIdx]
  const hasMultiple = photos.length > 1

  if (!current) return null

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="relative w-full rounded-2xl overflow-hidden border border-border/80 bg-black/60 shadow-2xl flex items-center justify-center min-h-[420px] max-h-[85vh]">
        <PinchZoomImage className="w-full flex items-center justify-center">
          <CldImage
            key={current.url}
            src={current.url}
            alt={hasMultiple ? `${alt} (${safeIdx + 1} of ${photos.length})` : alt}
            width={current.width || 1200}
            height={current.height || 1600}
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="max-h-[85vh] w-auto h-auto object-contain mx-auto"
            priority={safeIdx === 0}
          />
        </PinchZoomImage>

        {hasMultiple && (
          <>
            <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-3 py-1 text-xs font-semibold text-white tabular-nums">
              <Images className="size-3.5" />
              {safeIdx + 1} / {photos.length}
            </span>

            <button
              type="button"
              onClick={() => setIndex((prev) => (prev <= 0 ? photos.length - 1 : prev - 1))}
              aria-label="Previous photo in set"
              className="absolute left-3 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/80 border border-white/20 text-white hover:bg-black/95 transition cursor-pointer"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              onClick={() => setIndex((prev) => (prev >= photos.length - 1 ? 0 : prev + 1))}
              aria-label="Next photo in set"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/80 border border-white/20 text-white hover:bg-black/95 transition cursor-pointer"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {photos.map((photo, idx) => (
            <button
              key={photo.url}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`View photo ${idx + 1}`}
              className={`relative size-16 shrink-0 overflow-hidden rounded-lg border transition cursor-pointer ${
                idx === safeIdx
                  ? 'border-primary ring-2 ring-primary/40'
                  : 'border-border/60 opacity-70 hover:opacity-100'
              }`}
            >
              <CldImage
                src={photo.url}
                alt={`${alt} thumbnail ${idx + 1}`}
                width={120}
                height={120}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
```

### lib/cloudinary-batch.ts

| Field | Value |
| --- | --- |
| Bytes | 1949 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { cloudinary } from '@/lib/cloudinary'

export type CloudinaryUploadedPhoto = {
  secure_url: string
  public_id: string
  width: number
  height: number
}

/**
 * Upload 1..N image files to Cloudinary with bounded concurrency (default 3)
 * and clean up already-uploaded assets if any file fails.
 */
export async function uploadPhotosToCloudinary(
  files: File[],
  folder: string,
  concurrency = 3
): Promise<CloudinaryUploadedPhoto[]> {
  const results: Array<CloudinaryUploadedPhoto | undefined> = new Array(files.length)
  let nextIndex = 0

  async function worker() {
    while (true) {
      const idx = nextIndex++
      if (idx >= files.length) break
      const file = files[idx]
      const arrayBuffer = await file.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const fileUri = `data:${file.type};base64,${buffer.toString('base64')}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder,
        resource_type: 'image',
      })

      results[idx] = {
        secure_url: uploadResult.secure_url,
        public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
      }
    }
  }

  try {
    const workerCount = Math.min(concurrency, Math.max(1, files.length))
    await Promise.all(Array.from({ length: workerCount }, () => worker()))
    return results.filter((r): r is CloudinaryUploadedPhoto => Boolean(r))
  } catch (err) {
    const uploadedPublicIds = results
      .filter((r): r is CloudinaryUploadedPhoto => Boolean(r?.public_id))
      .map((r) => r.public_id)
    await destroyCloudinaryAssets(uploadedPublicIds)
    throw err
  }
}

export async function destroyCloudinaryAssets(publicIds: Array<string | null | undefined>) {
  const valid = publicIds.filter((id): id is string => Boolean(id))
  if (valid.length === 0) return
  await Promise.allSettled(valid.map((id) => cloudinary.uploader.destroy(id)))
}
```

### lib/utils/gallery-photos.ts

| Field | Value |
| --- | --- |
| Bytes | 1335 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
export type ExtraImageItem = {
  url: string
  public_id?: string | null
  width?: number | null
  height?: number | null
}

export function normalizeExtraImages(raw: unknown): ExtraImageItem[] {
  if (!Array.isArray(raw)) return []
  const out: ExtraImageItem[] = []
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue
    const e = entry as Record<string, unknown>
    const url = typeof e.url === 'string' ? e.url.trim() : ''
    if (!url) continue
    out.push({
      url,
      public_id: typeof e.public_id === 'string' ? e.public_id : null,
      width: typeof e.width === 'number' ? e.width : null,
      height: typeof e.height === 'number' ? e.height : null,
    })
  }
  return out
}

export function getGalleryPhotoList(
  primaryUrl: string,
  extra?: ExtraImageItem[] | null,
  primaryWidth?: number | null,
  primaryHeight?: number | null
): ExtraImageItem[] {
  const seen = new Set<string>()
  const list: ExtraImageItem[] = []

  if (primaryUrl) {
    seen.add(primaryUrl)
    list.push({
      url: primaryUrl,
      width: primaryWidth ?? null,
      height: primaryHeight ?? null,
    })
  }

  if (Array.isArray(extra)) {
    for (const item of extra) {
      if (!item?.url || seen.has(item.url)) continue
      seen.add(item.url)
      list.push(item)
    }
  }

  return list
}
```

### lib/utils/image-optimize.ts

| Field | Value |
| --- | --- |
| Bytes | 1970 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
'use client'

const MAX_DIMENSION = 2400
const OPTIMIZE_THRESHOLD_BYTES = 2.5 * 1024 * 1024

/**
 * Downscale/compress oversized static photos (JPG/PNG/WEBP/AVIF) before upload
 * so multi-photo sets upload faster without losing visible HD quality.
 * Animated GIFs and already-compact files are returned untouched.
 */
export async function optimizeImageFileForUpload(file: File): Promise<File> {
  if (typeof window === 'undefined' || typeof createImageBitmap === 'undefined') {
    return file
  }
  if (file.type === 'image/gif' || file.size <= OPTIMIZE_THRESHOLD_BYTES) {
    return file
  }
  if (!file.type.startsWith('image/')) {
    return file
  }

  try {
    const bitmap = await createImageBitmap(file)
    const { width, height } = bitmap
    const longest = Math.max(width, height)
    const scale = longest > MAX_DIMENSION ? MAX_DIMENSION / longest : 1
    const targetW = Math.max(1, Math.round(width * scale))
    const targetH = Math.max(1, Math.round(height * scale))

    const canvas = document.createElement('canvas')
    canvas.width = targetW
    canvas.height = targetH
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      bitmap.close()
      return file
    }

    ctx.drawImage(bitmap, 0, 0, targetW, targetH)
    bitmap.close()

    const outMime = file.type === 'image/webp' ? 'image/webp' : 'image/jpeg'
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), outMime, 0.88)
    )

    if (!blob || blob.size >= file.size) {
      return file
    }

    const baseName = file.name.replace(/\.[^/.]+$/, '') || 'photo'
    const ext = outMime === 'image/webp' ? 'webp' : 'jpg'
    return new File([blob], `${baseName}.${ext}`, {
      type: outMime,
      lastModified: file.lastModified,
    })
  } catch {
    return file
  }
}

export async function optimizeImageFilesForUpload(files: File[]): Promise<File[]> {
  return Promise.all(files.map((f) => optimizeImageFileForUpload(f)))
}
```

### scripts/migrations/images-carousel-migration.sql

| Field | Value |
| --- | --- |
| Bytes | 290 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```sql
-- ============================================
-- MULTI-PHOTO CAROUSEL FOR GALLERY & MODEL IMAGES
-- Run this in your Supabase SQL Editor
-- ============================================

ALTER TABLE public.images
  ADD COLUMN IF NOT EXISTS extra_images jsonb NOT NULL DEFAULT '[]'::jsonb;
```

### components/cloudinary-uploader.tsx

| Field | Value |
| --- | --- |
| Bytes | 21017 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn CloudinaryUploader` (line 22)
  - `fn appendFiles` (line 56)
  - `fn handleFileChange` (line 93)
  - `fn removeFileAt` (line 98)
  - `fn moveFile` (line 102)
  - `fn submit` (line 112)


```tsx
// … lines 1–14
'use client'

import { useState, useEffect, useRef } from 'react'
import { useOffline } from '@/components/providers/offline-provider'
import { ArrowLeft, ArrowRight, CheckCircle2, ImagePlus, Loader2, Plus, Star, UploadCloud, WifiOff, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { uploadImage } from '@/lib/actions/image-actions'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'
import { optimizeImageFilesForUpload } from '@/lib/utils/image-optimize'
// … lines 21–26

export function CloudinaryUploader({ categories = [], allTags = [] }: { categories?: Category[], allTags?: Tag[] }) {
  const { isOnline } = useOffline()
  const [files, setFiles] = useState<File[]>([])
  const [previewUrls, setPreviewUrls] = useState<string[]>([])
  const [isDragging, setIsDragging] = useState(false)
// … lines 55–60

  function appendFiles(incomingList: File[]) {
    if (incomingList.length === 0) return
    const valid: File[] = []
    for (const file of incomingList) {
      if (!file.type.startsWith('image/')) {
// … lines 92–106

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    appendFiles(Array.from(event.target.files || []))
    event.target.value = ''
  }

  function removeFileAt(index: number) {
    setFiles((prev) => prev.filter((_, idx) => idx !== index))
  }

  function moveFile(fromIndex: number, toIndex: number) {
    setFiles((prev) => {
      if (toIndex < 0 || toIndex >= prev.length) return prev
      const next = [...prev]
      const [moved] = next.splice(fromIndex, 1)
// … lines 111–116

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (files.length === 0) {
      setStatus('Choose at least one image first.')
      setStatusType('error')
```

### lib/data/public-gallery.ts

| Field | Value |
| --- | --- |
| Bytes | 13884 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```ts
import 'server-only'
import { unstable_cache } from 'next/cache'

import { getOrSetCache, getSearchVersion } from '@/lib/cache'
import { cacheKeys, CACHE_TAG, type CacheKeyFilters } from '@/lib/cache/keys'
import { CACHE_TTL } from '@/lib/cache/policy'
import { normalizeSearchTerm } from '@/lib/normalize'
import type { FormattedRecommendation } from '@/lib/recommendation/types'
import type { RecommendationProfile } from '@/lib/recommendation/types'
import type { GalleryImage } from '@/components/explore-app'
import * as queries from '@/lib/data/gallery-queries'

// ---------------------------------------------------------------------------
// Redis-backed public reads (phases 10, 12, 21, 23).
//
// Supabase stays the source of truth; Redis only mirrors what it is asked for.
// Every entry carries the tags needed to invalidate it from an admin mutation,
// every entry has a TTL, and nothing user-specific is ever cached here.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Models (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export function getModelsWithCounts(): Promise<queries.ModelListItem[]> {
  return getOrSetCache(
    cacheKeys.modelsList(),
    CACHE_TTL.modelsList,
    () => queries.fetchModelsWithCounts(),
    { tags: [CACHE_TAG.models] }
  )
}

export function getModelDetail(slug: string): Promise<queries.ModelDetailItem | null> {
  return getOrSetCache(
    cacheKeys.modelDetail(slug),
    CACHE_TTL.modelDetail,
    () => queries.fetchModelBySlug(slug),
    { tags: [CACHE_TAG.models] }
  )
}

export function getModelImagesPage(
  slug: string,
  modelId: string,
  page: number,
  limit: number
): Promise<queries.PaginatedModelImages> {
  return getOrSetCache(
    cacheKeys.modelImages(slug, page, limit),
    CACHE_TTL.imagesBrowse,
    () => queries.fetchModelImagesPage(modelId, page, limit),
    { tags: [CACHE_TAG.model(slug), CACHE_TAG.images] }
  )
}

// ---------------------------------------------------------------------------
// Celebrities (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export function getCelebritiesWithCounts(): Promise<queries.CelebrityListItem[]> {
  return getOrSetCache(
    cacheKeys.celebritiesList(),
    CACHE_TTL.modelsList,
    () => queries.fetchCelebritiesWithCounts(),
    { tags: [CACHE_TAG.celebrities] }
  )
}

export function getCelebrityDetail(slug: string): Promise<queries.CelebrityDetailItem | null> {
  return getOrSetCache(
    cacheKeys.celebrityDetail(slug),
    CACHE_TTL.modelDetail,
    () => queries.fetchCelebrityBySlug(slug),
    { tags: [CACHE_TAG.celebrities] }
  )
}

// ---------------------------------------------------------------------------
// Creators (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export function getCreatorsWithCounts(): Promise<queries.CreatorListItem[]> {
  return getOrSetCache(
    cacheKeys.creatorsList(),
    CACHE_TTL.modelsList,
    () => queries.fetchCreatorsWithCounts(),
    { tags: [CACHE_TAG.creators] }
  )
}

export function getCreatorDetail(slug: string): Promise<queries.CreatorDetailItem | null> {
  return getOrSetCache(
    cacheKeys.creatorDetail(slug),
    CACHE_TTL.modelDetail,
    () => queries.fetchCreatorBySlug(slug),
    { tags: [CACHE_TAG.creators] }
  )
}

// ---------------------------------------------------------------------------
// Categories (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export function getCategoryList(): Promise<queries.CategoryListItem[]> {
  return getOrSetCache(
    cacheKeys.categoriesList(),
    CACHE_TTL.categories,
    () => queries.fetchCategoryList(),
    { tags: [CACHE_TAG.categories] }
  )
}

export function getCategoriesWithCounts(): Promise<queries.CategoryWithCounts[]> {
  return getOrSetCache(
    cacheKeys.categoriesWithCounts(),
    CACHE_TTL.categories,
    () => queries.fetchCategoriesWithCounts(),
    { tags: [CACHE_TAG.categories] }
  )
}

export function getCategoryBySlug(slug: string): Promise<queries.CategoryRef | null> {
  return getOrSetCache(
    cacheKeys.categoryDetail(slug),
    CACHE_TTL.categories,
    () => queries.fetchCategoryBySlug(slug),
    { tags: [CACHE_TAG.categories, CACHE_TAG.category(slug)] }
  )
}

export function getCategoryForSeo(slug: string): Promise<{
  name: string
  description: string | null
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url: string | null
  last_uploaded_at?: string | null
} | null> {
  return getOrSetCache(
    cacheKeys.categorySeo(slug),
    CACHE_TTL.categories,
    () => queries.fetchCategoryForSeo(slug),
    { tags: [CACHE_TAG.categories] }
  )
}

// ---------------------------------------------------------------------------
// Tags (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export const getTagsWithCounts = unstable_cache(
  (): Promise<queries.TagWithCounts[]> =>
    getOrSetCache(
      cacheKeys.tagsList(),
      CACHE_TTL.tagsList,
      () => queries.fetchTagsWithCounts(),
      { tags: [CACHE_TAG.tags] }
    ),
  ['tags-with-counts'],
  { revalidate: CACHE_TTL.tagsList, tags: [CACHE_TAG.tags] }
)

export function getTagBySlug(slug: string): Promise<queries.TagWithCounts | null> {
  return getOrSetCache(
    cacheKeys.tagDetail(slug),
    CACHE_TTL.tagDetail,
    () => queries.fetchTagBySlug(slug),
    { tags: [CACHE_TAG.tags, CACHE_TAG.tag(slug)] }
  )
}

export function getTagImages(tagId: string, tagSlug: string): Promise<queries.PublicImageRow[]> {
  return getOrSetCache(
    cacheKeys.imagesForTag(tagId),
    CACHE_TTL.imagesList,
    () => queries.fetchImagesForTag(tagId),
    { tags: [CACHE_TAG.images, CACHE_TAG.tag(tagSlug)] }
  )
}

export function getImageDetail(id: string): Promise<queries.ImageDetailData | null> {
  return getOrSetCache(
    `gallery:v1:image:detail:${id}`,
    CACHE_TTL.imagesBrowse,
    () => queries.fetchImageDetail(id),
    { tags: [CACHE_TAG.images] }
  )
}

// ---------------------------------------------------------------------------
// Image lists (TTL: 60 seconds)
// ---------------------------------------------------------------------------

export interface GalleryImagesRequest {
  categoryId?: string
  modelId?: string
  celebrityId?: string
  creatorId?: string
  /** Used only to broaden invalidation, never as part of the payload. */
  categorySlug?: string
  modelSlug?: string
  celebritySlug?: string
  creatorSlug?: string
}

/**
 * The unscoped home feed, or all published images of one category/model.
 *
 * The payload is unbounded by design (the gallery renders everything), so the
 * cache store's size ceiling decides whether it can be parked in Redis: small
 * galleries get cached, a gallery that grows past the ceiling degrades to
 * querying Supabase on every request instead of failing.
 */
export function getGalleryImages(
  request: GalleryImagesRequest = {}
): Promise<queries.PublicImageRow[]> {
  const tags: string[] = [CACHE_TAG.images]
  if (request.categorySlug) tags.push(CACHE_TAG.category(request.categorySlug))
  if (request.modelSlug) tags.push(CACHE_TAG.model(request.modelSlug))
  if (request.celebritySlug) tags.push(CACHE_TAG.celebrity(request.celebritySlug))
  if (request.creatorSlug) tags.push(CACHE_TAG.creator(request.creatorSlug))

  const key = request.creatorId
    ? cacheKeys.imagesForCreator(request.creatorId)
    : request.celebrityId
      ? cacheKeys.imagesForCelebrity(request.celebrityId)
      : request.modelId
        ? cacheKeys.imagesForModel(request.modelId)
        : request.categoryId
          ? cacheKeys.imagesForCategory(request.categoryId)
          : cacheKeys.imagesHome()

  return getOrSetCache(
    key,
    CACHE_TTL.imagesList,
    () =>
      queries.fetchPublishedImages({
        categoryId: request.categoryId,
        modelId: request.modelId,
        celebrityId: request.celebrityId,
        creatorId: request.creatorId,
      }),
    { tags }
  )
}

/**
 * Total number of published images — the size of one full unscoped feed.
 *
 * Cached under the same `images` tag as the lists it describes, so an upload,
 * delete or publish flip invalidates it alongside them.
 */
export function getPublishedImageCount(): Promise<number> {
  return getOrSetCache(
    cacheKeys.imagesPublishedCount(),
    CACHE_TTL.imagesList,
    () => queries.fetchPublishedImageCount(),
    { tags: [CACHE_TAG.images] }
  )
}

// ---------------------------------------------------------------------------
// Paginated public image API (TTL: 60 seconds)
// ---------------------------------------------------------------------------

export interface ImagePageRequest {
  page: number
  limit: number
  categorySlug?: string | null
}

export function getImageBrowsePage(request: ImagePageRequest): Promise<queries.PaginatedImages> {
  const filters: CacheKeyFilters = {
    page: request.page,
    limit: request.limit,
    category: request.categorySlug ?? '',
  }
  const tags: string[] = [CACHE_TAG.images]
  if (request.categorySlug) tags.push(CACHE_TAG.category(request.categorySlug))

  return getOrSetCache(
    cacheKeys.imagesBrowse(filters),
    CACHE_TTL.imagesBrowse,
    () => queries.fetchBrowseImages(request),
    { tags }
  )
}

// ---------------------------------------------------------------------------
// Search (TTL: 60 seconds, namespaced by a bump-able version)
// ---------------------------------------------------------------------------

export interface SearchPageRequest extends ImagePageRequest {
  query: string
  userId?: string | null
  personalization?: RecommendationProfile | null
}

export async function getSearchImagePage(
  request: SearchPageRequest
): Promise<queries.PaginatedImages> {
  const normalized = normalizeSearchTerm(request.query)
  if (!normalized) {
    return getImageBrowsePage(request)
  }

  const version = await getSearchVersion()
  const filters: CacheKeyFilters = {
    q: normalized,
    page: request.page,
    limit: request.limit,
    category: request.categorySlug ?? '',
  }

  const personalized = Boolean(request.userId && request.personalization)
  const key = personalized
    ? cacheKeys.personalizedSearchImages(version, request.userId!, filters)
    : cacheKeys.searchImages(version, filters)

  return getOrSetCache(
    key,
    personalized ? CACHE_TTL.personalizedSearchImages : CACHE_TTL.searchImages,
    () => queries.fetchSearchImages({
      ...request,
      query: normalized,
      personalization: request.personalization,
    }),
    { tags: [CACHE_TAG.images] }
  )
}

export async function getSearchSuggestions(term: string): Promise<string[]> {
  const normalized = normalizeSearchTerm(term)
  if (!normalized) return []

  const version = await getSearchVersion()
  return getOrSetCache(
    cacheKeys.searchSuggestions(version, normalized),
    CACHE_TTL.searchSuggestions,
    () => queries.fetchSearchSuggestions(normalized),
    { tags: [CACHE_TAG.images] }
  )
}

// ---------------------------------------------------------------------------
// Related images ("More like this") — TTL: 5 minutes
// ---------------------------------------------------------------------------

/**
 * Cache the *non-personalised* related-image result.
 *
 * `/api/images/related` ranks results with the caller's affinity, so the
 * authenticated variant must never be served from a shared cache: the fetcher
 * decides whether it is cacheable (anonymous → cache, personalised → bypass)
 * and this module stays responsible only for the key and the TTL.
 */
export function getRelatedImages(
  imageId: string,
  limit: number,
  fetcher: () => Promise<FormattedRecommendation[]>
): Promise<FormattedRecommendation[]> {
  return getOrSetCache(
    cacheKeys.relatedImages(imageId, limit),
    CACHE_TTL.relatedImages,
    fetcher,
    { tags: [CACHE_TAG.related] }
  )
}

/**
 * Standard mapper to convert PublicImageRow (from Supabase queries) into client-ready GalleryImage
 * with complete community uploader and comment counts.
 */
export function mapToGalleryImage(img: queries.PublicImageRow): GalleryImage {
  const cat = Array.isArray(img.category) ? img.category[0] : img.category
  const mdl = Array.isArray(img.model) ? img.model[0] : img.model
  const cel = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
  const cre = Array.isArray(img.creator) ? img.creator[0] : img.creator

  return {
    id: img.id,
    title: img.title,
    alt_text: (img as any).alt_text || undefined,
    description: img.description || '',
    category: cat?.name || 'Uncategorized',
    category_slug: cat?.slug || undefined,
    model_id: mdl?.id || (img as any).model_id || undefined,
    model_name: mdl?.name || undefined,
    model_slug: mdl?.slug || undefined,
    celebrity_name: cel?.name || undefined,
    celebrity_slug: cel?.slug || undefined,
    creator_name: cre?.name || undefined,
    creator_slug: cre?.slug || undefined,
    uploader_id: img.uploader?.id ?? null,
    uploader_name: img.uploader?.name ?? null,
    uploader_avatar: img.uploader?.avatar_url ?? null,
    uploader_rank_tier: img.uploader?.rank_tier ?? null,
    uploader_rank_title: img.uploader?.rank_title ?? null,
    comments_count: img.comments_count ?? 0,
    src: img.image_url,
    extra_images: (img as any).extra_images || undefined,
    ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    favorites_count: img.favorites_count ?? 0,
    dislikes_count: (img as any).dislikes_count ?? 0,
    views: (img as any).views ?? 0,
    created_at: img.created_at,
    width: img.width ?? undefined,
    height: img.height ?? undefined,
  }
}
```

### app/(public)/photo/[id]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 28872 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn generateMetadata` (line 37)
  - `fn PhotoDetailPage` (line 152)


```tsx
// … lines 1–31
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getImageDetail, getGalleryImages, getCategoryList } from '@/lib/data/public-gallery'
import { PhotoOwnerEditButton } from '@/components/photo-owner-edit-button'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { Footer } from '@/components/footer'
import { CldImage } from '@/components/ui/cld-image'
import { PinchZoomImage } from '@/components/pinch-zoom-image'
import { PhotoSetViewer } from '@/components/photo-set-viewer'
import { getGalleryPhotoList } from '@/lib/utils/gallery-photos'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  Calendar,
  Hash,
  User,
  Folder,
  Eye,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react'
import type { Metadata } from 'next'
import { formatImageAltText } from '@/lib/seo/image-seo'
import { PhotoShareButton } from '@/components/photo-share-button'
import { PhotoEngagementBar } from '@/components/photo-engagement-bar'
import { CommentsPanel } from '@/components/comments-panel'
import { UserRankBadge } from '@/components/user-rank-badge'
import { SponsorCta } from '@/components/sponsor-cta'
// … lines 36–41

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const image = await getImageDetail(id)

  if (!image) {
// … lines 151–156

export default async function PhotoDetailPage({ params }: Props) {
  const { id } = await params
  const [image, categories] = await Promise.all([
    getImageDetail(id),
    getCategoryList(),
```

### components/user-upload-modal.tsx

| Field | Value |
| --- | --- |
| Bytes | 30718 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `interface UserUploadModalProps` (line 32)
  - `fn UserUploadForm` (line 44)
  - `fn loadTags` (line 69)
  - `fn handleClickOutside` (line 81)
  - `fn handleTagInputChange` (line 131)
  - `fn handleTagKeyDown` (line 157)
  - `fn removePhotoAt` (line 206)
  - `fn movePhoto` (line 214)
  - `fn resetForm` (line 246)
  - `fn UserUploadModal` (line 739)


```tsx
// … lines 1–55
'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Upload, X, CheckCircle2, AlertCircle, Loader2, Image as ImageIcon, Plus, Pencil, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { UserEditImageModal, type EditableImage } from '@/components/user-edit-image-modal'
import { optimizeImageFilesForUpload } from '@/lib/utils/image-optimize'

export type UploadCategory = {
  id: string
  name: string
  slug?: string
}

export type UploadTag = {
  id: string
  name: string
  slug: string
}

export type SelectedTag = {
  id: string
  name: string
  slug: string
  isNew?: boolean
}

interface UserUploadModalProps {
  categories: UploadCategory[]
  initialTags?: UploadTag[]
  open?: boolean
  onClose?: () => void
  isStandalone?: boolean
}

const MAX_SIZE_MB = 15
const MAX_BYTES = MAX_SIZE_MB * 1024 * 1024
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']

export function UserUploadForm({
  categories,
  initialTags = [],
  onClose,
  isStandalone = false,
}: UserUploadModalProps) {
  const router = useRouter()
  const [selectedPhotos, setSelectedPhotos] = useState<Array<{ file: File; previewUrl: string }>>([])
  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState('')

  // Tags state (redefined from description)
// … lines 68–73
    }
    async function loadTags() {
      try {
        const supabase = createClient()
        const { data } = await supabase.from('tags').select('id, name, slug').order('name')
        if (data) setExistingTags(data)
// … lines 80–85
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (tagDropdownRef.current && !tagDropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }
// … lines 130–135

  const handleTagInputChange = (val: string) => {
    // If user enters comma, add as tag immediately
    if (val.includes(',')) {
      const parts = val.split(',')
      for (const part of parts) {
// … lines 156–161

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.keyCode === 13 || e.key === ',') {
      e.preventDefault()
      addTag()
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
// … lines 205–218

  const removePhotoAt = (idx: number) => {
    setSelectedPhotos((prev) => {
      const target = prev[idx]
      if (target) URL.revokeObjectURL(target.previewUrl)
      return prev.filter((_, i) => i !== idx)
    })
  }

  const movePhoto = (idx: number, dir: -1 | 1) => {
    setSelectedPhotos((prev) => {
      const nextIdx = idx + dir
      if (nextIdx < 0 || nextIdx >= prev.length) return prev
      const copy = [...prev]
// … lines 245–250

  const resetForm = () => {
    selectedPhotos.forEach((p) => URL.revokeObjectURL(p.previewUrl))
    setSelectedPhotos([])
    setTitle('')
    setCategoryId('')
// … lines 261–266

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedPhotos.length === 0) {
      setError('Please select at least one image.')
      return
// … lines 738–743

export function UserUploadModal({
  categories,
  initialTags,
  open,
  onClose,
```

### lib/actions/image-actions.ts

| Field | Value |
| --- | --- |
| Bytes | 30772 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn uploadImage` (line 15)
  - `interface UpdateImageMetadataInput` (line 187)
  - `fn updateImageMetadata` (line 211)
  - `fn deleteImage` (line 357)
  - `fn togglePublishImage` (line 412)
  - `fn takeDownImage` (line 464)
  - `fn restoreImage` (line 471)
  - `fn toggleFavorite` (line 475)
  - `fn toggleReaction` (line 524)
  - `fn getUserReaction` (line 701)
  - `fn reportDwell` (line 731)
  - `fn incrementViewCount` (line 735)
  - `fn recordSearchClick` (line 776)
  - `fn resetRecommendations` (line 783)
  - `fn recordSearchQuery` (line 795)
  - `fn getSearchHistory` (line 827)
  - `fn deleteSearchHistoryItem` (line 866)


```ts
// … lines 1–19
'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { checkAdmin } from '@/lib/admin-guard'
import { unwrapJoin } from '@/lib/supabase/unwrap'
import { revalidatePath } from 'next/cache'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'
import { randomUUID } from 'node:crypto'
import { invalidateTags } from '@/lib/cache'
import { CACHE_TAG } from '@/lib/cache/keys'
import { uploadPhotosToCloudinary, destroyCloudinaryAssets } from '@/lib/cloudinary-batch'

export async function uploadImage(formData: FormData) {
  let uploadedPublicIds: string[] = []
  try {
    const adminUserId = await checkAdmin()

// … lines 186–191

export interface UpdateImageMetadataInput {
  title?: string
  altText?: string | null
  categoryId?: string | null
  modelId?: string | null
// … lines 210–215
 */
export async function updateImageMetadata(imageId: string, data: UpdateImageMetadataInput) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

// … lines 356–361

export async function deleteImage(imageId: string, cloudinaryPublicId: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

// … lines 411–416

export async function togglePublishImage(imageId: string, currentStatus: boolean) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

// … lines 463–479
 */
export async function takeDownImage(imageId: string) {
  return togglePublishImage(imageId, true)
}

/**
 * Explicit admin moderation action to restore/republish an image.
 */
export async function restoreImage(imageId: string) {
  return togglePublishImage(imageId, false)
}

export async function toggleFavorite(imageId: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
// … lines 523–528
 */
export async function toggleReaction(
  imageId: string,
  reaction: 'like' | 'dislike',
  clientPreviousVote?: 'like' | 'dislike' | null
) {
// … lines 700–705

export async function getUserReaction(imageId: string): Promise<'like' | 'dislike' | null> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null
// … lines 730–739
 */
export async function reportDwell(_imageId: string, _dwellMs: number) {
  return { success: true, skipped: true }
}

export async function incrementViewCount(imageId: string) {
  try {
    const supabaseAdmin = await createAdminClient()

    // Atomic increment to avoid losing views under concurrency
// … lines 865–870
 */
export async function deleteSearchHistoryItem(query: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {

_Not shown (ask if needed): recordSearchClick, resetRecommendations, recordSearchQuery, getSearchHistory._
```

### lib/actions/profile-actions.ts

| Field | Value |
| --- | --- |
| Bytes | 25196 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn getUserProfile` (line 71)
  - `fn getUserUploads` (line 165)
  - `fn fetchImagesByIds` (line 240)
  - `fn getUserLikedImages` (line 296)
  - `fn getUserSavedImages` (line 349)
  - `fn updateUserProfile` (line 411)
  - `fn deleteUserImage` (line 503)
  - `fn updateUserImage` (line 590)


```ts
// … lines 1–10
'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'
import { invalidateAfterImageChange, invalidateAfterTagChange } from '@/lib/cache/invalidate'
import { unwrapJoin } from '@/lib/supabase/unwrap'
import { isUserAdmin } from '@/lib/auth-admin'

import { getUserRank, calculatePoints, type UserRankInfo } from '@/lib/reputation'
// … lines 70–75
 */
export async function getUserProfile(targetUserId?: string): Promise<{ data?: UserProfileData; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

// … lines 164–169
 */
export async function getUserUploads(
  targetUserId?: string,
  page = 1,
  limit = 24
): Promise<{ images: UserUploadItem[]; total: number; error?: string }> {
// … lines 239–244
 */
async function fetchImagesByIds(
  supabaseAdmin: any,
  imageIds: string[],
  activityDateMap?: Map<string, string>
): Promise<UserActivityItem[]> {
// … lines 295–300
 */
export async function getUserLikedImages(
  targetUserId?: string,
  page = 1,
  limit = 48
): Promise<{ images: UserActivityItem[]; total: number; error?: string }> {
// … lines 348–353
 */
export async function getUserSavedImages(
  targetUserId?: string,
  page = 1,
  limit = 48
): Promise<{ images: UserActivityItem[]; total: number; error?: string }> {
// … lines 410–415
 */
export async function updateUserProfile(formData: FormData): Promise<{ success?: boolean; error?: string; avatar_url?: string | null }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

// … lines 502–507
 */
export async function deleteUserImage(imageId: string): Promise<{ success?: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

// … lines 589–594
 */
export async function updateUserImage(
  imageId: string,
  data: UpdateUserImageInput
): Promise<{ success?: boolean; image?: Partial<UserUploadItem>; error?: string }> {
  try {
```

### .agents/skills/hallmark/references/themes/README.md

| Field | Value |
| --- | --- |
| Bytes | 7649 |
| Score | 105 |
| Why | project-metadata, high-signal-doc |
| Status | Full content |


```markdown
# Writing a theme file

Read only when creating or editing a theme. A build never needs it. `node scripts/theme.mjs validate <file>` checks the contract below and must pass before a theme ships.

**A theme is a material, nothing else.** It says what a page is made of: paper, ink, faces, rules, radius, depth, texture, controls, motion, voice. It never says what the page contains, in what order, in what shape, or how much room anything gets, and it never ships a component: no signature object, no drawn thing, no named part a page must include. Space, section composition and the hero's size belong to `layout.md` and bind every theme alike; a theme that says "air carries the page" or "whitespace does the structure" is overriding them. Every rule the Floor, `craft.md` or `layout.md` already binds is left out.

## The header block

Every file opens with this block, which `scripts/theme.mjs index` compiles into `index.json` (the deal reads the index, never the files):

```
---
name: Coral
slug: coral
genre: modern-minimal
paper: light 96.5 50
display: grotesk-sans General Sans
accent: warm 28
posture: restrained
keywords: saas, platform, billing, payments, dashboard, b2b, startup, pricing, analytics, fintech, workflow, onboarding, trust, warm, human
material: warm grey paper, warm charcoal ink, General Sans throughout, soft pills, one coral signal
photo: muted
---
```

- `paper`: band (`light` over 85% L, `mid` 30 to 85, `dark` under 30), then L and hue of `--color-paper`.
- `display`: class, then the face. Classes: `roman-serif`, `high-contrast-serif`, `slab-serif`, `grotesk-sans`, `grotesk-heavy`, `geometric-sans`, `rounded-sans`, `display-condensed`, `display-heavy`, `mono`, `pixel`, `handwritten`, `blackletter`.
- `accent`: band (`warm` 10 to 60°, `cool` 200 to 300°, `neutral` chroma under 0.05, or `chromatic-<name>` for anything else), then the hue.
- `posture`: `restrained`, `committed`, `full-palette` or `drenched`.
- `keywords`: the words in a prompt that route here, lowercase, comma-separated, ten to twenty-five.
- `material`: one line, the deal prints it: paper, ink, faces, surface, signal. Materials only, no objects.
- `photo`: the treatment every photograph on a page takes, written into `base.css` by the scaffold as CSS on every image in a slot: `natural`, `warm`, `muted`, `mono`, `duotone <dark> <light>` or `tint <colour>` (token names without `--color-`, so `duotone ink paper`), optionally followed by `con=`, `sat=`, `vib=`, `exp=`, `sepia=`, `high=` or `shad=` with a whole number. Pick what the material would do to a photograph: a newsprint prints it black, a riso pulls it in two inks, a warm studio keeps it natural.
- `pictured`: written by `scripts/picture.mjs`, the shape and hero posture of the page in the theme's picture, so a build knows which composition is already taken.

## The picture

Every theme ships `<slug>.jpg` beside its file: the first screen and one lower screen of a finished page built in the theme with the skill, each at 1440 x 900, scaled to 960 wide and stacked (`node scripts/picture.mjs <slug> <page.html> <y of the lower screen>`). The page must sweep clean, pass `layout.md` on every screen, and be one a designer would sign; its lower screen shows the material at work in a full section, and its pictures are real (photographs or the product built), never an empty slot. A build reads the picture for palette balance, type voice and surfaces, never for layout. A theme without a picture validates with a warning.

## The body, in order, 3,000 to 8,000 bytes

1. **One paragraph:** what the theme feels like and what it is not. No brand names: describe the register, never the sites that have it.
2. **Tokens:** a `:root` block with the real values in OKLCH: paper, paper-2, paper-3, ink, ink-2, muted, rule, accent, accent-ink, focus; the three font tokens; `--radius-card`, `--radius-pill`, `--rule-hair`, `--shadow-card`; `--tracking-display`, `--display-weight` (the weight every head takes). Optional: `--color-slot` when the slot wash should take a second hue rather than the accent. No comments inside the block: `theme.mjs scaffold` copies it verbatim into a page's `tokens.css`. A theme with colourways lists the alternates in a short table under the block, and the page states its choice in the stamp.
3. **Type:** display, body, and the outlier if any, with weights, tracking, case and leading; sizes come from the shared scale (`layout.md` § 2), so a theme names a step only where its face needs one (a condensed face may set one step larger). Labels, captions, table heads, tags and nav links are the body face a step smaller, sentence case, untracked, or one label face the theme names, never mono unless mono is this theme's material. A head is one weight and one colour; a theme built on an accented word names it and says it appears once.
4. **Surfaces:** four to six bullets: rule weight and where rules run, radius, depth stance, the bands a page may use (which paper, how many), photographs (what kind of picture suits the material, how it is framed and cropped, how it meets the type), the texture budget (naming the `texture.md` recipe if any).
5. **Range:** three or four bullets on what this material makes without a photograph: which compositions of `layout.md` § 5 it sets best and with what (a figure in the display face, rules drawn into a table, the accent as a band that holds a form, a line set as a specimen, the product's own surface). A page in the theme alternates pictures with sections only this material could make (83), so the range is what keeps it from reading as a stock gallery. These are treatments of the shared compositions, never a component a page must include, and never a section order.
6. **Controls:** two or three bullets: the control pair, links, inputs, and where the accent may sit.
7. **Motion:** one to three lines: how fast, how it eases, what may move.
8. **Voice:** one or two lines on the copy's register.
9. **Do-nots:** three to five bullets specific to this theme's own failure modes, never restatements of a gate.
10. **Build hint:** at most 20 lines of CSS carrying the rules that make the material recognisable (the head setting, the control pair, a well or band surface, a texture if any), every colour, duration, easing and space a token (validate refuses raw milliseconds, a bare `ease`, named colours and raw spacing). Font links as one line.

## What a theme may not carry

A component or object of any kind (a plate, a sign, a disc, a drawer, a sticker sheet, a ticket, a drawn product, a folio column, a mark the page must draw), a section sequence, a page outline, a mandated nav, footer, hero or imagery, HTML scaffolds, page-part class names, rules about space or density, verbatim copy, invented brand names or people, an eyebrow in any form, a label in tracked capitals or small caps, a stamp or a badge that carries no fact, counts that fix a layout, neighbour comparison tables (the deal computes distance from the header block), or a list of reference sites.

## Contradictions to avoid

The field's calibration of the AI look, which the gates enforce: cream paper with a high-contrast serif and a terracotta accent (65); a monospace label voice on a theme whose material is not mono (64); labels, tags or controls in tracked capitals (67); one coloured or bold word inside a head (38iii); middle-dot meta strings and arrow suffixes (63); italic display as a flourish (38); glow shadows and radial halos on dark themes (29). A theme that wants one of these declares it as its material in the header and the file, with the Reflex it waives named once, or it does not have it.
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

### extensions/instagram-importer/README.md

| Field | Value |
| --- | --- |
| Bytes | 3180 |
| Score | 105 |
| Why | project-metadata, high-signal-doc |
| Status | Full content |


```markdown
# HotPicsHub IG Sync — Chrome Extension (Manifest V3)

Directly import full-resolution Instagram photos and multi-slide carousels to your local HotPicsHub server (`http://localhost:3000`), automatically syncing **models / celebrities / creators**, **profile avatars**, **bios & Instagram links**, **categories**, **search tags & `#hashtags`**, **titles**, and **SEO alt text**.

## Features

- **Side Panel Workspace**: Opens from the Chrome toolbar on any Instagram profile, post, carousel, feed, or saved collection.
- **Full Profile Sync ("Model Name & All")**:
  - Smartly matches existing **Models**, **Celebrities**, or **Creators** by `@handle` in description, slug, or display name.
  - Auto-creates new profiles with HD avatar upload to Cloudinary, Instagram bio + `Social: @handle` link, and SEO metadata.
- **Full Taxonomy & Metadata Sync**:
  - Pick existing categories or create new categories inline.
  - Pick existing search tags with autocomplete, auto-attach model name tags, and extract `#hashtags` from post captions.
  - Customize title format (`Model — Caption`, `Clean Caption`, `Custom Template`, or per-photo overrides) and publish state.
- **Full Select All & Direct In-Page Selection**:
  - **Side Panel Batch Controls**: Master **Select All** checkbox (with partial indeterminate state), **Select New**, **Invert**, **Clear**, selected counter badge, **Shift+Click** range selection, and **Auto-select new photos on scan & scroll**.
  - **Direct Instagram Page Selection**: Click the top-left checkbox toggle on any Instagram post tile or open post modal to highlight and queue items directly on `instagram.com` (supports **Shift+Click** ranges), plus a collapsible bottom **floating selection bar** (`All`, `New`, `Invert`, `Clear`, `Auto-Select`, `Auto-Scroll`, `Import (N)`) synced two-way in real time with the Side Panel.
- **Carousel & Still-Image Extraction**:
  - Passively captures Instagram GraphQL & v1 API JSON plus SSR hydration data and `srcset` fallbacks to pick full-resolution still images while excluding Reels/videos by default.
  - Includes smooth **Auto-Scroll & Collect** controller, **✓ Synced** duplicate tracking across Chrome & localhost, quick in-page **Import** hover buttons, and image right-click context menu.

## Load Extension in Chrome (Unpacked)

1. Start your HotPicsHub localhost server (`npm run dev` -> `http://localhost:3000`) and sign in as Admin at `http://localhost:3000/login`.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select this folder:
   ```text
   extensions/instagram-importer
   ```
5. Visit `https://www.instagram.com/` and click the **HotPicsHub IG Sync** icon in your Chrome toolbar (pin it for quick access).

## Studio Companion Page

Open `/admin/instagram` in HotPicsHub Studio (`http://localhost:3000/admin/instagram`) to verify API status, copy the extension path, and view recently synced Instagram imports.

## Configurable Port

Click the gear icon (`⚙`) in the extension Side Panel header to point to a different localhost port (e.g., `http://localhost:3001` or `http://127.0.0.1:3000`).
```

### next.config.mjs

| Field | Value |
| --- | --- |
| Bytes | 2865 |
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
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ]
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

### .agents/skills/hallmark/scripts/theme.test.mjs

| Field | Value |
| --- | --- |
| Bytes | 1248 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

test('validate accepts a theme with either LF or CRLF line endings', () => {
  const source = readFileSync(new URL('../references/themes/hum.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const cli = fileURLToPath(new URL('./theme.mjs', import.meta.url));
  const dir = mkdtempSync(join(tmpdir(), 'hallmark-theme-'));
  try {
    for (const [name, text] of [['lf', source], ['crlf', source.replace(/\n/g, '\r\n')]]) {
      assert.ok(Buffer.byteLength(text) < 8000, 'fixture must stay below the independent size limit');
      const file = join(dir, `${name}.md`);
      writeFileSync(file, text);
      const result = spawnSync(process.execPath, [cli, 'validate', file], { encoding: 'utf8' });
      assert.equal(result.status, 0, `${name}: ${result.stdout}${result.stderr}`);
      assert.match(result.stdout, /: ok \(Hum,/);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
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
      password: '[REDACTED:SECRET]',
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

### scripts/test-tools/search-logic-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 0 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs

```

### .agents/skills/hallmark/agents/openai.yaml

| Field | Value |
| --- | --- |
| Bytes | 399 |
| Score | 0 |
| Why | context |
| Status | Full content |


```yaml
interface:
  display_name: Hallmark
  short_description: Design skill. Pages that look made, not generated.
  default_prompts:
    - "$hallmark a landing page for <product>"
    - "$hallmark a pricing page for <product>, custom"
    - "$hallmark a signup form component"
    - "$hallmark redesign <path to a page or an app>"

policy:
  allow_implicit_invocation: true

dependencies: []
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