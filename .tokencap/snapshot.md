<!-- TokenCap v1.6 Savings: baseline 642,106 tok → actual 27,137 tok (95.8% saved) -->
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
| Generated | 2026-10-29T20:42:34.625Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 26 |
| Source bytes | 219999 |
| Estimated source tokens | 50844 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | app/(public)/creator/[slug]/page.tsx > app/api/admin/pornpics/import-channel/route.ts > components/creator-form.tsx > components/creator-management.tsx > components/sidebar.tsx |
| Primary anchors | app/(public)/creator/[slug]/page.tsx, app/api/admin/pornpics/import-channel/route.ts, components/creator-form.tsx |
| Changed files | 16 |
| TODO notes | 0 |
| File budget used | 29% |
| Source budget used | 100% |
| Token estimate | 50844 |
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
3b875f1 chore: initialize TokenCap agent configuration and project intelligence files
40763ec feat: add public gallery views, admin import routes, and components
eb0d785 feat(pornpics): add optional Cloudinary upload and CDN import mode
9d870f2 The photo preview on /admin/pornpics has been upgraded with enlarged preview cards, true landscape/portrait aspect ratios, orientation badges, and a full-resolution inspector
b912cd0 refactor: migrate image proxy to fetch with proxy dispatcher
5da8813 Links have been completely removed from the IAFD import
6f9dceb chore: refresh TokenCap project intelligence with updated risk metrics
acb0de8 chore: refresh TokenCap project intelligence and build statistics
```

Status:
```text
 D app/(public)/channel/[slug]/page.tsx
 D app/(public)/channels/[slug]/loading.tsx
 D app/(public)/channels/[slug]/page.tsx
 D app/(public)/channels/loading.tsx
 D app/(public)/channels/page.tsx
 M app/(public)/creator/[slug]/page.tsx
 M app/api/admin/pornpics/import-channel/route.ts
 M components/admin-pornpics-import-page.tsx
 D components/channel-profile-view.tsx
 D components/channels-directory-view.tsx
 M components/creator-form.tsx
 M components/creator-management.tsx
 M components/sidebar.tsx
 M lib/data/gallery-queries.ts
 M lib/data/public-gallery.ts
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
... 276 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| app/(public)/creator/[slug]/page.tsx | 12773 | 119 | changed |
| app/api/admin/pornpics/import-channel/route.ts | 12435 | 119 | changed |
| components/creator-form.tsx | 15250 | 119 | changed |
| components/creator-management.tsx | 12341 | 119 | changed |
| components/sidebar.tsx | 15219 | 119 | changed |
| lib/data/public-gallery.ts | 13826 | 119 | changed |
| lib/data/gallery-queries.ts | 50802 | 116 | changed |
| components/admin-pornpics-import-page.tsx | 63265 | 115 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| .tokencap/agent/START_HERE.md | 1242 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2181 | 70 | project-metadata |
| package.json | 1311 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/agent/architecture.md | 1067 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1638 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| scratch/test-curl-exec.ts | 1985 | 18 | test |
| scratch/test-sequence.ts | 2862 | 18 | test |
| scripts/test-alt-text.ts | 5766 | 18 | test |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| .agents/rules/context-curation.md | 1021 | 0 | context |
| .cursor/mcp.json | 220 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |
| public/45243ed2d3724744a0417a0c31bd4f04.txt | 33 | 0 | context |
| test-results/.last-run.json | 45 | 0 | context |

## Changed Files

