<!-- TokenCap v1.6 Savings: baseline 999,060 tok → actual 57,658 tok (94.2% saved) -->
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
| Generated | 2026-10-31T05:20:57.431Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 45 |
| Source bytes | 219999 |
| Estimated source tokens | 53813 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | next.config.mjs > app/(public)/categories/[slug]/page.tsx > app/(public)/categories/page.tsx > app/(public)/celebrity/page.tsx > app/(public)/creator/[slug]/page.tsx |
| Primary anchors | next.config.mjs, app/(public)/categories/[slug]/page.tsx, app/(public)/categories/page.tsx |
| Changed files | 69 |
| TODO notes | 0 |
| File budget used | 50% |
| Source budget used | 100% |
| Token estimate | 53813 |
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
8952d79 feat: add pornpics API route and import service with tokencap context files
97e5f2d feat: add admin pornpics import page component
7905ca9 chore: add TokenCap configuration and admin pornpics import features
3b875f1 chore: initialize TokenCap agent configuration and project intelligence files
40763ec feat: add public gallery views, admin import routes, and components
eb0d785 feat(pornpics): add optional Cloudinary upload and CDN import mode
9d870f2 The photo preview on /admin/pornpics has been upgraded with enlarged preview cards, true landscape/portrait aspect ratios, orientation badges, and a full-resolution inspector
b912cd0 refactor: migrate image proxy to fetch with proxy dispatcher
```

Status:
```text
 M app/(public)/categories/[slug]/page.tsx
 M app/(public)/categories/page.tsx
 M app/(public)/celebrity/[slug]/page.tsx
 M app/(public)/celebrity/page.tsx
 M app/(public)/creator/[slug]/page.tsx
 M app/(public)/creator/page.tsx
 M app/(public)/leaderboard/page.tsx
 M app/(public)/models/[slug]/page.tsx
 M app/(public)/page.tsx
 M app/(public)/photo/[id]/page.tsx
 M app/(public)/pornstar/page.tsx
 M app/(public)/tags/[slug]/page.tsx
 M app/(public)/upload/page.tsx
 D app/(public)/videos/page.tsx
 M app/api/auth/login/route.ts
 M app/api/auth/logout/route.ts
 M app/api/auth/register/route.ts
 M app/api/cron/sync-pornhub-ranks/route.ts
 M app/api/pornpics/image-proxy/route.ts
 M app/auth/callback/route.ts
 M app/globals.css
 M app/layout.tsx
 M components/add-celebrity-modal.tsx
 M components/admin-categories.tsx
 M components/admin-iafd-sync-card.tsx
 M components/admin-images.tsx
 M components/admin-nav.tsx
 M components/admin-pornpics-import-page.tsx
 M components/admin-pornstar-rank-sync-card.tsx
 M components/admin-tags.tsx
 M components/admin-upload-chart.tsx
 M components/auth-form.tsx
 M components/bulk-uploader.tsx
 M components/celebrity-card.tsx
 M components/celebrity-form.tsx
 M components/celebrity-grid.tsx
 M components/celebrity-management.tsx
 M components/celebrity-selector.tsx
 M components/cloudinary-uploader.tsx
 M components/comments-panel.tsx
 M components/creator-management.tsx
 M components/explore-app.tsx
 M components/grid-size-selector.tsx
 M components/image-viewer-modal.tsx
 D components/matrix-coming-soon.tsx
 M components/model-form.tsx
 M components/model-grid.tsx
 M components/model-management.tsx
 M components/photo-owner-edit-button.tsx
 M components/seo/faq-section.tsx
 M components/seo/indexnow-admin-card.tsx
 M components/sidebar.tsx
 M components/sponsor-cta.tsx
 M components/ui/cld-image.tsx
 M components/user-edit-image-modal.tsx
 M components/user-management.tsx
 M components/user-upload-modal.tsx
 M lib/actions/auth-actions.ts
 M lib/services/pornpics.ts
 M next.config.mjs
 M proxy.ts
 M scripts/migrations/user-profiles-and-uploads.sql
 M tsconfig.tsbuildinfo
?? .agents/skills/
?? app/tokens.css
?? lib/auth-redirect.ts
?? lib/auth-security.ts
?? scripts/migrations/fix-profiles-rls.sql
?? skills-lock.json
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
.agents/skills/hallmark/references/themes/console.md
.agents/skills/hallmark/references/themes/coral.md
.agents/skills/hallmark/references/themes/darkroom.md
.agents/skills/hallmark/references/themes/dose.md
.agents/skills/hallmark/references/themes/dusk.md
.agents/skills/hallmark/references/themes/editorial.md
.agents/skills/hallmark/references/themes/formwork.md
.agents/skills/hallmark/references/themes/furrow.md
... 443 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| next.config.mjs | 2865 | 190 | changed, project-metadata |
| app/(public)/categories/[slug]/page.tsx | 9951 | 120 | changed |
| app/(public)/categories/page.tsx | 8081 | 120 | changed |
| app/(public)/celebrity/page.tsx | 4715 | 120 | changed |
| app/(public)/creator/[slug]/page.tsx | 11959 | 120 | changed |
| app/(public)/creator/page.tsx | 4389 | 120 | changed |
| app/(public)/page.tsx | 5999 | 120 | changed |
| app/(public)/pornstar/page.tsx | 5703 | 120 | changed |
| app/(public)/tags/[slug]/page.tsx | 9134 | 120 | changed |
| app/(public)/upload/page.tsx | 3801 | 120 | changed |
| app/api/auth/login/route.ts | 1733 | 120 | changed |
| app/api/auth/logout/route.ts | 540 | 120 | changed |
| app/api/auth/register/route.ts | 1845 | 120 | changed |
| app/api/cron/sync-pornhub-ranks/route.ts | 3179 | 120 | changed |
| app/api/pornpics/image-proxy/route.ts | 4003 | 120 | changed |
| app/auth/callback/route.ts | 1388 | 120 | changed |
| app/globals.css | 3729 | 120 | changed |
| app/layout.tsx | 4371 | 120 | changed |
| app/tokens.css | 2539 | 120 | changed |
| components/add-celebrity-modal.tsx | 8656 | 120 | changed |
| components/admin-iafd-sync-card.tsx | 6412 | 120 | changed |
| components/admin-nav.tsx | 5739 | 120 | changed |
| components/admin-pornstar-rank-sync-card.tsx | 6752 | 120 | changed |
| components/celebrity-card.tsx | 3615 | 120 | changed |
| components/celebrity-grid.tsx | 11095 | 120 | changed |
| components/celebrity-selector.tsx | 8083 | 120 | changed |
| components/grid-size-selector.tsx | 7285 | 120 | changed |
| components/photo-owner-edit-button.tsx | 2319 | 120 | changed |
| components/seo/faq-section.tsx | 2530 | 120 | changed |
| components/seo/indexnow-admin-card.tsx | 5601 | 120 | changed |
| components/sponsor-cta.tsx | 4786 | 120 | changed |
| components/ui/cld-image.tsx | 1238 | 120 | changed |
| lib/auth-redirect.ts | 876 | 120 | changed |
| lib/auth-security.ts | 3439 | 120 | changed |
| proxy.ts | 4062 | 120 | changed |
| scripts/migrations/fix-profiles-rls.sql | 858 | 120 | changed |
| scripts/migrations/user-profiles-and-uploads.sql | 2538 | 120 | changed |
| skills-lock.json | 518 | 120 | changed |
| app/(public)/celebrity/[slug]/page.tsx | 13071 | 119 | changed |
| app/(public)/models/[slug]/page.tsx | 16502 | 119 | changed |
| components/celebrity-management.tsx | 12587 | 119 | changed |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| tsconfig.json | 680 | 70 | project-metadata |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| .agents/skills/hallmark/agents/openai.yaml | 399 | 0 | context |

## Changed Files

