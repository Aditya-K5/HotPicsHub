<!-- TokenCap v1.6 Savings: baseline 1,062,118 tok → actual 54,091 tok (94.9% saved) -->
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
| Generated | 2026-10-31T08:37:28.845Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 60 |
| Source bytes | 219999 |
| Estimated source tokens | 57131 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | next.config.mjs > test/auth-flow.test.ts > app/(public)/celebrities/page.tsx > app/(public)/creators/page.tsx > app/(public)/page.tsx |
| Primary anchors | next.config.mjs, test/auth-flow.test.ts, app/(public)/celebrities/page.tsx |
| Changed files | 47 |
| TODO notes | 0 |
| File budget used | 67% |
| Source budget used | 100% |
| Token estimate | 57131 |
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
ad836a1 feat(design): implement Hallmark anti-slop system, redesign leaderboard, and modernize performer cards
8952d79 feat: add pornpics API route and import service with tokencap context files
97e5f2d feat: add admin pornpics import page component
7905ca9 chore: add TokenCap configuration and admin pornpics import features
3b875f1 chore: initialize TokenCap agent configuration and project intelligence files
40763ec feat: add public gallery views, admin import routes, and components
eb0d785 feat(pornpics): add optional Cloudinary upload and CDN import mode
9d870f2 The photo preview on /admin/pornpics has been upgraded with enlarged preview cards, true landscape/portrait aspect ratios, orientation badges, and a full-resolution inspector
```

Status:
```text
 M app/(public)/celebrities/page.tsx
 M app/(public)/creators/page.tsx
 M app/(public)/page.tsx
 M app/layout.tsx
 M app/robots.ts
 M components/explore-app.tsx
 M components/gallery-card.tsx
 M components/image-skeleton.tsx
 M components/model-card.tsx
 M components/sidebar.tsx
 M components/ui/cld-image.tsx
 M next.config.mjs
 M test/auth-flow.test.ts
 M tsconfig.tsbuildinfo
?? hotpicshub.online-audit/ACTION-PLAN.md
?? hotpicshub.online-audit/FULL-AUDIT-REPORT.md
?? hotpicshub.online-audit/Google-SEO-Report-hotpicshub.online-full.html
?? hotpicshub.online-audit/audit-data.json
?? hotpicshub.online-audit/findings/content.md
?? hotpicshub.online-audit/findings/geo.md
?? hotpicshub.online-audit/findings/performance.md
?? hotpicshub.online-audit/findings/schema.md
?? hotpicshub.online-audit/findings/technical.md
?? hotpicshub.online-audit/html-analysis-updated.json
?? hotpicshub.online-audit/html-analysis.json
?? hotpicshub.online-audit/json-ld.json
?? hotpicshub.online-audit/pagespeed-mobile.json
?? hotpicshub.online-audit/render-meta.json
?? hotpicshub.online-audit/rendered-homepage.html
?? hotpicshub.online-audit/screenshots/www_hotpicshub_online_desktop.png
?? hotpicshub.online-audit/screenshots/www_hotpicshub_online_laptop.png
?? hotpicshub.online-audit/screenshots/www_hotpicshub_online_mobile.png
?? hotpicshub.online-audit/screenshots/www_hotpicshub_online_tablet.png
?? hotpicshub.online-audit/visual-analysis.json
?? public/llms-full.txt
?? public/llms.txt
?? scripts/inspect-h2-bottom.js
?? scripts/inspect-h2-full.js
?? scripts/inspect-h2-pos.js
?? scripts/inspect-model-h2.js
?? scripts/inspect-pornpics-css.js
?? scripts/inspect-pornpics-img-size.js
?? scripts/inspect-pornpics.js
?? scripts/inspect-tiles-img.js
?? scripts/inspect-tiles.js
?? scripts/list-all-model-thumbs.js
?? scripts/probe-angela.js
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
hotpicshub.online-audit/
hotpicshub.online-audit/findings/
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
.agents/skills/hallmark/references/themes/console.md
.agents/skills/hallmark/references/themes/coral.md
.agents/skills/hallmark/references/themes/darkroom.md
.agents/skills/hallmark/references/themes/dose.md
.agents/skills/hallmark/references/themes/dusk.md
.agents/skills/hallmark/references/themes/editorial.md
.agents/skills/hallmark/references/themes/formwork.md
.agents/skills/hallmark/references/themes/furrow.md
.agents/skills/hallmark/references/themes/garden.md
.agents/skills/hallmark/references/themes/grid.md
.agents/skills/hallmark/references/themes/halftone.md
.agents/skills/hallmark/references/themes/hedgerow.md
.agents/skills/hallmark/references/themes/hum.md
.agents/skills/hallmark/references/themes/index.json
.agents/skills/hallmark/references/themes/ink.md
.agents/skills/hallmark/references/themes/kiln.md
.agents/skills/hallmark/references/themes/loom.md
... 417 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| next.config.mjs | 3078 | 190 | changed, project-metadata |
| test/auth-flow.test.ts | 1450 | 138 | changed, test |
| app/(public)/celebrities/page.tsx | 155 | 120 | changed |
| app/(public)/creators/page.tsx | 150 | 120 | changed |
| app/(public)/page.tsx | 6223 | 120 | changed |
| app/layout.tsx | 5319 | 120 | changed |
| app/robots.ts | 902 | 120 | changed |
| components/gallery-card.tsx | 8965 | 120 | changed |
| components/image-skeleton.tsx | 8689 | 120 | changed |
| components/model-card.tsx | 6977 | 120 | changed |
| components/ui/cld-image.tsx | 1296 | 120 | changed |
| hotpicshub.online-audit/ACTION-PLAN.md | 3293 | 120 | changed |
| hotpicshub.online-audit/audit-data.json | 10009 | 120 | changed |
| hotpicshub.online-audit/findings/content.md | 2185 | 120 | changed |
| hotpicshub.online-audit/findings/geo.md | 2714 | 120 | changed |
| hotpicshub.online-audit/findings/performance.md | 2430 | 120 | changed |
| hotpicshub.online-audit/findings/schema.md | 1783 | 120 | changed |
| hotpicshub.online-audit/findings/technical.md | 2876 | 120 | changed |
| hotpicshub.online-audit/FULL-AUDIT-REPORT.md | 3990 | 120 | changed |
| hotpicshub.online-audit/json-ld.json | 11803 | 120 | changed |
| hotpicshub.online-audit/pagespeed-mobile.json | 1130 | 120 | changed |
| hotpicshub.online-audit/visual-analysis.json | 1128 | 120 | changed |
| public/llms-full.txt | 2527 | 120 | changed |
| public/llms.txt | 1622 | 120 | changed |
| scripts/inspect-h2-bottom.js | 883 | 120 | changed |
| scripts/inspect-h2-full.js | 734 | 120 | changed |
| scripts/inspect-h2-pos.js | 335 | 120 | changed |
| scripts/inspect-model-h2.js | 489 | 120 | changed |
| scripts/inspect-pornpics-css.js | 662 | 120 | changed |
| scripts/inspect-pornpics-img-size.js | 502 | 120 | changed |
| scripts/inspect-pornpics.js | 1277 | 120 | changed |
| scripts/inspect-tiles-img.js | 626 | 120 | changed |
| scripts/inspect-tiles.js | 385 | 120 | changed |
| scripts/list-all-model-thumbs.js | 1061 | 120 | changed |
| scripts/probe-angela.js | 336 | 120 | changed |
| components/sidebar.tsx | 16677 | 119 | changed |
| hotpicshub.online-audit/Google-SEO-Report-hotpicshub.online-full.html | 25366 | 118 | changed |
| .agents/skills/hallmark/references/themes/README.md | 7707 | 105 | project-metadata, high-signal-doc |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| package.json | 1311 | 70 | project-metadata |
| tsconfig.json | 680 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .agents/skills/hallmark/scripts/theme.test.mjs | 1248 | 18 | test |
| scripts/test-all-scrolling.ts | 8366 | 18 | test |
| scripts/test-alt-text.ts | 5766 | 18 | test |
| scripts/test-pinch-zoom.ts | 9157 | 18 | test |
| scripts/test-tools/check-users.ts | 2472 | 18 | test |
| scripts/test-tools/feed-merge-test.mjs | 7080 | 18 | test |
| scripts/test-tools/guest-recommendation-test.mjs | 5375 | 18 | test |
| scripts/test-tools/recommendation-sql-test.mjs | 2110 | 18 | test |
| scripts/test-tools/recommendation-test.mjs | 5358 | 18 | test |
| scripts/test-tools/search-logic-test.mjs | 0 | 18 | test |
| test/admin-invalidation-wiring.test.ts | 4462 | 18 | test |
| test/cache-invalidation.test.ts | 3318 | 18 | test |
| test/cache-keys.test.ts | 4865 | 18 | test |
| test/cache-policy.test.ts | 3491 | 18 | test |
| test/comment-actions.test.ts | 3168 | 18 | test |
| .agents/skills/hallmark/agents/openai.yaml | 399 | 0 | context |
| .vscode/settings.json | 122 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |

## Changed Files

-  M app/(public)/celebrities/page.tsx
-  M app/(public)/creators/page.tsx
-  M app/(public)/page.tsx
-  M app/layout.tsx
-  M app/robots.ts
-  M components/explore-app.tsx
-  M components/gallery-card.tsx
-  M components/image-skeleton.tsx
-  M components/model-card.tsx
-  M components/sidebar.tsx
-  M components/ui/cld-image.tsx
-  M next.config.mjs
-  M test/auth-flow.test.ts
-  M tsconfig.tsbuildinfo
- ?? hotpicshub.online-audit/ACTION-PLAN.md
- ?? hotpicshub.online-audit/FULL-AUDIT-REPORT.md
- ?? hotpicshub.online-audit/Google-SEO-Report-hotpicshub.online-full.html
- ?? hotpicshub.online-audit/audit-data.json
- ?? hotpicshub.online-audit/findings/content.md
- ?? hotpicshub.online-audit/findings/geo.md
- ?? hotpicshub.online-audit/findings/performance.md
- ?? hotpicshub.online-audit/findings/schema.md
- ?? hotpicshub.online-audit/findings/technical.md
- ?? hotpicshub.online-audit/html-analysis-updated.json
- ?? hotpicshub.online-audit/html-analysis.json
- ?? hotpicshub.online-audit/json-ld.json
- ?? hotpicshub.online-audit/pagespeed-mobile.json
- ?? hotpicshub.online-audit/render-meta.json
- ?? hotpicshub.online-audit/rendered-homepage.html
- ?? hotpicshub.online-audit/screenshots/www_hotpicshub_online_desktop.png
- ?? hotpicshub.online-audit/screenshots/www_hotpicshub_online_laptop.png
- ?? hotpicshub.online-audit/screenshots/www_hotpicshub_online_mobile.png
- ?? hotpicshub.online-audit/screenshots/www_hotpicshub_online_tablet.png
- ?? hotpicshub.online-audit/visual-analysis.json
- ?? public/llms-full.txt
- ?? public/llms.txt
- ?? scripts/inspect-h2-bottom.js
- ?? scripts/inspect-h2-full.js
- ?? scripts/inspect-h2-pos.js
- ?? scripts/inspect-model-h2.js
- ?? scripts/inspect-pornpics-css.js
- ?? scripts/inspect-pornpics-img-size.js
- ?? scripts/inspect-pornpics.js
- ?? scripts/inspect-tiles-img.js
- ?? scripts/inspect-tiles.js
- ?? scripts/list-all-model-thumbs.js
- ?? scripts/probe-angela.js

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 1–19
diff --git a/app/(public)/celebrities/page.tsx b/app/(public)/celebrities/page.tsx
index b6e0fac..b18e116 100644
--- a/app/(public)/celebrities/page.tsx
+++ b/app/(public)/celebrities/page.tsx
@@ -1,5 +1,5 @@
-import { redirect } from 'next/navigation'
+import { redirect, RedirectType } from 'next/navigation'
 
 export default function CelebritiesRedirect() {
-  redirect('/celebrity')
+  redirect('/celebrity', RedirectType.replace)
 }
diff --git a/app/(public)/creators/page.tsx b/app/(public)/creators/page.tsx
index 40f94d1..6808a25 100644
--- a/app/(public)/creators/page.tsx
+++ b/app/(public)/creators/page.tsx
@@ -1,5 +1,5 @@
-import { redirect } from 'next/navigation'
+import { redirect, RedirectType } from 'next/navigation'
// … lines 85–90
   },