-  D app/(public)/channel/[slug]/page.tsx
-  D app/(public)/channels/[slug]/loading.tsx
-  D app/(public)/channels/[slug]/page.tsx
-  D app/(public)/channels/loading.tsx
-  D app/(public)/channels/page.tsx
-  M app/(public)/creator/[slug]/page.tsx
-  M app/api/admin/pornpics/import-channel/route.ts
-  M components/admin-pornpics-import-page.tsx
-  D components/channel-profile-view.tsx
-  D components/channels-directory-view.tsx
-  M components/creator-form.tsx
-  M components/creator-management.tsx
-  M components/sidebar.tsx
-  M lib/data/gallery-queries.ts
-  M lib/data/public-gallery.ts
-  M tsconfig.tsbuildinfo

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–55
diff --git a/app/(public)/channel/[slug]/page.tsx b/app/(public)/channel/[slug]/page.tsx
deleted file mode 100644
index dcf7f1b..0000000
--- a/app/(public)/channel/[slug]/page.tsx
+++ /dev/null
@@ -1,8 +0,0 @@
-import { redirect } from 'next/navigation'
-
-type Props = { params: Promise<{ slug: string }> }
-
-export default async function ChannelRedirect({ params }: Props) {
-  const { slug } = await params
-  redirect(`/channels/${slug}`)
-}
diff --git a/app/(public)/channels/[slug]/loading.tsx b/app/(public)/channels/[slug]/loading.tsx
deleted file mode 100644
index fc52eae..0000000
--- a/app/(public)/channels/[slug]/loading.tsx
+++ /dev/null
@@ -1,12 +0,0 @@
-import { AppShellSkeleton, PageHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'
-
-export default function ChannelDetailLoading() {
-  return (
-    <AppShellSkeleton>
-      <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
-        <PageHeaderSkeleton />
-        <ImageGridSkeleton count={16} />
-      </main>
-    </AppShellSkeleton>
-  )
-}
diff --git a/app/(public)/channels/[slug]/page.tsx b/app/(public)/channels/[slug]/page.tsx
deleted file mode 100644
index 953140d..0000000
--- a/app/(public)/channels/[slug]/page.tsx
+++ /dev/null
@@ -1,222 +0,0 @@
-import { createClient } from '@/lib/supabase/server'
-import { notFound, redirect } from 'next/navigation'
-import { ExploreApp } from '@/components/explore-app'
-import { isUserAdmin } from '@/lib/auth-admin'
-import {
-  getCreatorDetail,
-  getGalleryImages,
-  getCategoryList,
-  getChannelsWithCounts,
-  getChannelFeaturedModels,
-  mapToGalleryImage,
-} from '@/lib/data/public-gallery'
-import { isChannelCreator } from '@/lib/data/gallery-queries'
-import type { Metadata } from 'next'
-import { JsonLd } from '@/components/seo/json-ld'
-import { parseDescription } from '@/lib/utils/parse-profile-description'
-import { ChannelProfileView } from '@/components/channel-profile-view'
// … lines 268–273
-
-export default function ChannelsLoading() {
-  return (
-    <AppShellSkeleton>
-      <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
-        <PageHeaderSkeleton />
// … lines 466–471
+++ b/components/admin-pornpics-import-page.tsx
@@ -68,6 +68,7 @@ export function AdminPornpicsImportPage({ categories, models }: Props) {
   const [loadingMore, setLoadingMore] = useState(false);
   const [selectedGallery, setSelectedGallery] = useState<any | null>(null);
   const [galleryDetailsLoading, setGalleryDetailsLoading] = useState(false);
+  const [loadingGalleryTitle, setLoadingGalleryTitle] = useState<string>('');
// … lines 513–518
 
-  const handleInspectGallery = async (galleryUrl: string) => {
+  const handleInspectGallery = async (galleryUrl: string, title?: string) => {
+    setLoadingGalleryTitle(title || '');
     setGalleryDetailsLoading(true);
     setSelectedGallery(null);
// … lines 536–541
                           <img
@@ -1211,12 +1242,11 @@ export function AdminPornpicsImportPage({ categories, models }: Props) {
                       </p>
                     </div>
                     <Link
-                      href={`/channels/${channelPreview.slug}`}
// … lines 686–691
-  useEffect(() => {
-    function handleClickOutside(e: MouseEvent) {
-      if (sortDropdownRef.current && !sortDropdownRef.current.contains(e.target as Node)) {
-        setSortOpen(false)
-      }
-    }
// … lines 1528–1533
   const [removeThumbnail, setRemoveThumbnail] = useState(false)
@@ -111,19 +107,12 @@ export function CreatorForm({ initial, onClose, onSaved }: CreatorFormProps) {
     setError('')
 
     try {
-      let finalSeoDesc = seoDescription.trim()
// … lines 1631–1636
 
@@ -233,15 +233,6 @@ export function Sidebar({
           onClick={(e) => handleItemClick(e)}
         />
 
-        <NavItem
// … lines 1682–1687
 
 export interface CreatorDetailItem {
@@ -730,7 +720,7 @@ export async function fetchCreatorsWithCounts(): Promise<CreatorListItem[]> {
 
   const { data: imageRows } = await supabase
     .from('images')
// … lines 1725–1730
-
-export async function fetchPureCreatorsWithCounts(): Promise<CreatorListItem[]> {
-  const all = await fetchCreatorsWithCounts()
-  return all.filter((c) => !isChannelCreator(c))
-}
-
// … lines 1789–1794
+++ b/lib/data/public-gallery.ts
@@ -84,16 +84,7 @@ export function getCreatorsWithCounts(): Promise<queries.CreatorListItem[]> {
   return getOrSetCache(
     cacheKeys.creatorsList(),
     CACHE_TTL.modelsList,
-    () => queries.fetchPureCreatorsWithCounts(),
// … lines 1811–1816
 
-export function getChannelFeaturedModels(creatorId: string): Promise<queries.ChannelFeaturedModel[]> {
-  return getOrSetCache(
-    `channel:featured-models:${creatorId}`,
-    CACHE_TTL.modelDetail,
-    () => queries.fetchChannelFeaturedModels(creatorId),

_Not shown (ask if needed): generateMetadata, ChannelDetailPage, ChannelsDirectoryPage, CreatorProfilePage, POST, AdminPornpicsImportPage, handleKeyDown, ChannelProfileViewProps, ChannelProfileView, ChannelsDirectoryViewProps, ChannelsDirectoryView, CreatorForm, CreatorManagement, MobileSidebarDrawer, CreatorListItem … and 8 more._
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### app/(public)/creator/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 12773 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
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

### app/api/admin/pornpics/import-channel/route.ts

| Field | Value |
| --- | --- |
| Bytes | 12435 |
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
          seo_description: `Browse latest high resolution photos from ${channel.name}`,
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
| Bytes | 12341 |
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

      <div className="flex min-h-screen w-full">
        <AdminSidebar />

        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <div className="max-w-7xl w-full mx-auto">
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
          </div>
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

### components/sidebar.tsx

| Field | Value |
| --- | --- |
| Bytes | 15219 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `interface SidebarProps` (line 9)
  - `fn NavItem` (line 25)
  - `fn Sidebar` (line 105)
  - `fn handleMouseEnter` (line 117)
  - `fn handleMouseLeave` (line 125)
  - `fn handleClickOutside` (line 138)
  - `fn handleItemClick` (line 156)
  - `fn MobileSidebarDrawer` (line 254)
  - `fn onKey` (line 277)
  - `fn HamburgerButton` (line 488)


```tsx
// … lines 1–13
'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Home, Grid3x3, User, Sparkles, Video, X, Menu, Shield, LogIn, UserPlus, Film, Trophy, MessageSquare } from 'lucide-react'

export type SidebarCategory = { id: string; name: string; slug?: string }

interface SidebarProps {
  categories?: SidebarCategory[]
  activePath?: string
  isLoggedIn?: boolean
  /** Controlled open state for mobile drawer (optional) */
// … lines 24–29
// ---------------------------------------------------------------------------
function NavItem({
  href,
  icon: Icon,
  label,
  active,
// … lines 104–109

export function Sidebar({
  categories = [],
  activePath,
  isLoggedIn,
  isCollapsed = true,
// … lines 116–129

  const handleMouseEnter = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    leaveTimerRef.current = setTimeout(() => {
      setIsHovered(false)
    }, 140)
  }
// … lines 137–142
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (asideRef.current && !asideRef.current.contains(e.target as Node)) {
        setIsHovered(false)
      }
    }
// … lines 155–160

  const handleItemClick = (e: React.MouseEvent, originalOnClick?: (e: React.MouseEvent) => void) => {
    setIsHovered(false)
    originalOnClick?.(e)
  }

// … lines 253–258
// ---------------------------------------------------------------------------
export function MobileSidebarDrawer({
  categories = [],
  activePath,
  isLoggedIn,
  isAdmin,
// … lines 276–281
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
// … lines 487–492
// ---------------------------------------------------------------------------
export function HamburgerButton({
  onClick,
  className,
}: {
  onClick: () => void
```

### lib/data/public-gallery.ts

| Field | Value |
| --- | --- |
| Bytes | 13826 |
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

### lib/data/gallery-queries.ts

| Field | Value |
| --- | --- |
| Bytes | 50802 |
| Score | 116 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn getAdminClient` (line 13)
  - `interface CategoryRef` (line 41)
  - `interface ModelRef` (line 50)
  - `interface CelebrityRef` (line 56)
  - `interface CreatorRef` (line 62)
  - `interface ImageTagJunction` (line 74)
  - `interface PublicImageRow` (line 78)
  - `interface FormattedPublicImage` (line 112)
  - `interface PaginationMeta` (line 145)
  - `interface PaginatedImages` (line 152)
  - `interface ModelPageImage` (line 158)
  - `interface PaginatedModelImages` (line 174)
  - `interface ModelListItem` (line 179)
  - `interface ModelDetailItem` (line 193)
  - `interface CelebrityListItem` (line 209)
  - `interface CelebrityDetailItem` (line 219)
  - `interface CreatorListItem` (line 231)
  - `interface CreatorDetailItem` (line 241)
  - `interface CategoryListItem` (line 253)
  - `interface CategoryWithCounts` (line 258)
  - `fn formatPublicImage` (line 353)
  - `fn sanitizeSearchInput` (line 393)
  - `fn buildSearchCandidateSeeds` (line 405)
  - `interface FetchPublishedImagesOptions` (line 416)
  - `interface CommunityUploaderMeta` (line 427)
  - `fn enrichImagesWithCommunityData` (line 439)
  - `fn fetchPublishedImages` (line 515)
  - `fn fetchPublishedImageCount` (line 561)
  - `fn fetchModelsWithCounts` (line 572)
  - `fn fetchModelBySlug` (line 609)
  - ... and 22 more definitions


```ts
// … lines 1–17
import { normalizeSearchTerm } from '@/lib/normalize'
import {
  rankSearchDocuments,
  rankSearchSuggestions,
  type SearchSuggestionCandidate,
} from '@/lib/services/search-ranking'
import type { RecommendationProfile } from '@/lib/recommendation/types'
import { createPublicClient } from '@/lib/supabase/public'
import { createClient as createSupabaseClient, type SupabaseClient } from '@supabase/supabase-js'

let adminClientInstance: SupabaseClient | null = null

function getAdminClient(): SupabaseClient | null {
  if (adminClientInstance) return adminClientInstance
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceKey) return null
// … lines 61–66

export interface CreatorRef {
  id: string
  name: string
  slug: string
}
// … lines 144–149

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
// … lines 178–183

export interface ModelListItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
// … lines 230–235

export interface CreatorListItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
// … lines 352–357
 */
export function formatPublicImage(row: PublicImageRow): FormattedPublicImage {
  const category = joinedOne(row.category)
  const model = joinedOne(row.model)
  const celebrity = joinedOne(row.celebrity)
  const creator = joinedOne(row.creator)
// … lines 426–431

export interface CommunityUploaderMeta {
  id: string
  name: string
  avatar_url: string | null
  rank_tier: number
// … lines 571–576

export async function fetchModelsWithCounts(): Promise<ModelListItem[]> {
  const supabase = createPublicClient()

  const { data: models, error } = await supabase
    .from('models')
// … lines 703–708

export async function fetchCreatorsWithCounts(): Promise<CreatorListItem[]> {
  const supabase = createPublicClient()

  const { data: creators, error } = await supabase
    .from('creators')
// … lines 820–825

export async function fetchCategoryBySlug(slug: string): Promise<CategoryRef | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('categories')
    .select('id, name, slug, seo_title, seo_description')
// … lines 927–932

export async function fetchTagBySlug(slug: string): Promise<TagWithCounts | null> {
  const supabase = createPublicClient()
  const { data: tag, error } = await supabase
    .from('tags')
    .select('id, name, slug')
// … lines 1014–1019

export async function fetchImageDetail(id: string): Promise<ImageDetailData | null> {
  const supabase = createPublicClient()
  let { data, error } = await supabase
    .from('images')
    .select(`
// … lines 1537–1542
 */
export async function fetchSearchSuggestions(rawTerm: string): Promise<string[]> {
  const term = (rawTerm ?? '').replace(/\s+/g, ' ').trim()

  // Empty or absurdly long queries get an immediate empty response
  if (!term || term.length > SEARCH_MAX_QUERY_LENGTH) return []

_Not shown (ask if needed): CategoryRef, ModelRef, CelebrityRef, ImageTagJunction, PublicImageRow, FormattedPublicImage, PaginatedImages, ModelPageImage, PaginatedModelImages, ModelDetailItem, CelebrityListItem, CelebrityDetailItem, CreatorDetailItem, CategoryListItem, CategoryWithCounts … and 24 more._
```

### components/admin-pornpics-import-page.tsx

| Field | Value |
| --- | --- |
| Bytes | 63265 |
| Score | 115 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `interface CategoryOption` (line 32)
  - `interface ModelOption` (line 38)
  - `interface Props` (line 44)
  - `fn AdminPornpicsImportPage` (line 49)
  - `fn handleKeyDown` (line 105)
  - `fn handleUrlChange` (line 122)
  - `fn togglePhotoSelection` (line 163)
  - `fn selectAllPhotos` (line 175)
  - `fn deselectAllPhotos` (line 181)
  - `fn selectFirstN` (line 185)
  - `fn selectLandscapes` (line 191)
  - `fn selectPortraits` (line 204)


```tsx
// … lines 1–53
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  DownloadCloud,
  Search,
  Layers,
  Tv,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  Image as ImageIcon,
  ChevronRight,
  Filter,
  Eye,
  Check,
  CheckSquare,
  Square,
  Maximize2,
  X,
  ZoomIn,
  LayoutGrid,
  Columns,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav';
import { Toaster, toast } from 'sonner';

interface CategoryOption {
  id: string;
  name: string;
  slug: string;
}

interface ModelOption {
  id: string;
  name: string;
  slug: string;
}

interface Props {
  categories: CategoryOption[];
  models: ModelOption[];
}

export function AdminPornpicsImportPage({ categories, models }: Props) {
  const [activeTab, setActiveTab] = useState<'url' | 'search' | 'channel'>('url');

  // --- DIRECT URL TAB STATE ---
  const [directUrl, setDirectUrl] = useState('');
// … lines 104–109
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else if ((selectedGallery || galleryDetailsLoading) && !searchImporting) {
// … lines 121–126

  const handleUrlChange = (value: string) => {
    setDirectUrl(value);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    const trimmed = value.trim();
// … lines 133–138

  const fetchDirectGallery = async (urlToFetch?: string) => {
    const target = urlToFetch || directUrl.trim();
    if (!target) return;

    setUrlPreviewLoading(true);
// … lines 162–167
  // Toggle selection for a photo in Direct URL mode
  const togglePhotoSelection = (id: string) => {
    setSelectedPhotoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
// … lines 174–195

  const selectAllPhotos = () => {
    if (!urlPreview?.images) return;
    const all = new Set<string>(urlPreview.images.map((img: any) => String(img.id)));
    setSelectedPhotoIds(all);
  };

  const deselectAllPhotos = () => {
    setSelectedPhotoIds(new Set());
  };

  const selectFirstN = (n: number) => {
    if (!urlPreview?.images) return;
    const subset = new Set<string>(urlPreview.images.slice(0, n).map((img: any) => String(img.id)));
    setSelectedPhotoIds(subset);
  };

  const selectLandscapes = () => {
    if (!urlPreview?.images) return;
    const ids = urlPreview.images
      .filter((img: any) => (img.width && img.height ? img.width > img.height : false))
      .map((img: any) => String(img.id));
// … lines 397–402

  const handleImportChannel = async () => {
    if (!channelInput.trim()) return;
    setChannelLoading(true);
    try {
      const res = await fetch('/api/admin/pornpics/import-channel', {

_Not shown (ask if needed): selectPortraits, handleImportSelectedPhotos, handleLoadMoreSearch, handleInspectGallery, handleImportSearchSelected, handlePreviewChannel._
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

> Generated by TokenCap - 2026-10-29T20:32:28.404Z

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
| Bytes | 1067 |
| Score | 35 |
| Why | high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-10-29T20:32:28.396Z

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
| **Frontend** | 102 | [HIGH] HIGH | `page.tsx` |
| **API** | 32 | [HIGH] HIGH | `route.ts` |
| **Utilities** | 28 | [LOW] LOW | `image-actions.ts` |
| **Unclassified** | 27 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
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

### scratch/test-curl-exec.ts

| Field | Value |
| --- | --- |
| Bytes | 1985 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { execFile } from 'node:child_process';
import util from 'node:util';

const execFileAsync = util.promisify(execFile);

// Test fallback for text
async function fetchTextViaCurl(url: string): Promise<string> {
  const { stdout } = await execFileAsync('curl.exe', [
    '-s',
    '-L',
    '--max-time', '15',
    '-H', 'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
    '-H', 'Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    '-H', 'Referer: https://www.pornpics.com/',
    url,
  ], { maxBuffer: 10 * 1024 * 1024 });

  return stdout;
}

// Test fallback for binary image
async function fetchBinaryViaCurl(url: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const { spawn } = require('node:child_process');
    const child = spawn('curl.exe', [
      '-s',
      '-L',
      '--max-time', '20',
      '-H', 'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
      '-H', 'Referer: https://www.pornpics.com/',
      url,
    ]);

    const chunks: Buffer[] = [];
    child.stdout.on('data', (c: Buffer) => chunks.push(c));
    child.on('close', (code: number) => {
      if (code === 0) {
        resolve(Buffer.concat(chunks));
      } else {
        reject(new Error(`curl exited with code ${code}`));
      }
    });
    child.on('error', reject);
  });
}

async function run() {
  console.log('--- 1. Testing curl text fallback ---');
  const html = await fetchTextViaCurl('https://www.pornpics.com/');
  console.log('HTML length via curl:', html.length);

  console.log('--- 2. Testing curl binary fallback ---');
  const imgUrl = 'https://cdni.pornpics.com/460/7/32/26678511/26678511_006_221e.jpg';
  const imgBuffer = await fetchBinaryViaCurl(imgUrl);
  console.log('Binary image length via curl:', imgBuffer.length, 'bytes');
}

run().catch(console.error);
```

### scratch/test-sequence.ts

| Field | Value |
| --- | --- |
| Bytes | 2862 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import https from 'node:https';
import crypto from 'node:crypto';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function downloadPhoto(url: string, retries = 3): Promise<Buffer> {
  const parsed = new URL(url);

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: 443,
        path: parsed.pathname + parsed.search,
        method: 'GET',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
          'Referer': 'https://www.pornpics.com/',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
          'Connection': 'close',
        },
        minVersion: 'TLSv1.2',
        maxVersion: 'TLSv1.3',
        ciphers: 'DEFAULT:@SECLEVEL=1',
        secureOptions: crypto.constants.SSL_OP_ALLOW_UNSAFE_LEGACY_RENEGOTIATION,
        agent: false,
        timeout: 15000,
      },
      (res) => {
        if (res.statusCode && res.statusCode >= 400) {
          reject(new Error(`HTTP ${res.statusCode}`));
          return;
        }
        const chunks: Buffer[] = [];
        res.on('data', (c) => chunks.push(Buffer.from(c)));
        res.on('end', () => resolve(Buffer.concat(chunks)));
        res.on('error', (err) => {
          if (retries > 0) {
            sleep(1000).then(() => downloadPhoto(url, retries - 1)).then(resolve).catch(reject);
          } else {
            reject(err);
          }
        });
      }
    );

    req.on('timeout', () => {
      req.destroy();
      if (retries > 0) {
        sleep(1000).then(() => downloadPhoto(url, retries - 1)).then(resolve).catch(reject);
      } else {
        reject(new Error('Timeout'));
      }
    });

    req.on('error', (err) => {
      req.destroy();
      if (retries > 0) {
        sleep(1000).then(() => downloadPhoto(url, retries - 1)).then(resolve).catch(reject);
      } else {
        reject(err);
      }
    });

    req.end();
  });
}

async function testSequence() {
  const urls = [
    'https://cdni.pornpics.com/460/7/776/24731876/24731876_014_67b3.jpg',
    'https://cdni.pornpics.com/460/7/776/24731876/24731876_001_1a2b.jpg',
    'https://cdni.pornpics.com/460/7/776/24731876/24731876_018_9c8d.jpg',
    'https://cdni.pornpics.com/460/7/776/24731876/24731876_005_3e4f.jpg',
  ];

  for (let i = 0; i < urls.length; i++) {
    console.log(`Downloading ${i + 1}/${urls.length}...`);
    try {
      const buf = await downloadPhoto(urls[i]);
      console.log(`Success ${i + 1}: ${buf.length} bytes`);
    } catch (e: any) {
      console.error(`Failed ${i + 1}:`, e.message);
    }
    // Polite pacing to prevent Angie rate limit
    await sleep(800);
  }
}

testSequence().catch(console.error);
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

### .agents/rules/context-curation.md

| Field | Value |
| --- | --- |
| Bytes | 1021 |
| Score | 0 |
| Why | context |
| Status | Full content |


```markdown
# Context Curation and Grounding Rule

## 1. Curate `.context/` Documents
Whenever you solve a tricky bug, resolve an edge case, or make an architectural decision:
- **Tricky bugs & pitfalls**: Append 2–3 concise lines directly to `.context/gotchas.md` specifying the pitfall, cause, and preventative rule.
- **Architectural decisions**: Append 2–3 concise lines to `.context/decisions/` (either in `README.md` or a dated entry) recording the context, the decision made, and the rationale.
- Keep all additions succinct, actionable, and focused on preventing regressions.

## 2. Reference Context for Implementations
- When asked to reference context (e.g., `"Check .context/api-patterns.md and implement..."` or when working on features documented in `.context/`):
  1. Inspect the referenced file in `.context/` before writing any code.
  2. Adhere strictly to the established patterns, security boundaries, and database/API conventions documented there.
  3. Ensure no architectural contradictions are introduced.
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

### test-results/.last-run.json

| Field | Value |
| --- | --- |
| Bytes | 45 |
| Score | 0 |
| Why | context |
| Status | Full content |


```json
{
  "status": "failed",
  "failedTests": []
}
```