-  M app/(public)/categories/[slug]/page.tsx
-  M app/(public)/categories/page.tsx
-  M app/(public)/celebrity/[slug]/page.tsx
-  M app/(public)/celebrity/page.tsx
-  M app/(public)/creator/[slug]/page.tsx
-  M app/(public)/creator/page.tsx
-  M app/(public)/leaderboard/page.tsx
-  M app/(public)/models/[slug]/page.tsx
-  M app/(public)/page.tsx
-  M app/(public)/photo/[id]/page.tsx
-  M app/(public)/pornstar/page.tsx
-  M app/(public)/tags/[slug]/page.tsx
-  M app/(public)/upload/page.tsx
-  D app/(public)/videos/page.tsx
-  M app/api/auth/login/route.ts
-  M app/api/auth/logout/route.ts
-  M app/api/auth/register/route.ts
-  M app/api/cron/sync-pornhub-ranks/route.ts
-  M app/api/pornpics/image-proxy/route.ts
-  M app/auth/callback/route.ts
-  M app/globals.css
-  M app/layout.tsx
-  M components/add-celebrity-modal.tsx
-  M components/admin-categories.tsx
-  M components/admin-iafd-sync-card.tsx
-  M components/admin-images.tsx
-  M components/admin-nav.tsx
-  M components/admin-pornpics-import-page.tsx
-  M components/admin-pornstar-rank-sync-card.tsx
-  M components/admin-tags.tsx
-  M components/admin-upload-chart.tsx
-  M components/auth-form.tsx
-  M components/bulk-uploader.tsx
-  M components/celebrity-card.tsx
-  M components/celebrity-form.tsx
-  M components/celebrity-grid.tsx
-  M components/celebrity-management.tsx
-  M components/celebrity-selector.tsx
-  M components/cloudinary-uploader.tsx
-  M components/comments-panel.tsx
-  M components/creator-management.tsx
-  M components/explore-app.tsx
-  M components/grid-size-selector.tsx
-  M components/image-viewer-modal.tsx
-  D components/matrix-coming-soon.tsx
-  M components/model-form.tsx
-  M components/model-grid.tsx
-  M components/model-management.tsx
-  M components/photo-owner-edit-button.tsx
-  M components/seo/faq-section.tsx
-  M components/seo/indexnow-admin-card.tsx
-  M components/sidebar.tsx
-  M components/sponsor-cta.tsx
-  M components/ui/cld-image.tsx
-  M components/user-edit-image-modal.tsx
-  M components/user-management.tsx
-  M components/user-upload-modal.tsx
-  M lib/actions/auth-actions.ts
-  M lib/services/pornpics.ts
-  M next.config.mjs
-  M proxy.ts
-  M scripts/migrations/user-profiles-and-uploads.sql
-  M tsconfig.tsbuildinfo
- ?? .agents/skills/
- ?? app/tokens.css
- ?? lib/auth-redirect.ts
- ?? lib/auth-security.ts
- ?? scripts/migrations/fix-profiles-rls.sql
- ?? skills-lock.json

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–55
diff --git a/app/(public)/categories/[slug]/page.tsx b/app/(public)/categories/[slug]/page.tsx
index bcc51df..825754a 100644
--- a/app/(public)/categories/[slug]/page.tsx
+++ b/app/(public)/categories/[slug]/page.tsx
@@ -1,8 +1,6 @@
 import Link from 'next/link'
-import { createClient } from '@/lib/supabase/server'
 import { notFound } from 'next/navigation'
 import { ExploreApp } from '@/components/explore-app'
-import { isUserAdmin } from '@/lib/auth-admin'
 import { JsonLd } from '@/components/seo/json-ld'
 import { Breadcrumbs } from '@/components/seo/breadcrumbs'
 import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
@@ -12,11 +10,17 @@ import {
   getCategoryList,
   getGalleryImages,
   mapToGalleryImage,
+  getCategoriesWithCounts,
 } from '@/lib/data/public-gallery'
 import type { Metadata } from 'next'
 
 export const revalidate = 3600
 
