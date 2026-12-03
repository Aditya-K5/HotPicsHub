<!-- TokenCap v1.6 Savings: baseline 1,003,312 tok → actual 41,574 tok (95.9% saved) -->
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
| Generated | 2026-12-03T17:39:28.500Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 35 |
| Source bytes | 219984 |
| Estimated source tokens | 53629 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | app/(public)/categories/[slug]/page.tsx > app/(public)/categories/page.tsx > app/(public)/celebrity/page.tsx > app/(public)/creator/[slug]/page.tsx > app/(public)/creator/page.tsx |
| Primary anchors | app/(public)/categories/[slug]/page.tsx, app/(public)/categories/page.tsx, app/(public)/celebrity/page.tsx |
| Changed files | 19 |
| TODO notes | 0 |
| File budget used | 39% |
| Source budget used | 100% |
| Token estimate | 53629 |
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
4e9aaf2 chore: add TokenCap agent configuration and project structure files
d2142ff feat: add cloudinary-uploader component for media ingest
f274101 feat: add community pages and collection detail components
d0e1e8a feat: initialize TokenCap agent context and add gallery, upload, and image management features
6f3e7c6 feat: add public collections and community pages and components
b92ff38 feat: add community collections explorer and detail view components
6fa85d4 feat: add collections feature with explorer, detail views, and database migrations
7f42285 feat: add collection detail and explorer components with sidebar navigation
```

Status:
```text
 M app/(public)/categories/[slug]/page.tsx
 M app/(public)/categories/page.tsx
 M app/(public)/celebrity/[slug]/page.tsx
 M app/(public)/celebrity/page.tsx
 M app/(public)/creator/[slug]/page.tsx
 M app/(public)/creator/page.tsx
 M app/(public)/models/[slug]/page.tsx
 M app/(public)/page.tsx
 M app/(public)/photo/[id]/page.tsx
 M app/(public)/pornstar/page.tsx
 M app/(public)/tags/[slug]/page.tsx
 M app/(public)/tags/page.tsx
 M app/api/admin/pornpics/import/route.ts
 M components/admin-pornpics-import-page.tsx
 M components/footer.tsx
 M components/photo-share-button.tsx
 M lib/actions/profile-actions.ts
 M next-env.d.ts
 M tsconfig.tsbuildinfo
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
| app/(public)/categories/[slug]/page.tsx | 9835 | 120 | changed |
| app/(public)/categories/page.tsx | 7766 | 120 | changed |
| app/(public)/celebrity/page.tsx | 4280 | 120 | changed |
| app/(public)/creator/[slug]/page.tsx | 11844 | 120 | changed |
| app/(public)/creator/page.tsx | 4078 | 120 | changed |
| app/(public)/page.tsx | 5444 | 120 | changed |
| app/(public)/pornstar/page.tsx | 5305 | 120 | changed |
| app/(public)/tags/[slug]/page.tsx | 9012 | 120 | changed |
| app/(public)/tags/page.tsx | 6248 | 120 | changed |
| components/footer.tsx | 10566 | 120 | changed |
| components/photo-share-button.tsx | 6505 | 120 | changed |
| next-env.d.ts | 303 | 120 | changed |
| app/(public)/celebrity/[slug]/page.tsx | 12889 | 119 | changed |
| app/(public)/models/[slug]/page.tsx | 16387 | 119 | changed |
| app/api/admin/pornpics/import/route.ts | 15130 | 119 | changed |
| app/(public)/photo/[id]/page.tsx | 28672 | 118 | changed |
| lib/actions/profile-actions.ts | 25789 | 118 | changed |
| .agents/skills/hallmark/references/themes/README.md | 7649 | 105 | project-metadata, high-signal-doc |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| extensions/instagram-importer/README.md | 3180 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2865 | 70 | project-metadata |
| package.json | 1311 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .agents/skills/hallmark/scripts/theme.test.mjs | 1248 | 18 | test |
| scripts/test-all-scrolling.ts | 8366 | 18 | test |
| scripts/test-alt-text.ts | 5766 | 18 | test |
| scripts/test-tools/check-users.ts | 2472 | 18 | test |
| scripts/test-tools/recommendation-sql-test.mjs | 2110 | 18 | test |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| .agents/skills/hallmark/agents/openai.yaml | 399 | 0 | context |
| .agents/skills/hallmark/scripts/fixtures/tailwind-fail/style.css | 213 | 0 | context |
| .vscode/settings.json | 122 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |
| public/45243ed2d3724744a0417a0c31bd4f04.txt | 33 | 0 | context |

## Changed Files

-  M app/(public)/categories/[slug]/page.tsx
-  M app/(public)/categories/page.tsx
-  M app/(public)/celebrity/[slug]/page.tsx
-  M app/(public)/celebrity/page.tsx
-  M app/(public)/creator/[slug]/page.tsx
-  M app/(public)/creator/page.tsx
-  M app/(public)/models/[slug]/page.tsx
-  M app/(public)/page.tsx
-  M app/(public)/photo/[id]/page.tsx
-  M app/(public)/pornstar/page.tsx
-  M app/(public)/tags/[slug]/page.tsx
-  M app/(public)/tags/page.tsx
-  M app/api/admin/pornpics/import/route.ts
-  M components/admin-pornpics-import-page.tsx
-  M components/footer.tsx
-  M components/photo-share-button.tsx
-  M lib/actions/profile-actions.ts
-  M next-env.d.ts
-  M tsconfig.tsbuildinfo

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 4–9
+++ b/app/(public)/categories/[slug]/page.tsx
@@ -62,12 +62,6 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
     other: {
       ...(lastUploaded ? { 'article:modified_time': lastUploaded, 'og:updated_time': lastUploaded } : {}),
     },