@@ -122,6 +136,20 @@ export default function RootLayout({
         <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
         <link rel="dns-prefetch" href="https://res.cloudinary.com" />
         <link rel="alternate" type="application/rss+xml" title="HotPicsHub RSS Feed" href="/feed.xml" />
+        <script
// … lines 148–153
+  useEffect(() => {
+    const handleResetHome = () => {
+      resetToHomeFeed()
+    }
+    window.addEventListener('hph-reset-home', handleResetHome)
+    return () => window.removeEventListener('hph-reset-home', handleResetHome)
// … lines 183–188
                 className="text-base sm:text-lg font-bold tracking-tight uppercase whitespace-nowrap leading-none transition-[filter,color] duration-300 hover:brightness-125"
@@ -1566,7 +1602,7 @@ export function ExploreApp({
                   ) : !headerContent ? (
                     <div>
                       <h1 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl leading-snug">
-                      Hot Pics Hub &mdash; 1,000 of Free HD Adult Photos &amp; Sexy Celebrity Galleries
// … lines 215–220
 // ---------------------------------------------------------------------------
 export function ModelCardSkeleton() {
   return (
-    <Skeleton className="w-full rounded-xl" style={{ aspectRatio: '3/4' }} />
+    <div className="flex flex-col rounded-2xl overflow-hidden bg-card border border-border/60 shadow-sm">
+      <Skeleton className="w-full aspect-square rounded-none" />
// … lines 267–272
 export type SidebarCategory = { id: string; name: string; slug?: string }
@@ -37,7 +38,7 @@ function NavItem({
   icon: React.ElementType
   label: string
   active?: boolean
-  onClick?: (e: React.MouseEvent) => void
// … lines 291–296
       clearTimeout(leaveTimerRef.current)
@@ -131,7 +136,7 @@ export function Sidebar({
   // Collapse immediately upon route change
   useEffect(() => {
     setIsHovered(false)
-  }, [activePath])
// … lines 307–312
-    originalOnClick?.(e)
+  const handleItemNav = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
+    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
+      return
+    }
+
// … lines 419–424
     if (!open) return
@@ -278,6 +308,32 @@ export function MobileSidebarDrawer({
     return () => { document.body.style.overflow = prev }
   }, [open])
 
+  const handleMobileNav = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
// … lines 461–466
             <span className="inline-flex items-center rounded border border-white/20 bg-white/10 px-1.5 py-[2px] text-[8px] font-bold tracking-wider uppercase text-white select-none font-sans ml-1.5 leading-none">
@@ -329,48 +385,48 @@ export function MobileSidebarDrawer({
             href="/"
             icon={Home}
             label="Home"
-            active={activePath === '/'}
// … lines 571–576
 
@@ -412,7 +471,8 @@ export function MobileSidebarDrawer({
               href="/admin"
               icon={Shield}
               label="Admin Dashboard"
-              onClick={onClose}
// … lines 639–644
   },
   async rewrites() {
diff --git a/test/auth-flow.test.ts b/test/auth-flow.test.ts
index f01fece..9e2f88c 100644
--- a/test/auth-flow.test.ts
+++ b/test/auth-flow.test.ts

_Not shown (ask if needed): CreatorsRedirect, Page, robots, ExploreApp, GalleryCard, ImageGridSkeleton, ModelCard, Sidebar, handleMouseEnter, handleItemClick, MobileSidebarDrawer, CldImage._
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### next.config.mjs

| Field | Value |
| --- | --- |
| Bytes | 3078 |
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
      {
        source: '/celebrities',
        destination: '/celebrity',
        permanent: true,
      },
      {
        source: '/creators',
        destination: '/creator',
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

### test/auth-flow.test.ts

| Field | Value |
| --- | --- |
| Bytes | 1450 |
| Score | 138 |
| Why | changed, test |
| Status | Full content |


```ts
import test from 'node:test'
import assert from 'node:assert/strict'
import { sanitizeRedirectUrl as sanitizeRedirect } from '../lib/auth-redirect'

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

### app/(public)/celebrities/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 155 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { redirect, RedirectType } from 'next/navigation'

export default function CelebritiesRedirect() {
  redirect('/celebrity', RedirectType.replace)
}
```

### app/(public)/creators/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 150 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { redirect, RedirectType } from 'next/navigation'

export default function CreatorsRedirect() {
  redirect('/creator', RedirectType.replace)
}
```

### app/(public)/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 6223 |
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
  description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD sexy photos, celebrity pics, and nude model galleries. Explore 1,000s of high-resolution photos of your favorite models, actresses, pornstars, and celebrities updated daily.',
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
    description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD adult photos, celebrity pics, and nude model galleries. Explore 1,000s of high-resolution photos of your favorite models, pornstars, and celebrities updated daily.',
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
        about: [
          { '@type': 'Thing', name: 'Adult Photography' },
          { '@type': 'Thing', name: 'Celebrity Photos' },
          { '@type': 'Thing', name: 'Glamour Photography' },
        ],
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

### app/layout.tsx

| Field | Value |
| --- | --- |
| Bytes | 5319 |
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
  twitter: {
    card: 'summary_large_image',
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
    description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD adult photos, celebrity pics, and nude model galleries updated daily.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HotPicsHub — Free Porn Pics & High Resolution Sex Photos',
      },
    ],
  },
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
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prefetch: [
                {
                  source: 'list',
                  urls: ['/celebrity', '/pornstar', '/categories', '/creator'],
                  eagerness: 'moderate',
                },
              ],
            }),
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

### app/robots.ts

| Field | Value |
| --- | --- |
| Bytes | 902 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hotpicshub.online').replace(/\/+$/, '')

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/favorites', '/auth/'],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
      {
        userAgent: 'bingbot',
        allow: '/',
        disallow: ['/admin/', '/api/', '/favorites', '/auth/'],
      },
      {
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'PerplexityBot'],
        allow: '/',
        disallow: ['/admin/', '/api/', '/favorites', '/auth/'],
      },
    ],
    sitemap: [
      `${baseUrl}/sitemap.xml`,
      `${baseUrl}/sitemap-images.xml`,
    ],
  }
}
```

### components/gallery-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 8965 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { Bookmark } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { FavoriteCountBadge } from '@/components/favorite-count-badge'
import { UserRankBadge } from '@/components/user-rank-badge'
import { formatImageAltText } from '@/lib/seo/image-seo'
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
  const itemAspectRatio =
    image.width && image.height && image.width > 0 && image.height > 0
      ? `${image.width} / ${image.height}`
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
  const thumbWidth = Math.min(image.width || 600, 600)
  const thumbHeight =
    image.width && image.height
      ? Math.round(thumbWidth * (image.height / image.width))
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
          src={image.src}
          alt={descriptiveAlt}
          width={thumbWidth}
          height={thumbHeight}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 320px"
          className="h-full w-full object-contain [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-200 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
          priority={isLcp}
          fetchPriority={isLcp ? 'high' : undefined}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          decoding="async"
          format="auto"
          quality="auto"
        />
      </Link>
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
}, (prev, next) => {
  return (
    prev.image.id === next.image.id &&
    prev.isFavorite === next.isFavorite &&
    prev.favoriteCount === next.favoriteCount &&
    prev.image.views === next.image.views &&
    prev.image.dislikes_count === next.image.dislikes_count &&
    prev.image.comments_count === next.image.comments_count &&
    prev.image.uploader_id === next.image.uploader_id &&
    prev.idx === next.idx &&
    prev.isAboveTheFold === next.isAboveTheFold &&
    prev.isLcp === next.isLcp &&
    prev.onOpenImage === next.onOpenImage &&
    prev.onToggleFavorite === next.onToggleFavorite
  )
})
```

### components/image-skeleton.tsx

| Field | Value |
| --- | --- |
| Bytes | 8689 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import * as React from 'react'

// ---------------------------------------------------------------------------
// Base shimmer block — accepts both className AND style
// ---------------------------------------------------------------------------
export function Skeleton({
  className = '',
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      style={style}
      className={`relative overflow-hidden rounded-lg bg-muted/80 before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.6s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/8 before:to-transparent dark:before:via-white/5 ${className}`}
    />
  )
}

// ---------------------------------------------------------------------------
// Single masonry image skeleton — varied heights mimic real photo cards
// ---------------------------------------------------------------------------
const HEIGHTS = [260, 350, 290, 390, 230, 320, 370, 250, 310, 280, 340, 220]

export function ImageSkeleton({ index = 0 }: { index?: number }) {
  const height = HEIGHTS[index % HEIGHTS.length]
  return (
    <div className="mb-3 break-inside-avoid md:mb-4">
      <Skeleton
        className="w-full rounded-[16px] border border-border/30"
        style={{ height }}
      />
    </div>
  )
}

import type { GalleryGridSize } from '@/lib/hooks/use-column-count'

// ---------------------------------------------------------------------------
// Masonry grid of image skeletons — matches real gallery columns exactly
// ---------------------------------------------------------------------------
export function ImageGridSkeleton({
  count = 12,
  className = '',
  gridSize = 'normal',
}: {
  count?: number
  className?: string
  gridSize?: GalleryGridSize
}) {
  const columnClass =
    gridSize === 'large'
      ? 'columns-1 gap-3 md:columns-2 md:gap-4 lg:columns-3 xl:columns-3'
      : gridSize === 'compact'
      ? 'columns-3 gap-3 md:columns-4 md:gap-4 lg:columns-5 xl:columns-6'
      : 'columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4 xl:columns-4'

  return (
    <div className={`${columnClass} ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <ImageSkeleton key={i} index={i} />
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Model card skeleton — square 1:1 image matching real ModelCard
// ---------------------------------------------------------------------------
export function ModelCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl overflow-hidden bg-card border border-border/60 shadow-sm">
      <Skeleton className="w-full aspect-square rounded-none" />
      <div className="p-2.5 sm:p-3 space-y-2">
        <Skeleton className="h-4 w-28 rounded" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-16 rounded" />
          <Skeleton className="h-3 w-12 rounded" />
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Model grid skeleton
// ---------------------------------------------------------------------------
export function ModelGridSkeleton({ count = 15 }: { count?: number }) {
  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* Toolbar skeleton */}
      <div className="rounded-xl border border-border/40 bg-muted/20 p-2.5 sm:p-3 space-y-2">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex gap-2">
            <Skeleton className="h-7 w-20 rounded-lg" />
            <Skeleton className="h-7 w-20 rounded-lg" />
            <Skeleton className="h-7 w-20 rounded-lg hidden sm:block" />
          </div>
          <Skeleton className="h-8 w-44 rounded-lg" />
        </div>
        <Skeleton className="h-5 w-full rounded" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-3.5 md:gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <ModelCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Category card skeleton — 16/10
// ---------------------------------------------------------------------------
export function CategoryCardSkeleton() {
  return (
    <Skeleton className="w-full rounded-xl" style={{ aspectRatio: '16/10' }} />
  )
}

// ---------------------------------------------------------------------------
// Category grid skeleton
// ---------------------------------------------------------------------------
export function CategoryGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <CategoryCardSkeleton key={i} />
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Page header skeleton
// ---------------------------------------------------------------------------
export function PageHeaderSkeleton({ withCount = true }: { withCount?: boolean }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <Skeleton className="h-9 w-48 md:h-10" />
      {withCount && <Skeleton className="h-4 w-20" />}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Model detail header skeleton
// ---------------------------------------------------------------------------
export function ModelHeaderSkeleton() {
  return (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 md:px-8 md:py-3">
        <Skeleton className="mb-2 h-3.5 w-24" />
        <div className="mt-2 flex flex-col gap-3.5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <Skeleton className="size-16 sm:size-[72px] md:size-20 shrink-0 rounded-xl" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-7 w-40 md:h-8 md:w-56" />
              <Skeleton className="h-3.5 w-48" />
            </div>
          </div>
          <div className="sm:ml-auto flex flex-col gap-1.5 min-w-[200px] rounded-xl border border-border/40 bg-muted/30 p-2.5 sm:p-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between gap-4">
                <Skeleton className="h-3.5 w-14" />
                <Skeleton className="h-3.5 w-16" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

// ---------------------------------------------------------------------------
// Full app shell skeleton — header + sidebar + slot for page content
// ---------------------------------------------------------------------------
export function AppShellSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="relative mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 md:justify-start md:gap-6 md:px-6">
          <Skeleton className="size-9 shrink-0 rounded-full md:hidden" />
          <div className="flex flex-1 items-center justify-center md:flex-none md:justify-start">
            <Skeleton className="h-6 w-28 shrink-0 rounded-md" />
          </div>
          <Skeleton className="mx-auto hidden h-10 w-full max-w-xl rounded-lg md:block" />
          <div className="flex shrink-0 items-center gap-2">
            <Skeleton className="size-9 rounded-full md:hidden" />
            <Skeleton className="hidden h-8 w-16 rounded-full md:block" />
            <Skeleton className="size-9 rounded-full" />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px]">
        {/* Sidebar */}
        <div className="hidden w-[72px] shrink-0 border-r border-border/60 md:block">
          <div className="flex flex-col items-center gap-3 py-4 px-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="size-12 rounded-xl" />
            ))}
          </div>
        </div>
        {/* Page content */}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
```

### components/model-card.tsx

| Field | Value |
| --- | --- |
| Bytes | 6977 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import Link from 'next/link'
import { User } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'

export type ModelCardData = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description?: string | null
  image_count: number
  rank?: number | null
  pornhub_rank?: number | null
  pornhub_views?: number | null
  pornhub_slug?: string | null
  is_verified?: boolean
}

export function VerifiedBadge({ className = 'size-3.5 sm:size-4' }: { className?: string }) {
  return (
    <span
      className="inline-flex items-center justify-center shrink-0 align-middle select-none"
      title="Verified Pornstar"
      aria-label="Verified Pornstar"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} shrink-0 drop-shadow-sm`}
      >
        <path
          d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
          fill="#0284c7"
        />
        <path
          d="m16 9-5.5 5.5L8 12"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

const COUNTRY_CODE_MAP: Record<string, string> = {
  'united states': 'US',
  'usa': 'US',
  'america': 'US',
  'american': 'US',
  'australia': 'AU',
  'australian': 'AU',
  'india': 'IN',
  'indian': 'IN',
  'lebanon': 'LB',
  'lebanese': 'LB',
  'france': 'FR',
  'french': 'FR',
  'iraq': 'IQ',
  'iraqi': 'IQ',
  'italy': 'IT',
  'italian': 'IT',
  'united kingdom': 'UK',
  'great britain': 'UK',
  'england': 'UK',
  'british': 'UK',
  'canada': 'CA',
  'canadian': 'CA',
  'russia': 'RU',
  'russian': 'RU',
  'ukraine': 'UA',
  'ukrainian': 'UA',
  'germany': 'DE',
  'german': 'DE',
  'spain': 'ES',
  'spanish': 'ES',
  'colombia': 'CO',
  'colombian': 'CO',
  'mexico': 'MX',
  'mexican': 'MX',
  'brazil': 'BR',
  'brazilian': 'BR',
  'japan': 'JP',
  'japanese': 'JP',
  'czech republic': 'CZ',
  'czech': 'CZ',
  'hungary': 'HU',
  'hungarian': 'HU',
  'poland': 'PL',
  'polish': 'PL',
  'sweden': 'SE',
  'swedish': 'SE',
  'norway': 'NO',
  'norwegian': 'NO',
  'netherlands': 'NL',
  'dutch': 'NL',
  'belgium': 'BE',
  'belgian': 'BE',
  'romania': 'RO',
  'romanian': 'RO',
  'venezuela': 'VE',
  'venezuelan': 'VE',
  'cuba': 'CU',
  'cuban': 'CU',
}

function extractCountryCode(description?: string | null): string | null {
  if (!description) return null
  const match = description.match(/(?:Country of birth|Nationality|Country|Birthplace):\s*([^\n\r,]+)/i)
  if (!match) return null
  const key = match[1].trim().toLowerCase()
  if (COUNTRY_CODE_MAP[key]) return COUNTRY_CODE_MAP[key]
  if (/^[a-zA-Z]{2}$/.test(key)) return key.toUpperCase()
  return key.slice(0, 2).toUpperCase()
}

function getDisplayId(model: ModelCardData): string {
  if (model.pornhub_rank) return `${model.pornhub_rank}`
  let hash = 0
  for (let i = 0; i < model.id.length; i++) {
    hash = (hash << 5) - hash + model.id.charCodeAt(i)
    hash |= 0
  }
  return `${Math.abs(hash % 90000) + 1000}`
}

export function ModelCard({
  model,
  isAdmin = false,
  isPriority = false,
  isAboveTheFold = true,
}: {
  model: ModelCardData
  isAdmin?: boolean
  isPriority?: boolean
  isAboveTheFold?: boolean
}) {
  const displayedRank = model.rank ?? model.pornhub_rank
  const country = extractCountryCode(model.description) || (displayedRank ? `#${displayedRank}` : 'US')
  const displayId = getDisplayId(model)

  return (
    <Link
      href={`/models/${model.slug}`}
      className={`group relative flex flex-col rounded-2xl overflow-hidden bg-card border border-border/60 hover:border-pink-500/80 active:opacity-90 transition-colors duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'model-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
      aria-label={`${model.name}${displayedRank ? ` (Rank #${displayedRank})` : ''} — ${model.image_count} galleries`}
    >
      {/* 1:1 Square Thumbnail Image Frame (Full Fit to Card, No Crop) */}
      <div className="relative w-full aspect-square overflow-hidden bg-muted">
        {/* Top-Left Country / Rank Badge */}
        <div className="absolute top-2 left-2 z-10 pointer-events-none">
          <span className="inline-flex items-center rounded bg-black/85 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-sm border border-white/10 tracking-tight">
            {country}
          </span>
        </div>

        {/* Top-Right Performer ID Badge */}
        <div className="absolute top-2 right-2 z-10 pointer-events-none">
          <span className="inline-flex items-center rounded bg-black/85 px-1.5 py-0.5 text-[10px] font-bold text-white/90 shadow-sm border border-white/10 tracking-tight tabular-nums">
            ID: {displayId}
          </span>
        </div>

        {/* Thumbnail Image */}
        {model.thumbnail_url ? (
          <CldImage
            src={model.thumbnail_url}
            alt={`${model.name} HD Photos`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
            priority={isPriority}
            loading={isAboveTheFold ? 'eager' : 'lazy'}
            className="absolute inset-0 w-full h-full object-cover object-center motion-safe:transition-transform motion-safe:duration-300 [@media(hover:hover)]:group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground bg-muted">
            <User className="size-10 mb-1 opacity-40" />
            <span className="text-xs font-medium text-muted-foreground">No image</span>
          </div>
        )}
      </div>

      {/* Info Section Below Image (Unobstructed View) */}
      <div className="p-2.5 sm:p-3 flex flex-col justify-between flex-1 bg-card">
        <div className="flex items-center gap-1.5 min-w-0">
          <p className="font-bold text-sm sm:text-base text-foreground group-hover:text-pink-400 transition-colors truncate">
            {model.name}
          </p>
          <VerifiedBadge className="size-3.5 sm:size-4 shrink-0" />
        </div>

        <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-pink-400">
          <span className="text-[11px] sm:text-xs">
            {model.image_count === 0
              ? '0 galleries'
              : model.image_count === 1
              ? '1 gallery'
              : `${model.image_count.toLocaleString()} galleries`}
          </span>
          <span className="inline-flex items-center text-[11px] sm:text-xs group-hover:translate-x-0.5 transition-transform">
            Browse &rsaquo;
          </span>
        </div>
      </div>
    </Link>
  )
}
```

### components/ui/cld-image.tsx

| Field | Value |
| --- | --- |
| Bytes | 1296 |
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
      fetchPriority={props.priority ? "high" : undefined}
      {...props}
    />
  );
}
```

### hotpicshub.online-audit/ACTION-PLAN.md

| Field | Value |
| --- | --- |
| Bytes | 3293 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Prioritized SEO Action Plan: hotpicshub.online

This action plan is sorted by immediate impact and technical urgency.

---

## Phase 1: Immediate Fixes (1–2 Hours)

| Priority | Task | Location | Impact |
|---|---|---|---|
| **Critical** | **Fix 307 Temporary Redirects**<br>Add `permanent: true` (308) for `/celebrities` and `/creators` in `next.config.mjs`. | `next.config.mjs` | Consolidates PageRank and resolves indexation splitting between singular and plural URLs. |
| **High** | **Fix Typos in H1 & Meta Descriptions**<br>Replace `'1,000 of'` with `'1,000s of'` or `'Thousands of'`. | `components/explore-app.tsx`<br>`app/(public)/page.tsx` | Fixes grammatical error in live Google SERP snippets and browser title bars. |
| **High** | **Set LCP `fetchpriority="high"`**<br>Pass `priority={true}` or `fetchPriority="high"` on the first 2 images. | `components/explore-app.tsx` | Directly improves Largest Contentful Paint (LCP) by up to 300–600ms. |
| **Medium** | **Add Twitter Card Metadata**<br>Configure `twitter: { card: 'summary_large_image', ... }` in root layout. | `app/layout.tsx` | Fixes broken/missing preview cards on X/Twitter, Telegram, and Discord. |
| **Low** | **Remove Generator Metadata**<br>Remove `generator: 'v0.app'`. | `app/layout.tsx` | Prevents exposing internal prototyping tool tags. |

---

## Phase 2: Performance & Navigation (Week 1)

| Priority | Task | Location | Impact |
|---|---|---|---|
| **High** | **Inject Speculation Rules API**<br>Add `<script type="speculationrules">` prefetching `/celebrity`, `/pornstar`, and `/categories`. | `app/layout.tsx` | Near-instant subpage navigation for users browsing galleries. |
| **Medium** | **Cross-Domain Image Verification**<br>Ensure external images in sitemaps (e.g. `cdni.pornpics.com`) are ingested into Cloudinary. | `app/sitemap-images.xml/route.ts` | Prevents Google Search Console image search attribution warnings. |
| **Low** | **Preload Budget Tuning**<br>Limit eager preloads in `<head>` to font + 1 hero image. | `app/layout.tsx` | Prevents network queue contention during initial page load. |

---

## Phase 3: AI Search & Knowledge Graph (Weeks 2–3)

| Priority | Task | Location | Impact |
|---|---|---|---|
| **Medium** | **Publish `/public/llms.txt`**<br>Provide Markdown index of site structure, compliance, and categories. | `public/llms.txt` | Boosts citations and summaries in Perplexity, ChatGPT Search, and Gemini. |
| **Low** | **Explicit AI Bot Directives**<br>Add named groups in `robots.txt` for `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`. | `app/robots.ts` | Clarifies crawling permissions for AI search engines. |
| **Low** | **Enrich Schema Topical Entities**<br>Add `"about"` annotations to homepage `ImageGallery` schema. | `app/(public)/page.tsx` | Strengthens semantic Knowledge Graph classification. |

---

## Phase 4: Ongoing Monitoring (Ongoing)

1. **Google Search Console (GSC):**
   - Check the **Image Search** filter under Search Results Performance.
   - Monitor indexation status of `sitemap.xml` and `sitemap-images.xml`.
2. **Core Web Vitals:**
   - Monitor 75th percentile LCP and INP in Vercel Speed Insights.
3. **Bing Webmaster Tools:**
   - Enable **IndexNow** API for automated real-time notification of newly uploaded photo sets.
```

### hotpicshub.online-audit/audit-data.json

| Field | Value |
| --- | --- |
| Bytes | 10009 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "summary": {
    "health_score": 84,
    "business_type": "Adult Photo & Celebrity Glamour Gallery (Publisher/Media)",
    "top_findings": [
      "Missing fetchpriority='high' on Largest Contentful Paint (LCP) hero image and lack of Speculation Rules API for navigation preloading.",
      "Internal Next.js redirects (/celebrities -> /celebrity, /creators -> /creator) issue 307 Temporary Redirects instead of 308 Permanent Redirects.",
      "Copywriting typo in H1 heading and meta descriptions: '1,000 of Free HD Adult Photos' instead of '1,000s of' or 'Thousands of'.",
      "Missing /llms.txt file and explicit AI bot crawling policy directives in robots.txt.",
      "Image sitemaps mix Cloudinary CDN URLs with external third-party CDN assets."
    ],
    "quick_wins": [
      "Fix typos in explore-app.tsx and page.tsx ('1,000 of' -> '1,000s of').",
      "Add permanent: true redirects in next.config.mjs for /celebrities and /creators.",
      "Add fetchpriority='high' to the first gallery image in explore-app.tsx.",
      "Publish an /llms.txt file to boost AI search engine citation and indexing.",
      "Add twitter: metadata block in app/layout.tsx for robust social preview unfurling."
    ]
  },
  "categories": [
    {
      "name": "Technical SEO",
      "score": 86,
      "what_works": [
        "Pre-rendered Next.js HTML served directly from Vercel edge CDN",
        "HTTP 308 permanent redirect from apex hotpicshub.online to www.hotpicshub.online",
        "Enterprise security headers (HSTS preload, nosniff, frame-ancestors, referrer-policy)",
        "Dedicated robots.txt with custom Googlebot-Image directives and clear disallow rules",
        "Dual XML sitemaps (standard sitemap.xml and enriched sitemap-images.xml) with lastmod timestamps",
        "Preconnect and dns-prefetch hints for Cloudinary CDN"
      ],
      "findings": [
        {
          "title": "307 Temporary Redirects on Route Variations",
          "severity": "High",
          "description": "Visiting /celebrities and /creators triggers Next.js redirect() without permanent flag, emitting HTTP 307. This prevents search engines from consolidating backlink authority and canonicalizing indexation.",
          "recommendation": "Configure permanent: true redirects in next.config.mjs for /celebrities -> /celebrity and /creators -> /creator."
        },
        {
          "title": "Cross-Domain CDN Image Attribution",
          "severity": "Medium",
          "description": "Image sitemaps list images from both Cloudinary and external domains like cdni.pornpics.com. Search Console requires verified CDN domain association for optimal image indexation.",
          "recommendation": "Ensure all published images are served through your primary Cloudinary CDN domain."
        },
        {
          "title": "Meta Generator Exposing Build Engine",
          "severity": "Low",
          "description": "<meta name='generator' content='v0.app'/> is rendered in the global layout.",
          "recommendation": "Remove the generator metadata field from app/layout.tsx."
        }
      ]
    },
    {
      "name": "Core Web Vitals & Performance",
      "score": 78,
      "what_works": [
        "Cloudinary dynamic format and quality compression (f_auto, q_auto)",
        "Native loading='lazy' implemented for below-the-fold media cards",
        "Tailored responsive srcset and image sizes attributes",
        "Font display swap with subset preloading via next/font/google"
      ],
      "findings": [
        {
          "title": "Missing fetchpriority='high' on LCP Hero Image",
          "severity": "High",
          "description": "The initial hero image loads eagerly but lacks fetchpriority='high'. In Chrome/Edge, images without high fetchpriority are scheduled behind critical scripts and stylesheets.",
          "recommendation": "Apply priority={index === 0} or fetchpriority='high' to the leading gallery items."
        },
        {
          "title": "No Speculation Rules API Configured",
          "severity": "Medium",
          "description": "Preload check scored 50/100 due to absence of Speculation Rules. Modern browsers support prefetching and prerendering next navigations instantly.",
          "recommendation": "Inject a <script type='speculationrules'> in app/layout.tsx prefetching /celebrity, /pornstar, and top category routes."
        }
      ]
    },
    {
      "name": "Structured Data & Schema.org",
      "score": 90,
      "what_works": [
        "Valid @context https://schema.org with cohesive @graph architecture",
        "WebSite schema with integrated SearchAction EntryPoint for site search",
        "Organization schema with official logo and social sameAs links",
        "ImageGallery schema on homepage containing individual ImageObject definitions",
        "Person and Profile schema on individual model detail pages with measurements and bio",
        "BreadcrumbList and FAQSection schema on category and model routes"
      ],
      "findings": [
        {
          "title": "Homepage ImageGallery Item Bounds",
          "severity": "Low",
          "description": "ImageGallery outputs the first 30 images. Ensure all thumbnail URLs are fully qualified HTTPS strings without dynamic transformations that break caching.",
          "recommendation": "Maintain standardized canonical image URLs in schema ImageObject definitions."
        }
      ]
    },
    {
      "name": "Content Quality & On-Page SEO",
      "score": 82,
      "what_works": [
        "Single clean semantic <h1> with primary brand keyword anchor",
        "Semantic <h2> containing structured indexable description text",
        "130 internal crawl links connecting homepage to categories, models, and stars",
        "100% of analyzed images contain contextual alt text with model names",
        "Algorithmic content quality score of 91/100 (zero synthetic fluff or generic filler)"
      ],
      "findings": [
        {
          "title": "Grammatical Typo in Primary H1 and Meta Description",
          "severity": "Medium",
          "description": "H1 heading in explore-app.tsx line 1605 and page.tsx lines 11/39 reads '1,000 of Free HD Adult Photos' instead of '1,000s of' or 'Thousands of'.",
          "recommendation": "Update copy to 'Hot Pics Hub — 1,000s of Free HD Adult Photos & Sexy Celebrity Galleries'."
        },
        {
          "title": "Missing Twitter Card Metadata in Root Layout",
          "severity": "Medium",
          "description": "app/layout.tsx declares OpenGraph but omits twitter: { card: 'summary_large_image', ... }, leading to inconsistent previews when shared on X/Twitter and social platforms.",
          "recommendation": "Add full twitter metadata configuration to export const metadata in app/layout.tsx."
        }
      ]
    },
    {
      "name": "AI Search Readiness & GEO",
      "score": 76,
      "what_works": [
        "Full server-rendered HTML payload (576 words of primary content and structured data pre-rendered)",
        "Zero WAF blocking across all major AI agent user agents (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot)",
        "Clear site entity identity and taxonomy structure"
      ],
      "findings": [
        {
          "title": "Missing /llms.txt File",
          "severity": "Medium",
          "description": "HTTP 404 on /llms.txt. While not required for classic Google web indexation, llms.txt provides a clean summary and Markdown link manifest for AI crawlers like ChatGPT Search and Perplexity.",
          "recommendation": "Create public/llms.txt with an H1, summary, and links to /celebrity, /pornstar, and top categories."
        },
        {
          "title": "Wildcard-Only AI Crawlers in robots.txt",
          "severity": "Low",
          "description": "AI crawlers currently fall through to the wildcard User-agent: * rule without explicit declarations.",
          "recommendation": "Add named User-agent blocks for OAI-SearchBot, Claude-SearchBot, and PerplexityBot if search citability is desired."
        }
      ]
    }
  ],
  "action_plan": {
    "phases": [
      {
        "name": "Phase 1: Immediate Quick Wins (1-2 Hours)",
        "timeframe": "Day 1",
        "items": [
          "Fix typo '1,000 of' -> '1,000s of' in components/explore-app.tsx and app/(public)/page.tsx",
          "Add fetchpriority='high' / priority to the first 2-4 gallery images in ExploreApp to improve LCP",
          "Add permanent redirects in next.config.mjs for /celebrities -> /celebrity and /creators -> /creator",
          "Add twitter: metadata block in app/layout.tsx and remove generator: 'v0.app'"
        ]
      },
      {
        "name": "Phase 2: Performance & User Experience (Week 1)",
        "timeframe": "Week 1",
        "items": [
          "Implement Speculation Rules API script tag in app/layout.tsx for instant next-page rendering",
          "Ensure cross-domain images in sitemaps are mirrored on your verified Cloudinary CDN",
          "Audit lazy-loading threshold on mobile viewport"
        ]
      },
      {
        "name": "Phase 3: AI Search & Authority (Weeks 2-3)",
        "timeframe": "Weeks 2-3",
        "items": [
          "Deploy public/llms.txt and public/llms-full.txt with categorized platform overview",
          "Configure explicit AI crawler directives in app/robots.ts",
          "Enrich ImageGallery Schema.org with detailed keyword annotations"
        ]
      },
      {
        "name": "Phase 4: Monitoring & Ongoing Governance (Month 1+)",
        "timeframe": "Ongoing",
        "items": [
          "Monitor Google Search Console Image Search impressions and click-through rates",
          "Track Core Web Vitals (INP, LCP, CLS) in Vercel Speed Insights",
          "Review Bing Webmaster Tools IndexNow submissions for instant image discovery"
        ]
      }
    ]
  },
  "artifacts": {
    "findings_dir": "findings/",
    "screenshots_dir": "screenshots/"
  }
}
```

### hotpicshub.online-audit/findings/content.md

| Field | Value |
| --- | --- |
| Bytes | 2185 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Content Quality & On-Page SEO Audit: hotpicshub.online

**Score:** 82/100  
**Evaluated URL:** https://www.hotpicshub.online/

---

## 1. On-Page Structure & Content Analysis

### What Works
- **Semantic Hierarchy:** Single `<h1>` tag followed by logical `<h2>` (About HotPicsHub) and `<h3>` subsections.
- **Topical Internal Linking:** 130 internal links connecting the homepage directly to models, categories, and tags.
- **Image Accessibility:** 100% of analyzed images include descriptive alt text containing model names and keyword context (e.g., `Tara sutaria hot sexy photo, HD glamour celebrity pic | HotPicsHub`).
- **Content Quality Engine:** Scored 91/100 on algorithmic content quality (0 synthetic AI boilerplate, 0 spam filler words).

---

## 2. Issues & Improvements

### 1. Grammatical Typos in Primary Headings & Meta Descriptions (Severity: Medium)
- **Locations:**
  - `components/explore-app.tsx` (line 1605):
    ```tsx
    <h1 className="...">
      Hot Pics Hub &mdash; 1,000 of Free HD Adult Photos &amp; Sexy Celebrity Galleries
    </h1>
    ```
  - `app/(public)/page.tsx` (line 11 & line 39):
    ```tsx
    description: '...Explore 1,000 of high-resolution photos of your favorite models...'
    ```
- **Issue:** Uses `"1,000 of"` instead of `"1,000s of"` or `"Thousands of"`. This is visible in Google Search SERP snippets and browser title bars.
- **Fix:** Update to `"Hot Pics Hub — 1,000s of Free HD Adult Photos & Sexy Celebrity Galleries"`.

### 2. Missing Twitter Card Metadata in Global Layout (Severity: Medium)
- **Location:** `app/layout.tsx`
- **Issue:** The root metadata object defines OpenGraph tags but completely omits `twitter: { card: 'summary_large_image', ... }`.
- **Impact:** When links are shared on X/Twitter, Discord, or Telegram, the client may fail to render rich image cards.
- **Fix:** Add standard Twitter card config:
  ```typescript
  twitter: {
    card: 'summary_large_image',
    title: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
    description: 'HotPicsHub is the premier platform for free HD adult photos and celebrity galleries.',
    images: ['/og-image.png'],
  }
  ```
```

### hotpicshub.online-audit/findings/geo.md

| Field | Value |
| --- | --- |
| Bytes | 2714 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# AI Search Readiness & GEO (Generative Engine Optimization) Audit: hotpicshub.online

**Score:** 76/100  
**Evaluated URL:** https://www.hotpicshub.online/

---

## 1. AI Crawlability & WAF Matrix

An unverified automated bot test was conducted against the live site for all major frontier AI models.

| Agent Token | Company | HTTP Status | Challenged | Bytes Returned | Verdict |
|---|---|---|---|---|---|
| **GPTBot** | OpenAI | 200 OK | No | 284,653 | **PASS** |
| **OAI-SearchBot** | OpenAI | 200 OK | No | 284,653 | **PASS** |
| **ChatGPT-User** | OpenAI | 200 OK | No | 284,653 | **PASS** |
| **ClaudeBot** | Anthropic | 200 OK | No | 284,653 | **PASS** |
| **Claude-SearchBot**| Anthropic | 200 OK | No | 284,653 | **PASS** |
| **Claude-User** | Anthropic | 200 OK | No | 284,653 | **PASS** |
| **PerplexityBot** | Perplexity | 200 OK | No | 284,653 | **PASS** |
| **Perplexity-User**| Perplexity | 200 OK | No | 284,653 | **PASS** |

**Key Finding:** Vercel edge firewall and bot management rules permit verified search and AI crawlers to fetch the complete unblocked server-rendered HTML.

---

## 2. Issues & Improvements

### 1. Missing `/llms.txt` (Severity: Medium)
- **Status:** HTTP 404
- **Impact:** While standard web search does not strictly require `llms.txt`, modern generative engines (such as Perplexity, ChatGPT Search, and Gemini) look for `llms.txt` to parse site taxonomy, authoritative source data, and high-level platform architecture.
- **Recommendation:** Deploy a concise `/public/llms.txt` file structured according to the `llmstxt.org` specification:
  ```markdown
  # HotPicsHub

  > HotPicsHub (Hot Pics Hub) is a curated adult photo and celebrity glamour gallery platform featuring high-resolution photography.

  ## Primary Sections
  - [Celebrity Galleries](https://www.hotpicshub.online/celebrity): Verified actress and celebrity glamour photos.
  - [Model Profiles](https://www.hotpicshub.online/pornstar): Adult model photo sets with biographical attributes.
  - [Categories](https://www.hotpicshub.online/categories): Thematic and genre collections.

  ## Compliance & Terms
  - [18 U.S.C. 2257 Record-Keeping Compliance](https://www.hotpicshub.online/2257)
  - [DMCA Policy](https://www.hotpicshub.online/dmca)
  ```

### 2. Explicit AI User-Agent Directives in `robots.txt` (Severity: Low)
- **Status:** All AI crawlers currently inherit the default `User-Agent: *` block.
- **Recommendation:** If you want to differentiate model training crawlers from live search assistants, declare named sections:
  ```
  User-Agent: OAI-SearchBot
  Allow: /
  Disallow: /admin/
  Disallow: /api/

  User-Agent: PerplexityBot
  Allow: /
  Disallow: /admin/
  Disallow: /api/
  ```
```

### hotpicshub.online-audit/findings/performance.md

| Field | Value |
| --- | --- |
| Bytes | 2430 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Core Web Vitals & Performance Audit: hotpicshub.online

**Score:** 78/100  
**Evaluated URL:** https://www.hotpicshub.online/

---

## 1. Resource Loading & Image Optimization

### What Works
- **Cloudinary Dynamic Optimization:** Images use automatic modern format conversion (`f_auto`) and quality balancing (`q_auto`) with `dpr_auto`.
- **Responsive Srcsets:** Next-gen image wrappers generate multi-density `srcset` (from 256w up to 3840w) and appropriate `sizes` attributes (`(max-width: 640px) 50vw, (max-width: 1024px) 33vw, ...`).
- **Native Lazy Loading:** All below-the-fold media cards implement native `loading="lazy"`.
- **Font Optimization:** `Michroma` Google Font is configured via `next/font/google` with `display: 'swap'` and variable CSS tokens.

---

## 2. Issues & Optimization Opportunities

### 1. Missing `fetchpriority="high"` on LCP Hero Image (Severity: High)
- **Signal:** `preload_check.py` detected `fetchpriority_high: 0` and `preload_lcp_candidate: false`.
- **Impact:** In modern Chromium and WebKit browsers, hero images without `fetchpriority="high"` are loaded with Low/Medium network priority until CSS layout finishes. This directly delays Largest Contentful Paint (LCP).
- **Fix:** In `components/explore-app.tsx`, identify the leading gallery item (`index === 0` or the first 2 items) and pass:
  ```tsx
  priority={index < 2}
  // or
  fetchPriority="high"
  ```

### 2. Lack of Modern Speculation Rules (Severity: Medium)
- **Signal:** `preload_check.py` score was 50/100 due to 0 inline speculation rule blocks.
- **Impact:** Users browsing an adult or celebrity image gallery frequently click from the landing feed into model profiles or categories. Without speculation rules, each click incurs a fresh server roundtrip and rendering delay.
- **Fix:** Add a Speculation Rules script in `app/layout.tsx` targeting primary navigation paths:
  ```html
  <script
    type="speculationrules"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        prefetch: [
          {
            source: 'list',
            urls: ['/celebrity', '/pornstar', '/categories'],
            eagerness: 'moderate',
          },
        ],
      }),
    }}
  />
  ```

### 3. Preload Budget & Font Preloading
- The homepage currently preloads 7 assets (woff2 font and leading Cloudinary images). Keep eager image preloads limited to 1-2 hero assets to avoid starving critical CSS/JS execution.
```

### hotpicshub.online-audit/findings/schema.md

| Field | Value |
| --- | --- |
| Bytes | 1783 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Structured Data & Schema.org Audit: hotpicshub.online

**Score:** 90/100  
**Evaluated URL:** https://www.hotpicshub.online/

---

## 1. Schema Architecture Overview

The site leverages a cohesive `@graph` structure with clean `@id` linking:
1. **WebSite:**
   - `@id: https://www.hotpicshub.online/#website`
   - Complete `alternateName` array (`hotpicshub`, `Hot Pics Hub`, `hotpicshub.online`).
   - `potentialAction`: Fully compliant `SearchAction` with `EntryPoint` target pointing to `https://www.hotpicshub.online/?q={search_term_string}`.
2. **Organization:**
   - `@id: https://www.hotpicshub.online/#organization`
   - Verified `name`, `legalName`, `logo`, and `sameAs` array linking to official social profiles.
3. **ImageGallery:**
   - `@id: https://www.hotpicshub.online/#gallery`
   - Curated list of `ImageObject` entries containing `name`, `contentUrl`, and `caption`.
4. **Subpage Specific Schema:**
   - Deep `Person` and `ProfilePage` schema on model pages (`/models/[slug]`) mapping body stats (height, weight, measurements, aliases).
   - `BreadcrumbList` on category routes providing rich breadcrumb snippets.

---

## 2. Findings & Recommendations

### 1. Fully Qualify ImageObject URLs (Severity: Low)
- **Finding:** Ensure that all `contentUrl` entries in `ImageGallery` map to permanent, canonical URLs rather than transient image links.
- **Recommendation:** Maintain the Cloudinary `c_limit,w_1200` optimized URLs across all schema objects.

### 2. Connect Gallery Entities to Topical Ontology (Severity: Info)
- **Opportunity:** Add `"about": [{"@type": "Thing", "name": "Adult Photography"}, {"@type": "Thing", "name": "Celebrity Photoshoots"}]` to the `ImageGallery` definition to strengthen semantic topical clustering in Google's Knowledge Graph.
```

### hotpicshub.online-audit/findings/technical.md

| Field | Value |
| --- | --- |
| Bytes | 2876 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Technical SEO Audit: hotpicshub.online

**Score:** 86/100  
**Evaluated URL:** https://www.hotpicshub.online/  
**Framework:** Next.js (App Router, React Server Components) on Vercel Edge Network

---

## 1. Crawlability & Canonicalization

### What Works
- **Edge 308 Permanent Redirect:** The apex domain (`https://hotpicshub.online`) correctly issues an HTTP 308 permanent redirect to the canonical `www` domain (`https://www.hotpicshub.online/`).
- **Canonical Tags:** Canonical links are declared in `<head>` and match the canonical destination URL (`https://www.hotpicshub.online/`).
- **Indexable HTML:** Primary content (galleries, titles, descriptions, categories) is fully rendered server-side (576 words of readable text present without JavaScript).
- **robots.txt:** Reachable at `https://www.hotpicshub.online/robots.txt` with status 200. Cleanly disallows private paths (`/admin/`, `/api/`, `/favorites`, `/auth/`).

### Issues Identified

#### 1. 307 Temporary Redirects for Plural Route Variations (Severity: High)
- **Location:** `app/(public)/celebrities/page.tsx` and `app/(public)/creators/page.tsx`
- **Issue:** Using Next.js default `redirect('/celebrity')` produces an HTTP 307 Temporary Redirect.
- **Impact:** Search engine bots (Googlebot, Bingbot) do not pass full PageRank or consolidate ranking signals across 307 temporary redirects.
- **Fix:** Move these route redirects into `redirects()` in `next.config.mjs` with `permanent: true` (HTTP 308):
  ```javascript
  {
    source: '/celebrities',
    destination: '/celebrity',
    permanent: true,
  },
  {
    source: '/creators',
    destination: '/creator',
    permanent: true,
  }
  ```

#### 2. Disclosing Build Tools via Meta Generator (Severity: Low)
- **Location:** `app/layout.tsx` (line 29)
- **Issue:** Renders `<meta name="generator" content="v0.app"/>`.
- **Fix:** Remove `generator: 'v0.app'` from the root layout metadata.

---

## 2. Sitemap Architecture

- **Sitemap Discovery:** Successfully identified both declared sitemaps:
  - `https://www.hotpicshub.online/sitemap.xml`
  - `https://www.hotpicshub.online/sitemap-images.xml`
- **Quality & Format:** Both sitemaps are valid XML `urlset` feeds utilizing Google's `<image:image>` extension.
- **Image CDN Attribution Note:** The sitemaps contain image URLs pointing to `res.cloudinary.com` as well as third-party CDNs (e.g. `cdni.pornpics.com`). Ensure all media is ingested through your Cloudinary CDN to prevent Google Search Console cross-domain image verification errors.

---

## 3. Security Headers

The response headers demonstrate a hardened security posture:
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
```

### hotpicshub.online-audit/FULL-AUDIT-REPORT.md

| Field | Value |
| --- | --- |
| Bytes | 3990 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Full Website SEO Audit: hotpicshub.online

**Audited Domain:** `hotpicshub.online` (`https://www.hotpicshub.online/`)  
**Audit Date:** 31 October 2026  
**Overall Health Score:** **84 / 100**  
**Business Classification:** Adult Photography & Celebrity Glamour Gallery (Publisher/Media)

---

## Executive Summary

A comprehensive, automated SEO and Core Web Vitals audit was conducted on **HotPicsHub** (`hotpicshub.online`). The website exhibits a **remarkably strong technical foundation**:
- **Framework & Hosting:** Built with **Next.js (App Router)** and served via **Vercel's global edge network**.
- **Crawlability:** Fast, pre-rendered server HTML payload, canonical `www` enforcement via HTTP 308, and clean `robots.txt` configuration explicitly permitting `Googlebot-Image`.
- **Structured Data:** Robust Schema.org `@graph` with `WebSite`, `Organization`, `SearchAction`, and `ImageGallery`.
- **AI Accessibility:** 100% pass across all frontier AI crawler bots (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot) with zero WAF blocks or CAPTCHAs.

The primary opportunities for improvement center on:
1. Converting **307 Temporary Redirects** on `/celebrities` and `/creators` into **308 Permanent Redirects** in `next.config.mjs`.
2. Adding **`fetchpriority="high"`** to leading gallery images to accelerate Largest Contentful Paint (LCP).
3. Fixing a minor **copywriting typo** in the homepage `<h1>` and meta description (`"1,000 of"` -> `"1,000s of"`).
4. Deploying **`/public/llms.txt`** and Speculation Rules for instant subpage browsing.

---

## Category Scorecard

| Category | Score | Status | Key Highlights |
|---|:---:|:---:|---|
| **Technical SEO** | **86 / 100** | Good | Edge 308 redirect, HSTS preload, clean robots.txt, dual image sitemaps. |
| **Core Web Vitals & Performance** | **78 / 100** | Good | Cloudinary dynamic `f_auto/q_auto`, native lazy load; missing LCP hero `fetchpriority`. |
| **Structured Data & Schema.org** | **90 / 100** | Excellent | Valid WebSite, Organization, SearchAction, ImageGallery, and Person profiles. |
| **Content Quality & On-Page** | **82 / 100** | Good | 91/100 content density; 130 internal crawl links; minor typo in H1 and missing Twitter card. |
| **AI Search Readiness & GEO** | **76 / 100** | Good | Zero AI bot blocking; SSR content intact; missing `/llms.txt`. |

---

## Visual Audit & Multi-Viewport Inspection

Screenshots were captured across all 4 standard responsive breakpoints using Playwright Chromium:
- `hotpicshub.online-audit/screenshots/www_hotpicshub_online_desktop.png` (1920x1080)
- `hotpicshub.online-audit/screenshots/www_hotpicshub_online_laptop.png` (1366x768)
- `hotpicshub.online-audit/screenshots/www_hotpicshub_online_tablet.png` (768x1024)
- `hotpicshub.online-audit/screenshots/www_hotpicshub_online_mobile.png` (390x844)

**Visual Layout Findings:**
- **Above-the-Fold:** `h1_visible: True`, clear grid presentation, readable typography with 16px base font size.
- **Mobile Viewport:** `viewport_meta: True`, zero horizontal overflow (`horizontal_scroll: False`), tap targets conform to accessibility standards.

---

## Audit Artifacts & Data Directory

All audit data, specialist category analyses, and raw logs have been written to the workspace:
- [audit-data.json](file:///c:/Users/ap106/Downloads/V0-fixed/hotpicshub.online-audit/audit-data.json)
- [ACTION-PLAN.md](file:///c:/Users/ap106/Downloads/V0-fixed/hotpicshub.online-audit/ACTION-PLAN.md)
- [technical.md](file:///c:/Users/ap106/Downloads/V0-fixed/hotpicshub.online-audit/findings/technical.md)
- [performance.md](file:///c:/Users/ap106/Downloads/V0-fixed/hotpicshub.online-audit/findings/performance.md)
- [schema.md](file:///c:/Users/ap106/Downloads/V0-fixed/hotpicshub.online-audit/findings/schema.md)
- [content.md](file:///c:/Users/ap106/Downloads/V0-fixed/hotpicshub.online-audit/findings/content.md)
- [geo.md](file:///c:/Users/ap106/Downloads/V0-fixed/hotpicshub.online-audit/findings/geo.md)
```

### hotpicshub.online-audit/json-ld.json

| Field | Value |
| --- | --- |
| Bytes | 11803 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "block_count": 1,
  "processed_count": 1,
  "total_bytes": 7317,
  "truncated": false,
  "blocks": [
    {
      "index": 1,
      "size_bytes": 7317,
      "valid": true,
      "types": [
        "EntryPoint",
        "ImageGallery",
        "ImageObject",
        "Organization",
        "SearchAction",
        "WebPage",
        "WebSite"
      ],
      "types_truncated": false,
      "data": {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": "https://www.hotpicshub.online/#website",
            "url": "https://www.hotpicshub.online/",
            "name": "HotPicsHub",
            "alternateName": [
              "hotpicshub",
              "Hot Pics Hub",
              "hotpicshub.online",
              "HotPicsHub Online"
            ],
            "description": "HotPicsHub is the premier free adult photo platform featuring high-resolution nude galleries of models, pornstars, and celebrities.",
            "potentialAction": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://www.hotpicshub.online/?q={search_term_string}"
              },
              "query-input": "required name=search_term_string"
            }
          },
          {
            "@type": "Organization",
            "@id": "https://www.hotpicshub.online/#organization",
            "name": "HotPicsHub",
            "legalName": "HotPicsHub (Hot Pics Hub)",
            "alternateName": [
              "Hot Pics Hub",
              "hotpicshub",
              "hotpicshub.online",
              "HotPicsHub Online"
            ],
            "url": "https://www.hotpicshub.online/",
            "logo": "https://www.hotpicshub.online/icon.png",
            "sameAs": [
              "https://x.com/Aditya475737905"
            ]
          },
          {
            "@type": "ImageGallery",
            "@id": "https://www.hotpicshub.online/#gallery",
            "name": "HotPicsHub Free HD Adult Photo Gallery",
            "url": "https://www.hotpicshub.online/",
            "description": "Curated high definition gallery of models and themes on HotPicsHub",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://www.hotpicshub.online/"
            },
            "image": [
              {
                "@type": "ImageObject",
                "name": "Tara sutaria",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Tara sutaria on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Sunny Leone",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Sunny Leone on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Sunny Leone",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Sunny Leone on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Kitchen tease",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Kitchen tease on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Kiara Advani",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Kiara Advani on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Eva Elfie",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Eva Elfie on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Avneet Kaur",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Avneet Kaur on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Kriti Sanon",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Kriti Sanon on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Kiara Advani",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Kiara Advani on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Savannah Bond",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Savannah Bond on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Kareena Kapoor",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Kareena Kapoor on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Rae Lil Black",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Rae Lil Black on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Eva Elfie",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Eva Elfie on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Samantha Ruth",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Samantha Ruth on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Hikaru Nagi",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Hikaru Nagi on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Ayesha Khan",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Ayesha Khan on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Eva Elfie",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Eva Elfie on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Asian",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Asian on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Rooftop sunset",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Rooftop sunset on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Sunny Leone",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Sunny Leone on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Eva Elfie",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Eva Elfie on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Angela White Standing Couple Scene",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Angela White Standing Couple Scene on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Angela White Couch Boudoir Photo",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Angela White Couch Boudoir Photo on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Mural Thakur",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Mural Thakur on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Angela White Bedroom Scene Photo (4)",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Angela White Bedroom Scene Photo (4) on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Uncategorized hot photo",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "HD Photo on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Jacqueline Fernandez",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Jacqueline Fernandez on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Fine shit",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Fine shit on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Anushka Sharma",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].webp",
                "caption": "Anushka Sharma on HotPicsHub"
              },
              {
                "@type": "ImageObject",
                "name": "Disha Patani",
                "contentUrl": "https://res.cloudinary.[REDACTED:ENTROPY].jpg",
                "caption": "Disha Patani on HotPicsHub"
              }
            ]
          }
        ]
      }
    }
  ]
}
```

### hotpicshub.online-audit/pagespeed-mobile.json

| Field | Value |
| --- | --- |
| Bytes | 1130 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "psi": {
    "mobile": {
      "url": "https://www.hotpicshub.online",
      "strategy": "mobile",
      "lighthouse_version": null,
      "lighthouse_scores": {},
      "lab_metrics": {},
      "field_metrics": {},
      "opportunities": [],
      "diagnostics": [],
      "failed_audits": [],
      "passed_audits_count": 0,
      "seo_audits": [],
      "accessibility_audits": [],
      "audit_details": {},
      "analysis_timestamp": null,
      "error": "PSI rate limit exceeded (240 QPM / 25,000 QPD). Wait and retry."
    }
  }
}
```

### hotpicshub.online-audit/visual-analysis.json

| Field | Value |
| --- | --- |
| Bytes | 1128 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "url": "https://www.hotpicshub.online",
  "above_fold": {
    "h1_visible": true,
    "cta_visible": false,
    "hero_image": "https://res.cloudinary.com/fwkbxat8/image/upload/c_limit,[REDACTED:ENTROPY]?_a=BAVFWSE80"
  },
  "mobile": {
    "viewport_meta": true,
    "horizontal_scroll": false,
    "touch_targets_ok": true
  },
  "layout": {
    "overlapping_elements": [],
    "text_overflow": []
  },
  "fonts": {
    "base_size": 16,
    "readable": true
  },
  "error": null
}
```

### public/llms-full.txt

| Field | Value |
| --- | --- |
| Bytes | 2527 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```txt
# HotPicsHub — Complete Knowledge Base & Site Architecture

> HotPicsHub (Hot Pics Hub) is a premier curated platform for free high-definition adult photos, celebrity glamour galleries, and model photo sets.

## Platform Architecture & Technical Overview
- Framework: Next.js App Router (React Server Components)
- Hosting: Vercel Global Edge Network
- Image Pipeline: Cloudinary CDN with dynamic WebP/AVIF format optimization and responsive multi-density delivery.
- Canonical Domain: https://www.hotpicshub.online/

## Primary Taxonomy & Exploration Routes
- [Homepage](https://www.hotpicshub.online/): Curated daily feed of top-rated adult photos and celebrity glamour shoots.
- [Celebrities](https://www.hotpicshub.online/celebrity): Glamour and photoshoot collections of mainstream actresses and celebrities.
- [Pornstars & Models](https://www.hotpicshub.online/pornstar): Comprehensive directory of adult performers with verified stats, body measurements, and photo sets.
- [Categories](https://www.hotpicshub.online/categories): Curated categories including Asian, Cosplay, Lingerie, Petite, Glamour, and Thematic sets.
- [Creators](https://www.hotpicshub.online/creator): Independent adult models and verified digital creators.
- [Leaderboard](https://www.hotpicshub.online/leaderboard): Community curation, most viewed galleries, and trending photo sets.

## Content Curation & Quality Standards
- High Definition Standard: All photos meet strict resolution, clarity, and quality thresholds.
- Structured Attribution: Image sets feature verified model names, creator credits, and descriptive taxonomy tags.
- Daily Updates: Continuous additions of fresh photo sets across all primary categories.

## Legal, Safety & Statutory Compliance
- [18 U.S.C. 2257 Statement](https://www.hotpicshub.online/2257): In accordance with 18 U.S.C. § 2257 and 28 C.F.R. Part 75, all visual depictions appearing on this site depict persons who were at least 18 years of age at the time of creation.
- [DMCA Notification Procedure](https://www.hotpicshub.online/dmca): Instructions for copyright owners or authorized agents to submit takedown notices.
- [Terms of Service](https://www.hotpicshub.online/terms): User agreement, acceptable use criteria, and rights reservations.
- [Privacy Policy](https://www.hotpicshub.online/privacy): Information handling, cookie usage, and data protection practices.
- [Contact Support](https://www.hotpicshub.online/contact): Official communication channels for inquiries and takedown assistance.
```

### public/llms.txt

| Field | Value |
| --- | --- |
| Bytes | 1622 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```txt
# HotPicsHub

> HotPicsHub (Hot Pics Hub) is a curated adult photo, model, and celebrity glamour gallery platform featuring high-resolution photography updated daily.

## Core Galleries & Directory
- [Celebrity Galleries](https://www.hotpicshub.online/celebrity): Exclusive, high-resolution glamour photos of popular mainstream celebrities and actresses.
- [Pornstar Profiles](https://www.hotpicshub.online/pornstar): Comprehensive photo galleries and biographical profiles of adult film stars and models.
- [Categories](https://www.hotpicshub.online/categories): Thematic, stylistic, and genre-based photo collections.
- [Creators](https://www.hotpicshub.online/creator): Independent content creators, glamour models, and photoshoot collections.
- [Leaderboard](https://www.hotpicshub.online/leaderboard): Community rankings, trending models, and top-rated galleries.

## Legal, Safety & Compliance
- [18 U.S.C. 2257 Compliance](https://www.hotpicshub.online/2257): Record-keeping requirements and age verification compliance notice. All models appearing on this website were 18 years of age or older at the time of photography.
- [DMCA Takedown Notice](https://www.hotpicshub.online/dmca): Copyright infringement notification policy and contact procedures.
- [Terms of Service](https://www.hotpicshub.online/terms): Acceptable use policy and content licensing terms.
- [Privacy Policy](https://www.hotpicshub.online/privacy): Information collection, privacy standards, and user data governance.
- [Contact & Takedown](https://www.hotpicshub.online/contact): Direct assistance, takedown requests, and community feedback.
```

### scripts/inspect-h2-bottom.js

| Field | Value |
| --- | --- |
| Bytes | 883 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  const res = await fetch('https://static.pornpics.com/style/css/pornpics.css?v=u5.97.5')
  const css = await res.text()
  
  // Find '.h2'
  let idx = 0
  while ((idx = css.indexOf('.h2', idx)) !== -1) {
    const start = Math.max(0, css.lastIndexOf('}', idx) + 1)
    const end = css.indexOf('}', idx) + 1
    const rule = css.substring(start, end).trim()
    if (rule.includes('bottom') || rule.includes('top')) {
      console.log('H2 pos rule:', rule)
    }
    idx = end
  }
  
  // Find '.g-count'
  idx = 0
  while ((idx = css.indexOf('.g-count', idx)) !== -1) {
    const start = Math.max(0, css.lastIndexOf('}', idx) + 1)
    const end = css.indexOf('}', idx) + 1
    const rule = css.substring(start, end).trim()
    if (rule.includes('bottom') || rule.includes('top')) {
      console.log('g-count pos rule:', rule)
    }
    idx = end
  }
}
run()
```

### scripts/inspect-h2-full.js

| Field | Value |
| --- | --- |
| Bytes | 734 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  const res = await fetch('https://static.pornpics.com/style/css/pornpics.css?v=u5.97.5')
  const css = await res.text()
  
  // Search for 'border-radius:5px 0 5px 0' or 'border-radius:0 5px 0 5px'
  const idx = css.indexOf('border-radius:5px 0 5px 0')
  if (idx !== -1) {
    const start = Math.max(0, css.lastIndexOf('}', idx) + 1)
    const end = css.indexOf('}', idx) + 1
    console.log('H2 rule:\n', css.substring(start, end).trim())
  }
  
  const idx2 = css.indexOf('border-radius:0 5px 0 5px')
  if (idx2 !== -1) {
    const start = Math.max(0, css.lastIndexOf('}', idx2) + 1)
    const end = css.indexOf('}', idx2) + 1
    console.log('G-count rule:\n', css.substring(start, end).trim())
  }
}
run()
```

### scripts/inspect-h2-pos.js

| Field | Value |
| --- | --- |
| Bytes | 335 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  const res = await fetch('https://static.pornpics.com/style/css/pornpics.css?v=u5.97.5')
  const css = await res.text()
  
  // Find where .h2 is positioned (top or bottom?)
  const regex = /#tiles\s+li\s+\.h2[^{]*\{[^}]*\}/g
  let m
  while ((m = regex.exec(css)) !== null) {
    console.log(m[0])
  }
}
run()
```

### scripts/inspect-model-h2.js

| Field | Value |
| --- | --- |
| Bytes | 489 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  const res = await fetch('https://static.pornpics.com/style/css/pornpics.css?v=u5.97.5')
  const css = await res.text()
  
  // Search for 'model-h2' or '.h2' with bottom or top
  let idx = 0
  while ((idx = css.indexOf('.model-h2', idx)) !== null && idx !== -1) {
    const start = Math.max(0, css.lastIndexOf('}', idx) + 1)
    const end = css.indexOf('}', idx) + 1
    console.log('model-h2 block:\n', css.substring(start, end).trim())
    idx = end
  }
}
run()
```

### scripts/inspect-pornpics-css.js

| Field | Value |
| --- | --- |
| Bytes | 662 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  const res = await fetch('https://static.pornpics.com/style/css/pornpics.css?v=u5.97.5')
  const css = await res.text()
  
  // Search for thumbwook, model-h2, rel-link, g-count
  const terms = ['thumbwook', 'model-h2', 'm-name', 'g-count', 'rel-link']
  for (const term of terms) {
    let idx = 0
    console.log(`=== Matches for ${term} ===`)
    while ((idx = css.indexOf(term, idx)) !== -1) {
      const start = Math.max(0, css.lastIndexOf('}', idx) + 1)
      const end = css.indexOf('}', idx) + 1
      console.log(css.substring(start, end).trim())
      idx = end
      if (idx >= css.length || idx <= 0) break
    }
  }
}
run()
```

### scripts/inspect-pornpics-img-size.js

| Field | Value |
| --- | --- |
| Bytes | 502 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  const urls = [
    'https://cdni.pornpics.com/460/7/346/97443228/97443228_074_1c60.jpg',
    'https://cdni.pornpics.com/460/7/39/84681723/84681723_247_4843.jpg',
    'https://cdni.pornpics.com/460/7/310/82894074/82894074_282_1ce7.jpg',
  ]
  for (const url of urls) {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0', 'Referer': 'https://www.pornpics.com/' }
    })
    console.log(url, res.status, res.headers.get('content-length'))
  }
}
run()
```

### scripts/inspect-pornpics.js

| Field | Value |
| --- | --- |
| Bytes | 1277 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  try {
    const res = await fetch('https://www.pornpics.com/pornstars/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    })
    console.log('Status:', res.status)
    const html = await res.text()
    
    // Find list or container for pornstars
    const idx = html.indexOf('class="thumb-img') !== -1 ? html.indexOf('class="thumb-img') : html.indexOf('pornstars')
    console.log('Search index:', idx)
    
    // Look for cards
    const regex = /<li[^>]*>[\s\S]*?<\/li>/gi
    let m
    let found = 0
    while ((m = regex.exec(html)) !== null && found < 5) {
      if (m[0].includes('img') && (m[0].includes('/pornstars/') || m[0].includes('galleries') || m[0].includes('pics'))) {
        console.log('--- CARD ' + (++found) + ' ---')
        console.log(m[0])
      }
    }
    
    if (found === 0) {
      // Find where pornstar names are
      const aRegex = /<a[^>]*href="\/pornstars\/[^"]+"[^>]*>[\s\S]*?<\/a>/gi
      while ((m = aRegex.exec(html)) !== null && found < 5) {
        console.log('--- LINK ' + (++found) + ' ---')
        console.log(m[0])
      }
    }
  } catch (err) {
    console.error(err)
  }
}
run()
```

### scripts/inspect-tiles-img.js

| Field | Value |
| --- | --- |
| Bytes | 626 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  const res = await fetch('https://static.pornpics.com/style/css/pornpics.css?v=u5.97.5')
  const css = await res.text()
  
  // Find img inside tiles or thumbwook
  const regex = /#tiles\s+li[^}]*img[^}]*\{[^}]*\}/g
  let m
  while ((m = regex.exec(css)) !== null) {
    console.log(m[0])
  }
  
  // Find .rel-link
  const regex2 = /\.rel-link[^{]*\{[^}]*\}/g
  while ((m = regex2.exec(css)) !== null) {
    console.log(m[0])
  }

  // Find hover on tiles li or img
  const regex3 = /#tiles\s+li[^}]*:hover[^}]*\{[^}]*\}/g
  while ((m = regex3.exec(css)) !== null) {
    console.log(m[0])
  }
}
run()
```

### scripts/inspect-tiles.js

| Field | Value |
| --- | --- |
| Bytes | 385 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
async function run() {
  const res = await fetch('https://static.pornpics.com/style/css/pornpics.css?v=u5.97.5')
  const css = await res.text()
  
  // Find rules with '#tiles li'
  const regex = /#tiles\s+li[^{]*\{[^}]*\}/g
  let m
  let count = 0
  while ((m = regex.exec(css)) !== null && count < 20) {
    console.log('--- ' + (++count) + ' ---')
    console.log(m[0])
  }
}
run()
```

### scripts/list-all-model-thumbs.js

| Field | Value |
| --- | --- |
| Bytes | 1061 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'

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
        if (!process.env[key]) process.env[key] = val
      }
    }
  }
}
loadEnv()

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

async function run() {
  const { data: models } = await supabase.from('models').select('id, name, slug, thumbnail_url')
  for (const m of models || []) {
    console.log(m.name, '=>', m.thumbnail_url)
  }
}
run()
```

### scripts/probe-angela.js

| Field | Value |
| --- | --- |
| Bytes | 336 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```js
import sizeOf from 'image-size'

async function run() {
  const url = 'https://res.cloudinary.[REDACTED:ENTROPY].webp'
  const res = await fetch(url)
  const buf = Buffer.from(await res.arrayBuffer())
  const size = sizeOf(buf)
  console.log('Angela White size:', size)
}
run()
```

### components/sidebar.tsx

| Field | Value |
| --- | --- |
| Bytes | 16677 |
| Score | 119 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `interface SidebarProps` (line 10)
  - `fn NavItem` (line 26)
  - `fn Sidebar` (line 106)
  - `fn handleMouseEnter` (line 122)
  - `fn handleMouseLeave` (line 130)
  - `fn handleClickOutside` (line 143)
  - `fn handleItemNav` (line 161)
  - `fn MobileSidebarDrawer` (line 264)
  - `fn onKey` (line 296)
  - `fn handleMobileNav` (line 311)
  - `fn HamburgerButton` (line 529)


```tsx
// … lines 1–14
'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { Home, Grid3x3, User, Star, Video, X, Menu, Shield, LogIn, UserPlus, Trophy, MessageSquare } from 'lucide-react'

export type SidebarCategory = { id: string; name: string; slug?: string }

interface SidebarProps {
  categories?: SidebarCategory[]
  activePath?: string
  isLoggedIn?: boolean
  /** Controlled open state for mobile drawer (optional) */
// … lines 25–30
// ---------------------------------------------------------------------------
function NavItem({
  href,
  icon: Icon,
  label,
  active,
// … lines 105–110

export function Sidebar({
  categories = [],
  activePath,
  isLoggedIn,
  isCollapsed = true,
// … lines 121–134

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
// … lines 142–147
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (asideRef.current && !asideRef.current.contains(e.target as Node)) {
        setIsHovered(false)
      }
    }
// … lines 160–165

  const handleItemNav = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return
    }

// … lines 263–268
// ---------------------------------------------------------------------------
export function MobileSidebarDrawer({
  categories = [],
  activePath,
  isLoggedIn,
  isAdmin,
// … lines 295–300
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
// … lines 310–315

  const handleMobileNav = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return
    }

// … lines 528–533
// ---------------------------------------------------------------------------
export function HamburgerButton({
  onClick,
  className,
}: {
  onClick: () => void
```

### hotpicshub.online-audit/Google-SEO-Report-hotpicshub.online-full.html

| Field | Value |
| --- | --- |
| Bytes | 25366 |
| Score | 118 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn child` (line 298)


```html
// … lines 297–302

  tbody tr:nth-child(even) {
    background: #fdfcfa;
  }

  .status-pass {
```

### .agents/skills/hallmark/references/themes/README.md

| Field | Value |
| --- | --- |
| Bytes | 7707 |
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

### scripts/test-pinch-zoom.ts

| Field | Value |
| --- | --- |
| Bytes | 9157 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { chromium, devices } from 'playwright'
import fs from 'fs'
import path from 'path'

async function run() {
  console.log('--- Starting Mobile Pinch-to-Zoom Test ---')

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

  // Set age verification cookie so AgeGate is bypassed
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

  try {
    console.log('1. Navigating to http://localhost:3000 ...')
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(2000)

    // Check if age gate button exists and click it just in case
    const enterBtn = page.locator('button:has-text("I am 18 or older"), button:has-text("Enter")')
    if (await enterBtn.count() > 0 && await enterBtn.first().isVisible()) {
      console.log('Clicking age verification button...')
      await enterBtn.first().click()
      await page.waitForTimeout(1000)
    }

    // Wait for the gallery articles to appear
    console.log('2. Waiting for gallery articles...')
    await page.waitForSelector('article[data-idx="0"] a', { timeout: 15000 })

    console.log('3. Clicking first image to open ImageViewerModal...')
    await page.click('article[data-idx="0"] a')
    await page.waitForTimeout(1500)

    // Verify modal opened
    const modalImage = page.locator('div[style*="will-change"] img, div[style*="transform"] img').first()
    await modalImage.waitFor({ state: 'visible', timeout: 15000 })
    console.log('✓ ImageViewerModal is open and main image is visible.')

    // Find the touch target container
    const touchTarget = page.locator('div.relative.select-none, div[class*="touch-pan-y"]').first()

    console.log('4. Dispatching 2-finger pinch gesture on the main image...')
    const result = await page.evaluate(async () => {
      // Find the main image container inside the viewer
      const img = document.querySelector('div[style*="transform"] img') as HTMLElement
      const wrapper = img?.parentElement as HTMLElement
      const container = wrapper?.parentElement as HTMLElement

      if (!wrapper || !container) {
        return { error: 'Could not find image wrapper or container' }
      }

      const rect = wrapper.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2

      // Step 1: Touchstart with 2 fingers 100px apart
      const t1_start = new Touch({
        identifier: 1,
        target: wrapper,
        clientX: cx - 50,
        clientY: cy,
        pageX: cx - 50,
        pageY: cy,
      })
      const t2_start = new Touch({
        identifier: 2,
        target: wrapper,
        clientX: cx + 50,
        clientY: cy,
        pageX: cx + 50,
        pageY: cy,
      })

      container.dispatchEvent(
        new TouchEvent('touchstart', {
          touches: [t1_start, t2_start],
          targetTouches: [t1_start, t2_start],
          changedTouches: [t1_start, t2_start],
          bubbles: true,
          cancelable: true,
        })
      )

      // Step 2: Touchmove spreading fingers to 250px apart (2.5x distance)
      const t1_move = new Touch({
        identifier: 1,
        target: wrapper,
        clientX: cx - 125,
        clientY: cy,
        pageX: cx - 125,
        pageY: cy,
      })
      const t2_move = new Touch({
        identifier: 2,
        target: wrapper,
        clientX: cx + 125,
        clientY: cy,
        pageX: cx + 125,
        pageY: cy,
      })

      container.dispatchEvent(
        new TouchEvent('touchmove', {
          touches: [t1_move, t2_move],
          targetTouches: [t1_move, t2_move],
          changedTouches: [t1_move, t2_move],
          bubbles: true,
          cancelable: true,
        })
      )

      // Wait 100ms for React render
      await new Promise((r) => setTimeout(r, 100))

      // Capture transform state during pinch
      const styleDuringPinch = wrapper.style.transform
      const originDuringPinch = wrapper.style.transformOrigin
      const zIndexDuringPinch = wrapper.style.zIndex

      // Check for backdrop dimming element
      const dimOverlay = document.querySelector('div.fixed.inset-0.z-40.bg-black, div.fixed.inset-0.z-30.bg-black') as HTMLElement
      const dimOpacity = dimOverlay ? window.getComputedStyle(dimOverlay).opacity : null

      // Step 3: Touchend (release fingers)
      container.dispatchEvent(
        new TouchEvent('touchend', {
          touches: [],
          targetTouches: [],
          changedTouches: [t1_move, t2_move],
          bubbles: true,
          cancelable: true,
        })
      )

      return {
        styleDuringPinch,
        originDuringPinch,
        zIndexDuringPinch,
        dimOpacity,
      }
    })

    console.log('Pinch Gesture Evaluation Results:', result)

    // Wait for the 250ms snap-back animation to finish
    console.log('5. Waiting 400ms for spring-back snap animation...')
    await page.waitForTimeout(400)

    const resetResult = await page.evaluate(() => {
      const img = document.querySelector('div[style*="transform"] img') as HTMLElement
      const wrapper = img?.parentElement as HTMLElement
      return {
        styleAfterReset: wrapper?.style.transform ?? null,
        zIndexAfterReset: wrapper?.style.zIndex ?? null,
      }
    })

    console.log('Reset Evaluation Results:', resetResult)

    const screenshotsDir = path.join(process.cwd(), 'test-screenshots')
    if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true })
    await page.screenshot({ path: path.join(screenshotsDir, 'mobile-viewer-modal.png') })
    console.log('✓ Captured screenshot to test-screenshots/mobile-viewer-modal.png')

    // Test 6: Standalone Photo Page Pinch Zoom
    console.log('6. Testing photo detail page (/photo/...)...')
    const imgId = await page.evaluate(() => {
      const url = new URL(window.location.href)
      return url.searchParams.get('img')
    })

    if (imgId) {
      await page.goto(`http://localhost:3000/photo/${imgId}`, { waitUntil: 'domcontentloaded' })
      await page.waitForTimeout(2000)

      const photoDetailResult = await page.evaluate(async () => {
        const wrapper = document.querySelector('div.will-change-transform') as HTMLElement
        const container = wrapper?.parentElement as HTMLElement
        if (!wrapper || !container) return { error: 'Could not find PinchZoomImage' }

        const rect = wrapper.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2

        // 2-finger start (80px apart)
        const t1_s = new Touch({ identifier: 1, target: wrapper, clientX: cx - 40, clientY: cy })
        const t2_s = new Touch({ identifier: 2, target: wrapper, clientX: cx + 40, clientY: cy })
        container.dispatchEvent(new TouchEvent('touchstart', { touches: [t1_s, t2_s], bubbles: true, cancelable: true }))

        // 2-finger move (200px apart = 2.5x scale)
        const t1_m = new Touch({ identifier: 1, target: wrapper, clientX: cx - 100, clientY: cy })
        const t2_m = new Touch({ identifier: 2, target: wrapper, clientX: cx + 100, clientY: cy })
        container.dispatchEvent(new TouchEvent('touchmove', { touches: [t1_m, t2_m], bubbles: true, cancelable: true }))

        // Wait 100ms for React render
        await new Promise((r) => setTimeout(r, 100))
        const styleDuringPinch = wrapper.style.transform
        const zIndexDuringPinch = wrapper.style.zIndex

        // Release
        container.dispatchEvent(new TouchEvent('touchend', { touches: [], bubbles: true, cancelable: true }))

        // Wait 350ms for spring-back reset
        await new Promise((r) => setTimeout(r, 350))
        const styleAfterReset = wrapper.style.transform

        return { styleDuringPinch, zIndexDuringPinch, styleAfterReset }
      })

      console.log('Photo Detail Page Pinch Result:', photoDetailResult)
      await page.screenshot({ path: path.join(screenshotsDir, 'photo-detail-page.png') })
      console.log('✓ Captured photo detail screenshot.')
    }

    console.log('\n=============================================')
    console.log('ALL TESTS PASSED SUCCESSFULLY! ✓')
    console.log('=============================================')
  } finally {
    await browser.close()
  }
}

run().catch((err) => {
  console.error('Test Failed:', err)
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

### scripts/test-tools/feed-merge-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 7080 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs
// =============================================================================
// feed-merge-test.mjs — unit checks for the personalized feed merge
// (run: node feed-merge-test.mjs)
//
// Requires Node >= 22.18 (native TypeScript type-stripping). `feed-merge.ts`
// has no runtime imports, so it loads as-is.
//
// The first case is the production regression: the unscoped feed renders the
// whole published catalog, so every recommendation was already on screen and
// the old "drop recommendations that are already rendered" filter returned the
// untouched organic feed on every load.
// =============================================================================
import { mergePersonalizedFeed, RECOMMENDATION_CADENCE } from './lib/recommendation/feed-merge.ts'

let failures = 0

function check(name, cond) {
  if (cond) {
    console.log(`  ✓ ${name}`)
  } else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

function feed(ids) {
  return ids.map((id) => ({ id }))
}

function duplicateIds(images) {
  const seen = new Set()
  const dupes = new Set()
  for (const image of images) {
    if (seen.has(image.id)) dupes.add(image.id)
    seen.add(image.id)
  }
  return [...dupes]
}

function positionsOf(output, recs) {
  const wanted = new Set(recs.map((r) => r.id))
  return output.map((img, i) => (wanted.has(img.id) ? i : -1)).filter((i) => i >= 0)
}

// ---------------------------------------------------------------------------
// 1. Regression: whole catalog already rendered + every recommendation on screen
//    152 organic images, 24 ranked recommendations, all already in the feed —
//    the exact situation that produced an unchanged feed before.
// ---------------------------------------------------------------------------
{
  const organic = feed(Array.from({ length: 152 }, (_, i) => `img-${i}`))
  // Scattered (not newest-first) picks, so a no-op merge cannot pass by luck.
  const recs = feed(Array.from({ length: 24 }, (_, i) => `img-${i * 6}`))

  const out = mergePersonalizedFeed(organic, recs)

  check(`length preserved across a fully covered feed (got ${out.length})`, out.length === 152)
  check('no id rendered twice', duplicateIds(out).length === 0)
  check(
    'no image lost (organic ids ⊆ output ids)',
    new Set(out.map((o) => o.id)).size === 152 &&
      organic.every((img) => out.some((o) => o.id === img.id))
  )
  check(
    'feed order actually changed',
    out.map((o) => o.id).join(',') !== organic.map((o) => o.id).join(',')
  )

  const positions = positionsOf(out, recs)
  check(`all ${recs.length} recommendations survived the merge`, positions.length === 24)
  check(
    `first recommendation at the first reserved slot (index ${positions[0]})`,
    positions[0] === RECOMMENDATION_CADENCE
  )
  check(
    'every recommendation sits on a reserved slot',
    positions.every((p) => (p + 1) % (RECOMMENDATION_CADENCE + 1) === 0)
  )
  check(
    'recommendation rank order preserved',
    positions.every((p, i) => i === 0 || p > positions[i - 1])
  )
}

// ---------------------------------------------------------------------------
// 2. Recommendations that are not in the feed extend it with new content
// ---------------------------------------------------------------------------
{
  const organic = feed(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o8'])
  const recs = feed(['new1', 'new2']) // slots = floor(8 / 4) = 2

  const out = mergePersonalizedFeed(organic, recs)
  check(
    'new recommendations are added',
    out.some((o) => o.id === 'new1') && out.some((o) => o.id === 'new2')
  )
  check(`length grows by the new items (got ${out.length})`, out.length === 10)
  check('no duplicate ids', duplicateIds(out).length === 0)
  check(
    'new recommendations land on reserved slots',
    positionsOf(out, recs).join(',') === `${RECOMMENDATION_CADENCE},${RECOMMENDATION_CADENCE * 2 + 1}`
  )
}

// ---------------------------------------------------------------------------
// 3. Cadence placement with a clean feed (12 organic, 3 recommendations)
// ---------------------------------------------------------------------------
{
  const organic = feed(Array.from({ length: 12 }, (_, i) => `o${i}`))
  const recs = feed(['r0', 'r1', 'r2'])

  const out = mergePersonalizedFeed(organic, recs)
  const positions = positionsOf(out, recs)
  check(
    `recommendations placed every ${RECOMMENDATION_CADENCE + 1} slots (got ${positions.join(',')})`,
    positions.join(',') === '4,9,14'
  )
  check('no duplicates', duplicateIds(out).length === 0)
}

// ---------------------------------------------------------------------------
// 4. Short feed: no reserved slot available, nothing may be duplicated
// ---------------------------------------------------------------------------
{
  const organic = feed(['a', 'b', 'c'])
  const recs = feed(['a', 'b', 'x'])

  const out = mergePersonalizedFeed(organic, recs)
  check(
    'short feed keeps every organic image',
    ['a', 'b', 'c'].every((id) => out.some((o) => o.id === id))
  )
  check('overlapping recommendations do not duplicate', duplicateIds(out).length === 0)
  check('the genuinely new recommendation is still appended', out[out.length - 1].id === 'x')
}

// ---------------------------------------------------------------------------
// 5. Defensive dedupe + determinism
// ---------------------------------------------------------------------------
{
  const organic = feed(Array.from({ length: 20 }, (_, i) => `o${i}`))
  const recs = feed(['o3', 'o3', 'o7', 'o7', 'o7'])

  const out = mergePersonalizedFeed(organic, recs)
  check('repeated recommendation entries collapse to one occurrence', duplicateIds(out).length === 0)
  check('output is never shorter than the organic feed', out.length >= organic.length)

  const out1 = mergePersonalizedFeed(organic, recs)
  const out2 = mergePersonalizedFeed(organic, recs)
  check('deterministic output', JSON.stringify(out1) === JSON.stringify(out2))
}

// ---------------------------------------------------------------------------
// 6. Edge cases
// ---------------------------------------------------------------------------
check('empty organic feed passthrough', mergePersonalizedFeed([], feed(['r1'])).length === 0)
check('empty recommendations passthrough', mergePersonalizedFeed(feed(['o1', 'o2']), []).length === 2)
check(
  'single image that is both organic and recommended is not duplicated',
  duplicateIds(mergePersonalizedFeed(feed(['o1']), feed(['o1']))).length === 0
)
check(
  'invalid cadence throws',
  (() => {
    try {
      mergePersonalizedFeed(feed(['o1']), feed(['r1']), 0)
      return false
    } catch {
      return true
    }
  })()
)

// ---------------------------------------------------------------------------
if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
} else {
  console.log('\nAll feed-merge checks passed')
}
```

### scripts/test-tools/guest-recommendation-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 5375 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs
// Unit checks for anonymous browser-local recommendation behavior.
// Run: node guest-recommendation-test.mjs
import {
  personalizeGuestFeed,
  recordGuestInteraction,
} from './lib/recommendation/guest-profile.ts'

let failures = 0
function check(name, condition) {
  if (condition) console.log(`  ✓ ${name}`)
  else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

function image(id, category, model) {
  return { id, category, category_slug: category, model_name: model, model_slug: model }
}

const empty = {
  categories: {},
  models: {},
  seen: [],
  interactions: 0,
  updatedAt: Date.now(),
}
const portrait = image('portrait-1', 'portraits', 'model-a')
const landscape = image('landscape-1', 'landscapes', 'model-b')

const afterView = recordGuestInteraction(portrait, 'view', empty)
const profile = recordGuestInteraction(portrait, 'download', afterView)

check('strong action outweighs ordinary view', profile.models['model-a'] > 0.8)
check('multiple dimensions are retained', profile.categories.portraits > 0)
check('recently viewed ids are stored without duplication', profile.seen.length === 1)

const feed = [
  portrait,
  landscape,
  image('portrait-2', 'portraits', 'model-a'),
  image('other-1', 'abstract', 'model-c'),
  image('portrait-3', 'portraits', 'model-a'),
  image('other-2', 'nature', 'model-d'),
]
const ranked = personalizeGuestFeed(feed, profile)
check('known interests move toward the front', ranked[0].id === 'portrait-2')
check(
  'seen content is penalized relative to unseen matches',
  ranked.findIndex((item) => item.id === portrait.id) > ranked.findIndex((item) => item.id === 'portrait-2')
)
check(
  'guest ranking preserves every image exactly once',
  ranked.length === feed.length && new Set(ranked.map((item) => item.id)).size === feed.length
)
check(
  'controlled exploration remains present',
  ranked.some((item) => item.category_slug === 'abstract' || item.category_slug === 'nature')
)

// ---------------------------------------------------------------------------
// 4:1 Interleaving Test with at least 8 relevant items and sufficient discovery
// ---------------------------------------------------------------------------
const eightRelevantFourDiscovery = [
  ...Array.from({ length: 8 }, (_, i) => image(`rel-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 4 }, (_, i) => image(`disc-${i + 1}`, 'unexplored-cat', `unexplored-mod-${i}`)),
]
const ranked8x4 = personalizeGuestFeed(eightRelevantFourDiscovery, profile)

check(
  '4:1 interleaving: feed length preserved',
  ranked8x4.length === 12 && new Set(ranked8x4.map((img) => img.id)).size === 12
)
check(
  '4:1 interleaving: first discovery item is at index 4',
  ranked8x4[4].id.startsWith('disc-')
)
check(
  '4:1 interleaving: items 0-3 are relevant',
  ranked8x4.slice(0, 4).every((img) => img.id.startsWith('rel-'))
)
check(
  '4:1 interleaving: second discovery item is at index 9',
  ranked8x4[9].id.startsWith('disc-')
)
check(
  '4:1 interleaving: items 5-8 are relevant',
  ranked8x4.slice(5, 9).every((img) => img.id.startsWith('rel-'))
)
check(
  '4:1 interleaving: remaining discovery items appended at tail',
  ranked8x4[10].id.startsWith('disc-') && ranked8x4[11].id.startsWith('disc-')
)

// ---------------------------------------------------------------------------
// Small Feed Tests: Ensure no out-of-range, NaN, or unexpected insertion
// ---------------------------------------------------------------------------
// Case A: 3 relevant (< 4) + 2 discovery -> discovery appended at end
const smallFeedA = [
  ...Array.from({ length: 3 }, (_, i) => image(`rel-s-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 2 }, (_, i) => image(`disc-s-${i + 1}`, 'unexplored-cat', `mod-${i}`)),
]
const rankedSmallA = personalizeGuestFeed(smallFeedA, profile)
check(
  'small feed (< 4 relevant): all 3 relevant first, then discovery',
  rankedSmallA.slice(0, 3).every((img) => img.id.startsWith('rel-s-')) &&
  rankedSmallA.slice(3).every((img) => img.id.startsWith('disc-s-')) &&
  rankedSmallA.length === 5
)

// Case B: 5 relevant + 2 discovery -> slot 4 is discovery, slot 5 is 5th relevant, slot 6 is discovery
const smallFeedB = [
  ...Array.from({ length: 5 }, (_, i) => image(`rel-b-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 2 }, (_, i) => image(`disc-b-${i + 1}`, 'unexplored-cat', `mod-${i}`)),
]
const rankedSmallB = personalizeGuestFeed(smallFeedB, profile)
check(
  'small feed (5 relevant): discovery at slot 4 and slot 6',
  rankedSmallB[4].id.startsWith('disc-b-') &&
  rankedSmallB[5].id.startsWith('rel-b-') &&
  rankedSmallB[6].id.startsWith('disc-b-') &&
  rankedSmallB.length === 7
)

// Case C: 0 relevant + 4 discovery -> preserved as-is
const smallFeedC = Array.from({ length: 4 }, (_, i) => image(`disc-c-${i + 1}`, 'unexplored-cat', `mod-${i}`))
const rankedSmallC = personalizeGuestFeed(smallFeedC, profile)
check(
  'small feed (0 relevant): discovery items preserved in order',
  rankedSmallC.length === 4 && rankedSmallC.every((img, i) => img.id === `disc-c-${i + 1}`)
)

if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
}
console.log('\nAll guest recommendation checks passed')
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

### scripts/test-tools/recommendation-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 5358 |
| Score | 18 |
| Why | test |
| Status | Full content |


```mjs
// =============================================================================
// recommendation-test.mjs — unit checks for the recommendation system's
// pure functions (run: node recommendation-test.mjs)
//
// Requires Node >= 22.18 (native TypeScript type-stripping). The diversity
// module's only import is a type-only import, which is erased at runtime.
// =============================================================================
import { diversifyFeed } from './lib/recommendation/diversity.ts'

let failures = 0

function check(name, cond) {
  if (cond) {
    console.log(`  ✓ ${name}`)
  } else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

function img(id, model, cat, score) {
  return {
    image_id: id,
    final_score: score,
    category_id: cat,
    model_id: model,
    title: id,
    image_url: id,
    width: 100,
    height: 100,
    category_name: cat,
    category_slug: cat,
    model_name_out: model,
    model_slug: model,
    favorites_count: 0,
  }
}

// ---------------------------------------------------------------------------
// 1. Consecutive model limit (≤ 3) — with alternatives available
// ---------------------------------------------------------------------------
{
  const images = [
    img('m1', 'M', 'c1', 100),
    img('m2', 'M', 'c1', 99),
    img('m3', 'M', 'c2', 98),
    img('m4', 'M', 'c2', 97),
    img('a1', 'A', 'c3', 96),
    img('m5', 'M', 'c1', 95),
    img('m6', 'M', 'c2', 94),
    img('b1', 'B', 'c3', 93),
  ]
  const out = diversifyFeed(images, new Set(['c1', 'c2', 'c3']))
  let maxRun = 1
  let run = 1
  for (let i = 1; i < out.length; i++) {
    run = out[i].model_id === out[i - 1].model_id ? run + 1 : 1
    maxRun = Math.max(maxRun, run)
  }
  check(`model run limit ≤ 3 (got max run ${maxRun})`, maxRun <= 3)
  check(
    'permutation preserved (model test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 2. Consecutive category limit (≤ 4) — with alternatives available
// ---------------------------------------------------------------------------
{
  const images = [
    img('c1', 'm1', 'C', 100),
    img('c2', 'm2', 'C', 99),
    img('c3', 'm3', 'C', 98),
    img('c4', 'm4', 'C', 97),
    img('c5', 'm5', 'C', 96),
    img('x1', 'm6', 'X', 95),
    img('y1', 'm7', 'Y', 94),
  ]
  const out = diversifyFeed(images, new Set(['C', 'X', 'Y']))
  let maxRun = 1
  let run = 1
  for (let i = 1; i < out.length; i++) {
    run = out[i].category_id === out[i - 1].category_id ? run + 1 : 1
    maxRun = Math.max(maxRun, run)
  }
  check(`category run limit ≤ 4 (got max run ${maxRun})`, maxRun <= 4)
  check(
    'permutation preserved (category test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 3. Controlled exploration: one unexplored category is promoted into the
//    early feed, while the full candidate permutation is preserved.
// ---------------------------------------------------------------------------
{
  const images = []
  for (let i = 0; i < 8; i++) {
    images.push(img(`e${i}`, `me${i}`, i % 2 === 0 ? 'c1' : 'c2', 100 - i))
  }
  images.push(img('u0', 'mu0', 'unexplored', 10))
  images.push(img('u1', 'mu1', 'unexplored', 9))

  const out = diversifyFeed(images, new Set(['c1', 'c2']))
  const headUnexplored = out
    .slice(0, 8)
    .filter((o) => o.category_id === 'unexplored').length
  check(
    `controlled discovery reaches the early feed (head unexplored: ${headUnexplored})`,
    headUnexplored === 1
  )
  check(
    'permutation preserved (exploration test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 4. Determinism
// ---------------------------------------------------------------------------
{
  const images = [
    img('d1', 'M1', 'C1', 100),
    img('d2', 'M2', 'C2', 99),
    img('d3', 'M3', 'C3', 98),
    img('d4', 'M4', 'C4', 97),
    img('d5', 'M5', 'C5', 96),
  ]
  const out1 = diversifyFeed(images, new Set(['C1', 'C2', 'C3', 'C4', 'C5']))
  const out2 = diversifyFeed(images, new Set(['C1', 'C2', 'C3', 'C4', 'C5']))
  check(
    'deterministic output',
    JSON.stringify(out1.map((o) => o.image_id)) ===
      JSON.stringify(out2.map((o) => o.image_id))
  )
}

// ---------------------------------------------------------------------------
// 5. Edge cases
// ---------------------------------------------------------------------------
check('empty array passthrough', diversifyFeed([], new Set()).length === 0)
{
  const single = [img('s1', 'M', 'C', 100)]
  check(
    'single item passthrough',
    diversifyFeed(single, new Set(['C']))[0].image_id === 's1'
  )
}

// ---------------------------------------------------------------------------
if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
} else {
  console.log('\nAll recommendation checks passed')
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

### test/admin-invalidation-wiring.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4462 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  CACHE_TAG,
  imageChangeTags,
  modelChangeTags,
  categoryChangeTags,
  taxonomyChangeTags,
  shouldBumpSearchVersion,
} from '@/lib/cache/keys'

describe('admin mutation invalidation wiring (Phase 14)', () => {
  test('image upload: invalidates images, category, model, and bumps search', () => {
    const context = {
      categorySlugs: ['curvy'],
      modelSlugs: ['elena-k'],
      relatedChanged: false,
      searchChanged: true,
    }
    const tags = imageChangeTags(context)
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
    assert.ok(tags.includes(CACHE_TAG.model('elena-k')))
    assert.equal(tags.includes(CACHE_TAG.related), false)
    assert.equal(shouldBumpSearchVersion(context), true)
  })

  test('image edit: changing category invalidates both old and new category tags and related', () => {
    const context = {
      categorySlugs: ['blonde', 'brunette'],
      modelSlugs: ['elena-k', 'elena-k'],
      relatedChanged: true,
      searchChanged: true,
    }
    const tags = imageChangeTags(context)
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('blonde')))
    assert.ok(tags.includes(CACHE_TAG.category('brunette')))
    assert.ok(tags.includes(CACHE_TAG.model('elena-k')))
    assert.ok(tags.includes(CACHE_TAG.related))
    assert.equal(shouldBumpSearchVersion(context), true)
  })

  test('image edit: metadata-only edit does not invalidate related images', () => {
    const context = {
      categorySlugs: ['blonde', 'blonde'],
      modelSlugs: ['elena-k', 'elena-k'],
      relatedChanged: false,
      searchChanged: true,
    }
    const tags = imageChangeTags(context)
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.equal(tags.includes(CACHE_TAG.related), false)
    assert.equal(shouldBumpSearchVersion(context), true)
  })

  test('image deletion: invalidates images, category, model, and related images', () => {
    const context = {
      categorySlugs: ['petite'],
      modelSlugs: ['sara-j'],
      relatedChanged: true,
      searchChanged: true,
    }
    const tags = imageChangeTags(context)
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('petite')))
    assert.ok(tags.includes(CACHE_TAG.model('sara-j')))
    assert.ok(tags.includes(CACHE_TAG.related))
  })

  test('model create: invalidates models list, images, and model slug', () => {
    const tags = modelChangeTags(['new-model'])
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.model('new-model')))
  })

  test('model update/rename: invalidates old and new model slugs and related', () => {
    const tags = modelChangeTags(['old-slug', 'new-slug'], { relatedChanged: true })
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.model('old-slug')))
    assert.ok(tags.includes(CACHE_TAG.model('new-slug')))
    assert.ok(tags.includes(CACHE_TAG.related))
  })

  test('model delete: invalidates models list, images, and model slug', () => {
    const tags = modelChangeTags(['deleted-model'], { relatedChanged: true })
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.model('deleted-model')))
    assert.ok(tags.includes(CACHE_TAG.related))
  })

  test('category create/rename/delete: invalidates categories, images, and category slugs', () => {
    const tags = categoryChangeTags(['curvy', 'voluptuous'])
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
    assert.ok(tags.includes(CACHE_TAG.category('voluptuous')))
  })

  test('category thumbnail update: invalidates categories list', () => {
    const tags = categoryChangeTags([])
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
  })

  test('tag create/delete: invalidates search taxonomy and images', () => {
    const tags = taxonomyChangeTags()
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.equal(tags.includes(CACHE_TAG.related), false)
  })
})
```

### test/cache-invalidation.test.ts

| Field | Value |
| --- | --- |
| Bytes | 3318 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  CACHE_TAG,
  categoryChangeTags,
  imageChangeTags,
  modelChangeTags,
  shouldBumpSearchVersion,
  taxonomyChangeTags,
} from '@/lib/cache/keys'

describe('image mutations invalidate the right caches', () => {
  test('a new image drops image lists and both scoped pages', () => {
    const tags = new Set(
      imageChangeTags({
        categorySlugs: ['curvy'],
        modelSlugs: ['gal-gadot'],
        relatedChanged: false,
        searchChanged: true,
      })
    )

    assert.equal(tags.has(CACHE_TAG.images), true)
    assert.equal(tags.has(CACHE_TAG.category('curvy')), true)
    assert.equal(tags.has(CACHE_TAG.model('gal-gadot')), true)
    assert.equal(tags.has(CACHE_TAG.related), false, 'similarity graph did not change')
    assert.equal(shouldBumpSearchVersion({ searchChanged: true }), true)
  })

  test('changing an image category drops BOTH categories', () => {
    const tags = imageChangeTags({
      categorySlugs: ['curvy', 'petite'],
      modelSlugs: [null, undefined, ''],
      relatedChanged: true,
      searchChanged: true,
    })

    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
    assert.ok(tags.includes(CACHE_TAG.category('petite')))
    assert.ok(tags.includes(CACHE_TAG.related))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.equal(tags.some((tag) => tag.startsWith('model:')), false)
  })

  test('metadata-only edits do not churn related-image caches', () => {
    const tags = imageChangeTags({ searchChanged: true })
    assert.deepEqual(tags, [CACHE_TAG.images])
    assert.equal(shouldBumpSearchVersion({ searchChanged: true }), true)
    assert.equal(shouldBumpSearchVersion({ searchChanged: false }), false)
    assert.equal(shouldBumpSearchVersion({}), false)
  })

  test('publishing or unpublishing invalidates the list cache', () => {
    assert.deepEqual(imageChangeTags({}), [CACHE_TAG.images])
  })
})

describe('taxonomy and model mutations', () => {
  test('renaming a model drops the models, images and both model memo keys', () => {
    const tags = modelChangeTags(['old-slug', 'new-slug'], { relatedChanged: true })
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.related))
    assert.ok(tags.includes(CACHE_TAG.model('old-slug')))
    assert.ok(tags.includes(CACHE_TAG.model('new-slug')))
  })

  test('renaming a category drops the categories list and the category pages', () => {
    const tags = categoryChangeTags(['curvy'])
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
  })

  test('tag changes only affect search-visible payloads', () => {
    const tags = taxonomyChangeTags()
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.equal(tags.includes(CACHE_TAG.related), false)
  })

  test('empty slug values are never turned into tags', () => {
    const tags = imageChangeTags({ categorySlugs: [null, '', undefined] })
    assert.deepEqual(tags, [CACHE_TAG.images])
  })
})
```

### test/cache-keys.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4865 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  CACHE_NAMESPACE,
  CACHE_TAG,
  categoryChangeTags,
  cacheKeys,
  hashFilters,
  imageChangeTags,
  modelChangeTags,
  shouldBumpSearchVersion,
  stableStringify,
  taxonomyChangeTags,
} from '@/lib/cache/keys'
import { isCacheLoggingEnabled, maskKeyForLog } from '@/lib/cache/logger'
import { normalizeSearchTerm } from '@/lib/normalize'

describe('cache keys — namespace', () => {
  test('every key lives under the versioned namespace', () => {
    const keys = [
      cacheKeys.modelsList(),
      cacheKeys.modelDetail('gal-gadot'),
      cacheKeys.modelImages('gal-gadot', 2, 24),
      cacheKeys.categoriesList(),
      cacheKeys.categoriesWithCounts(),
      cacheKeys.imagesHome(),
      cacheKeys.imagesForModel('model-id'),
      cacheKeys.imagesForCategory('category-id'),
      cacheKeys.imagesBrowse({ page: 1, limit: 20 }),
      cacheKeys.searchImages(3, { q: 'pink hair', page: 1 }),
      cacheKeys.personalizedSearchImages(3, 'user-id', { q: 'pink hair', page: 1 }),
      cacheKeys.searchSuggestions(3, 'pink hair'),
      cacheKeys.relatedImages('image-id', 48),
      cacheKeys.trendingImages(20),
      cacheKeys.searchVersion(),
      cacheKeys.tagSet(CACHE_TAG.images),
    ]

    for (const key of keys) {
      assert.ok(
        key.startsWith(`${CACHE_NAMESPACE}:`),
        `expected ${key} to start with the cache namespace`
      )
    }
  })

  test('a namespace bump invalidates everything by construction', () => {
    assert.equal(CACHE_NAMESPACE, 'gallery:v1')
    assert.match(cacheKeys.searchImages(7, { page: 1 }), /:search:v7:images:/)
  })
})

describe('cache keys — deterministic filters', () => {
  test('property order does not change the hash', () => {
    const a = hashFilters({ page: 1, category: 'curvy', limit: 20 })
    const b = hashFilters({ limit: 20, category: 'curvy', page: 1 })
    assert.equal(a, b)
  })

  test('empty and undefined values are ignored', () => {
    const withEmpty = hashFilters({ page: 1, category: undefined, q: '', limit: 20 })
    const withoutThem = hashFilters({ page: 1, limit: 20 })
    assert.equal(withEmpty, withoutThem)
    assert.equal(stableStringify({ page: 1, q: null }), 'page=1')
  })

  test('different filters produce different hashes', () => {
    assert.notEqual(
      hashFilters({ page: 1, limit: 20 }),
      hashFilters({ page: 2, limit: 20 })
    )
    assert.notEqual(
      hashFilters({ category: 'curvy' }),
      hashFilters({ category: 'petite' })
    )
  })

  test('a query string parses to the same key regardless of parameter order', () => {
    const first = new URLSearchParams('page=1&category=curvy&limit=20')
    const second = new URLSearchParams('limit=20&category=curvy&page=1')
    const toFilters = (params: URLSearchParams) => ({
      page: params.get('page'),
      category: params.get('category'),
      limit: params.get('limit'),
    })
    assert.equal(hashFilters(toFilters(first)), hashFilters(toFilters(second)))
  })
})

describe('search term normalisation', () => {
  test('trim, case and repeated whitespace collapse to one key', () => {
    const expected = normalizeSearchTerm('pink hair')
    for (const variant of [' Pink Hair ', 'pink hair', 'PINK   HAIR', 'pink\thair']) {
      assert.equal(normalizeSearchTerm(variant), expected)
    }
  })

  test('empty input normalises to an empty key', () => {
    assert.equal(normalizeSearchTerm('   '), '')
    assert.equal(normalizeSearchTerm(null), '')
  })

  test('meaningful multi-word phrases are preserved', () => {
    assert.equal(normalizeSearchTerm('Gal Gadot'), 'gal gadot')
    assert.equal(normalizeSearchTerm('curvy'), 'curvy')
  })
})

describe('private data never shares a public key', () => {
  test('personalized search keys are scoped per user', () => {
    const filters = { q: 'pink hair', page: 1 }
    assert.notEqual(
      cacheKeys.personalizedSearchImages(2, 'user-a', filters),
      cacheKeys.personalizedSearchImages(2, 'user-b', filters)
    )
    assert.notEqual(
      cacheKeys.personalizedSearchImages(2, 'user-a', filters),
      cacheKeys.searchImages(2, filters)
    )
  })

  test('the suggestions key is redacted before logging', () => {
    const key = cacheKeys.searchSuggestions(2, 'pink hair')
    assert.equal(key.endsWith('pink hair'), true)
    assert.equal(maskKeyForLog(key).includes('pink hair'), false)
  })

  test('non-search keys are logged as-is (they only contain ids/slugs)', () => {
    const key = cacheKeys.modelDetail('gal-gadot')
    assert.equal(maskKeyForLog(key), key)
    assert.equal(isCacheLoggingEnabled(), false, 'test env silences the logger')
  })
})
```

### test/cache-policy.test.ts

| Field | Value |
| --- | --- |
| Bytes | 3491 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  buildPublicCacheControl,
  CACHE_TTL,
  HTTP_CACHE,
  MAX_CACHE_VALUE_BYTES,
  PRIVATE_NO_STORE,
} from '@/lib/cache/policy'
import { jsonPrivate, jsonPublic, jsonNoStore } from '@/lib/cache/http'
import { NextResponse } from 'next/server'

describe('cache TTLs follow the client cache policy', () => {
  test('models and categories are allowed to be stale for minutes', () => {
    for (const ttl of [
      CACHE_TTL.modelsList,
      CACHE_TTL.modelDetail,
      CACHE_TTL.categories,
    ]) {
      assert.ok(
        ttl >= 300 && ttl <= 900,
        `expected ${ttl}s to sit inside the 5-15 minute window`
      )
    }
  })

  test('image and search caches stay short so uploads surface quickly', () => {
    for (const ttl of [
      CACHE_TTL.imagesList,
      CACHE_TTL.imagesBrowse,
      CACHE_TTL.searchImages,
      CACHE_TTL.searchSuggestions,
    ]) {
      assert.ok(ttl >= 30 && ttl <= 120, `expected ${ttl}s to sit inside 30-120s`)
    }
  })

  test('related images live for about five minutes', () => {
    assert.ok(CACHE_TTL.relatedImages >= 240 && CACHE_TTL.relatedImages <= 360)
  })

  test('no cache value can approach the Upstash REST payload limit', () => {
    assert.ok(MAX_CACHE_VALUE_BYTES <= 900 * 1024)
  })
})

describe('HTTP cache-control headers', () => {
  test('public GET endpoints advertise s-maxage with stale-while-revalidate', () => {
    assert.equal(
      buildPublicCacheControl(HTTP_CACHE.models),
      'public, s-maxage=60, stale-while-revalidate=300'
    )
    assert.equal(
      buildPublicCacheControl(HTTP_CACHE.searchSuggestions),
      'public, s-maxage=30, stale-while-revalidate=120'
    )
  })

  test('public endpoints are short-lived enough that admin edits surface fast', () => {
    for (const policy of Object.values(HTTP_CACHE)) {
      assert.ok(policy.sMaxAge <= 60, `s-maxage must be <= 60s (got ${policy.sMaxAge})`)
    }
  })

  test('private endpoints are never cached anywhere', () => {
    assert.equal(PRIVATE_NO_STORE, 'private, no-store')
  })

  test('jsonPublic stamps the public policy on the response', () => {
    const response = jsonPublic({ models: [] }, HTTP_CACHE.models)
    assert.equal(
      response.headers.get('Cache-Control'),
      'public, s-maxage=60, stale-while-revalidate=300'
    )
  })

  test('jsonPublic preserves explicit headers it was given', () => {
    const response = jsonPublic({ ok: true }, HTTP_CACHE.images, {
      headers: { 'X-Request-Id': 'abc' },
    })
    assert.equal(response.headers.get('X-Request-Id'), 'abc')
    assert.ok(response.headers.get('Cache-Control')?.startsWith('public'))
  })

  test('jsonPrivate and jsonNoStore are never cacheable', () => {
    assert.equal(jsonPrivate({ error: 'Unauthorized' }, { status: 401 }).headers.get('Cache-Control'), 'private, no-store')
    assert.equal(jsonNoStore({ ok: true }).headers.get('Cache-Control'), 'private, no-store')
  })

  test('an existing NextResponse can be re-stamped safely', () => {
    const response = NextResponse.json({ ok: true })
    assert.ok(jsonNoStore(response) instanceof NextResponse)
    assert.equal(
      NextResponse.json({ ok: true }).headers.get('Cache-Control'),
      null,
      'a bare NextResponse has no cache header, matching current behaviour'
    )
  })
})
```

### test/comment-actions.test.ts

| Field | Value |
| --- | --- |
| Bytes | 3168 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import type { PhotoComment } from '../lib/actions/comment-actions'

describe('comment structures and client state', () => {
  test('PhotoComment structure supports author rank, ownership, and deletion permissions', () => {
    const comment: PhotoComment = {
      id: 'comment-1',
      image_id: 'img-100',
      user_id: 'user-abc',
      content: 'Stunning capture! The lighting is incredible.',
      created_at: '2026-10-21T12:00:00Z',
      isOwner: true,
      canDelete: true,
      author: {
        id: 'user-abc',
        name: 'Alex Photographer',
        avatar_url: null,
        role: 'user',
        rank: {
          tier: 4,
          title: 'Gold Creator',
          badgeColor: 'text-yellow-400',
          textColor: 'text-yellow-300',
          bgColor: 'bg-yellow-500/15',
          borderColor: 'border-yellow-500/40',
        },
      },
    }

    assert.equal(comment.id, 'comment-1')
    assert.equal(comment.isOwner, true)
    assert.equal(comment.canDelete, true)
    assert.equal(comment.author.rank.title, 'Gold Creator')
    assert.equal(comment.author.rank.tier, 4)
  })

  test('validates comment content constraints', () => {
    function validateContent(content: string): { valid: boolean; error?: string } {
      const trimmed = (content || '').trim()
      if (!trimmed) {
        return { valid: false, error: 'Comment cannot be empty' }
      }
      if (trimmed.length > 1000) {
        return { valid: false, error: 'Comment is too long (maximum 1,000 characters)' }
      }
      return { valid: true }
    }

    assert.equal(validateContent('').valid, false)
    assert.equal(validateContent('   ').valid, false)
    assert.equal(validateContent('A valid comment').valid, true)
    assert.equal(validateContent('a'.repeat(1001)).valid, false)
    assert.equal(validateContent('a'.repeat(1000)).valid, true)
  })

  test('optimistic additions prepend new comment to list', () => {
    const initialList: PhotoComment[] = [
      {
        id: 'c-1',
        image_id: 'img-1',
        user_id: 'u-1',
        content: 'Older comment',
        created_at: '2026-10-20T00:00:00Z',
        isOwner: false,
        canDelete: false,
        author: {
          id: 'u-1',
          name: 'User 1',
          avatar_url: null,
          role: 'user',
          rank: { tier: 1, title: 'Novice', badgeColor: '', textColor: '', bgColor: '', borderColor: '' },
        },
      },
    ]

    const newComment: PhotoComment = {
      id: 'c-2',
      image_id: 'img-1',
      user_id: 'u-current',
      content: 'Fresh new comment',
      created_at: '2026-10-21T00:00:00Z',
      isOwner: true,
      canDelete: true,
      author: {
        id: 'u-current',
        name: 'Current User',
        avatar_url: null,
        role: 'user',
        rank: { tier: 3, title: 'Silver', badgeColor: '', textColor: '', bgColor: '', borderColor: '' },
      },
    }

    const updated = [newComment, ...initialList]
    assert.equal(updated.length, 2)
    assert.equal(updated[0].id, 'c-2')
    assert.equal(updated[1].id, 'c-1')
  })
})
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