+export async function generateStaticParams() {
+  const categories = await getCategoriesWithCounts()
+  return categories.slice(0, 30).map((c: any) => ({ slug: c.slug }))
+}
+
 type Props = { params: Promise<{ slug: string }> }
 
 export async function generateMetadata({ params }: Props): Promise<Metadata> {
@@ -69,41 +73,20 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
 
 export default async function CategoryPage({ params }: Props) {
   const { slug } = await params
-  const supabase = await createClient()
-
-  // Parallel: user auth + category detail + sidebar categories
+  // Parallel: category detail + sidebar categories
   const [
-    { data: userResp },
     category,
     allCategoriesData,
   ] = await Promise.all([
-    supabase.auth.getUser(),
     getCategoryBySlug(slug),
     getCategoryList(),
   ])
 
   if (!category) notFound()
 
-  const user = userResp?.user
-  const isAdmin = isUserAdmin(user)
-
   // Fetch published images for this category from cache
// … lines 302–307
     getCreatorsWithCounts(),
@@ -106,27 +100,11 @@ export default async function CreatorProfilePage({ params }: Props) {
 
   if (!creator) notFound()
 
-  const user = userResp?.user
// … lines 648–653
   ChevronRight,
@@ -152,15 +150,10 @@ export async function generateMetadata({ params }: Props): Promise<Metadata> {
 
 export default async function PhotoDetailPage({ params }: Props) {
   const { id } = await params
-  const supabase = await createClient()
// … lines 998–1003
 
-export async function POST() {
+export async function POST(request: Request) {
+  if (!verifySameOrigin(request)) {
+    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
+  }
// … lines 1436–1441
 
 interface ModelUpdate {
@@ -54,17 +54,17 @@ export function IafdSyncCard() {
       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
/* ↑ block repeated 3× (3 lines folded to 1) */
-            <Sparkles className="size-5" />
// … lines 2177–2182
 import { Toaster, toast } from 'sonner'
@@ -196,8 +196,8 @@ export function AdminTags({
         <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
           <div className="max-w-7xl w-full mx-auto">
           <div className="mb-8">
-            <h1 className="text-3xl font-semibold tracking-tight">Search Tags & Categories</h1>
// … lines 2396–2401
 
@@ -542,6 +576,75 @@ function AuthFormContent({ register = false }: AuthFormProps) {
                 Remembered your password? Back to log in
               </button>
             </form>
+          ) : mode === 'update_password' ? (
// … lines 2820–2825
   compactHeader = false,
@@ -224,6 +221,8 @@ export function ExploreApp({
   // ------------------------------------------------------------------
   // State
   // ------------------------------------------------------------------
+  const [isLoggedIn, setIsLoggedIn] = useState(initialIsLoggedIn)
// … lines 3291–3296
 import { toast } from 'sonner'
@@ -243,7 +243,7 @@ export function ModelForm({ initial, onClose, onSaved }: ModelFormProps) {
                 {fetchingIafd ? (
                   <Loader2 className="size-3 animate-spin" />
                 ) : (
-                  <Sparkles className="size-3 text-purple-400" />
// … lines 3558–3563
           isCollapsed={effectiveCollapsed}
@@ -344,16 +333,6 @@ export function MobileSidebarDrawer({
             onClick={onClose}
           />
 
-          <NavItem
// … lines 3883–3888
   const callbackUrl = `${origin}/auth/callback?next=${encodeURIComponent(safeRedirect)}`
@@ -289,6 +359,9 @@ export async function logout() {
 export async function resetPassword(
   formDataOrObj: FormData | { email: string; redirectTo?: string }
 ): Promise<AuthActionResult> {
+  const headerList = await headers().catch(() => null)
// … lines 4102–4107
   )
@@ -84,8 +86,15 @@ export async function proxy(request: NextRequest) {
     }
   }
 
-  // Protect /admin routes

_Not shown (ask if needed): CategoryPage, CategoriesPage, generateStaticParams, generateMetadata, CelebrityProfilePage, CelebrityDirectoryPage, CreatorProfilePage, CreatorDirectoryPage, LeaderboardPage, buildModelSeoOverview, ModelPage, Page, PhotoDetailPage, PornstarDirectoryPage, TagDetailPage … and 73 more._
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### next.config.mjs

| Field | Value |
| --- | --- |
| Bytes | 2865 |
| Score | 190 |
| Why | changed, project-metadata |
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

### app/(public)/categories/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 9951 |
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
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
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
| Bytes | 8081 |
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
  twitter: {
    card: 'summary_large_image',
    title: 'Top Porn Categories & Nude Image Galleries | HotPicsHub',
    description: 'Explore all adult image categories on HotPicsHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
    images: ['/og-image.png'],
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
| Bytes | 4715 |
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
| Bytes | 11959 |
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
| Bytes | 4389 |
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
  twitter: {
    card: 'summary_large_image',
    title: 'Content Creators - Hot & sexy Photos | HotPicsHub',
    description: 'Browse full profiles, high-resolution sexy photos, leaked sex pics, and verified galleries of popular content creators in full HD on HotPicsHub.',
    images: ['/og-image.png'],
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
| Bytes | 5999 |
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
| Bytes | 5703 |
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
| Bytes | 9134 |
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
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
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

### app/(public)/upload/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 3801 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { ExploreApp } from '@/components/explore-app'
import { UserUploadForm } from '@/components/user-upload-modal'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { Upload, LogIn, UserPlus, ShieldCheck } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import type { Metadata } from 'next'



export const metadata: Metadata = {
  title: 'Upload Free Adult Photos & Celebrity Pictures',
  description: 'Share high-resolution adult photos, pornstar pictures, and celebrity galleries on HotPicsHub. Fast and free upload.',
  robots: { index: false, follow: true },
}

export default async function UploadPage() {
  const supabase = await createClient()

  const [{ data: userResp }, categories, { data: tags }] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    supabase.from('tags').select('id, name, slug').order('name'),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  return (
    <ExploreApp
      initialCategories={categories}
      isLoggedIn={!!user}
      isAdmin={isAdmin}
    >
      <div className="mx-auto w-full max-w-4xl p-4 md:p-8 flex flex-col gap-6">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Upload' },
          ]}
        />

        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <Upload className="size-3.5" />
            <span>Community Uploads</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Upload HD Adult Photos
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Share your favorite adult model photos and sexy celebrity pictures with the HotPicsHub community.
          </p>
        </div>

        {user ? (
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
            <UserUploadForm categories={categories} initialTags={tags || []} isStandalone />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 sm:p-12 text-center shadow-sm">
            <div className="size-16 rounded-2xl bg-primary/10 text-primary grid place-items-center mb-4 border border-primary/20">
              <Upload className="size-8" />
            </div>
            <h2 className="text-xl font-bold tracking-tight mb-2">
              Sign In to Upload
            </h2>
            <p className="text-xs text-muted-foreground max-w-md mb-6 leading-relaxed">
              Create a free account or log in to upload photos, track your views and favorites, and manage your image portfolio.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-xs">
              <Link
                href="/login?redirectTo=/upload"
                className={buttonVariants({ variant: 'default', className: 'flex-1 h-10 rounded-xl font-semibold' })}
              >
                <LogIn className="size-4 mr-1.5" /> Log In
              </Link>
              <Link
                href="/register?redirectTo=/upload"
                className={buttonVariants({ variant: 'outline', className: 'flex-1 h-10 rounded-xl font-semibold' })}
              >
                <UserPlus className="size-4 mr-1.5" /> Register
              </Link>
            </div>

          </div>
        )}
      </div>
    </ExploreApp>
  )
}
```

### app/api/auth/login/route.ts

| Field | Value |
| --- | --- |
| Bytes | 1733 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { createClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/cache'
import { getClientIp, verifySameOrigin } from '@/lib/auth-security'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const ip = getClientIp(request.headers)
  const rateCheck = await checkRateLimit(`auth:login:ip:${ip}`, {
    limit: 10,
    windowSeconds: 60,
  })

  if (!rateCheck.success) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please try again in a minute.' },
      { status: 429 }
    )
  }

  const { email: rawEmail, password } = await request.json().catch(() => ({}))
  const email = (rawEmail || '').trim().toLowerCase()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  const accountCheck = await checkRateLimit(`auth:login:acc:${email}`, {
    limit: 10,
    windowSeconds: 60,
  })
  if (!accountCheck.success) {
    return NextResponse.json(
      { error: 'Too many login attempts for this account. Please wait a minute.' },
      { status: 429 }
    )
  }

  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 401 })
  }

  // Session cookies are set in headers by Supabase SSR. Do not expose raw JWT in JSON body.
  return NextResponse.json({
    user: {
      id: data.user?.id,
      email: data.user?.email,
      displayName: data.user?.user_metadata?.display_name,
    },
  })
}
```

### app/api/auth/logout/route.ts

| Field | Value |
| --- | --- |
| Bytes | 540 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { createClient } from '@/lib/supabase/server'
import { verifySameOrigin } from '@/lib/auth-security'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signOut()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
```

### app/api/auth/register/route.ts

| Field | Value |
| --- | --- |
| Bytes | 1845 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { createClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/cache'
import { getClientIp, verifySameOrigin } from '@/lib/auth-security'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const ip = getClientIp(request.headers)
  const rateCheck = await checkRateLimit(`auth:register:ip:${ip}`, {
    limit: 5,
    windowSeconds: 60,
  })

  if (!rateCheck.success) {
    return NextResponse.json(
      { error: 'Too many registration attempts. Please try again in a minute.' },
      { status: 429 }
    )
  }

  const supabase = await createClient()
  const { email: rawEmail, password, display_name } = await request.json().catch(() => ({}))
  const email = (rawEmail || '').trim().toLowerCase()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  if (password.length < 8) {
    return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: display_name ? display_name.trim() : '',
      },
    },
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 })
  }

  return NextResponse.json({ 
    user: {
      id: data.user?.id,
      email: data.user?.email,
      displayName: data.user?.user_metadata?.display_name,
    },
    needsEmailConfirmation: !data.session,
  })
}
```

### app/api/cron/sync-pornhub-ranks/route.ts

| Field | Value |
| --- | --- |
| Bytes | 3179 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { NextResponse } from 'next/server'
import { syncPornhubRankings } from '@/lib/services/pornhub-rank-sync'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import crypto from 'node:crypto'

export const maxDuration = 60 // Allow up to 60s for Vercel serverless execution
export const dynamic = 'force-dynamic'

function safeCompare(a: string, b: string): boolean {
  if (!a || !b) return false
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

/**
 * Verify if request is authorized to trigger the weekly Pornhub sync.
 * Authorized by:
 * 1. Authorization: Bearer <CRON_SECRET> (Vercel Cron standard)
 * 2. URL query param: ?secret=[REDACTED:SECRET] (with timing-safe comparison)
 * 3. Authenticated Supabase Admin user session
 * 4. Local development environment (if no CRON_SECRET configured yet)
 */
async function isAuthorized(request: Request): Promise<boolean> {
  const cronSecret = process.env.CRON_SECRET

  // 1. Check Bearer token
  const authHeader = request.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    const token=[REDACTED:TOKEN]
    if (cronSecret && safeCompare(token, cronSecret)) return true
  }

  // 2. Check query parameter
  const { searchParams } = new URL(request.url)
  const querySecret = searchParams.get('secret')
  if (cronSecret && querySecret && safeCompare(querySecret, cronSecret)) {
    return true
  }

  // 3. Allow in local development if no CRON_SECRET is set
  if (process.env.NODE_ENV === 'development' && !cronSecret) {
    return true
  }

  // 4. Check admin session
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return isUserAdmin(user)
  } catch {
    return false
  }
}

export async function GET(request: Request) {
  const authorized = await isAuthorized(request)
  if (!authorized) {
    return NextResponse.json(
      { error: 'Unauthorized. Provide valid Bearer token or ?secret= query param.' },
      { status: 401 }
    )
  }

  const { searchParams } = new URL(request.url)
  const forceBenchmark = searchParams.get('benchmark') === 'true'

  try {
    const result = await syncPornhubRankings({
      forceBenchmark,
      timeoutMs: 12000,
    })

    return NextResponse.json({
      success: true,
      message: 'Pornhub performer rankings synchronized successfully.',
      source: result.source,
      modelsUpdated: result.matchedCount,
      totalModels: result.totalDbModels,
      timestamp: result.timestamp,
      performers: result.updatedModels.map((m) => ({
        name: m.name,
        rank: m.rank,
        views: m.views,
        slug: m.slug,
      })),
    })
  } catch (error: any) {
    console.error('[/api/cron/sync-pornhub-ranks] Error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error during sync',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  return GET(request)
}
```

### app/api/pornpics/image-proxy/route.ts

| Field | Value |
| --- | --- |
| Bytes | 4003 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { NextResponse } from 'next/server';
import { ProxyAgent } from 'undici';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

function getProxyDispatcher(): ProxyAgent | undefined {
  const proxyUrl =
    process.env.PORNPICS_PROXY ||
    process.env.SCRAPER_PROXY ||
    process.env.HTTPS_PROXY ||
    process.env.HTTP_PROXY ||
    process.env.ALL_PROXY ||
    null;

  if (proxyUrl) {
    try {
      return new ProxyAgent(proxyUrl);
    } catch {
      // ignore
    }
  }
  return undefined;
}

/**
 * GET /api/pornpics/image-proxy?url=<encoded_cdn_url>
 *
 * Streams image binaries from Pornpics CDN (cdni.pornpics.com)
 * with Referer and User-Agent headers to avoid hotlink blocks and CORS issues.
 *
 * Security: Only proxies requests to *.pornpics.com domains.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');

  if (!imageUrl) {
    return NextResponse.json({ error: 'Missing "url" parameter' }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(imageUrl);
  } catch {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  // Security check: Strictly allow *.pornpics.com or pornpics.com via HTTPS only
  const hostname = parsed.hostname.toLowerCase();
  const isAllowedHost = hostname === 'pornpics.com' || hostname.endsWith('.pornpics.com');
  if (!isAllowedHost || parsed.protocol !== 'https:') {
    return NextResponse.json({ error: 'Forbidden host: must target https://*.pornpics.com' }, { status: 403 });
  }

  const dispatcher = getProxyDispatcher();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const fetchOptions: any = {
      method: 'GET',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
        'Referer': 'https://www.pornpics.com/',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      },
      redirect: 'manual',
      signal: controller.signal,
    };

    if (dispatcher) {
      fetchOptions.dispatcher = dispatcher;
    }

    let res = await fetch(imageUrl, fetchOptions);

    // If redirected, strictly ensure the new target remains within *.pornpics.com over HTTPS
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location');
      if (!location) {
        clearTimeout(timeoutId);
        return NextResponse.json({ error: 'Invalid upstream redirect' }, { status: 502 });
      }

      const redirectedUrl = new URL(location, imageUrl);
      const redHostname = redirectedUrl.hostname.toLowerCase();
      const isRedAllowed = redHostname === 'pornpics.com' || redHostname.endsWith('.pornpics.com');
      if (!isRedAllowed || redirectedUrl.protocol !== 'https:') {
        clearTimeout(timeoutId);
        return NextResponse.json({ error: 'Redirected to forbidden host' }, { status: 403 });
      }

      res = await fetch(redirectedUrl.toString(), fetchOptions);
    }
    clearTimeout(timeoutId);

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream CDN returned status ${res.status}` },
        { status: res.status }
      );
    }

    const contentType = res.headers.get('content-type') || 'image/jpeg';
    const contentLength = res.headers.get('content-length');

    const headers: Record<string, string> = {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      'Access-Control-Allow-Origin': '*',
    };
    if (contentLength) {
      headers['Content-Length'] = contentLength;
    }

    return new Response(res.body, {
      status: 200,
      headers,
    });
  } catch (err: any) {
    clearTimeout(timeoutId);
    return NextResponse.json({ error: err.message || 'Image proxy failed' }, { status: 502 });
  }
}
```

### app/auth/callback/route.ts

| Field | Value |
| --- | --- |
| Bytes | 1388 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { createClient } from '@/lib/supabase/server'
import { NextResponse, type NextRequest } from 'next/server'
import { sanitizeRedirectUrl } from '@/lib/auth-redirect'

/**
 * Supabase Auth Callback Route
 *
 * Exchanges the auth code from email confirmation links, magic links,
 * and password reset emails for a valid session and cookies.
 */
export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const rawNext = requestUrl.searchParams.get('next') ?? '/'

  // Prevent open redirect vulnerabilities: next must be a validated relative path
  const next = sanitizeRedirectUrl(rawNext)

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      // Successfully authenticated — redirect to the intended destination
      const destination = new URL(next, requestUrl.origin)
      destination.searchParams.set('verified', 'true')
      return NextResponse.redirect(destination)
    }
  }

  // If code exchange failed or the code has expired/been used already
  const loginUrl = new URL('/login', requestUrl.origin)
  loginUrl.searchParams.set(
    'error',
    'The confirmation link was invalid or has expired. Please sign in or request a new link.'
  )
  return NextResponse.redirect(loginUrl)
}
```

### app/globals.css

| Field | Value |
| --- | --- |
| Bytes | 3729 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```css
/* Hallmark · built: the project · redesign: polish */
@import 'tailwindcss';
@import 'tw-animate-css';
@import 'shadcn/tailwind.css';
@import './tokens.css';

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --color-foreground: var(--foreground);
  --color-background: var(--background);
  --color-canvas: var(--canvas);
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
    scrollbar-color: var(--border) transparent;
  }
  ::selection {
    background-color: var(--primary);
    color: var(--primary-foreground);
  }
  html,
  body {
    overflow-x: clip;
  }
  html {
    -webkit-text-size-adjust: 100%;
    -webkit-tap-highlight-color: transparent;
  }
  @media (prefers-reduced-motion: no-preference) and (pointer: fine) {
    html {
      scroll-behavior: smooth;
    }
  }
  body {
    @apply bg-background text-foreground;
    touch-action: pan-y;
  }
}

/* Button transitions: target paint & transform properties to avoid layout thrashing on mobile touch */
button,
[role="button"] {
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

button:hover,
[role="button"]:hover {
  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

/* Defer rendering calculations for off-screen gallery items to make mobile scrolling silky smooth */
.gallery-card-deferred {
  content-visibility: auto;
  contain-intrinsic-size: auto 340px;
}

/* Defer rendering calculations for off-screen performer cards */
.model-card-deferred,
.celebrity-card-deferred,
.creator-card-deferred {
  content-visibility: auto;
  contain-intrinsic-size: auto 260px;
}

/* Defer rendering calculations for off-screen category cards */
.category-card-deferred {
  content-visibility: auto;
  contain-intrinsic-size: auto 180px;
}

/* Defer rendering calculations for off-screen photo detail related cards */
.photo-card-deferred {
  content-visibility: auto;
  contain-intrinsic-size: auto 220px;
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
```

### app/layout.tsx

| Field | Value |
| --- | --- |
| Bytes | 4371 |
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

### app/tokens.css

| Field | Value |
| --- | --- |
| Bytes | 2539 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```css
/* Hallmark · tokens · HotPicsHub */
:root {
  color-scheme: light;
  --background: oklch(1 0 0);
  --canvas: #F7F7F8;
  --foreground: #111111;
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: #E8E8EB;
  --input: #E8E8EB;
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --radius: 0.875rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark,
:root:not(.light) {
  color-scheme: dark;
  --background: oklch(0.145 0.008 260);
  --canvas: var(--background);
  --foreground: oklch(0.985 0.004 260);
  --card: oklch(0.205 0.008 260);
  --card-foreground: oklch(0.985 0.004 260);
  --popover: oklch(0.205 0.008 260);
  --popover-foreground: oklch(0.985 0.004 260);
  --primary: oklch(0.922 0.006 260);
  --primary-foreground: oklch(0.205 0.008 260);
  --secondary: oklch(0.269 0.008 260);
  --secondary-foreground: oklch(0.985 0.004 260);
  --muted: oklch(0.269 0.008 260);
  --muted-foreground: oklch(0.708 0.008 260);
  --accent: oklch(0.269 0.008 260);
  --accent-foreground: oklch(0.985 0.004 260);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0.008 260);
  --chart-1: oklch(0.87 0.008 260);
  --chart-2: oklch(0.556 0.008 260);
  --chart-3: oklch(0.439 0.008 260);
  --chart-4: oklch(0.371 0.008 260);
  --chart-5: oklch(0.269 0.008 260);
  --sidebar: oklch(0.205 0.008 260);
  --sidebar-foreground: oklch(0.985 0.004 260);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0.004 260);
  --sidebar-accent: oklch(0.269 0.008 260);
  --sidebar-accent-foreground: oklch(0.985 0.004 260);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0.008 260);
}
```

### components/add-celebrity-modal.tsx

| Field | Value |
| --- | --- |
| Bytes | 8656 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, Loader2, Star } from 'lucide-react'
import { DEFAULT_ABOUT_TEMPLATE } from '@/lib/constants/admin-templates'
import type { CelebrityOption } from '@/components/celebrity-selector'

interface AddCelebrityModalProps {
  onClose: () => void
  onCreated: (celebrity: CelebrityOption) => void
}

export function AddCelebrityModal({ onClose, onCreated }: AddCelebrityModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState(DEFAULT_ABOUT_TEMPLATE)
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)

  // Focus name on open
  useEffect(() => {
    setTimeout(() => nameRef.current?.focus(), 50)
  }, [])

  // Lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  // Escape key closes
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !saving) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [saving, onClose])

  // Preview URL lifecycle
  useEffect(() => {
    if (!thumbnailFile) { setThumbnailPreview(null); return }
    const url = URL.createObjectURL(thumbnailFile)
    setThumbnailPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [thumbnailFile])

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Only image files are allowed.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File too large. Max 10MB.')
      return
    }
    setError('')
    setThumbnailFile(file)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) { setError('Celebrity name is required.'); return }

    setSaving(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('name', trimmedName)
      formData.append('description', description.trim())
      if (thumbnailFile) formData.append('thumbnail', thumbnailFile)

      const res = await fetch('/api/admin/celebrities', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Failed to create celebrity.')
        setSaving(false)
        return
      }

      onCreated({
        id: data.celebrity.id,
        name: data.celebrity.name,
        slug: data.celebrity.slug,
        thumbnail_url: data.celebrity.thumbnail_url,
      })
    } catch {
      setError('Network error. Please try again.')
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-celebrity-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => !saving && onClose()}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="add-celebrity-title" className="text-lg font-semibold">Add New Celebrity</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">Create a new celebrity profile for the gallery.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
          >
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <label className="flex flex-col gap-2 text-sm">
            <span>Celebrity Name</span>
            <input
              ref={nameRef}
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter celebrity name (e.g. Sydney Sweeney)"
              required
              className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </label>

          {/* Thumbnail */}
          <div className="flex flex-col gap-2 text-sm">
            <span>
              Thumbnail{' '}
              <span className="text-muted-foreground font-normal">(Optional)</span>
            </span>
            <label className="group flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-border bg-muted/30 p-4 transition hover:border-foreground/30 hover:bg-muted/60">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
              {thumbnailPreview ? (
                <img
                  src={thumbnailPreview}
                  alt="Thumbnail preview"
                  className="size-16 rounded-lg object-cover shrink-0"
                />
              ) : (
                <span className="grid size-16 place-items-center rounded-lg bg-background shrink-0">
                  <Star className="size-7 text-muted-foreground" />
                </span>
              )}
              <div>
                <p className="text-sm font-medium">
                  {thumbnailFile ? thumbnailFile.name : 'Upload thumbnail'}
                </p>
                <p className="text-xs text-muted-foreground">PNG, JPG, WEBP up to 10MB</p>
              </div>
            </label>
          </div>

          {/* Description */}
          <label className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span>
                Biography / Information / About{' '}
                <span className="text-muted-foreground font-normal">(Optional)</span>
              </span>
              <button
                type="button"
                onClick={() => setDescription(DEFAULT_ABOUT_TEMPLATE)}
                className="text-[11px] text-amber-400 hover:text-amber-300 font-medium transition"
              >
                Insert Template
              </button>
            </div>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder={`Height: \nWeight: \nFigure Measurements:     (breast-waist-hips)\n\nShort bio, known for, etc.`}
              rows={5}
              className="rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-y min-h-[120px] font-mono text-xs sm:text-sm"
            />
          </label>

          {/* Error */}
          {error && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive">
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="mt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="h-10 rounded-xl border border-input px-4 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition hover:bg-primary/80 disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Create Celebrity'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
```

### components/admin-iafd-sync-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 6412 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState } from 'react'
import { CheckCircle2, AlertCircle, Loader2, RefreshCw, Terminal, Database } from 'lucide-react'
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
            <Database className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground text-balance">IAFD Metadata Engine</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/10 px-2 py-0.5 text-xs font-medium text-purple-400 border border-purple-500/20">
                <Database className="size-3" /> www.iafd.com
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Synchronize performer aliases, birthdays, measurements, tattoos, and nationality from the Internet Adult Film Database.
            </p>
          </div>
        </div>

        <Button
          onClick={handleSyncAll}
          disabled={loading}
          className="shrink-0 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none shadow-sm transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin motion-reduce:animate-none" /> Syncing with IAFD…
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
| Bytes | 5739 |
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
  Star,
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
  { href: '/admin/celebrities', label: 'Celebrities', icon: Star },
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
    <aside className="hidden md:flex sticky top-0 h-screen w-64 shrink-0 flex-col border-r border-border/80 bg-background/95 md:bg-sidebar/95 backdrop-blur-md p-5 z-30 overflow-y-auto scrollbar-none select-none">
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
          <span className="text-sm font-medium text-white/90">Studio</span>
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
              className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 transition-colors duration-150 ${
                isActive
                  ? 'bg-white/15 text-white font-semibold shadow-sm'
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

### components/admin-pornstar-rank-sync-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 6752 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState } from 'react'
import { Trophy, CheckCircle2, AlertCircle, Loader2, RefreshCw, Clock, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PerformerUpdate {
  name: string
  rank: number
  views?: number
  slug: string
}

interface SyncResult {
  success: boolean
  message: string
  source?: 'live-scrape' | 'benchmark-snapshot'
  modelsUpdated?: number
  totalModels?: number
  timestamp?: string
  performers?: PerformerUpdate[]
  error?: string
}

export function PornstarRankSyncCard() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SyncResult | null>(null)

  const handleSync = async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/models/sync-ranks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      const data = await res.json()
      setResult(data)
    } catch (err: any) {
      setResult({
        success: false,
        message: err?.message || 'Failed to communicate with sync endpoint',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Trophy className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground text-balance">Pornhub Leaderboard Sync</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-500 border border-amber-500/20">
                <RefreshCw className="size-3" /> Auto Sync
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Weekly automated scraping of top-100 star rankings, trending velocity, and aggregate view counts.
            </p>
          </div>
        </div>

        <Button
          onClick={handleSync}
          disabled={loading}
          className="shrink-0 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none shadow-sm transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin motion-reduce:animate-none" /> Syncing with Pornhub…
            </>
          ) : (
            <>
              <RefreshCw className="size-4" /> Sync Rankings Now
            </>
          )}
        </Button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs border-t border-border/60 pt-4">
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Clock className="size-3.5 text-muted-foreground/70" /> Automation Schedule
          </span>
          <span className="font-medium text-foreground/80">Every Sunday 03:00 UTC</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Globe className="size-3.5 text-muted-foreground/70" /> Leaderboard Engine
          </span>
          <span className="text-muted-foreground text-xs">
            Live Scraping + Top-100 Snapshot
          </span>
        </div>
      </div>

      {result && (
        <div
          className={`mt-4 rounded-xl border p-4 text-xs transition ${
            result.success
              ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300'
              : 'border-red-500/30 bg-red-500/5 text-red-300'
          }`}
        >
          <div className="flex items-start gap-2">
            {result.success ? (
              <CheckCircle2 className="size-4 shrink-0 text-emerald-400 mt-0.5" />
            ) : (
              <AlertCircle className="size-4 shrink-0 text-red-400 mt-0.5" />
            )}
            <div className="space-y-1.5 flex-1 min-w-0">
              <p className="font-medium text-foreground">{result.message}</p>
              {result.success && (
                <div className="flex flex-wrap items-center gap-2 text-muted-foreground text-[11px]">
                  <span>
                    Source:{' '}
                    <strong className="text-foreground">
                      {result.source === 'live-scrape' ? 'Live Pornhub Scrape' : 'Verified Benchmark Snapshot'}
                    </strong>
                  </span>
                  <span>•</span>
                  <span>
                    Updated:{' '}
                    <strong className="text-foreground">
                      {result.modelsUpdated ?? 0} of {result.totalModels ?? 0}
                    </strong>{' '}
                    database pornstars
                  </span>
                  {result.timestamp && (
                    <>
                      <span>•</span>
                      <span>{new Date(result.timestamp).toLocaleTimeString()}</span>
                    </>
                  )}
                </div>
              )}

              {result.performers && result.performers.length > 0 && (
                <div className="pt-2">
                  <p className="text-[11px] font-medium text-muted-foreground mb-1.5">
                    Updated Pornstars Preview:
                  </p>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                    {result.performers.map((p, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background/80 px-2 py-0.5 text-[11px] text-foreground font-medium"
                      >
                        <span className="text-amber-500 font-bold">#{p.rank}</span>
                        <span>{p.name}</span>
                        {p.views && (
                          <span className="text-muted-foreground text-[10px] font-mono">
                            ({(p.views / 1e6).toFixed(0)}M)
                          </span>
                        )}
                      </span>
                    ))}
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

### components/celebrity-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 3615 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import Link from 'next/link'
import { Star, User } from 'lucide-react'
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
          <Star className="size-3 text-amber-400" />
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
| Bytes | 11095 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { CelebrityCard, type CelebrityCardData } from '@/components/celebrity-card'
import { Star, Search, X, ArrowDownAZ, Image as ImageIcon, RotateCcw } from 'lucide-react'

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
            <Star className="size-6" />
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

### components/celebrity-selector.tsx

| Field | Value |
| --- | --- |
| Bytes | 8083 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, ChevronDown, Plus, Star, Loader2 } from 'lucide-react'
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
                  <Star className="size-3.5 text-muted-foreground" />
                </span>
              )}
              <span className="flex-1 text-left font-medium truncate">{value.name}</span>
            </>
          ) : (
            <>
              <Star className="size-4 shrink-0 text-muted-foreground" />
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
                        <Star className="size-4 text-muted-foreground" />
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

### components/grid-size-selector.tsx

| Field | Value |
| --- | --- |
| Bytes | 7285 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Square, Grid2X2, Grid3X3, Check, ChevronDown } from 'lucide-react'
import { type GalleryGridSize, GRID_CONFIGS } from '@/lib/hooks/use-column-count'

export interface GridSizeSelectorProps {
  value: GalleryGridSize
  onChange: (size: GalleryGridSize) => void
  className?: string
  showLabel?: boolean
}

interface GridOption {
  key: GalleryGridSize
  label: string
  description: string
  columnsSummary: string
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  iconBg: string
}

const GRID_OPTIONS: GridOption[] = [
  {
    key: 'large',
    label: 'Large',
    description: 'Fewer & larger photos with maximum detail',
    columnsSummary: '1–3 cols',
    icon: Square,
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-400/10',
  },
  {
    key: 'normal',
    label: 'Normal',
    description: 'Balanced layout for standard browsing',
    columnsSummary: '2–4 cols',
    icon: Grid2X2,
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-400/10',
  },
  {
    key: 'compact',
    label: 'Compact',
    description: 'High-density grid to scan more at once',
    columnsSummary: '3–6 cols',
    icon: Grid3X3,
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-400/10',
  },
]

const NEXT_SIZE_MAP: Record<GalleryGridSize, GalleryGridSize> = {
  normal: 'large',
  large: 'compact',
  compact: 'normal',
}

export function GridSizeSelector({
  value,
  onChange,
  className = '',
  showLabel = true,
}: GridSizeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const activeOption = GRID_OPTIONS.find((opt) => opt.key === value) || GRID_OPTIONS[1]
  const ActiveIcon = activeOption.icon

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  // Quick keyboard shortcut: pressing 'g' cycles grid density when not in an input
  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if (e.key === 'g' || e.key === 'G') {
        const target = e.target as HTMLElement | null
        const tag = target?.tagName?.toLowerCase()
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target?.isContentEditable
        ) {
          return
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return
        e.preventDefault()
        onChange(NEXT_SIZE_MAP[value] || 'normal')
      }
    }
    window.addEventListener('keydown', handleGlobalKey)
    return () => window.removeEventListener('keydown', handleGlobalKey)
  }, [value, onChange])

  const handleSelect = useCallback(
    (size: GalleryGridSize) => {
      onChange(size)
      setIsOpen(false)
    },
    [onChange]
  )

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-foreground/20 hover:bg-muted hover:text-foreground active:scale-95"
        aria-label="Change gallery grid size"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        title={`Gallery grid size: ${activeOption.label} (Press G to toggle)`}
      >
        <ActiveIcon className="size-3.5 text-foreground/80 shrink-0" />
        {showLabel && (
          <span className="flex items-center gap-1">
            <span className="hidden sm:inline">Grid:</span>
            <strong className="font-semibold text-foreground">{activeOption.label}</strong>
          </span>
        )}
        <ChevronDown
          className={`size-3 text-muted-foreground transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-full mt-1.5 z-40 w-56 overflow-hidden rounded-xl border border-border/80 bg-popover md:bg-popover/95 p-1 shadow-xl md:backdrop-blur-md animate-in fade-in-0 zoom-in-95"
          role="listbox"
          aria-label="Select gallery grid size"
        >
          <div className="flex items-center justify-between px-2.5 py-1.5 text-xs font-medium text-muted-foreground/80 border-b border-border/40 mb-1">
            <span>Grid density</span>
            <kbd className="rounded border border-border/60 bg-muted px-1.5 py-0.5 text-[9px] font-mono font-medium text-muted-foreground">
              G
            </kbd>
          </div>

          <div className="space-y-0.5">
            {GRID_OPTIONS.map((opt) => {
              const Icon = opt.icon
              const isSelected = value === opt.key

              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelect(opt.key)}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                    isSelected
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-md ${opt.iconBg}`}
                    >
                      <Icon className={`size-3.5 ${opt.iconColor}`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-foreground">{opt.label}</span>
                        <span className="rounded bg-muted px-1 py-0.2 text-[9px] text-muted-foreground">
                          {opt.columnsSummary}
                        </span>
                      </div>
                      <span className="block text-[10px] text-muted-foreground truncate leading-tight mt-0.5">
                        {opt.description}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <Check className="size-3.5 text-foreground shrink-0 ml-1" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
```

### components/photo-owner-edit-button.tsx

| Field | Value |
| --- | --- |
| Bytes | 2319 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect } from 'react'
import { Pencil } from 'lucide-react'
import { UserEditImageModal, type EditableImage, type CategoryOption } from '@/components/user-edit-image-modal'
import { createClient } from '@/lib/supabase/client'

interface PhotoOwnerEditButtonProps {
  image: EditableImage
  categories?: CategoryOption[]
  creatorId?: string | null
}

export function PhotoOwnerEditButton({ image, categories = [], creatorId }: PhotoOwnerEditButtonProps) {
  const [open, setOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState<EditableImage>(image)
  const [canEdit, setCanEdit] = useState(false)

  useEffect(() => {
    let isMounted = true
    const supabase = createClient()
    async function checkOwnership() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!isMounted || !session?.user) return
        if (creatorId && session.user.id === creatorId) {
          setCanEdit(true)
          return
        }
        const role = session.user.user_metadata?.role || session.user.app_metadata?.role
        if (role === 'admin') {
          setCanEdit(true)
          return
        }
        const { data } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single()
        if (isMounted && data?.role === 'admin') {
          setCanEdit(true)
        }
      } catch {}
    }
    checkOwnership()
    return () => {
      isMounted = false
    }
  }, [creatorId])

  if (!canEdit) return null

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/20 hover:border-primary/50 shadow-sm"
        title="Edit photo details (Owner only)"
        aria-label="Edit photo details"
      >
        <Pencil className="size-3.5" />
        <span>Edit Photo</span>
      </button>

      <UserEditImageModal
        open={open}
        image={currentImage}
        categories={categories}
        onClose={() => setOpen(false)}
        onSuccess={(updated) => {
          setCurrentImage(updated)
        }}
      />
    </>
  )
}
```

### components/seo/faq-section.tsx

| Field | Value |
| --- | --- |
| Bytes | 2530 |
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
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

### components/seo/indexnow-admin-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 5601 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState } from 'react'
import { Globe, CheckCircle2, AlertCircle, Loader2, Send, ExternalLink, ShieldCheck, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SubmissionResult {
  success: boolean
  status: number
  totalUrls?: number
  breakdown?: {
    static: number
    categories: number
    models: number
    tags: number
    photos: number
  }
  message: string
  error?: string
}

export function IndexNowAdminCard() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SubmissionResult | null>(null)

  const handleSyncAll = async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/indexnow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      const data = await res.json()
      setResult(data)
    } catch (err: any) {
      setResult({
        success: false,
        status: 500,
        message: err?.message || 'Failed to communicate with IndexNow API',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Globe className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground text-balance">IndexNow Search Protocol</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="size-3" /> Active
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Instant URL broadcast pinging <span className="text-foreground/90 font-medium">Bing</span>,{' '}
              <span className="text-foreground/90 font-medium">Yandex</span>, and{' '}
              <span className="text-foreground/90 font-medium">Seznam</span> immediately upon content publishing.
            </p>
          </div>
        </div>

        <Button
          onClick={handleSyncAll}
          disabled={loading}
          className="shrink-0 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none shadow-sm transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin motion-reduce:animate-none" /> Submitting URLs…
            </>
          ) : (
            <>
              <Send className="size-4" /> Submit All URLs Now
            </>
          )}
        </Button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs border-t border-border/60 pt-4">
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground">API Key</span>
          <span className="font-mono text-foreground/80">3e25a933…0ff6f2</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground">Verification File</span>
          <a
            href="/3e25a933780c41c1b84ffa40e20ff6f2.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-cyan-400 hover:underline"
          >
            /3e25a933…txt <ExternalLink className="size-3" />
          </a>
        </div>
      </div>

      {result && (
        <div
          className={`mt-4 rounded-xl border p-4 text-xs transition ${
            result.success
              ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300'
              : result.status === 403
              ? 'border-amber-500/30 bg-amber-500/5 text-amber-300'
              : 'border-red-500/30 bg-red-500/5 text-red-300'
          }`}
        >
          <div className="flex items-start gap-2">
            {result.success ? (
              <CheckCircle2 className="size-4 shrink-0 text-emerald-400 mt-0.5" />
            ) : (
              <AlertCircle className="size-4 shrink-0 text-amber-400 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className="font-medium">{result.message}</p>
              {result.totalUrls && result.breakdown && (
                <p className="text-muted-foreground">
                  Processed {result.totalUrls} live URLs ({result.breakdown.static} static,{' '}
                  {result.breakdown.categories} categories, {result.breakdown.models} models,{' '}
                  {result.breakdown.tags} tags, {result.breakdown.photos} photo permalinks).
                </p>
              )}
              {result.status === 403 && (
                <p className="text-muted-foreground mt-1 text-[11px] flex items-center gap-1.5">
                  <Info className="size-3.5 text-cyan-400 shrink-0" />
                  <span>Once the latest build is deployed to Vercel production, search engines will automatically read the verification file and complete domain activation.</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
```

### components/sponsor-cta.tsx

| Field | Value |
| --- | --- |
| Bytes | 4786 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import React from 'react'
import { BadgeCheck, ExternalLink, Flame, PlayCircle } from 'lucide-react'

export interface SponsorCtaProps {
  label?: string
  sublabel?: string
  source?: string
  targetSite?: 'vip4k' | 'mature4k' | 'black4k' | 'stuck4k' | 'tutor4k' | 'mommy4k' | 'default'
  variant?: 'banner' | 'compact' | 'sidebar'
  className?: string
}

export function SponsorCta({
  label = 'Watch Full 4K Ultra-HD Video & Gallery',
  sublabel = 'Official 4K Sponsor • Instant Full Access',
  source = 'hotpicshub',
  targetSite = 'vip4k',
  variant = 'banner',
  className = '',
}: SponsorCtaProps) {
  const outUrl = `/out?to=${targetSite}&source=${encodeURIComponent(source)}`

  if (variant === 'compact') {
    return (
      <a
        href={outUrl}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md hover:shadow-rose-500/25 hover:opacity-95 transition-all duration-200 border border-white/15 ${className}`}
      >
        <Flame className="size-3.5 text-amber-200 animate-pulse shrink-0" />
        <span className="truncate">{label}</span>
        <ExternalLink className="size-3 shrink-0 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition" />
      </a>
    )
  }

  if (variant === 'sidebar') {
    return (
      <a
        href={outUrl}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className={`group block rounded-2xl border border-rose-500/30 bg-gradient-to-b from-rose-950/40 via-background to-muted/30 p-4 text-foreground shadow-lg hover:border-rose-500/50 hover:shadow-rose-500/10 transition-all duration-200 ${className}`}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-300">
            <BadgeCheck className="size-3 text-amber-300" /> 4K Sponsor
          </span>
          <span className="text-[11px] font-semibold text-muted-foreground group-hover:text-foreground transition-colors flex items-center gap-1">
            VIP Pass <ExternalLink className="size-3" />
          </span>
        </div>
        <p className="text-sm font-bold leading-snug group-hover:text-rose-400 transition-colors">
          {label}
        </p>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          {sublabel}
        </p>
        <div className="mt-3.5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 py-2 text-xs font-bold text-white shadow group-hover:opacity-95 transition">
          <PlayCircle className="size-4" /> Watch in 4K Ultra-HD
        </div>
      </a>
    )
  }

  // Default 'banner' variant
  return (
    <a
      href={outUrl}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-4.5 rounded-2xl bg-gradient-to-r from-rose-950/60 via-background to-amber-950/30 border border-rose-500/30 text-foreground shadow-lg hover:border-rose-500/60 hover:shadow-rose-500/10 transition-all duration-200 ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-md group-hover:scale-105 transition-transform">
          <Flame className="size-5 text-amber-200 animate-pulse" />
        </span>
        <div className="text-left min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm sm:text-base font-bold text-foreground group-hover:text-rose-300 transition-colors leading-tight">
              {label}
            </span>
            <span className="rounded bg-rose-500/20 border border-rose-500/30 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-rose-300">
              4K VIP
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 leading-snug truncate">
            {sublabel}
          </p>
        </div>
      </div>
      <div className="flex items-center self-end sm:self-center gap-1.5 rounded-full bg-gradient-to-r from-rose-600 to-amber-600 px-4 py-2 text-xs font-bold text-white shadow-md group-hover:shadow-rose-500/30 group-hover:scale-[1.02] transition-all whitespace-nowrap">
        <span>Watch in 4K</span>
        <ExternalLink className="size-3.5" />
      </div>
    </a>
  )
}
```

### components/ui/cld-image.tsx

| Field | Value |
| --- | --- |
| Bytes | 1238 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
"use client";

import { CldImage as NextCldImage, type CldImageProps } from "next-cloudinary";

export function CldImage({
  format = "auto",
  quality = "auto",
  dpr = "auto",
  decoding = "async",
  src,
  ...props
}: CldImageProps) {
  // If src is an external URL (e.g. direct Pornpics CDN cdni.pornpics.com),
  // render an optimized <img> with referrerPolicy="no-referrer" to prevent hotlink blocks
  // and avoid consuming Cloudinary remote fetch bandwidth or credits.
  const isExternalUrl =
    typeof src === "string" &&
    src.startsWith("http") &&
    !src.includes("res.cloudinary.com");

  if (isExternalUrl) {
    const { className, alt, width, height, loading, priority, style } = props as any;
    return (
      <img
        src={src}
        alt={alt || ""}
        width={width}
        height={height}
        loading={priority ? "eager" : loading || "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={decoding}
        referrerPolicy="no-referrer"
        className={className}
        style={style}
      />
    );
  }

  return (
    <NextCldImage
      src={src}
      format={format}
      quality={quality}
      dpr={dpr}
      decoding={decoding}
      {...props}
    />
  );
}
```

### lib/auth-redirect.ts

| Field | Value |
| --- | --- |
| Bytes | 876 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
/**
 * Validates and sanitizes internal redirect URLs to prevent open redirect vulnerabilities.
 * Ensures destinations strictly resolve to relative paths and prevents protocol-relative
 * or backslash-based URL confusion (e.g., `/\evil.com`, `//evil.com`, etc.).
 */
export function sanitizeRedirectUrl(url?: string | null): string {
  if (!url || typeof url !== 'string') return '/'
  const trimmed = url.trim()

  // Must begin with a single slash, not double slashes, and must not contain backslashes
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return '/'
  }

  try {
    const parsed = new URL(trimmed, 'http://localhost')
    if (parsed.origin !== 'http://localhost' || parsed.username || parsed.password) {
      return '/'
    }
    return parsed.pathname + parsed.search + parsed.hash
  } catch {
    return '/'
  }
}
```

### lib/auth-security.ts

| Field | Value |
| --- | --- |
| Bytes | 3439 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import 'server-only'

/**
 * Security utilities for authentication, origin validation, and rate limiting.
 */

const ALLOWED_HOST_PATTERNS = [
  /^localhost(:\d+)?$/,
  /^127\.0\.0\.1(:\d+)?$/,
  /^hotpicshub\.online$/,
  /^www\.hotpicshub\.online$/,
  /^[a-zA-Z0-9_-]+\.vercel\.app$/,
]

/**
 * Extracts the true client IP safely from request headers, preventing
 * client spoofing via forged leftmost X-Forwarded-For headers.
 */
export function getClientIp(
  headerList: Headers | { get(name: string): string | null }
): string {
  // 1. x-real-ip is set directly by ingress proxies (Vercel, Nginx) and cannot be spoofed by clients
  const realIp = headerList.get('x-real-ip')?.trim()
  if (realIp) return realIp

  // 2. cf-connecting-ip is set by Cloudflare edge
  const cfIp = headerList.get('cf-connecting-ip')?.trim()
  if (cfIp) return cfIp

  // 3. For x-forwarded-for, reverse proxies append the client address to the end
  const xff = headerList.get('x-forwarded-for')
  if (xff) {
    const parts = xff
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
    if (parts.length > 0) {
      // Return the rightmost IP appended by the trusted infrastructure
      return parts[parts.length - 1]
    }
  }

  return 'unknown'
}

/**
 * Derives a strictly validated site origin to prevent Host Header Poisoning
 * in password reset, magic link, and signup confirmation emails.
 */
export function getTrustedSiteOrigin(
  headerList?: Headers | { get(name: string): string | null } | null
): string {
  // 1. Prefer explicit canonical site URL if configured
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try {
      const url = new URL(process.env.NEXT_PUBLIC_SITE_URL)
      return url.origin
    } catch {
      return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
    }
  }

  // 2. Vercel system production domain
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }

  // 3. If reading from incoming request, strictly check host against allowlist
  if (headerList) {
    const rawHost = headerList.get('host')?.trim()
    if (rawHost) {
      const isAllowed = ALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(rawHost))
      if (isAllowed) {
        const proto = headerList.get('x-forwarded-proto') || (rawHost.includes('localhost') ? 'http' : 'https')
        return `${proto}://${rawHost}`
      }
    }
  }

  // 4. Safe fallback
  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3000'
  }
  return 'https://www.hotpicshub.online'
}

/**
 * Validates that an incoming state-changing request (POST/PUT/DELETE)
 * originates from the same site to prevent CSRF.
 */
export function verifySameOrigin(request: Request): boolean {
  // Check Sec-Fetch-Site if provided by modern browsers
  const secFetchSite = request.headers.get('sec-fetch-site')
  if (secFetchSite === 'cross-site') {
    return false
  }

  const origin = request.headers.get('origin')
  const host = request.headers.get('host')

  if (!origin) {
    // If no origin header, check Referer
    const referer = request.headers.get('referer')
    if (referer && host) {
      try {
        return new URL(referer).host === host
      } catch {
        return false
      }
    }
    return true
  }

  if (origin && host) {
    try {
      return new URL(origin).host === host
    } catch {
      return false
    }
  }

  return true
}
```

### proxy.ts

| Field | Value |
| --- | --- |
| Bytes | 4062 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { isUserAdmin } from '@/lib/auth-admin'

export async function proxy(request: NextRequest) {
  const host = request.headers.get('host') || ''

  // 1. Permanent 301 redirect for old Vercel deployment domain or non-canonical Vercel domains
  // Transfer all crawl signals, canonical ranking, and link equity to the official domain.
  if (
    host.includes('gooner-hub.vercel.app') ||
    (host.endsWith('.vercel.app') && !host.includes('localhost'))
  ) {
    const targetUrl = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      'https://www.hotpicshub.online'
    )
    return NextResponse.redirect(targetUrl, { status: 301 })
  }

  // 2. Enforce canonical www domain for apex requests
  if (host === 'hotpicshub.online') {
    const targetUrl = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      'https://www.hotpicshub.online'
    )
    return NextResponse.redirect(targetUrl, { status: 301 })
  }

  let supabaseResponse = NextResponse.next({
    request,
  })

  // 3. Set global search engine image preview and snippet directives
  supabaseResponse.headers.set(
    'X-Robots-Tag',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  )

  const isAdminPageRoute = request.nextUrl.pathname.startsWith('/admin')
  const isAdminApiRoute = request.nextUrl.pathname.startsWith('/api/admin')
  const isAdminRoute = isAdminPageRoute || isAdminApiRoute
  const hasAuthCookies = request.cookies.getAll().some(
    (c) => c.name.startsWith('sb-') && c.name.includes('-auth-token')
  )

  let user = null

  // 4. Supabase Client for authentication & route protection (only when auth context is needed)
  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    (isAdminRoute || hasAuthCookies)
  ) {
    try {
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        {
          cookies: {
            getAll() {
              return request.cookies.getAll()
            },
            setAll(cookiesToSet) {
              cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
              supabaseResponse = NextResponse.next({
                request,
              })
              supabaseResponse.headers.set(
                'X-Robots-Tag',
                'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
              )
              cookiesToSet.forEach(({ name, value, options }) =>
                supabaseResponse.cookies.set(name, value, options)
              )
            },
          },
        }
      )

      const { data } = await supabase.auth.getUser()
      user = data?.user ?? null
    } catch (err) {
      console.warn('[proxy] auth.getUser failed gracefully:', err)
      user = null
    }
  }

  // Protect /api/admin endpoints with JSON 401 error
  if (isAdminApiRoute) {
    if (!user || !isUserAdmin(user)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  // Protect /admin UI pages with login redirects
  if (isAdminPageRoute) {
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('redirectTo', request.nextUrl.pathname + request.nextUrl.search)
      return NextResponse.redirect(url)
    }

    if (!isUserAdmin(user)) {
      const url = request.nextUrl.clone()
      url.pathname = '/'
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - static media files (svg, png, jpg, jpeg, gif, webp)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
```

### scripts/migrations/fix-profiles-rls.sql

| Field | Value |
| --- | --- |
| Bytes | 858 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```sql
-- ==========================================================
-- FIX: Drop Insecure RLS Self-Update Policy on Profiles
-- Run this in your Supabase SQL Editor immediately
-- ==========================================================

-- 1. Drop any policy allowing users to update public.profiles directly.
-- Direct client updates bypass column restrictions and allow users
-- to escalate themselves to role = 'admin'.
DROP POLICY IF EXISTS "Users can update their own profile fields" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;

-- 2. Confirm RLS is enabled on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. Confirm only SELECT policies remain for users
-- (Users can view their own profile, Admins can view all)
-- Profile updates are handled securely by server-side actions.
```

### scripts/migrations/user-profiles-and-uploads.sql

| Field | Value |
| --- | --- |
| Bytes | 2538 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```sql
-- ============================================
-- USER PROFILES & COMMUNITY UPLOADS MIGRATION
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. Ensure profiles has name, avatar_url, and bio
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS name text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS bio text;

-- 2. Performance indexes for user uploads and moderation
CREATE INDEX IF NOT EXISTS images_creator_published_idx ON public.images(creator_id, is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS images_published_created_idx ON public.images(is_published, created_at DESC);

-- 3. RLS Policies for user image uploads & moderation
-- Enable RLS on images (if not already enabled)
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;

-- Authenticated users can view their own images even if unpublished/taken down
DROP POLICY IF EXISTS "Users can view their own images" ON public.images;
CREATE POLICY "Users can view their own images"
    ON public.images FOR SELECT
    USING (auth.uid() = creator_id);

-- Authenticated users can insert their own images
DROP POLICY IF EXISTS "Authenticated users can insert images" ON public.images;
CREATE POLICY "Authenticated users can insert images"
    ON public.images FOR INSERT
    WITH CHECK (auth.uid() = creator_id);

-- Authenticated users can update their own images (title, description, category, etc.)
DROP POLICY IF EXISTS "Users can update their own images" ON public.images;
CREATE POLICY "Users can update their own images"
    ON public.images FOR UPDATE
    USING (auth.uid() = creator_id)
    WITH CHECK (auth.uid() = creator_id);

-- Authenticated users can delete their own uploaded images
DROP POLICY IF EXISTS "Users can delete their own images" ON public.images;
CREATE POLICY "Users can delete their own images"
    ON public.images FOR DELETE
    USING (auth.uid() = creator_id);

-- Security Hardening: Never allow direct client UPDATE on public.profiles via RLS.
-- Because PostgreSQL RLS applies row-wide, a blanket UPDATE policy allows any
-- authenticated user to set `role = 'admin'` via the Supabase REST API.
-- Profile edits (name, bio, avatar) must go through the trusted server action
-- `updateUserProfile` which validates input and updates fields safely.
DROP POLICY IF EXISTS "Users can update their own profile fields" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
```

### skills-lock.json

| Field | Value |
| --- | --- |
| Bytes | 518 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": 1,
  "skills": {
    "hallmark": {
      "source": "nutlope/hallmark",
      "sourceType": "github",
      "skillPath": "skills/hallmark/SKILL.md",
      "computedHash": "1829aba1cd4a115d91708e266a5b2699f8de219649a5dde762a009f75af08526"
    },
    "security-audit": {
      "source": "cloudflare/security-audit-skill",
      "sourceType": "github",
      "skillPath": "skills/security-audit/SKILL.md",
      "computedHash": "e6b2e317de75da97e9de18d842982994803f3a67a4a6d8154a82323dc3de8528"
    }
  }
}
```

### app/(public)/celebrity/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 13071 |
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
| Bytes | 16502 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn generateStaticParams` (line 17)
  - `fn buildModelSeoOverview` (line 24)
  - `fn generateMetadata` (line 80)
  - `fn ModelPage` (line 136)


```tsx
// … lines 1–28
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
// … lines 77–82

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const model = await getModelDetail(slug)

  if (!model) {
// … lines 133–138

export default async function ModelPage({ params }: Props) {
  const { slug } = await params
  // Parallel fetches: categories, model details, and top models list from cache
  const [
    categories,
```

### components/celebrity-management.tsx

| Field | Value |
| --- | --- |
| Bytes | 12587 |
| Score | 119 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useEffect } from 'react'
import { offlineDeleteCelebrity } from '@/lib/offline/actions'
import { cacheCelebrities, getCachedCelebrities } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { Plus, Pencil, Trash2, Loader2, Search, Star, ExternalLink, User } from 'lucide-react'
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
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">Celebrity Profiles</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Public figures, mainstream spotlights, and trending celebrity photo archives.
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
              <Star className="mx-auto size-10 text-muted-foreground/40" />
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
                              <Star className="size-5 text-muted-foreground" />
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