-    twitter: {
// … lines 76–81
+++ b/app/(public)/creator/[slug]/page.tsx
@@ -76,12 +76,6 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
         ? { 'article:modified_time': lastUploaded, 'og:updated_time': lastUploaded }
         : {}),
     },
-    twitter: {
// … lines 142–147
 import { JsonLd } from '@/components/seo/json-ld'
@@ -84,9 +76,6 @@ export default async function Page() {
         alternateName: ['Hot Pics Hub', 'hotpicshub', 'hotpicshub.online', 'HotPicsHub Online'],
         url: 'https://www.hotpicshub.online/',
         logo: 'https://www.hotpicshub.online/icon.png',
-        sameAs: [
// … lines 194–199
+++ b/app/(public)/tags/[slug]/page.tsx
@@ -58,12 +58,6 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
         },
       ],
     },
-    twitter: {
// … lines 237–242
 export const maxDuration = 60; // Allow full 60 seconds on Vercel/serverless
@@ -52,6 +53,7 @@ export async function POST(request: Request) {
       customTags = [],
       selectedPhotoIds,
       uploadToCloudinary = false, // Default: Direct CDN mode (Instant, 100% Free)
+      importAsCarousel = false,
// … lines 250–255
-    // Helper: Process single photo (Direct CDN URL or Cloudinary upload)
-    const processPhoto = async (photo: PornpicsGalleryImage, idx: number) => {
+    type ProcessedPornpicsPhoto = {
+      url: string;
+      public_id: string | null;
+      width: number;
// … lines 280–285
             const dataUri = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;
@@ -219,70 +229,186 @@ export async function POST(request: Request) {
         }
       }
 
-      // Insert into Supabase images table
// … lines 452–457
+      // Helper: Process single photo as an individual image row
+      const processPhoto = async (photo: PornpicsGalleryImage, idx: number) => {
+        const asset = await resolvePhotoAsset(photo, idx);
+        if (!asset) return null;
+
+        const photoTitle = `${gallery.title} - Photo ${idx + 1}`;
// … lines 535–540
+++ b/components/admin-pornpics-import-page.tsx
@@ -139,6 +139,7 @@ export function AdminPornpicsImportPage({ categories, models }: Props) {
   const [cardSize, setCardSize] = useState<'compact' | 'standard' | 'large'>('standard');
   const [lightboxImage, setLightboxImage] = useState<any | null>(null);
   const [uploadToCloudinary, setUploadToCloudinary] = useState(false);
+  const [importAsCarousel, setImportAsCarousel] = useState(false);
// … lines 563–568
       toast.error(err.message || 'Failed to import selected photos');
@@ -538,12 +544,17 @@ export function AdminPornpicsImportPage({ categories, models }: Props) {
           galleryData: selectedGallery,
           selectedPhotoIds: Array.from(searchSelectedPhotoIds),
           uploadToCloudinary,
+          importAsCarousel,
// … lines 606–611
                           type="checkbox"
@@ -979,7 +1005,7 @@ export function AdminPornpicsImportPage({ categories, models }: Props) {
                         <span>
                           Upload to Cloudinary{' '}
                           <span className="text-muted-foreground font-normal">
-                            (Unchecked = Direct Pornpics CDN mode: 100% free, instant 0.1s import, zero Cloudinary quota used)
// … lines 651–656
+++ b/components/footer.tsx
@@ -176,19 +176,6 @@ export function Footer() {
                   Image Sitemap (XML)
                 </a>
               </li>
-              <li>
// … lines 694–699
+++ b/components/photo-share-button.tsx
@@ -89,28 +89,6 @@ export function PhotoShareButton({
               </div>
             </div>
 
-            {/* Share to X */}
// … lines 727–732
+++ b/lib/actions/profile-actions.ts
@@ -131,7 +131,26 @@ export async function getUserProfile(targetUserId?: string): Promise<{ data?: Us
       commentsGiven: totalComments,
     })
 
-    const displayName = profile.name || currentUser?.user_metadata?.display_name || profile.email.split('@')[0]

_Not shown (ask if needed): generateMetadata, TagsPage, POST, attachTags, AdminPornpicsImportPage, Footer._
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### app/(public)/categories/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 9835 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import {
  getCategoryBySlug,
  getCategoryForSeo,
  getCategoryList,
  getGalleryImages,
  mapToGalleryImage,
  getCategoriesWithCounts,
} from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const revalidate = 3600

export async function generateStaticParams() {
  const categories = await getCategoriesWithCounts()
  return categories.slice(0, 30).map((c: any) => ({ slug: c.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = await getCategoryForSeo(slug)

  if (!cat) {
    return {
      title: 'Category Not Found',
      robots: { index: false, follow: false },
    }
  }

  const title = cat.seo_title || `${cat.name} Porn Pics - Free ${cat.name} Sex Photos & Nude Images`
  const description = cat.seo_description || cat.description || `Browse the best ${cat.name} porn pics and high-resolution sex photos for free on HotPicsHub. Updated daily with top models and galleries.`
  const imageUrl = cat.thumbnail_url || '/og-image.png'

  const lastUploaded = cat.last_uploaded_at || undefined

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/categories/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.hotpicshub.online/categories/${slug}`,
      ...(lastUploaded ? { modifiedTime: lastUploaded } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${cat.name} Porn Pics - Free High Res Sex Photos`,
        },
      ],
    },
    other: {
      ...(lastUploaded ? { 'article:modified_time': lastUploaded, 'og:updated_time': lastUploaded } : {}),
    },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  // Parallel: category detail + sidebar categories
  const [
    category,
    allCategoriesData,
  ] = await Promise.all([
    getCategoryBySlug(slug),
    getCategoryList(),
  ])

  if (!category) notFound()

  // Fetch published images for this category from cache
  const images = await getGalleryImages({ categoryId: category.id, categorySlug: slug })

  const formattedImages = images.map(mapToGalleryImage)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `https://www.hotpicshub.online/categories/${slug}#webpage`,
        url: `https://www.hotpicshub.online/categories/${slug}`,
        name: category.seo_title || `${category.name} Porn Pics - Free ${category.name} Sex Photos & Nude Images | HotPicsHub`,
        description: category.seo_description || `Browse the best ${category.name} porn pics and high-resolution sex photos for free on HotPicsHub.`,
        dateModified: category.last_uploaded_at || undefined,
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/categories/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/categories/${slug}#breadcrumb`,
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
            name: 'Categories',
            item: 'https://www.hotpicshub.online/categories',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.name,
            item: `https://www.hotpicshub.online/categories/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/categories/${slug}#gallery`,
        name: `${category.name} Gallery`,
        url: `https://www.hotpicshub.online/categories/${slug}`,
        dateModified: category.last_uploaded_at || undefined,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${category.name} porn photo`,
          contentUrl: img.src,
          caption: img.title || `${category.name} porn photo`,
          uploadDate: (img as any).created_at || undefined,
          datePublished: (img as any).created_at || undefined,
        })),
      },
    ],
  }

  const relatedCategories = (allCategoriesData || []).filter((c) => c.slug !== slug).slice(0, 8)

  const categoryModels = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.model_name && img.model_slug)
        .map((img) => [img.model_slug, { name: img.model_name!, slug: img.model_slug! }])
    ).values()
  )

  const categoryIntroText =
    `Browse our curated archive of free ${category.name} porn pics, hot naked adult models, and high-resolution sex photo galleries. Explore hundreds of HD adult images updated daily for your viewing pleasure.`

  const faqItems: FAQItem[] = [
    {
      question: `Are all ${category.name} porn photos free on HotPicsHub?`,
      answer: `Yes, all ${category.name} porn pics and nude galleries on HotPicsHub are 100% free to browse in full resolution with no paywalls, hidden fees, or subscription required.`,
    },
    {
      question: `What image quality can I expect in the ${category.name} gallery?`,
      answer: `All ${category.name} photos are delivered in crisp high-definition (HD) via Cloudinary CDN, optimized for both mobile and desktop screens.`,
    },
    {
      question: `How often is the ${category.name} collection updated?`,
      answer: `Our adult photo archives are updated regularly with fresh content, trending adult models, and newly curated ${category.name} photo sets.`,
    },
    {
      question: `Can I download full-size ${category.name} images?`,
      answer: `Yes, you can click on any image to open the viewer modal and use the direct download button to save high-resolution copies directly to your device.`,
    },
  ]

  const categoryHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-2.5 md:py-3 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Categories', href: '/categories' },
            { name: `${category.name} Porn Pics` },
          ]}
          className="mb-1"
        />
        <h1 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
          {category.seo_title || `${category.name} Porn Pics`}
        </h1>
        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
          <span>
            {formattedImages.length}{' '}
            {formattedImages.length === 1 ? 'image' : 'images'}
          </span>
          {category.last_uploaded_at && (
            <>
              <span className="text-border">•</span>
              <span className="inline-flex items-center gap-1 text-muted-foreground/90">
                <span>Updated</span>
                <time dateTime={category.last_uploaded_at}>
                  {new Intl.DateTimeFormat('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  }).format(new Date(category.last_uploaded_at))}
                </time>
              </span>
            </>
          )}
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed max-w-3xl">
          {category.seo_description || categoryIntroText}
        </p>
        {relatedCategories.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="text-xs font-medium text-muted-foreground mr-1">Related:</span>
            {relatedCategories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className="rounded-full border border-border/60 bg-muted/40 px-2.5 py-1 text-xs text-foreground/80 transition hover:bg-muted hover:text-foreground hover:border-foreground/20"
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )

  const categoryFooter = (
    <div className="mt-8">
      {categoryModels.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Top Models in {category.name}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {categoryModels.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {m.name}
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={faqItems}
        title={`${category.name} Porn Pics — FAQs`}
      />
    </div>
  )

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialImages={formattedImages}
        initialCategories={allCategoriesData || []}
        headerContent={categoryHeader}
        footerContent={categoryFooter}
        compactHeader
      />
    </>
  )
}
```

### app/(public)/categories/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 7766 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { Flame } from 'lucide-react'
import { ExploreApp } from '@/components/explore-app'
import { CldImage } from '@/components/ui/cld-image'
import { getCategoriesWithCounts } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Top Porn Categories & Nude Image Galleries',
  description: 'Explore all adult image categories on HotPicsHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/categories',
  },
  openGraph: {
    title: 'Top Porn Categories & Nude Image Galleries | HotPicsHub',
    description: 'Explore all adult image categories on HotPicsHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
    type: 'website',
    url: 'https://www.hotpicshub.online/categories',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Porn Categories — HotPicsHub',
      },
    ],
  },
}

export const revalidate = 3600

import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export default async function CategoriesPage() {
  const allCategories = await getCategoriesWithCounts()
  const topCategories = allCategories.filter(c => c.is_top_category)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.hotpicshub.online/categories#webpage',
        url: 'https://www.hotpicshub.online/categories',
        name: 'HotPicsHub Categories: Find your Favorite Image Category',
        description: 'Explore all image categories on HotPicsHub. Find your favorite models, themes, and curated high-definition galleries.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/categories#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/categories#breadcrumb',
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
            name: 'Categories',
            item: 'https://www.hotpicshub.online/categories',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialCategories={allCategories}
      >
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-10">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Categories' }]} />
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl">
                Top Porn Categories & Nude Image Galleries
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse all curated adult categories, genres, and themes with high-resolution photo sets.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              {allCategories.length} {allCategories.length === 1 ? 'category' : 'categories'}
            </p>
          </div>

          {/* Top Categories Section */}
          {topCategories.length > 0 && (
            <section>
              <div className="mb-6 flex items-center gap-3">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Top Categories</h2>
                <Flame className="size-6 text-orange-500" fill="currentColor" />
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {topCategories.map((category, idx) => (
                  <CategoryCard key={category.id} category={category} priority={idx < 2} isAboveTheFold={idx < 4} />
                ))}
              </div>
            </section>
          )}

          {/* All Categories Section */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                All Categories
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {allCategories.map((category, idx) => (
                <CategoryCard key={category.id} category={category} isAboveTheFold={topCategories.length === 0 && idx < 4} />
              ))}

              {allCategories.length === 0 && (
                <div className="col-span-full py-12 text-center border rounded-2xl bg-card border-dashed">
                  <h3 className="text-lg font-medium">No Categories Found</h3>
                  <p className="text-muted-foreground text-sm mt-1">Check back later for new content.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </ExploreApp>
    </>
  )
}

function CategoryCard({ 
  category, 
  priority = false, 
  isAboveTheFold = true 
}: { 
  category: any
  priority?: boolean
  isAboveTheFold?: boolean
}) {
  const imageCount = category.image_count ?? category.images?.[0]?.count ?? 0

  return (
    <Link 
      href={`/categories/${category.slug}`}
      className={`group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[16/10] [@media(hover:hover)]:transition-transform [@media(hover:hover)]:hover:scale-[1.02] [@media(hover:hover)]:hover:shadow-xl [@media(hover:hover)]:hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'category-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
    >
      {category.thumbnail_url ? (
        <CldImage 
          src={category.thumbnail_url} 
          alt={category.name} 
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-500 [@media(hover:hover)]:group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}
      
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 [@media(hover:hover)]:transition-opacity [@media(hover:hover)]:group-hover:opacity-100" />
      
      {/* Content at the bottom left */}
      <div className="absolute bottom-0 left-0 p-4 w-full">
        <h2 className="text-white font-bold text-lg md:text-xl truncate drop-shadow-sm flex items-center gap-2">
          {category.name}
          {category.is_top_category && <Flame className="size-4 text-orange-500 shrink-0" fill="currentColor" />}
        </h2>
        <p className="text-white/80 text-sm font-medium mt-0.5">
          {imageCount.toLocaleString()} {imageCount === 1 ? 'Image' : 'Images'}
        </p>
      </div>
    </Link>
  )
}
```

### app/(public)/celebrity/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 4280 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { CelebrityGrid } from '@/components/celebrity-grid'
import { ExploreApp } from '@/components/explore-app'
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
}

export const revalidate = 3600

export default async function CelebrityDirectoryPage() {
  // Parallel fetch: categories for sidebar, and celebrities with counts
  const [
    categories,
    celebrities,
  ] = await Promise.all([
    getCategoryList(),
    getCelebritiesWithCounts(),
  ])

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

### app/(public)/creator/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 11844 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import {
  getCreatorDetail,
  getGalleryImages,
  getCategoryList,
  getCreatorsWithCounts,
  mapToGalleryImage,
} from '@/lib/data/public-gallery'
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
  }
}

export default async function CreatorProfilePage({ params }: Props) {
  const { slug } = await params
  // Parallel fetches: categories, creator details, and all creators from cache
  const [
    categories,
    creator,
    allCreators,
  ] = await Promise.all([
    getCategoryList(),
    getCreatorDetail(slug),
    getCreatorsWithCounts(),
  ])

  if (!creator) notFound()

  const { stats, text } = parseDescription(creator.description || '')

  // Load published images for this creator from cache
  const images = await getGalleryImages({ creatorId: creator.id, creatorSlug: slug })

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
        initialCategories={categories || []}
        headerContent={creatorHeader}
        footerContent={creatorFooter}
      />
    </>
  )
}
```

### app/(public)/creator/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 4078 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { CreatorGrid } from '@/components/creator-grid'
import { ExploreApp } from '@/components/explore-app'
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
}

export const revalidate = 3600

export default async function CreatorDirectoryPage() {
  // Parallel fetch: categories for sidebar, and creators with counts
  const [
    categories,
    creators,
  ] = await Promise.all([
    getCategoryList(),
    getCreatorsWithCounts(),
  ])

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

### app/(public)/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 5444 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { ExploreApp, type GalleryImage } from '@/components/explore-app'
import { getGalleryImages, getCategoryList, mapToGalleryImage } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const revalidate = 3600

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
}

import { JsonLd } from '@/components/seo/json-ld'
import { seededShuffleArray } from '@/lib/utils'

export default async function Page() {
  const gallerySeed = 'landing-feed'

  const [images, categories] = await Promise.all([
    getGalleryImages(),
    getCategoryList(),
  ])

  // Format images for the frontend (with complete uploader attribution and community comments)
  const baseImages: GalleryImage[] = images.map(mapToGalleryImage)

  const formattedImages: GalleryImage[] = seededShuffleArray(baseImages, gallerySeed)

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
        initialImages={formattedImages.slice(0, 24)} 
        totalCount={formattedImages.length}
        gallerySeed={gallerySeed}
        initialCategories={categories || []}
        footerContent={
          <section
            key="about-hotpicshub"
            className="mt-14 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-8 text-foreground"
            aria-label="About HotPicsHub"
          >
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

### app/(public)/pornstar/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 5305 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { ModelGrid } from '@/components/model-grid'
import { ExploreApp } from '@/components/explore-app'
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
}

export const revalidate = 3600

export default async function PornstarDirectoryPage() {
  const [
    categories,
    models,
  ] = await Promise.all([
    getCategoryList(),
    getModelsWithCounts(),
  ])

  // Map to the shape expected by ModelGrid
  const enrichedModels = models.map((m: any) => ({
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
          <ModelGrid models={enrichedModels} />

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

### app/(public)/tags/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 9012 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import {
  getTagBySlug,
  getTagImages,
  getTagsWithCounts,
  getCategoryList,
} from '@/lib/data/public-gallery'
import { Hash } from 'lucide-react'
import type { Metadata } from 'next'

export const revalidate = 3600

export async function generateStaticParams() {
  const tags = await getTagsWithCounts()
  return tags.slice(0, 30).map((t: any) => ({ slug: t.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tag = await getTagBySlug(slug)

  if (!tag) {
    return {
      title: 'Tag Not Found',
      robots: { index: false, follow: false },
    }
  }

  const title = `${tag.name} Porn Pics - Free ${tag.name} Sex Photos & Nude Galleries`
  const description = `Browse the best free ${tag.name} porn pics and HD sex photos on HotPicsHub. Discover top adult models, galleries, and high-resolution images tagged with ${tag.name}.`

  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: `https://www.hotpicshub.online/tags/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.hotpicshub.online/tags/${slug}`,
      images: [
        {
          url: '/og-image.png',
          alt: `${tag.name} Porn Pics - Free High-Res Sex Photos`,
        },
      ],
    },
  }
}

export default async function TagDetailPage({ params }: Props) {
  const { slug } = await params
  // Parallel fetch: tag info, all tags (for related tags), categories (sidebar)
  const [
    tag,
    allTags,
    categories,
  ] = await Promise.all([
    getTagBySlug(slug),
    getTagsWithCounts(),
    getCategoryList(),
  ])

  if (!tag) notFound()

  // Fetch images for this tag
  const images = await getTagImages(tag.id, slug)

  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    const cel = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
    const cre = Array.isArray(img.creator) ? img.creator[0] : img.creator
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Uncategorized',
      category_slug: cat?.slug ?? undefined,
      model_name: mdl?.name ?? undefined,
      model_slug: mdl?.slug ?? undefined,
      celebrity_name: cel?.name ?? undefined,
      celebrity_slug: cel?.slug ?? undefined,
      creator_name: cre?.name ?? undefined,
      creator_slug: cre?.slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
      views: (img as any).views ?? 0,
      created_at: (img as any).created_at,
    }
  })

  // Sibling related tags (popular tags excluding this one)
  const relatedTags = allTags
    .filter((t) => t.slug !== slug && t.image_count > 0)
    .sort((a, b) => b.image_count - a.image_count)
    .slice(0, 10)

  // Unique models appearing in this tag
  const tagModels = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.model_name && img.model_slug)
        .map((img) => [img.model_slug, { name: img.model_name!, slug: img.model_slug! }])
    ).values()
  )

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `https://www.hotpicshub.online/tags/${slug}#webpage`,
        url: `https://www.hotpicshub.online/tags/${slug}`,
        name: `${tag.name} Porn Pics - Free ${tag.name} Sex Photos & Nude Galleries | HotPicsHub`,
        description: `Browse free HD ${tag.name} porn pics and nude adult galleries on HotPicsHub.`,
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/tags/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/tags/${slug}#breadcrumb`,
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
            name: 'Tags',
            item: 'https://www.hotpicshub.online/tags',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tag.name,
            item: `https://www.hotpicshub.online/tags/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/tags/${slug}#gallery`,
        name: `${tag.name} Gallery`,
        url: `https://www.hotpicshub.online/tags/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${tag.name} porn photo`,
          contentUrl: img.src,
          caption: img.title || `${tag.name} porn photo`,
        })),
      },
    ],
  }

  const tagFaqItems: FAQItem[] = [
    {
      question: `What kind of photos are in the ${tag.name} collection?`,
      answer: `The ${tag.name} collection features high-resolution porn pics, sexy nude photo shoots, and adult model galleries matching the "${tag.name}" theme.`,
    },
    {
      question: `Are all ${tag.name} pictures free to view and download?`,
      answer: `Yes, all ${tag.name} photos on HotPicsHub are 100% free with no paywalls or subscription required.`,
    },
    {
      question: `How frequently are new ${tag.name} photos added?`,
      answer: `Our library is updated regularly with newly uploaded and curated adult content from top models and creators.`,
    },
  ]

  const tagHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-2.5 md:py-3 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Tags', href: '/tags' },
            { name: `#${tag.name}` },
          ]}
          className="mb-1"
        />
        <div className="flex items-center gap-2">
          <Hash className="size-5 text-muted-foreground" />
          <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
            {tag.name} Porn Pics
          </h1>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed max-w-3xl">
          Browse our curated archive of free {tag.name} porn pics, naked babes, and erotic galleries. Showing {formattedImages.length} high-resolution photos.
        </p>
        {relatedTags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="text-xs font-medium text-muted-foreground mr-1">Related Tags:</span>
            {relatedTags.map((t) => (
              <Link
                key={t.id}
                href={`/tags/${t.slug}`}
                className="rounded-full border border-border/60 bg-muted/40 px-2.5 py-1 text-xs text-foreground/80 transition hover:bg-muted hover:text-foreground hover:border-foreground/20"
              >
                #{t.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )

  const tagFooter = (
    <div className="mt-8">
      {tagModels.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Models with #{tag.name} Photos
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {tagModels.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {m.name}
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={tagFaqItems}
        title={`#${tag.name} Porn Pics — FAQs`}
      />
    </div>
  )

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialImages={formattedImages}
        initialCategories={categories || []}
        headerContent={tagHeader}
        footerContent={tagFooter}
        compactHeader
      />
    </>
  )
}
```

### app/(public)/tags/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 6248 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { ExploreApp } from '@/components/explore-app'
import { getTagsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { Tag as TagIcon, Hash, Flame } from 'lucide-react'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Top Porn Tags & NSFW Image Themes',
  description:
    'Browse all adult image tags, themes, and niches on HotPicsHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/tags',
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Top Porn Tags & NSFW Image Themes | HotPicsHub',
    description:
      'Browse all adult image tags, themes, and niches on HotPicsHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
    type: 'website',
    url: 'https://www.hotpicshub.online/tags',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Porn Tags & NSFW Themes — HotPicsHub',
      },
    ],
  },
}

export default async function TagsPage() {
  const [categories, tags] = await Promise.all([
    getCategoryList(),
    getTagsWithCounts(),
  ])

  // Popular tags with at least 1 image, sorted by count descending
  const popularTags = [...tags].sort((a, b) => b.image_count - a.image_count).filter((t) => t.image_count > 0)

  // Alphabetical grouping for directory browsing
  const alphabeticalTags = [...tags].sort((a, b) => a.name.localeCompare(b.name))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.hotpicshub.online/tags#webpage',
        url: 'https://www.hotpicshub.online/tags',
        name: 'Top Porn Tags & NSFW Image Themes | HotPicsHub',
        description:
          'Browse all adult image tags, themes, and niches on HotPicsHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/tags#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/tags#breadcrumb',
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
            name: 'Tags',
            item: 'https://www.hotpicshub.online/tags',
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
      >
        <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Tags' }]} className="mb-4" />

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-6">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Top Porn Tags & NSFW Themes
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse our complete index of {tags.length} adult niches, body types, clothing styles, and photo themes.
              </p>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              {tags.length} {tags.length === 1 ? 'tag' : 'tags'}
            </p>
          </div>

          {/* Popular Tags Section */}
          {popularTags.length > 0 && (
            <section className="mb-10">
              <div className="mb-4 flex items-center gap-2">
                <Flame className="size-5 text-orange-500" />
                <h2 className="text-xl font-bold tracking-tight">Most Popular Tags</h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {popularTags.slice(0, 30).map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/tags/${tag.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:border-foreground/30 hover:bg-muted hover:text-foreground"
                  >
                    <Hash className="size-3 text-muted-foreground transition group-hover:text-foreground" />
                    <span>{tag.name}</span>
                    <span className="rounded-full bg-background/80 px-2 py-0.5 text-[10px] text-muted-foreground">
                      {tag.image_count}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* All Tags Index */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <TagIcon className="size-5 text-muted-foreground" />
              <h2 className="text-xl font-bold tracking-tight">All Tags Directory (A-Z)</h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {alphabeticalTags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/tags/${tag.slug}`}
                  className="flex items-center justify-between rounded-xl border border-border/50 bg-background/60 p-2.5 text-xs [@media(hover:hover)]:transition [@media(hover:hover)]:hover:border-foreground/30 [@media(hover:hover)]:hover:bg-muted/50"
                  style={{ contain: 'paint layout' }}
                >
                  <span className="truncate font-medium text-foreground">{tag.name}</span>
                  <span className="ml-1 text-[11px] text-muted-foreground tabular-nums">
                    {tag.image_count}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </ExploreApp>
    </>
  )
}
```

### components/footer.tsx

| Field | Value |
| --- | --- |
| Bytes | 10566 |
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
              Legal, Safety & Compliance
            </h3>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  Terms of Service (18+)
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  DMCA Copyright Takedown
                </Link>
              </li>
              <li>
                <Link href="/2257" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  18 U.S.C. § 2257 Compliance
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  Contact Us &amp; Model Removal
                </Link>
              </li>
              <li className="pt-1 border-t border-border/40">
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
                  Tags &amp; Themes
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
            </ul>
            <div className="mt-4 rounded-lg border border-red-500/20 bg-red-950/15 p-2.5 text-[11px] text-muted-foreground leading-relaxed">
              <span className="font-semibold text-red-300 block mb-0.5">Strict Zero Tolerance</span>
              No child sexual abuse material (CSAM) or under-18 photos. All depicted persons were at least 18 years old at the time of creation. Records required by 18 U.S.C. § 2257 are maintained by respective content keepers.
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

        {/* Bottom Bar with Legal Links */}
        <div className="mt-8 border-t border-border/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-3">
            <p>© {new Date().getFullYear()} HotPicsHub. Free HD Adult Photos &amp; Actresses Pics. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <span className="text-border">•</span>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <span className="text-border">•</span>
            <Link href="/dmca" className="hover:text-foreground transition-colors">
              DMCA Notice
            </Link>
            <span className="text-border">•</span>
            <Link href="/2257" className="hover:text-foreground transition-colors">
              18 U.S.C. 2257
            </Link>
            <span className="text-border">•</span>
            <Link href="/contact" className="hover:text-foreground transition-colors font-medium text-foreground">
              Contact &amp; Takedown
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

### components/photo-share-button.tsx

| Field | Value |
| --- | --- |
| Bytes | 6505 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState } from 'react'
import { Share2, Copy, Check, Code, X } from 'lucide-react'

interface PhotoShareButtonProps {
  photoId: string
  imageUrl: string
  title: string
  modelName?: string | null
  modelSlug?: string | null
  categoryName?: string | null
}

export function PhotoShareButton({
  photoId,
  imageUrl,
  title,
  modelName,
  modelSlug,
  categoryName,
}: PhotoShareButtonProps) {
  const [open, setOpen] = useState(false)
  const [copiedType, setCopiedType] = useState<string | null>(null)

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://www.hotpicshub.online'
  const photoUrl = `${baseUrl}/photo/${photoId}`
  const modelUrl = modelSlug ? `${baseUrl}/models/${modelSlug}` : baseUrl

  const bbCode = `[URL=${photoUrl}][IMG]${imageUrl}[/IMG][/URL]\n[B]View full HD on [URL=${modelUrl}]${modelName || 'HotPicsHub'}[/URL][/B]`
  const htmlEmbed = `<a href="${photoUrl}" target="_blank" rel="noopener noreferrer"><img src="${imageUrl}" alt="${title}" width="600" /></a><p><small>View on <a href="${baseUrl}">HotPicsHub</a></small></p>`

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedType(type)
      setTimeout(() => setCopiedType(null), 2000)
    } catch {
      // Fallback
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:bg-muted hover:border-foreground/30"
        title="Share photo or get forum BBCode / HTML embed"
      >
        <Share2 className="size-3.5" />
        Share / Embed
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-background p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="flex items-center gap-2">
                <Code className="size-5 text-primary" />
                <h3 className="text-base font-semibold text-foreground">Share &amp; Embed Photo</h3>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Direct Link */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground block">
                Direct Page URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={photoUrl}
                  className="flex-1 rounded-lg border border-border bg-muted/30 px-3 py-1.5 font-mono text-xs text-foreground focus:outline-none"
                />
                <button
                  onClick={() => copyToClipboard(photoUrl, 'link')}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted/80 transition shrink-0"
                >
                  {copiedType === 'link' ? <Check className="size-3.5 text-green-500" /> : <Copy className="size-3.5" />}
                  {copiedType === 'link' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Forum BBCode */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-muted-foreground block">
                  Forum BBCode (ViperGirls, Bellazon, Reddit, Adult Forums)
                </label>
                <span className="text-[10px] text-muted-foreground">Includes backlink</span>
              </div>
              <div className="relative">
                <textarea
                  readOnly
                  rows={3}
                  value={bbCode}
                  className="w-full rounded-lg border border-border bg-muted/30 p-2.5 font-mono text-xs text-foreground focus:outline-none resize-none"
                />
                <button
                  onClick={() => copyToClipboard(bbCode, 'bbcode')}
                  className="absolute right-2 bottom-3 inline-flex items-center gap-1 rounded-md bg-foreground px-2.5 py-1 text-[11px] font-medium text-background hover:bg-foreground/90 transition shadow"
                >
                  {copiedType === 'bbcode' ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
                  {copiedType === 'bbcode' ? 'Copied!' : 'Copy BBCode'}
                </button>
              </div>
            </div>

            {/* HTML Embed */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground block">
                HTML Embed (Blogs &amp; Websites)
              </label>
              <div className="relative">
                <textarea
                  readOnly
                  rows={2}
                  value={htmlEmbed}
                  className="w-full rounded-lg border border-border bg-muted/30 p-2.5 font-mono text-xs text-foreground focus:outline-none resize-none"
                />
                <button
                  onClick={() => copyToClipboard(htmlEmbed, 'html')}
                  className="absolute right-2 bottom-3 inline-flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-muted/80 transition"
                >
                  {copiedType === 'html' ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
                  {copiedType === 'html' ? 'Copied!' : 'Copy HTML'}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground text-center pt-1">
              Embedding photos on forums and blogs helps index and share high-resolution galleries.
            </p>
          </div>
        </div>
      )}
    </>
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

### app/(public)/celebrity/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 12889 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { getCelebrityDetail, getGalleryImages, getCategoryList, getCelebritiesWithCounts, mapToGalleryImage } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { Star } from 'lucide-react'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'
import { CelebritySimilarNav } from '@/components/celebrity-similar-nav'

export const revalidate = 3600

export async function generateStaticParams() {
  const celebrities = await getCelebritiesWithCounts()
  return celebrities.slice(0, 30).map((c: any) => ({ slug: c.slug }))
}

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
  }
}

export default async function CelebrityProfilePage({ params }: Props) {
  const { slug } = await params
  // Parallel fetches: categories, celebrity details, and all celebrities from cache
  const [
    categories,
    celebrity,
    allCelebrities,
  ] = await Promise.all([
    getCategoryList(),
    getCelebrityDetail(slug),
    getCelebritiesWithCounts(),
  ])

  if (!celebrity) notFound()

  const { stats, text } = parseDescription(celebrity.description || '')

  // Load published images for this celebrity from cache
  const images = await getGalleryImages({ celebrityId: celebrity.id, celebritySlug: slug })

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
                  <Star className="size-3 text-amber-400" />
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
        initialCategories={categories || []}
        headerContent={celebrityHeader}
        footerContent={celebrityFooter}
      />
    </>
  )
}
```

### app/(public)/models/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 16387 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn generateStaticParams` (line 17)
  - `fn buildModelSeoOverview` (line 24)
  - `fn generateMetadata` (line 80)
  - `fn ModelPage` (line 130)


```tsx
// … lines 1–57
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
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

export const revalidate = 3600

export async function generateStaticParams() {
  const models = await getModelsWithCounts()
  return models.slice(0, 30).map((m: any) => ({ slug: m.slug }))
}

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
  if (stats['Breast size'] || stats['Breast']) {
    measurementsList.push(`with ${stats['Breast size'] || stats['Breast']} bust measurements`)
  }
  if (stats['Breast type']) {
    measurementsList.push(`featuring ${stats['Breast type'].toLowerCase()} breasts`)
  }
  if (stats['Figure Measurements'] || stats['Body Measurements'] || stats['Measurements']) {
    measurementsList.push(`featuring ${stats['Figure Measurements'] || stats['Body Measurements'] || stats['Measurements']} body proportions`)
  }
  if (stats['Nationality']) measurementsList.push(`holding ${stats['Nationality']} nationality`)
  if (stats['Ethnicity']) measurementsList.push(`of ${stats['Ethnicity']} descent`)
  if (stats['Country of birth']) measurementsList.push(`originally from ${stats['Country of birth']}`)
// … lines 79–84

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const model = await getModelDetail(slug)

  if (!model) {
// … lines 129–134

export default async function ModelPage({ params }: Props) {
  const { slug } = await params
  // Parallel fetches: categories, model details, and top models list from cache
  const [
    categories,
```

### app/api/admin/pornpics/import/route.ts

| Field | Value |
| --- | --- |
| Bytes | 15130 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn POST` (line 29)


```ts
// … lines 1–21
import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/admin-guard';
import { createAdminClient } from '@/lib/supabase/server';
import { cloudinary } from '@/lib/cloudinary';
import {
  getPornpicsGallery,
  parsePornpicsGalleryHtml,
  downloadPornpicsImage,
  PornpicsGallery,
  PornpicsGalleryImage,
} from '@/lib/services/pornpics';
import { invalidateAfterImageChange, invalidateAfterModelChange } from '@/lib/cache/invalidate';
import { destroyCloudinaryAssets } from '@/lib/cloudinary-batch';

export const dynamic = 'force-dynamic';
export const maxDuration = 60; // Allow full 60 seconds on Vercel/serverless

/**
 * POST /api/admin/pornpics/import
 *
 * Imports photos from a Pornpics gallery into HotPicsHub.
// … lines 28–33
 */
export async function POST(request: Request) {
  try {
    const user = await getAdminUser();
    if (!user) {
      const hasAdminEnv = !!process.env.ADMIN_USER_ID;
// … lines 240–245

    const attachTags = async (imageId: string) => {
      if (resolvedTagIds.length === 0) return;
      const tagRecords = resolvedTagIds.map((tagId) => ({
        image_id: imageId,
        tag_id: tagId,
// … lines 349–354
      // Helper: Process single photo as an individual image row
      const processPhoto = async (photo: PornpicsGalleryImage, idx: number) => {
        const asset = await resolvePhotoAsset(photo, idx);
        if (!asset) return null;

        const photoTitle = `${gallery.title} - Photo ${idx + 1}`;
```

### app/(public)/photo/[id]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 28672 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn generateMetadata` (line 37)
  - `fn PhotoDetailPage` (line 144)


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
// … lines 143–148

export default async function PhotoDetailPage({ params }: Props) {
  const { id } = await params
  const [image, categories] = await Promise.all([
    getImageDetail(id),
    getCategoryList(),
```

### lib/actions/profile-actions.ts

| Field | Value |
| --- | --- |
| Bytes | 25789 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn getUserProfile` (line 71)
  - `fn getUserUploads` (line 184)
  - `fn fetchImagesByIds` (line 259)
  - `fn getUserLikedImages` (line 315)
  - `fn getUserSavedImages` (line 368)
  - `fn updateUserProfile` (line 430)
  - `fn deleteUserImage` (line 522)
  - `fn updateUserImage` (line 609)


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

// … lines 183–188
 */
export async function getUserUploads(
  targetUserId?: string,
  page = 1,
  limit = 24
): Promise<{ images: UserUploadItem[]; total: number; error?: string }> {
// … lines 258–263
 */
async function fetchImagesByIds(
  supabaseAdmin: any,
  imageIds: string[],
  activityDateMap?: Map<string, string>
): Promise<UserActivityItem[]> {
// … lines 314–319
 */
export async function getUserLikedImages(
  targetUserId?: string,
  page = 1,
  limit = 48
): Promise<{ images: UserActivityItem[]; total: number; error?: string }> {
// … lines 367–372
 */
export async function getUserSavedImages(
  targetUserId?: string,
  page = 1,
  limit = 48
): Promise<{ images: UserActivityItem[]; total: number; error?: string }> {
// … lines 429–434
 */
export async function updateUserProfile(formData: FormData): Promise<{ success?: boolean; error?: string; avatar_url?: string | null }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

// … lines 521–526
 */
export async function deleteUserImage(imageId: string): Promise<{ success?: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

// … lines 608–613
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

### .agents/skills/hallmark/scripts/fixtures/tailwind-fail/style.css

| Field | Value |
| --- | --- |
| Bytes | 213 |
| Score | 0 |
| Why | context |
| Status | Full content |


```css
/* Hallmark · fixture: tailwind-fail · every utility tell, one per element */
:root {
  --color-paper: oklch(18% 0.02 270);
  --color-ink: oklch(95% 0.01 270);
  --color-glow: oklch(62% 0.25 300 / 0.6);
}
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