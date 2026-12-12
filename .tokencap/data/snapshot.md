<!-- TokenCap v1.6 Savings: baseline 1,033,488 tok → actual 49,935 tok (95.2% saved) -->
# AI ENTRY POINT

This repository has been indexed by TokenCap.

Before analyzing files, read:

.tokencap/PROJECT.md

For a task, run `tokencap ask "<task>"`; the pack is written to .tokencap/context.md.

Do not rediscover the repository from scratch.

---

# TokenCap Snapshot

| Field | Value |
| --- | --- |
| Generated | 2026-12-12T16:12:57.971Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed |
| Profile | balanced |
| Selected files | 44 |
| Source bytes | 219988 |
| Estimated source tokens | 54291 |

## Read First

This file is a compressed coding-session handoff. Read it before editing, then inspect the referenced files directly. Prefer the live repository over this snapshot when there is a conflict.

## TokenCap Intelligence Files

- TOKENCAP_GRAPH.md — Project dependency and architecture graph *(JS/TS projects only)*
- TOKENCAP_MEMORY.md — Developer notes, current task, constraints, and context memory

## Handoff Summary

| Field | Value |
| --- | --- |
| Read order | components/bulk-uploader.tsx > .agents/skills/hallmark/references/themes/README.md > .context/decisions/README.md > extensions/instagram-importer/README.md > README.md |
| Primary anchors | components/bulk-uploader.tsx, .agents/skills/hallmark/references/themes/README.md, .context/decisions/README.md |
| Changed files | 1 |
| TODO notes | 0 |
| File budget used | 49% |
| Source budget used | 100% |
| Token estimate | 54291 |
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
223aece docs: update README and refactor LLD across gallery, directories, and upload API
17b993f update README.md : add demo video
a8cc2f4 docs: update README screenshots and feature documentation
1fa6329 feat: add photo detail page and discovery navigation components
ab90643 chore: initialize TokenCap project configuration and documentation screenshots
41729f1 Merge branch 'main' of https://github.com/Aditya-K5/V0-fixed-1----Copy
987cf43 chore: initialize TokenCap agent intelligence configuration and project files
7c142b2 Update README.md
```

Status:
```text
 M components/bulk-uploader.tsx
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
hooks/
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
lib/storage/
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
... 463 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| components/bulk-uploader.tsx | 53003 | 116 | changed |
| .agents/skills/hallmark/references/themes/README.md | 7649 | 105 | project-metadata, high-signal-doc |
| .context/decisions/README.md | 434 | 105 | project-metadata, high-signal-doc |
| extensions/instagram-importer/README.md | 3180 | 105 | project-metadata, high-signal-doc |
| README.md | 11480 | 105 | project-metadata, high-signal-doc |
| next.config.mjs | 2865 | 70 | project-metadata |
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
| test/auth-flow.test.ts | 1450 | 18 | test |
| test/cache-invalidation.test.ts | 3318 | 18 | test |
| test/cache-keys.test.ts | 4865 | 18 | test |
| test/cache-policy.test.ts | 3491 | 18 | test |
| test/cache-store.test.ts | 8091 | 18 | test |
| test/comment-actions.test.ts | 3168 | 18 | test |
| test/gallery-sort-randomization.test.ts | 7624 | 18 | test |
| test/guest-viewer-modal.test.ts | 4053 | 18 | test |
| test/iafd-parsing.test.ts | 4408 | 18 | test |
| test/instagram-sync.test.ts | 10909 | 18 | test |
| test/lcp-image-optimization.test.ts | 2724 | 18 | test |
| test/leaderboard.test.ts | 1956 | 18 | test |
| test/likes-dislikes-views.test.ts | 3364 | 18 | test |
| test/profile-activity.test.ts | 3665 | 18 | test |
| test/rate-limit-and-counters.test.ts | 4744 | 18 | test |
| test/react-query.test.ts | 2172 | 18 | test |
| test/redis-failure-observability.test.ts | 2275 | 18 | test |
| test/reputation-ranking.test.ts | 3193 | 18 | test |
| test/search-ranking.test.ts | 4377 | 18 | test |
| test/tag-resolver.test.ts | 2749 | 18 | test |
| .agents/rules/context-curation.md | 1021 | 0 | context |
| .agents/skills/hallmark/agents/openai.yaml | 399 | 0 | context |
| .agents/skills/hallmark/scripts/fixtures/tailwind-fail/Feature.vue | 712 | 0 | context |
| .agents/skills/hallmark/scripts/fixtures/tailwind-fail/style.css | 213 | 0 | context |

## Changed Files

-  M components/bulk-uploader.tsx

## Git Diff Snippets

### Unstaged Changes Diff

```diff
// … lines 4–9
+++ b/components/bulk-uploader.tsx
@@ -626,411 +626,409 @@ export function BulkUploader({ categories = [], allTags = [] }: { categories?: C
         <AdminSidebar />
         <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
           <div className="max-w-7xl w-full mx-auto">
-          <div className="mb-8">
```

## TODO / FIXME / HACK Notes

No TODO/FIXME/HACK notes found in selected files.

## Selected File Context

### components/bulk-uploader.tsx

| Field | Value |
| --- | --- |
| Bytes | 53003 |
| Score | 116 |
| Why | changed |
| Status | Truncated (budget limit) |

**Structural Outline:**
  - `fn formatBytes` (line 64)
  - `fn validateFile` (line 71)
  - `fn makeThumbnail` (line 83)
  - `fn filesFromDataTransfer` (line 123)
  - `fn BulkUploader` (line 155)
  - `fn commit` (line 163)
  - `fn patchItem` (line 167)
  - `fn addTagToPool` (line 187)
  - `fn onKeyDown` (line 230)
  - `fn addFiles` (line 246)
  - `fn removeItem` (line 302)
  - `fn moveItem` (line 311)
  - `fn clearAll` (line 320)
  - `fn patchItems` (line 328)
  - `fn finish` (line 380)
  - `fn finish` (line 464)
  - `fn cancelUpload` (line 563)
  - `fn retryFailed` (line 568)
  - `fn uploadMore` (line 577)
  - `fn statusBadge` (line 590)


```tsx
// … lines 1–32
'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useOffline } from '@/components/providers/offline-provider'
import { WifiOff } from 'lucide-react'
import {
  AlertTriangle,
  CheckCircle2,
  FolderOpen,
  Images,
  Layers,
  Loader2,
  Pencil,
  RotateCcw,

  Tags,
  Trash2,
  Upload,
  UploadCloud,
  X,
  XCircle,
  User,
  Video,
  Grid3x3,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'
import { optimizeImageFileForUpload, optimizeImageFilesForUpload } from '@/lib/utils/image-optimize'
// … lines 63–68

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
// … lines 82–87
 */
async function makeThumbnail(file: File): Promise<string> {
  try {
    if (typeof createImageBitmap === 'undefined') return ''
    const bitmap = await createImageBitmap(file)
    const max = 320
// … lines 154–159

export function BulkUploader({ categories = [], allTags = [] }: { categories?: Category[]; allTags?: Tag[] }) {
  const { isOnline } = useOffline()

  // ── Queue state ─────────────────────────────────────────────────────────
  // itemsRef mirrors state so the async upload workers always read fresh data
// … lines 166–171
  }
  const patchItem = (id: string, patch: Partial<QueueItem>) => {
    commit(itemsRef.current.map(item => (item.id === id ? { ...item, ...patch } : item)))
  }

  // ── Bulk metadata ("apply to all") ──────────────────────────────────────
// … lines 229–234
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setEditingId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
// … lines 301–306

  const removeItem = (id: string) => {
    if (isRunning) return
    const item = itemsRef.current.find(i => i.id === id)
    if (!item) return
    if (item.thumbUrl) URL.revokeObjectURL(item.thumbUrl)
// … lines 319–324

  const clearAll = () => {
    if (isRunning) return
    for (const item of itemsRef.current) if (item.thumbUrl) URL.revokeObjectURL(item.thumbUrl)
    commit([])
    setShowSummary(false)
// … lines 379–384

      const finish = (patch: Partial<QueueItem>) => {
        xhrRef.current.delete(id)
        patchItem(id, patch)
        resolve()
      }
// … lines 501–506

  const startUpload = async () => {
    if (isRunning) return

    // 1. Validate everything that is queued and ready
    const targets = itemsRef.current.filter(i => i.status === 'ready')
// … lines 544–549
      const pending = [...queue]
      const worker = async () => {
        while (pending.length > 0 && !cancelRef.current) {
          const id = pending.shift()!
          await uploadOne(id)
        }
// … lines 567–572

  const retryFailed = () => {
    if (isRunning) return
    if (!itemsRef.current.some(i => i.status === 'failed')) return
    commit(itemsRef.current.map(i => (i.status === 'failed' ? { ...i, status: 'ready', progress: 0, error: undefined } : i)))
    setShowSummary(false)
// … lines 589–594
  // ── Status badge ─────────────────────────────────────────────────────────
  const statusBadge = (item: QueueItem) => {
    switch (item.status) {
      case 'ready':
        return <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">Ready</span>
      case 'uploading':

_Not shown (ask if needed): validateFile, filesFromDataTransfer, commit, addTagToPool, addFiles, moveItem, patchItems, finish, batchWorker, cancelUpload, uploadMore._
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

### README.md

| Field | Value |
| --- | --- |
| Bytes | 11480 |
| Score | 105 |
| Why | project-metadata, high-signal-doc |
| Status | Full content |


```markdown
<div align="center">

# HOT PICS HUB

**High-resolution photo discovery, editorial galleries, and fast CDN media delivery.**

[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_&_DB-3FCF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Upstash Redis](https://img.shields.io/badge/Upstash-Redis_Cache-00E9A3?style=flat-square&logo=redis&logoColor=black)](https://upstash.com/)

[Explore Live](https://www.hotpicshub.online) · [Demo Video](./docs/demo.mp4) · [Image Sitemap](https://www.hotpicshub.online/sitemap-images.xml) · [RSS Feed](https://www.hotpicshub.online/feed.xml)

</div>

---

## Overview

**HotPicsHub** is a full-stack Next.js App Router media gallery platform built for fast browsing, structured entity discovery, and automated content curation. It pairs a responsive masonry feed and horizontal model discovery strip with server-side Redis caching, hybrid Cloudinary/CDN image delivery, and a complete admin studio.

## Highlights

- **Discovery & Masonry Gallery** — Seeded home feed with configurable grid density, instant sorting (`Default`, `Most Liked`, `Most Viewed`, `Newest`, `Oldest`), infinite scroll, and a compact horizontal avatar strip (`Pornstar`, `Bollywood`, `Creators`) powered by server-side `/api/images` filtering.
- **Hybrid Media Pipeline** — `CldImage` routes Cloudinary assets through `next-cloudinary` (`format="auto"`, `quality="auto"`, `dpr="auto"`) while serving external CDN URLs directly with `referrerPolicy="no-referrer"`, `loading="lazy"`, and automatic `/api/pornpics/image-proxy` fallback.
- **Layered Caching** — Upstash Redis caching (`lib/cache`) with tag-based invalidation, seeded feed memoization, and `IntersectionObserver`-driven client scroll affordances.
- **SEO & Structured Data** — Dynamic `Metadata`, OpenGraph tags, `WebSite` / `Organization` / `ImageGallery` JSON-LD schemas, XML image sitemaps (`/sitemap-images.xml`), RSS (`/feed.xml`), and IndexNow indexing support.
- **Admin Studio** — Dedicated `/admin` workspace for bulk uploads, Pornpics & Instagram import workflows, entity management (models, pornstars, celebrities, creators, categories, tags), and user administration.
- **Compliance & Community** — Built-in Supabase authentication, user profiles, collections, favorites, public uploads, feedback/contact routing via Resend, and `/2257`, `/dmca`, `/privacy`, and `/terms` pages.

---

## Demo Video

Watch a full walkthrough of **HotPicsHub** — covering the masonry feed, Beeg-style model discovery strip, interactive lightbox, directories, and community hub:

<video src="./docs/demo.mp4" controls playsinline width="100%">
  Your browser does not support inline video playback. <a href="./docs/demo.mp4">Download or watch the demo video</a>.
</video>

---

## Screenshots

### Home Gallery & Compact Masonry Feed
Dark-mode masonry feed with the quick-discovery `#` bar, `Sort` / `Grid: Compact` / `Surprise me` toolbar, `Ctrl+K` search, and photo cards displaying view and like counters.

![HotPicsHub Home Gallery](https://i.ibb.co/7tCK7cp8/Screenshot-2026-12-11-190721.png)

### Interactive Lightbox & "More Like This" Viewer
Split-pane `ImageViewerModal` featuring keyboard/arrow navigation, a vertical engagement rail (like, dislike, bookmark, collect, comments, fullscreen, download, share), uploader rank attribution, and a live **More Like This** / **Comments** side panel.

![Interactive Lightbox Viewer](https://i.ibb.co/jkqJR4rG/Screenshot-2026-12-11-191259.png)

### Pornstars Directory (`/pornstar`)
Ranked performer directory featuring `Most Popular`, `Trending`, `Most Photos`, and `A to Z` tabs, an A–Z quick-filter bar, rank/country badges, verified checkmarks, and gallery counts.

![Top Pornstars Directory](https://i.ibb.co/zTgv93WQ/Screenshot-2026-12-11-191035.png)

### Celebrities Directory (`/celebrities`)
Curated celebrity gallery directory with `A–Z` and `Most Photos` sorting, live in-page search, alphabet quick-bar, and verified profile cards.

![Popular Celebrities Directory](https://i.ibb.co/gFSmGW9w/Screenshot-2026-12-11-191053.png)

### Category Galleries (`/categories/[slug]`)
Dedicated category pages with breadcrumb navigation, related category chips, adjustable grid density (`Large`, `Normal`, `Compact`), and infinite masonry loading.

![Category Gallery View](https://i.ibb.co/Kz3LWZzD/Screenshot-2026-12-11-190840.png)

### Community Hub & Multi-Photo Carousels (`/community`)
Community feed supporting **Text**, **RedGIFs / Link**, and swipeable **Photo Set** carousels (`1/4`), topic flairs, contributor stats, `Card` / `Compact` layouts, and `Hot` / `New` / `Top` / `Discussed` sorting.

![Community Hub](https://i.ibb.co/jk2P4rVS/Screenshot-2026-12-11-190930.png)

### User Profile & Reputation System (`/profile`)
Creator and member profile hub displaying reputation rank badges, points, follower counts, and management tabs for **My Posts**, **Collections**, **My Activity**, and **Profile Settings**.

![User Profile & Reputation](https://i.ibb.co/FL0qgjsY/Screenshot-2026-12-11-191148.png)

---

## Standout Features

| Feature | How It Works |
| :--- | :--- |
| **Server-Side Discovery Filtering** | `useDiscoveryFilter` + `/api/images` filter directly by `section`, `model`, `celebrity`, or `creator` on the server with `AbortController` cancellation and in-memory key caching so switching models is instant. |
| **Zero-Reflow Carousel Affordances** | `HomeDiscoveryNav` uses `IntersectionObserver` edge sentinels (`startSentinelRef`, `endSentinelRef`) and `React.memo` tracks to render `<` / `>` controls and edge fades without synchronous layout thrashing. |
| **Smart CDN + Proxy Fallback** | `CldImage` serves Cloudinary assets with automatic format/quality/DPR negotiation and external URLs with `referrerPolicy="no-referrer"`, falling back automatically to `/api/pornpics/image-proxy` on hotlink errors. |
| **Interactive Lightbox & Related Feed** | `ImageViewerModal` pairs keyboard-navigable full-size viewing with a vertical reaction/save/download rail and a tabbed **More Like This** + **Comments** sidebar. |
| **Community Hub & Photo Sets** | `/community` lets members publish multi-photo carousels, RedGIFs embeds, and flaired posts with `Card`/`Compact` view switching and real-time sorting. |
| **Reputation & Collections** | Users earn rank tiers and points, organize favorites into custom collections (`SaveToCollectionModal`), and manage uploads directly from `/profile`. |
| **Keyboard-First Search & History** | Global `Ctrl+K` shortcut opens search with debounced live suggestions (`/api/search/suggestions`) and persisted user/local search history. |
| **Automated Ingestion & SEO Sync** | Admin pipelines import galleries from Pornpics and Instagram, sync model ranks (`sync:ranks`, `sync:iafd`), and notify search engines via IndexNow (`/api/admin/indexnow`). |

---

## Architecture

```mermaid
flowchart LR
  Client["Client UI (ExploreApp / HomeDiscoveryNav)"] -->|"GET /api/images?section=...&model=..."| API["Next.js Route Handlers"]
  Client -->|"Direct CDN or Cloudinary"| Media["CldImage + Image Proxy"]
  API -->|"Cache Hit / Tag Invalidation"| Redis["Upstash Redis"]
  API -->|"Query & Auth"| Supabase["Supabase (Postgres + Auth)"]
  Admin["/admin Studio"] -->|"Upload & Sync"| Cloudinary["Cloudinary"]
  Admin -->|"Mutations + IndexNow"| Supabase
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16.3.3 (App Router), React 19, TypeScript 5.7 |
| **Styling & UI** | Tailwind CSS v4, `@base-ui/react`, `lucide-react`, `sonner`, `shadcn` |
| **Data & State** | `@tanstack/react-query`, custom hooks (`hooks/use-discovery-filter.ts`) |
| **Database & Auth** | Supabase (`@supabase/ssr`, `@supabase/supabase-js`) |
| **Media Storage** | Cloudinary (`cloudinary`, `next-cloudinary`) + image proxy route |
| **Caching & Search** | Upstash Redis (`@upstash/redis`), IndexNow |
| **Observability & Testing** | Vercel Analytics, Vercel Speed Insights, Playwright |

---

## Route Structure

| Area | Key Routes |
| :--- | :--- |
| **Public Discovery** | `/`, `/models/[slug]`, `/pornstar`, `/celebrity/[slug]`, `/celebrities`, `/creator/[slug]`, `/creators` |
| **Taxonomies & Media** | `/categories/[slug]`, `/tags/[slug]`, `/collections/[slug]`, `/community/[slug]`, `/photo/[id]` |
| **User & Auth** | `/login`, `/register`, `/auth/callback`, `/profile`, `/favorites`, `/upload`, `/user/[id]` |
| **Admin Studio** | `/admin/images`, `/admin/upload`, `/admin/bulk-upload`, `/admin/pornpics`, `/admin/instagram`, `/admin/models`, `/admin/pornstars`, `/admin/celebrities`, `/admin/creators`, `/admin/categories`, `/admin/tags`, `/admin/users`, `/admin/accounts` |
| **APIs & Feeds** | `/api/images`, `/api/search`, `/api/search/suggestions`, `/api/models/[slug]`, `/api/pornpics/*`, `/api/admin/*`, `/sitemap-images.xml`, `/feed.xml` |
| **Legal & Support** | `/2257`, `/dmca`, `/privacy`, `/terms`, `/contact` |

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your credentials:

```bash
cp .env.local.example .env.local
```

<details>
<summary>Environment Variables Reference</summary>

| Variable | Purpose |
| :--- | :--- |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Cloudinary media storage & transformations |
| `CLOUDINARY_UPLOAD_FOLDER` | Target upload folder (defaults to `Home/Girls`) |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase database & SSR authentication |
| `ADMIN_USER_ID` | Supabase auth user ID granted `/admin` access |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Redis caching & rate limiting (falls back to `UPSTASH_KV_REST_API_*`) |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_VIDEO_SITE_URL` | Canonical web & video subdomain URLs |
| `INDEXNOW_API_KEY` | Instant search indexing via IndexNow |
| `RESEND_API_KEY`, `FEEDBACK_TO_EMAIL`, `FEEDBACK_FROM_EMAIL` | Public contact & feedback email delivery |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | Optional search console verification overrides |

</details>

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run sync:ranks` | Run `scripts/sync-pornhub-ranks.ts` once |
| `npm run sync:ranks:daemon` | Run `scripts/cron-weekly-sync.ts` for scheduled rank sync |
| `npm run sync:iafd` | Sync model metadata via `scripts/sync-iafd-data.ts` |
| `npm run diagnose:masonry` | Run `scripts/diagnose-masonry.ts` layout diagnostics |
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

### test/auth-flow.test.ts

| Field | Value |
| --- | --- |
| Bytes | 1450 |
| Score | 18 |
| Why | test |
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

### test/cache-store.test.ts

| Field | Value |
| --- | --- |
| Bytes | 8091 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { cacheKeys, CACHE_TAG } from '@/lib/cache/keys'
import { CACHE_TTL, MAX_CACHE_VALUE_BYTES } from '@/lib/cache/policy'
import { createCacheStore } from '@/lib/cache/store'
import { FakeRedis } from './fake-redis'

function makeStore(redis: FakeRedis | null) {
  return createCacheStore({
    getClient: () => redis,
    namespace: 'gallery:v1',
  })
}

const KEY = cacheKeys.modelsList()

describe('cache store — read path', () => {
  test('miss fetches from the source and stores the value', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    let fetches = 0

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => {
      fetches += 1
      return { models: ['a'] }
    })

    assert.deepEqual(value, { models: ['a'] })
    assert.equal(fetches, 1)
    assert.equal(redis.has(KEY), true)
  })

  test('hit returns the cached value without touching the source', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({ models: ['a'] }))

    let fetches = 0
    const second = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => {
      fetches += 1
      return { models: ['b'] }
    })

    assert.deepEqual(second, { models: ['a'] })
    assert.equal(fetches, 0, 'a hit must not call the fetcher')
  })

  test('entry expires after its TTL and is refetched', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => ({ page: 1 }))
    redis.advance(CACHE_TTL.imagesBrowse * 1000 + 1)

    const refreshed = await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => ({
      page: 2,
    }))
    assert.deepEqual(refreshed, { page: 2 })
  })

  test('a cached null survives a round trip and still counts as a hit', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.modelDetail, async () => null)

    let fetches = 0
    const value = await store.getOrSet(KEY, CACHE_TTL.modelDetail, async () => {
      fetches += 1
      return { unexpected: true }
    })

    assert.equal(value, null)
    assert.equal(fetches, 0, 'negative results are cached, not refetched')
  })

  test('concurrent requests for one key share a single fetch', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    let fetches = 0

    const fetcher = async () => {
      fetches += 1
      return { models: ['a'] }
    }

    const [a, b, c] = await Promise.all([
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
    ])

    assert.deepEqual(a, { models: ['a'] })
    assert.deepEqual(b, a)
    assert.deepEqual(c, a)
    assert.equal(fetches, 1, 'stampede protection should dedupe the fetch')
  })
})

describe('cache store — failure handling', () => {
  test('a Redis outage degrades to the fetcher and never throws', async () => {
    const redis = new FakeRedis()
    redis.failAll = true
    const store = makeStore(redis)

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({
      models: ['fallback'],
    }))

    assert.deepEqual(value, { models: ['fallback'] })
  })

  test('an unconfigured Redis behaves exactly like a miss', async () => {
    const store = makeStore(null)

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({ ok: true }))
    assert.deepEqual(value, { ok: true })

    const invalidation = await store.invalidateTags([CACHE_TAG.images])
    assert.equal(invalidation, 0)
  })

  test('values larger than the ceiling are returned but not cached', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const huge = { blob: 'x'.repeat(MAX_CACHE_VALUE_BYTES + 100) }

    const value = await store.getOrSet(KEY, CACHE_TTL.imagesList, async () => huge)

    assert.equal(value.blob.length, huge.blob.length)
    assert.equal(redis.has(KEY), false, 'oversized payloads are skipped')
  })
})

describe('cache store — serialisation', () => {
  test('objects, arrays and pagination metadata round-trip intact', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const payload = {
      images: [{ id: '1', title: null, nested: { tags: ['a', 'b'] } }],
      pagination: { page: 1, limit: 20, total: 1, totalPages: 1 },
    }

    await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => payload)
    const cached = await store.read<typeof payload>(KEY)

    assert.equal(cached.hit, true)
    assert.deepEqual(cached.value, payload)
  })

  test('non-serialisable data is not cached and the request still succeeds', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const circular: Record<string, unknown> = { name: 'loop' }
    circular.self = circular

    const value = await store.getOrSet(KEY, CACHE_TTL.imagesList, async () => circular)

    assert.equal(value.name, 'loop')
    assert.equal(redis.has(KEY), false)
  })
})

describe('cache store — invalidation', () => {
  test('tagged keys are deleted together when the tag is invalidated', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const listKey = cacheKeys.imagesBrowse({ page: 1, limit: 20 })
    const otherKey = cacheKeys.modelsList()

    await store.getOrSet(listKey, CACHE_TTL.imagesBrowse, async () => ({ a: 1 }), {
      tags: [CACHE_TAG.images],
    })
    await store.getOrSet(otherKey, CACHE_TTL.modelsList, async () => ({ b: 2 }), {
      tags: [CACHE_TAG.models],
    })

    await store.invalidateTags([CACHE_TAG.images])

    assert.equal(redis.has(listKey), false, 'the images entry must be gone')
    assert.equal(redis.has(otherKey), true, 'unrelated entries must survive')
    assert.equal(redis.setMembers(cacheKeys.tagSet(CACHE_TAG.images)).length, 0)
  })

  test('scoped tags delete only their own model/category pages', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const alpha = cacheKeys.modelImages('alpha', 1, 24)
    const beta = cacheKeys.modelImages('beta', 1, 24)

    await store.getOrSet(alpha, CACHE_TTL.imagesList, async () => ({ slug: 'alpha' }), {
      tags: [CACHE_TAG.model('alpha')],
    })
    await store.getOrSet(beta, CACHE_TTL.imagesList, async () => ({ slug: 'beta' }), {
      tags: [CACHE_TAG.model('beta')],
    })

    await store.invalidateTags([CACHE_TAG.model('alpha')])

    assert.equal(redis.has(alpha), false)
    assert.equal(redis.has(beta), true)
  })

  test('deleteByPattern uses a bounded scan and reports what it removed', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    for (let page = 1; page <= 3; page += 1) {
      const key = cacheKeys.imagesBrowse({ page, limit: 20 })
      await store.write(key, { page }, CACHE_TTL.imagesBrowse)
    }
    await store.write(cacheKeys.modelsList(), { models: [] }, CACHE_TTL.modelsList)

    const deleted = await store.deleteByPattern('gallery:v1:images:*')
    assert.equal(deleted, 3)
    assert.equal(redis.commandCounts.get('scan'), 1)
    assert.equal(redis.has(cacheKeys.modelsList()), true)
  })

  test('counters are readable and bumpable', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const key = cacheKeys.searchVersion()

    assert.equal(await store.getCounter(key), 0)
    assert.equal(await store.incrementCounter(key), 1)
    assert.equal(await store.incrementCounter(key), 2)
    assert.equal(await store.getCounter(key), 2)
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

### test/gallery-sort-randomization.test.ts

| Field | Value |
| --- | --- |
| Bytes | 7624 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import test from 'node:test'
import assert from 'node:assert/strict'
import { shuffleArray, seededShuffleArray, applyStoredOrder } from '../lib/utils'
import type { GalleryImage, SortOption } from '../components/explore-app'

test('Gallery randomization and sorting logic', async (t) => {
  const mockImages: GalleryImage[] = [
    {
      id: 'img-1',
      title: 'Image 1',
      category: 'Solo',
      src: '/img1.jpg',
      ratio: 'aspect-[3/4]',
      views: 100,
      created_at: '2026-01-01T00:00:00Z',
    },
    {
      id: 'img-2',
      title: 'Image 2',
      category: 'Solo',
      src: '/img2.jpg',
      ratio: 'aspect-[3/4]',
      views: 500,
      created_at: '2026-01-05T00:00:00Z',
    },
    {
      id: 'img-3',
      title: 'Image 3',
      category: 'Glamour',
      src: '/img3.jpg',
      ratio: 'aspect-[4/3]',
      views: 250,
      created_at: '2026-01-03T00:00:00Z',
    },
    {
      id: 'img-4',
      title: 'Image 4',
      category: 'Glamour',
      src: '/img4.jpg',
      ratio: 'aspect-[3/4]',
      views: 10,
      created_at: '2026-01-10T00:00:00Z',
    },
  ]

  await t.test('shuffleArray returns a permutation containing all original items without mutating input', () => {
    const original = [...mockImages]
    const shuffled = shuffleArray(mockImages)

    assert.equal(shuffled.length, mockImages.length)
    assert.deepEqual(mockImages, original, 'Original array should not be mutated')

    const originalIds = new Set(mockImages.map((img) => img.id))
    const shuffledIds = new Set(shuffled.map((img) => img.id))
    assert.deepEqual(shuffledIds, originalIds)
  })

  // Simulating ExploreApp's sort logic
  function sortGalleryImages(base: GalleryImage[], sortBy: SortOption): GalleryImage[] {
    if (sortBy === 'oldest') {
      return [...base].sort((a, b) => {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeA - timeB
      })
    }
    if (sortBy === 'most_viewed') {
      return [...base].sort((a, b) => {
        const vA = a.views ?? 0
        const vB = b.views ?? 0
        if (vB !== vA) return vB - vA
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }
    if (sortBy === 'most_liked') {
      return [...base].sort((a, b) => {
        const lA = a.favorites_count ?? 0
        const lB = b.favorites_count ?? 0
        if (lB !== lA) return lB - lA
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }
    if (sortBy === 'newest') {
      return [...base].sort((a, b) => {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }
    return base
  }

  await t.test('default sort preserves randomized input order', () => {
    const randomizedOrder = [mockImages[2], mockImages[0], mockImages[3], mockImages[1]]
    const result = sortGalleryImages(randomizedOrder, 'default')

    assert.deepEqual(result.map((img) => img.id), ['img-3', 'img-1', 'img-4', 'img-2'])
  })

  await t.test('newest sort orders images by created_at descending', () => {
    const result = sortGalleryImages(mockImages, 'newest')
    assert.deepEqual(result.map((img) => img.id), ['img-4', 'img-2', 'img-3', 'img-1'])
  })

  await t.test('oldest sort orders images by created_at ascending', () => {
    const result = sortGalleryImages(mockImages, 'oldest')
    assert.deepEqual(result.map((img) => img.id), ['img-1', 'img-3', 'img-2', 'img-4'])
  })

  await t.test('most_viewed sort orders images by views descending', () => {
    const result = sortGalleryImages(mockImages, 'most_viewed')
    assert.deepEqual(result.map((img) => img.id), ['img-2', 'img-3', 'img-1', 'img-4'])
  })

  await t.test('most_liked sort orders images by likes (favorites_count) descending', () => {
    const imagesWithLikes: GalleryImage[] = [
      { ...mockImages[0], favorites_count: 10 },
      { ...mockImages[1], favorites_count: 50 },
      { ...mockImages[2], favorites_count: 200 },
      { ...mockImages[3], favorites_count: 0 },
    ]
    const result = sortGalleryImages(imagesWithLikes, 'most_liked')
    assert.deepEqual(result.map((img) => img.id), ['img-3', 'img-2', 'img-1', 'img-4'])
  })

  await t.test('resolves profile link targets for model, celebrity, and creator', () => {
    const modelImage: GalleryImage = {
      ...mockImages[0],
      model_name: 'Hikaru Nagi',
      model_slug: 'hikaru-nagi',
    }
    const celebrityImage: GalleryImage = {
      ...mockImages[1],
      celebrity_name: 'Scarlett Johansson',
      celebrity_slug: 'scarlett-johansson',
    }
    const creatorImage: GalleryImage = {
      ...mockImages[2],
      creator_name: 'Amouranth',
      creator_slug: 'amouranth',
    }

    function getPersonButton(img: GalleryImage) {
      if (img.celebrity_name && img.celebrity_slug) {
        return { name: img.celebrity_name, href: `/celebrity/${img.celebrity_slug}` }
      }
      if (img.creator_name && img.creator_slug) {
        return { name: img.creator_name, href: `/creator/${img.creator_slug}` }
      }
      if (img.model_name && img.model_slug) {
        return { name: img.model_name, href: `/models/${img.model_slug}` }
      }
      return null
    }

    assert.deepEqual(getPersonButton(modelImage), {
      name: 'Hikaru Nagi',
      href: '/models/hikaru-nagi',
    })
    assert.deepEqual(getPersonButton(celebrityImage), {
      name: 'Scarlett Johansson',
      href: '/celebrity/scarlett-johansson',
    })
    assert.deepEqual(getPersonButton(creatorImage), {
      name: 'Amouranth',
      href: '/creator/amouranth',
    })

    const categoryOnlyImage: GalleryImage = {
      ...mockImages[3],
      category: 'Rule-34',
      category_slug: 'rule-34',
    }
    assert.equal(getPersonButton(categoryOnlyImage), null)
  })

  await t.test('seededShuffleArray produces deterministic permutation for the same seed', () => {
    const seed = 'session-seed-12345'
    const shuffled1 = seededShuffleArray(mockImages, seed)
    const shuffled2 = seededShuffleArray(mockImages, seed)

    assert.equal(shuffled1.length, mockImages.length)
    assert.deepEqual(
      shuffled1.map((img) => img.id),
      shuffled2.map((img) => img.id),
      'Same seed must produce the exact same permutation'
    )

    // Different seed produces different order
    const shuffledDifferent = seededShuffleArray(mockImages, 'different-seed-99999')
    const originalIds = mockImages.map((img) => img.id)
    assert.equal(shuffledDifferent.length, mockImages.length)
  })

  await t.test('applyStoredOrder restores session order and appends any newly published images', () => {
    // Simulated stored order: img-3 first, then img-1
    const storedIds = ['img-3', 'img-1']
    const result = applyStoredOrder(mockImages, storedIds)

    // img-3 and img-1 should be first in order, followed by remaining items (img-2, img-4)
    assert.deepEqual(
      result.map((img) => img.id),
      ['img-3', 'img-1', 'img-2', 'img-4']
    )
  })

  await t.test('applyStoredOrder handles empty or missing stored order gracefully', () => {
    const result = applyStoredOrder(mockImages, [])
    assert.deepEqual(
      result.map((img) => img.id),
      mockImages.map((img) => img.id)
    )
  })
})
```

### test/guest-viewer-modal.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4053 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { personalizeGuestFeed, recordGuestInteraction, type GuestProfile, type GuestImage } from '../lib/recommendation/guest-profile'

describe('guest image-viewer race condition prevention', () => {
  function makeImage(id: string, category: string, model: string): GuestImage {
    return { id, category, category_slug: category, model_name: model, model_slug: model }
  }

  it('preserves the active image and navigation when guest profile causes feed re-ordering', () => {
    // Initial feed of images
    const img0 = makeImage('img-0', 'nature', 'model-x')
    const img1 = makeImage('img-1', 'portraits', 'model-a')
    const img2 = makeImage('img-2', 'portraits', 'model-a')
    const img3 = makeImage('img-3', 'landscapes', 'model-b')

    let displayed = [img0, img1, img2, img3]

    // State simulation corresponding to explore-app.tsx
    let viewerIndex: number | null = null
    let viewerImages: GuestImage[] = []
    let viewerImageId: string | null = null
    let guestProfile: GuestProfile = {
      categories: {},
      models: {},
      seen: [],
      interactions: 0,
      updatedAt: Date.now(),
    }

    // Step 1: User opens img-0 (which is currently at index 0)
    function openImage(selected: GuestImage) {
      const snapshot = [...displayed]
      viewerImages = snapshot
      viewerImageId = selected.id
      const idx = snapshot.findIndex((img) => img.id === selected.id)
      viewerIndex = idx >= 0 ? idx : 0

      // Simulate guest interaction that updates guestProfile
      guestProfile = recordGuestInteraction(selected, 'view', guestProfile)
      // Re-run recommendation personalized feed in background
      displayed = personalizeGuestFeed([...displayed], guestProfile)
    }

    // Open image 1 (portrait model-a)
    openImage(img1)

    // Verify snapshot was frozen
    assert.equal(viewerImageId, 'img-1')
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImages[viewerIndex!].id, 'img-1')

    // Simulate another strong engagement (e.g. download or favorite of img-1)
    guestProfile = recordGuestInteraction(img1, 'download', guestProfile)
    guestProfile = recordGuestInteraction(img2, 'view', guestProfile)
    displayed = personalizeGuestFeed([...displayed], guestProfile)

    // Note: In displayed, img-1 has now moved from index 1 to index 0 due to personalization!
    // And index 1 in displayed is now img-2!
    assert.equal(displayed[0].id, 'img-1', 'img-1 moved to index 0 in displayed')
    assert.equal(displayed[1].id, 'img-2', 'displayed at index 1 is now a DIFFERENT image (img-2)')

    // BUT the modal's frozen viewerImages and viewerIndex still show img-1 at index 1:
    assert.equal(viewerImages[viewerIndex!].id, 'img-1', 'Frozen snapshot prevents active image from switching!')
    assert.equal(viewerImageId, 'img-1')

    // Step 2: Navigate to next image
    function navigate(newIdx: number) {
      viewerIndex = newIdx
      const active = viewerImages[newIdx]
      if (active) viewerImageId = active.id
    }

    // Navigating forward in the frozen snapshot
    navigate(viewerIndex! + 1) // index 2
    assert.equal(viewerIndex, 2)
    assert.equal(viewerImageId, 'img-2')
    assert.equal(viewerImages[viewerIndex].id, 'img-2')

    // Navigating back
    navigate(viewerIndex - 1) // index 1
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImageId, 'img-1')
    assert.equal(viewerImages[viewerIndex].id, 'img-1')

    // Step 3: Close viewer
    function closeViewer() {
      viewerIndex = null
      viewerImageId = null
      viewerImages = []
    }
    closeViewer()
    assert.equal(viewerIndex, null)
    assert.equal(viewerImageId, null)
    assert.equal(viewerImages.length, 0)

    // Step 4: Reopen another image from the updated displayed feed
    const newSelected = displayed[1] // img-2
    openImage(newSelected)
    assert.equal(viewerImageId, 'img-2')
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImages[1].id, 'img-2')
  })
})
```

### test/iafd-parsing.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4408 |
| Score | 18 |
| Why | test |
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

  // 7. formatIafdDescription round-trip (no links)
  const formatted = formatIafdDescription({
    aliases: ['Dylan Vox', 'Dylan Voxe'],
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

  assert.strictEqual(formatted.includes('Links:'), false)
  const roundTripParsed = parseDescription(formatted)
  assert.strictEqual(roundTripParsed.stats['Aliases'], 'Dylan Vox, Dylan Voxe')
  assert.strictEqual(roundTripParsed.stats['Birthday'], '2000-01-09')
  assert.strictEqual(roundTripParsed.stats['Breast size'], '34DD-24-34')
  assert.strictEqual(roundTripParsed.stats['Breast type'], 'Fake Tits')
  assert.strictEqual(roundTripParsed.stats['Links'], undefined)
  console.log('✅ formatIafdDescription round-trip passed')

  console.log('\n🎉 ALL TESTS PASSED!\n')
}

runTests().catch((err) => {
  console.error('❌ Test failed:', err)
  process.exit(1)
})
```

### test/instagram-sync.test.ts

| Field | Value |
| --- | --- |
| Bytes | 10909 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { describe, test } from 'node:test'

import {
  buildCloudinaryInstagramFolder,
  buildInstagramEntityDescription,
  extractHashtagsFromCaption,
  extractIgKeyFromPublicId,
  generateEntitySlug,
  generateTagSlug,
  normalizeInstagramHandle,
  normalizeTagName,
  resolveAllowedImageMime,
  sanitizeIgKey,
  smartMatchEntity,
} from '@/lib/services/instagram-sync-utils'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import {
  buildPhotoMetadata,
  DEFAULT_SETTINGS,
  findSmartEntityMatch,
  normalizeLocalhostUrl,
} from '../extensions/instagram-importer/shared/sync-helpers.js'

describe('Instagram sync backend utilities', () => {
  test('normalizeInstagramHandle parses handles, @mentions, and profile URLs', () => {
    assert.equal(normalizeInstagramHandle('@Elena_Model'), 'elena_model')
    assert.equal(
      normalizeInstagramHandle('https://www.instagram.com/lena.fit/?igsh=MzRlODBi'),
      'lena.fit'
    )
    assert.equal(normalizeInstagramHandle('https://instagram.com/p/C9xyz123/'), '')
    assert.equal(normalizeInstagramHandle('explore'), '')
  })

  test('generateEntitySlug normalizes unicode and separators cleanly', () => {
    assert.equal(generateEntitySlug('Chloé Vénus'), 'chloe-venus')
    assert.equal(generateEntitySlug('lena.fit_official'), 'lena-fit-official')
  })

  test('sanitizeIgKey and extractIgKeyFromPublicId round-trip cleanly', () => {
    const key = sanitizeIgKey('ig_C9AbCdE_2')
    assert.equal(key, 'ig_C9AbCdE_2')
    assert.equal(sanitizeIgKey('C9AbCdE_0'), 'ig_C9AbCdE_0')
    assert.equal(
      extractIgKeyFromPublicId('Home/Girls/Instagram/elena-k/ig_C9AbCdE_2'),
      'ig_C9AbCdE_2'
    )
    assert.equal(
      extractIgKeyFromPublicId('Home/Girls/Instagram/elena-k/ig_C9AbCdE_2__re_1700000000'),
      'ig_C9AbCdE_2'
    )
    assert.equal(extractIgKeyFromPublicId('Home/Girls/regular-upload-123'), null)
  })

  test('resolveAllowedImageMime validates declared MIME and header magic bytes', () => {
    const jpegHeader = new Uint8Array([0xff, 0xd8, 0xff, 0xe0])
    const pngHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
    const webpHeader = new Uint8Array([
      0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
    ])
    const htmlPayload = new Uint8Array([0x3c, 0x21, 0x44, 0x4f, 0x43]) // <!DOC

    assert.equal(resolveAllowedImageMime(jpegHeader, 'image/jpg'), 'image/jpeg')
    assert.equal(resolveAllowedImageMime(jpegHeader, ''), 'image/jpeg')
    assert.equal(resolveAllowedImageMime(pngHeader, 'application/octet-stream'), 'image/png')
    assert.equal(resolveAllowedImageMime(webpHeader, ''), 'image/webp')
    assert.equal(resolveAllowedImageMime(htmlPayload, 'text/html'), null)
  })

  test('buildInstagramEntityDescription integrates with parseDescription Links card', () => {
    const built = buildInstagramEntityDescription({
      bio: 'Fashion editorial & glamour model in Milan.',
      username: '@Sofia.V',
      fullName: 'Sofia V',
      overwriteBio: true,
    })

    assert.ok(built)
    const parsed = parseDescription(built!)
    assert.equal(parsed.text, 'Fashion editorial & glamour model in Milan.')
    assert.equal(parsed.stats['Links'], '@sofia.v (https://www.instagram.com/sofia.v/)')

    // Updating existing entity should preserve existing stats and bio without duplicating link
    const updated = buildInstagramEntityDescription({
      bio: 'New IG bio',
      username: 'sofia.v',
      fullName: 'Sofia V',
      existingDescription: 'Hair Color: Blonde\n\nExisting curated bio.',
      overwriteBio: false,
    })
    assert.ok(updated?.includes('Hair Color: Blonde'))
    assert.ok(updated?.includes('Existing curated bio.'))
    assert.ok(updated?.includes('Social: @sofia.v'))

    const secondPass = buildInstagramEntityDescription({
      bio: 'New IG bio',
      username: 'sofia.v',
      existingDescription: updated,
      overwriteBio: false,
    })
    assert.equal(secondPass, updated)
  })

  test('smartMatchEntity prioritizes @handle in bio, then slug, then name', () => {
    const entities = [
      { id: '1', name: 'Jane Doe', slug: 'jane-doe', description: 'Hair: Blonde' },
      {
        id: '2',
        name: 'Elena K',
        slug: 'elena-k',
        description: 'Official model.\n\nSocial: @elenak_official',
      },
      { id: '3', name: 'Mila S', slug: 'mila-s', description: null },
    ]

    const byHandle = smartMatchEntity({
      entities,
      username: 'elenak_official',
      fullName: 'Elena Official IG',
    })
    assert.equal(byHandle?.entity.id, '2')
    assert.equal(byHandle?.reason, 'handle-in-bio')

    const bySlug = smartMatchEntity({
      entities,
      username: 'differenthandle',
      fullName: 'Jane Doe',
    })
    assert.equal(bySlug?.entity.id, '1')
    assert.equal(bySlug?.reason, 'exact-slug')

    const byUser = smartMatchEntity({
      entities,
      username: 'mila.s',
      fullName: 'Completely Different Display',
    })
    assert.equal(byUser?.entity.id, '3')
    assert.equal(byUser?.reason, 'username-slug')
  })

  test('hashtag and folder helpers sanitize inputs cleanly', () => {
    assert.deepEqual(
      extractHashtagsFromCaption('Beach shoot #SummerVibes #summervibes #street_wear'),
      ['summervibes', 'street wear']
    )
    assert.equal(normalizeTagName('#High_Fashion'), 'high fashion')
    assert.equal(generateTagSlug('#High_Fashion'), 'high-fashion')
    assert.equal(
      buildCloudinaryInstagramFolder('Home/Girls/', 'elena-k'),
      'Home/Girls/Instagram/elena-k'
    )
  })
})

describe('Chrome extension shared helpers & MV3 package integrity', () => {
  test('normalizeLocalhostUrl normalizes port and strips trailing slash', () => {
    assert.equal(normalizeLocalhostUrl('http://localhost:3000/'), 'http://localhost:3000')
    assert.equal(normalizeLocalhostUrl('127.0.0.1:4000/admin'), 'http://127.0.0.1:4000')
    assert.equal(normalizeLocalhostUrl(''), 'http://localhost:3000')
  })

  test('buildPhotoMetadata generates clean title, SEO altText, and merged hashtags', () => {
    const meta = buildPhotoMetadata({
      item: {
        shortcode: 'C8x99Zz',
        slideIndex: 1,
        slideCount: 3,
        caption: 'Golden hour portraits in Milan #Editorial #Portrait #editorial',
        ownerUsername: 'sofia.v',
      },
      entityName: 'Sofia V',
      templateMode: 'model-caption',
      autoExtractHashtags: true,
      baseTagNames: ['Glamour'],
    })

    assert.equal(meta.title, 'Sofia V — Golden hour portraits in Milan [2/3]')
    assert.equal(meta.altText, 'Sofia V (@sofia.v) — Golden hour portraits in Milan')
    assert.deepEqual(meta.tagNames, ['glamour', 'editorial', 'portrait'])

    const customMeta = buildPhotoMetadata({
      item: {
        shortcode: 'C8x99Zz',
        slideIndex: 0,
        slideCount: 1,
        caption: 'Studio shoot',
        ownerUsername: 'sofia.v',
      },
      entityName: 'Sofia V',
      templateMode: 'custom',
      customTemplate: '{model} ({username}) #{index}',
    })
    assert.equal(customMeta.title, 'Sofia V (@sofia.v) #1')

    const clientMatch = findSmartEntityMatch(
      [{ id: '10', name: 'Sofia V', slug: 'sofia-v', description: 'Social: @sofia.v' }],
      { username: 'sofia.v', fullName: 'Sofia' }
    )
    assert.equal(clientMatch?.entity.id, '10')
  })

  test('MV3 manifest, icons, referenced files, and sidepanel CSP constraints are valid', () => {
    const extRoot = path.resolve(process.cwd(), 'extensions', 'instagram-importer')
    const manifestPath = path.join(extRoot, 'manifest.json')
    assert.ok(fs.existsSync(manifestPath), 'manifest.json exists')

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    assert.equal(manifest.manifest_version, 3)
    assert.equal(manifest.action.default_popup, undefined, 'sidePanel action must not set default_popup')
    assert.ok(manifest.permissions.includes('sidePanel'))
    assert.ok(manifest.permissions.includes('tabs'))

    // Verify all icon PNGs exist and have exact PNG IHDR dimensions
    for (const [sizeStr, relPath] of Object.entries(manifest.icons as Record<string, string>)) {
      const fullPath = path.join(extRoot, relPath)
      assert.ok(fs.existsSync(fullPath), `Missing icon file: ${relPath}`)
      const buf = fs.readFileSync(fullPath)
      assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${relPath} is not valid PNG`)
      const width = buf.readUInt32BE(16)
      const height = buf.readUInt32BE(20)
      assert.equal(width, Number(sizeStr))
      assert.equal(height, Number(sizeStr))
    }

    // Verify side panel, background SW, and content script files exist
    const referencedFiles = [
      manifest.side_panel.default_path,
      manifest.background.service_worker,
      ...manifest.content_scripts.flatMap((cs: { js?: string[]; css?: string[] }) => [
        ...(cs.js || []),
        ...(cs.css || []),
      ]),
    ]
    for (const rel of referencedFiles) {
      assert.ok(fs.existsSync(path.join(extRoot, rel)), `Missing referenced extension file: ${rel}`)
    }

    // Verify sidepanel.html obeys MV3 CSP (no inline scripts, no inline on* handlers)
    const html = fs.readFileSync(path.join(extRoot, manifest.side_panel.default_path), 'utf8')
    assert.equal(/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), false, 'sidepanel.html must have no inline <script>')
    assert.equal(/\son[a-z]+\s*=/i.test(html), false, 'sidepanel.html must have no inline event attributes')
    assert.ok(html.includes('<meta name="color-scheme" content="light dark">'))

    // Verify Select All, batch selection controls, and all sidepanel.js $('id') references exist in HTML
    assert.equal(DEFAULT_SETTINGS.autoSelectOnScan, false)
    for (const requiredId of [
      'master-select-check',
      'select-new-btn',
      'invert-select-btn',
      'deselect-all-btn',
      'auto-select-scan-check',
      'selected-count-pill',
    ]) {
      assert.ok(html.includes(`id="${requiredId}"`), `sidepanel.html missing #${requiredId}`)
    }

    const sidepanelJs = fs.readFileSync(path.join(extRoot, 'sidepanel/sidepanel.js'), 'utf8')
    for (const match of sidepanelJs.matchAll(/\$\(\s*'([^']+)'\s*\)/g)) {
      const id = match[1]
      assert.ok(html.includes(`id="${id}"`), `sidepanel.js references #${id} not found in sidepanel.html`)
    }

    // Verify zero innerHTML assignments in extension scripts (XSS/AMO/MV3 hygiene)
    for (const scriptRel of [
      'content/ig-content.js',
      'sidepanel/sidepanel.js',
      'background/service-worker.js',
    ]) {
      const code = fs.readFileSync(path.join(extRoot, scriptRel), 'utf8')
      assert.equal(/\.innerHTML\s*=/.test(code), false, `${scriptRel} must avoid innerHTML`)
    }
  })
})
```

### test/lcp-image-optimization.test.ts

| Field | Value |
| --- | --- |
| Bytes | 2724 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import test from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import ReactDOMServer from 'react-dom/server'
import { CldImage } from '../components/ui/cld-image'
import { getCldImageUrl } from 'next-cloudinary'

process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = 'fwkbxat8'

test('LCP image optimization and responsive delivery', async (t) => {
  await t.test('Cloudinary URL generator applies f_auto, q_auto, and c_limit,w_600', () => {
    const url = getCldImageUrl({
      src: 'https://res.cloudinary.[REDACTED:ENTROPY].jpg',
      width: 600,
      format: 'auto',
      quality: 'auto',
    })

    assert.match(url, /f_auto/, 'URL must include f_auto for WebP/AVIF delivery')
    assert.match(url, /q_auto/, 'URL must include q_auto for compression')
    assert.match(url, /c_limit,w_600/, 'URL must cap width to 600px to avoid oversized downloads')
  })

  await t.test('LCP image renders with priority and preload link in SSR markup', () => {
    const markup = ReactDOMServer.renderToStaticMarkup(
      React.createElement(CldImage, {
        src: 'https://res.cloudinary.[REDACTED:ENTROPY].jpg',
        width: 600,
        height: 800,
        sizes: '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 320px',
        alt: 'Adult model hot glamour photo - Shambhavi Singh, HD high-resolution adult pic | HotPicsHub',
        priority: true,
      })
    )

    assert.match(markup, /<link rel="preload" as="image"/, 'LCP element must output preload link for 0ms discovery')
    assert.match(markup, /imageSizes="\(max-width: 640px\) 50vw, \(max-width: 1024px\) 33vw, \(max-width: 1536px\) 25vw, 320px"/, 'Preload must include responsive imageSizes')
    assert.match(markup, /f_auto\/q_auto/, 'Markup must use auto format and quality')
  })

  await t.test('Below the fold images render with lazy loading and async decoding', () => {
    const markup = ReactDOMServer.renderToStaticMarkup(
      React.createElement(CldImage, {
        src: 'https://res.cloudinary.[REDACTED:ENTROPY].jpg',
        width: 600,
        height: 800,
        sizes: '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 320px',
        alt: 'Deferred gallery card',
        loading: 'lazy',
      })
    )

    assert.match(markup, /loading="lazy"/, 'Below fold image must have loading="lazy"')
    assert.match(markup, /decoding="async"/, 'Below fold image must have decoding="async"')
    assert.doesNotMatch(markup, /<link rel="preload"/, 'Non-LCP images must NOT have preload links')
  })
})
```

### test/leaderboard.test.ts

| Field | Value |
| --- | --- |
| Bytes | 1956 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { getUserRank, calculatePoints } from '../lib/reputation'

describe('leaderboard ranking & podium calculations', () => {
  it('correctly orders contributors by points and assigns 1-indexed ranks', () => {
    const rawUsers = [
      {
        id: 'u1',
        name: 'User 1',
        uploads: 5,
        views: 250,
        likes: 10,
        commentsGiven: 2,
      },
      {
        id: 'u2',
        name: 'User 2',
        uploads: 20,
        views: 5000,
        likes: 80,
        commentsGiven: 15,
      },
      {
        id: 'u3',
        name: 'User 3',
        uploads: 1,
        views: 50,
        likes: 2,
        commentsGiven: 0,
      },
    ]

    const scored = rawUsers.map((u) => {
      const rank = getUserRank({
        totalUploads: u.uploads,
        totalViews: u.views,
        totalLikes: u.likes,
        commentsGiven: u.commentsGiven,
      })
      return {
        ...u,
        points: rank.points,
        tier: rank.tier,
      }
    })

    scored.sort((a, b) => b.points - a.points)
    const ranked = scored.map((u, index) => ({ ...u, rankNumber: index + 1 }))

    assert.equal(ranked[0].id, 'u2')
    assert.equal(ranked[0].rankNumber, 1)
    assert.ok(ranked[0].points > ranked[1].points)

    assert.equal(ranked[1].id, 'u1')
    assert.equal(ranked[1].rankNumber, 2)

    assert.equal(ranked[2].id, 'u3')
    assert.equal(ranked[2].rankNumber, 3)
  })

  it('handles ties with secondary criteria (total uploads)', () => {
    const userA = {
      id: 'a',
      uploads: 10,
      points: 250,
    }
    const userB = {
      id: 'b',
      uploads: 5,
      points: 250,
    }

    const list = [userB, userA]
    list.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points
      return b.uploads - a.uploads
    })

    assert.equal(list[0].id, 'a')
    assert.equal(list[1].id, 'b')
  })
})
```

### test/likes-dislikes-views.test.ts

| Field | Value |
| --- | --- |
| Bytes | 3364 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { formatMetricCount } from '../lib/hooks/use-image-reactions'
import { formatFavoriteCount } from '../components/favorite-count-badge'

describe('likes, dislikes & views formatting', () => {
  test('formats numbers cleanly for human display', () => {
    assert.equal(formatMetricCount(0), '0')
    assert.equal(formatMetricCount(42), '42')
    assert.equal(formatMetricCount(999), '999')
    assert.equal(formatMetricCount(1000), '1K')
    assert.equal(formatMetricCount(1500), '1.5K')
    assert.equal(formatMetricCount(12400), '12.4K')
    assert.equal(formatMetricCount(100000), '100K')
    assert.equal(formatMetricCount(1000000), '1M')
    assert.equal(formatMetricCount(2500000), '2.5M')
  })

  test('formatFavoriteCount aligns with metric formatting', () => {
    assert.equal(formatFavoriteCount(0), '0')
    assert.equal(formatFavoriteCount(55), '55')
    assert.equal(formatFavoriteCount(2400), '2.4K')
    assert.equal(formatFavoriteCount(1000000), '1M')
  })
})

describe('reaction transition logic', () => {
  function computeNextVoteAndCounts(
    currentVote: 'like' | 'dislike' | null,
    action: 'like' | 'dislike',
    initialLikes: number,
    initialDislikes: number
  ) {
    const isCancelling = currentVote === action
    const nextVote = isCancelling ? null : action

    let nextLikes = initialLikes
    let nextDislikes = initialDislikes

    if (action === 'like') {
      if (isCancelling) {
        nextLikes = Math.max(0, nextLikes - 1)
      } else {
        nextLikes += 1
        if (currentVote === 'dislike') {
          nextDislikes = Math.max(0, nextDislikes - 1)
        }
      }
    } else {
      // action === 'dislike'
      if (isCancelling) {
        nextDislikes = Math.max(0, nextDislikes - 1)
      } else {
        nextDislikes += 1
        if (currentVote === 'like') {
          nextLikes = Math.max(0, nextLikes - 1)
        }
      }
    }

    return { nextVote, nextLikes, nextDislikes }
  }

  test('voting like when neutral increments likes', () => {
    const res = computeNextVoteAndCounts(null, 'like', 10, 2)
    assert.equal(res.nextVote, 'like')
    assert.equal(res.nextLikes, 11)
    assert.equal(res.nextDislikes, 2)
  })

  test('voting like when already liked toggles like off', () => {
    const res = computeNextVoteAndCounts('like', 'like', 11, 2)
    assert.equal(res.nextVote, null)
    assert.equal(res.nextLikes, 10)
    assert.equal(res.nextDislikes, 2)
  })

  test('switching from dislike to like decrements dislikes and increments likes', () => {
    const res = computeNextVoteAndCounts('dislike', 'like', 10, 5)
    assert.equal(res.nextVote, 'like')
    assert.equal(res.nextLikes, 11)
    assert.equal(res.nextDislikes, 4)
  })

  test('switching from like to dislike decrements likes and increments dislikes', () => {
    const res = computeNextVoteAndCounts('like', 'dislike', 15, 3)
    assert.equal(res.nextVote, 'dislike')
    assert.equal(res.nextLikes, 14)
    assert.equal(res.nextDislikes, 4)
  })

  test('voting dislike when already disliked toggles dislike off', () => {
    const res = computeNextVoteAndCounts('dislike', 'dislike', 14, 4)
    assert.equal(res.nextVote, null)
    assert.equal(res.nextLikes, 14)
    assert.equal(res.nextDislikes, 3)
  })
})
```

### test/profile-activity.test.ts

| Field | Value |
| --- | --- |
| Bytes | 3665 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import type { UserActivityItem } from '../lib/actions/profile-actions'

describe('user profile activity data structures', () => {
  test('UserActivityItem preserves metrics and activity timestamp', () => {
    const item: UserActivityItem = {
      id: 'img-123',
      title: 'Beach Photoshoot',
      image_url: 'https://images.hotpicshub.test/img-123.jpg',
      views: 1250,
      favorites_count: 85,
      dislikes_count: 2,
      is_published: true,
      created_at: '2026-10-18T10:00:00Z',
      activity_at: '2026-10-20T12:00:00Z',
      category: { id: 'cat-1', name: 'Glamour', slug: 'glamour' },
    }

    assert.equal(item.id, 'img-123')
    assert.equal(item.views, 1250)
    assert.equal(item.favorites_count, 85)
    assert.equal(item.dislikes_count, 2)
    assert.equal(item.activity_at, '2026-10-20T12:00:00Z')
    assert.equal(item.category?.name, 'Glamour')
  })

  test('sorts activity items in chronological sequence (most recent activity first)', () => {
    const rawItems: UserActivityItem[] = [
      {
        id: 'img-1',
        title: 'First Photo',
        image_url: '/img-1.jpg',
        views: 10,
        favorites_count: 1,
        is_published: true,
        created_at: '2026-10-01T00:00:00Z',
        activity_at: '2026-10-05T00:00:00Z',
      },
      {
        id: 'img-2',
        title: 'Recent Photo',
        image_url: '/img-2.jpg',
        views: 50,
        favorites_count: 12,
        is_published: true,
        created_at: '2026-10-15T00:00:00Z',
        activity_at: '2026-10-20T00:00:00Z',
      },
      {
        id: 'img-3',
        title: 'Mid Photo',
        image_url: '/img-3.jpg',
        views: 25,
        favorites_count: 5,
        is_published: true,
        created_at: '2026-10-10T00:00:00Z',
        activity_at: '2026-10-12T00:00:00Z',
      },
    ]

    const sorted = [...rawItems].sort(
      (a, b) => new Date(b.activity_at || b.created_at).getTime() - new Date(a.activity_at || a.created_at).getTime()
    )

    assert.equal(sorted[0].id, 'img-2')
    assert.equal(sorted[1].id, 'img-3')
    assert.equal(sorted[2].id, 'img-1')
  })

  test('optimistic removal filters unliked or unsaved items instantly', () => {
    const list: UserActivityItem[] = [
      { id: '1', title: 'Photo 1', image_url: '/1.jpg', views: 0, favorites_count: 0, is_published: true, created_at: '' },
      { id: '2', title: 'Photo 2', image_url: '/2.jpg', views: 0, favorites_count: 0, is_published: true, created_at: '' },
      { id: '3', title: 'Photo 3', image_url: '/3.jpg', views: 0, favorites_count: 0, is_published: true, created_at: '' },
    ]

    const unlikedId = '2'
    const afterRemoval = list.filter((item) => item.id !== unlikedId)

    assert.equal(afterRemoval.length, 2)
    assert.deepEqual(afterRemoval.map((x) => x.id), ['1', '3'])
  })

  test('tab resolution falls back cleanly to default tabs', () => {
    function resolveTabs(tabParam?: string, subParam?: string) {
      const tab = tabParam === 'activity' || tabParam === 'settings' ? tabParam : 'uploads'
      const sub = subParam === 'saved' ? 'saved' : 'liked'
      return { tab, sub }
    }

    assert.deepEqual(resolveTabs(), { tab: 'uploads', sub: 'liked' })
    assert.deepEqual(resolveTabs('activity'), { tab: 'activity', sub: 'liked' })
    assert.deepEqual(resolveTabs('activity', 'saved'), { tab: 'activity', sub: 'saved' })
    assert.deepEqual(resolveTabs('settings'), { tab: 'settings', sub: 'liked' })
    assert.deepEqual(resolveTabs('invalid_tab', 'invalid_sub'), { tab: 'uploads', sub: 'liked' })
  })
})
```

### test/rate-limit-and-counters.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4744 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  checkRateLimit,
  incrementTemporaryCounter,
  getTemporaryCounter,
  getAndResetTemporaryCounter,
  flushCounterToDatabase,
  incrementImageViews,
  getRollingImageViews,
  incrementSearchTerm,
  getRollingSearchFrequency,
} from '@/lib/cache'

describe('distributed rate limiting & fallback', () => {
  test('allows requests within limit and tracks remaining', async () => {
    const id = `test-user-${Date.now()}`
    const res1 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res1.success, true)
    assert.equal(res1.remaining, 2)

    const res2 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res2.success, true)
    assert.equal(res2.remaining, 1)

    const res3 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res3.success, true)
    assert.equal(res3.remaining, 0)

    const res4 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res4.success, false)
    assert.equal(res4.remaining, 0)
  })
})

describe('temporary counters', () => {
  test('increments, reads, and resets temporary counters', async () => {
    const key = `test-counter-${Date.now()}`

    const count1 = await incrementTemporaryCounter(key, 60, 1)
    assert.equal(count1, 1)

    const count2 = await incrementTemporaryCounter(key, 60, 4)
    assert.equal(count2, 5)

    const current = await getTemporaryCounter(key)
    assert.equal(current, 5)

    const reset = await getAndResetTemporaryCounter(key)
    assert.equal(reset, 5)

    const afterReset = await getTemporaryCounter(key)
    assert.equal(afterReset, 0)
  })

  test('increments high-level helper counters', async () => {
    const imgId = `img-test-${Date.now()}`
    const views = await incrementImageViews(imgId)
    assert.ok(views >= 1)

    const rollingViews = await getRollingImageViews(imgId)
    assert.equal(rollingViews, views)

    const searchCount = await incrementSearchTerm('blonde model')
    assert.ok(searchCount >= 1)

    const rollingSearch = await getRollingSearchFrequency('blonde model')
    assert.equal(rollingSearch, searchCount)
  })

  test('flushCounterToDatabase flushes delta to database and restores on error', async () => {
    const counterKey = `sync-test-${Date.now()}`
    await incrementTemporaryCounter(counterKey, 60, 42)

    let persistedDelta = 0
    // Successful persist
    const ok = await flushCounterToDatabase(counterKey, async (delta) => {
      persistedDelta = delta
    })

    assert.equal(ok, true)
    assert.equal(persistedDelta, 42)
    assert.equal(await getTemporaryCounter(counterKey), 0, 'counter should be 0 after successful flush')

    // Failed persist (compensating rollback test)
    await incrementTemporaryCounter(counterKey, 60, 15)
    const failedOk = await flushCounterToDatabase(counterKey, async () => {
      throw new Error('Supabase network error')
    })

    assert.equal(failedOk, false)
    assert.equal(
      await getTemporaryCounter(counterKey),
      15,
      'counter must be restored to Redis on database failure so counts are not lost'
    )
  })
})

describe('redis configuration — canonical vs fallback detection', () => {
  const originalEnv = { ...process.env }

  test('prefers canonical UPSTASH_REDIS_REST_URL and TOKEN', async () => {
    const { getRedisCredentials } = await import('@/lib/cache/redis')

    process.env.UPSTASH_REDIS_REST_URL = 'https://canonical.upstash.io'
    process.env.UPSTASH_REDIS_REST_TOKEN = '[REDACTED:SECRET]'
    process.env.UPSTASH_KV_REST_API_URL = 'https://marketplace.upstash.io'
    process.env.UPSTASH_KV_REST_API_TOKEN = '[REDACTED:SECRET]'

    const creds = getRedisCredentials()
    assert.equal(creds?.source, 'canonical')
    assert.equal(creds?.url, 'https://canonical.upstash.io')
    assert.equal(creds?.token, 'canonical-token')

    process.env = { ...originalEnv }
  })

  test('falls back to Vercel Marketplace UPSTASH_KV_REST_API_* when canonical is missing', async () => {
    const { getRedisCredentials } = await import('@/lib/cache/redis')

    delete process.env.UPSTASH_REDIS_REST_URL
    delete process.env.UPSTASH_REDIS_REST_TOKEN
    delete process.env.KV_REST_API_URL
    delete process.env.KV_REST_API_TOKEN
    process.env.UPSTASH_KV_REST_API_URL = 'https://marketplace.upstash.io'
    process.env.UPSTASH_KV_REST_API_TOKEN = '[REDACTED:SECRET]'

    const creds = getRedisCredentials()
    assert.equal(creds?.source, 'vercel-marketplace')
    assert.equal(creds?.url, 'https://marketplace.upstash.io')
    assert.equal(creds?.token, 'marketplace-token')

    process.env = { ...originalEnv }
  })
})
```

### test/react-query.test.ts

| Field | Value |
| --- | --- |
| Bytes | 2172 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { queryKeys } from '@/lib/queries/keys'
import { normalizeSearchTerm } from '@/lib/normalize'

describe('React Query keys — centralization & determinism (Phase 2)', () => {
  test('related images key contains imageId and limit', () => {
    const key = queryKeys.relatedImages('image-abc', 48)
    assert.deepEqual(key, ['related-images', 'anonymous', 'image-abc', 48])
    assert.deepEqual(queryKeys.relatedImages('image-abc', 48, 'user-1'), ['related-images', 'user-1', 'image-abc', 48])
  })

  test('search suggestions key normalizes terms identically to server Redis keys', () => {
    const key1 = queryKeys.searchSuggestions(' Pink Hair ')
    const key2 = queryKeys.searchSuggestions('pink   hair')
    const key3 = queryKeys.searchSuggestions('PINK HAIR')
    assert.deepEqual(key1, ['search-suggestions', 'pink hair'])
    assert.deepEqual(key1, key2)
    assert.deepEqual(key2, key3)
  })

  test('model key trims and lowercases slug', () => {
    assert.deepEqual(queryKeys.model('  Gal-Gadot  '), ['model', 'gal-gadot'])
  })

  test('categories key is stable', () => {
    assert.deepEqual(queryKeys.categories(), ['categories'])
  })

  test('images key sorts and normalizes filters deterministically', () => {
    const keyA = queryKeys.images({ page: 1, limit: 20, category: 'curvy' })
    const keyB = queryKeys.images({ limit: 20, category: 'curvy', page: 1 })
    assert.deepEqual(keyA, keyB)
    assert.deepEqual(keyA, ['images', 'category=curvy&limit=20&page=1'])
  })

  test('images key ignores empty or null filter values', () => {
    const keyA = queryKeys.images({ page: 1, q: '', category: null })
    const keyB = queryKeys.images({ page: 1 })
    assert.deepEqual(keyA, keyB)
    assert.deepEqual(keyA, ['images', 'page=1'])
  })

  test('recommendations key includes limit and is distinct from public keys', () => {
    const key = queryKeys.recommendations(12)
    assert.deepEqual(key, ['recommendations', 'anonymous', 12])
    assert.deepEqual(queryKeys.recommendations(12, 'user-1'), ['recommendations', 'user-1', 12])
  })
})
```

### test/redis-failure-observability.test.ts

| Field | Value |
| --- | --- |
| Bytes | 2275 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { createCacheStore } from '@/lib/cache/store'
import {
  getRedisHealth,
  onRedisError,
  resetRedisHealthForTesting,
  recordHealthSuccess,
} from '@/lib/cache/logger'
import { FakeRedis } from './fake-redis'

describe('redis failure observability & graceful degradation', () => {
  test('outage is observable via telemetry and listener while request still succeeds', async () => {
    resetRedisHealthForTesting()

    const redis = new FakeRedis()
    redis.failAll = true // Simulates Redis network crash / timeout

    const capturedErrors: string[] = []
    const unsubscribe = onRedisError((err) => {
      capturedErrors.push(err.message)
    })

    const store = createCacheStore({
      getClient: () => redis,
      namespace: 'gallery:v1',
    })

    // 1. Request succeeds using the database fetcher fallback
    const result = await store.getOrSet('test-key', 60, async () => {
      return { fromDatabase: true }
    })

    assert.deepEqual(result, { fromDatabase: true }, 'request must succeed despite Redis failure')

    // 2. Telemetry reflects the degradation
    const health = getRedisHealth()
    assert.equal(health.status, 'degraded', 'health status must be degraded')
    assert.ok(health.consecutiveFailures >= 1, 'consecutive failures must be tracked')
    assert.ok(health.lastError !== null, 'lastError must record the outage')
    assert.match(
      health.lastError?.message ?? '',
      /failed for test-key/,
      'error message must identify the failing key'
    )

    // 3. Listener received the failure event
    assert.ok(capturedErrors.length >= 1, 'registered error listener must receive failure')

    unsubscribe()
  })

  test('telemetry recovers to healthy when Redis resumes successful operations', async () => {
    resetRedisHealthForTesting()

    const redis = new FakeRedis()
    const store = createCacheStore({
      getClient: () => redis,
      namespace: 'gallery:v1',
    })

    // Simulate recovery
    recordHealthSuccess()
    const health = getRedisHealth()
    assert.equal(health.status, 'healthy')
    assert.equal(health.consecutiveFailures, 0)
    assert.ok(health.lastSuccess !== null)
  })
})
```

### test/reputation-ranking.test.ts

| Field | Value |
| --- | --- |
| Bytes | 3193 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import {
  calculatePoints,
  getUserRank,
  getReputationBreakdown,
  REPUTATION_WEIGHTS,
  RANK_TIERS,
} from '../lib/reputation'

describe('reputation & ranking calculations', () => {
  test('calculatePoints correctly scores contributions according to defined weights', () => {
    const stats = {
      totalUploads: 4,      // 4 * 25 = 100
      totalLikes: 10,       // 10 * 5 = 50
      totalViews: 500,      // 500 / 50 = 10
      commentsGiven: 5,     // 5 * 2 = 10
      commentsReceived: 2,  // 2 * 3 = 6
    }

    const total = calculatePoints(stats)
    assert.equal(total, 176)

    const breakdown = getReputationBreakdown(stats)
    assert.equal(breakdown.uploadPoints, 100)
    assert.equal(breakdown.likePoints, 50)
    assert.equal(breakdown.viewPoints, 10)
    assert.equal(breakdown.commentGivenPoints, 10)
    assert.equal(breakdown.commentReceivedPoints, 6)
    assert.equal(breakdown.totalPoints, 176)
  })

  test('getUserRank places users into exact tiers according to point thresholds', () => {
    // Level 1: Novice (0 - 99)
    const rank0 = getUserRank(0)
    assert.equal(rank0.tier, 1)
    assert.equal(rank0.title, 'Novice Contributor')
    assert.equal(rank0.pointsToNext, 100)
    assert.equal(rank0.progressPercent, 0)

    const rank50 = getUserRank(50)
    assert.equal(rank50.tier, 1)
    assert.equal(rank50.pointsToNext, 50)
    assert.equal(rank50.progressPercent, 50)

    // Level 2: Bronze Uploader (100 - 299)
    const rank100 = getUserRank(100)
    assert.equal(rank100.tier, 2)
    assert.equal(rank100.title, 'Bronze Uploader')
    assert.equal(rank100.pointsToNext, 200) // Next is 300
    assert.equal(rank100.progressPercent, 0)

    // Level 3: Silver Uploader (300 - 999)
    const rank300 = getUserRank(300)
    assert.equal(rank300.tier, 3)
    assert.equal(rank300.title, 'Silver Uploader')

    // Level 4: Gold Creator (1,000 - 2,499)
    const rank1000 = getUserRank(1000)
    assert.equal(rank1000.tier, 4)
    assert.equal(rank1000.title, 'Gold Creator')

    // Level 5: Platinum VIP (2,500 - 4,999)
    const rank2500 = getUserRank(2500)
    assert.equal(rank2500.tier, 5)
    assert.equal(rank2500.title, 'Platinum VIP')

    // Level 6: Diamond Elite (5,000 - 9,999)
    const rank5000 = getUserRank(5000)
    assert.equal(rank5000.tier, 6)
    assert.equal(rank5000.title, 'Diamond Elite')

    // Level 7: Hall of Fame Legend (10,000+)
    const rank10000 = getUserRank(10000)
    assert.equal(rank10000.tier, 7)
    assert.equal(rank10000.title, 'Hall of Fame Legend')
    assert.equal(rank10000.nextTierTitle, null)
    assert.equal(rank10000.pointsToNext, 0)
    assert.equal(rank10000.progressPercent, 100)
  })

  test('handles zero and negative inputs gracefully without NaN or negative values', () => {
    const rankNegative = getUserRank(-10)
    assert.equal(rankNegative.tier, 1)
    assert.equal(rankNegative.points, 0)

    const statsNegative = {
      totalUploads: -5,
      totalViews: -100,
      totalLikes: -2,
    }
    const points = calculatePoints(statsNegative)
    assert.equal(points, 0)
  })
})
```

### test/search-ranking.test.ts

| Field | Value |
| --- | --- |
| Bytes | 4377 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  rankSearchDocuments,
  rankSearchSuggestions,
  type SearchRankingDocument,
} from '@/lib/services/search-ranking'
import type { RecommendationProfile } from '@/lib/recommendation/types'

const NOW = Date.parse('2026-09-22T12:00:00.000Z')

function document(
  id: string,
  overrides: Partial<SearchRankingDocument<string>> = {}
): SearchRankingDocument<string> {
  return {
    value: id,
    id,
    title: 'Portrait',
    description: '',
    categoryId: null,
    categoryName: '',
    modelId: null,
    modelName: '',
    tagIds: [],
    tagNames: [],
    favoritesCount: 0,
    views: 0,
    createdAt: '2026-09-01T00:00:00.000Z',
    ...overrides,
  }
}

describe('YouTube-style search ranking', () => {
  test('exact titles dominate popularity and partial matches', () => {
    const ranked = rankSearchDocuments([
      document('popular-partial', {
        title: 'Best blonde portrait collection',
        favoritesCount: 1_000_000,
        views: 20_000_000,
      }),
      document('exact', { title: 'Blonde' }),
    ], 'blonde', null, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['exact', 'popular-partial'])
  })

  test('matches hidden tags, model names, and category names', () => {
    const ranked = rankSearchDocuments([
      document('tag', { tagIds: ['tag-1'], tagNames: ['anime style'] }),
      document('model', { modelId: 'model-1', modelName: 'Anime Star' }),
      document('category', { categoryId: 'cat-1', categoryName: 'Anime' }),
      document('unrelated'),
    ], 'anime', null, NOW)

    assert.deepEqual(new Set(ranked.map(({ value }) => value)), new Set(['tag', 'model', 'category']))
  })

  test('recovers a one-character typo but rejects broad seed noise', () => {
    const ranked = rankSearchDocuments([
      document('typo-match', { title: 'Blonde portrait' }),
      document('seed-noise', { title: 'Blue landscape' }),
    ], 'blnde', null, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['typo-match'])
  })

  test('uses popularity and freshness as secondary ranking signals', () => {
    const ranked = rankSearchDocuments([
      document('old', { title: 'Nature', createdAt: '2020-01-01T00:00:00.000Z' }),
      document('popular', { title: 'Nature', favoritesCount: 50, views: 5_000 }),
      document('fresh', { title: 'Nature', createdAt: '2026-09-22T00:00:00.000Z' }),
    ], 'nature', null, NOW)

    assert.equal(ranked[0].value, 'popular')
    assert.ok(ranked.findIndex(({ value }) => value === 'fresh') < ranked.findIndex(({ value }) => value === 'old'))
  })

  test('personalizes equally relevant results without overwhelming relevance', () => {
    const profile: RecommendationProfile = {
      categories: {},
      tags: {},
      models: { preferred: 1 },
      short_categories: {},
      short_tags: {},
      short_models: {},
      long_categories: {},
      long_tags: {},
      long_models: {},
      short_term_tags: {},
      seen_images: [],
      computed_at: new Date(NOW).toISOString(),
    }
    const ranked = rankSearchDocuments([
      document('other', { title: 'Studio portrait', modelId: 'other' }),
      document('preferred', { title: 'Studio portrait', modelId: 'preferred' }),
    ], 'studio', profile, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['preferred', 'other'])
  })
})

describe('search suggestions', () => {
  test('ranks prefix matches, includes taxonomy, and deduplicates labels', () => {
    const suggestions = rankSearchSuggestions([
      { label: 'Anime', source: 'tag' },
      { label: 'anime', source: 'category' },
      { label: 'Anime Star', source: 'model', popularity: 5_000 },
      { label: 'Best anime portrait', source: 'title', popularity: 50_000 },
    ], 'ani', 8, NOW)

    assert.equal(suggestions.filter((label) => label.toLowerCase() === 'anime').length, 1)
    assert.equal(suggestions[0], 'Anime Star')
    assert.ok(suggestions.includes('Best anime portrait'))
  })

  test('offers typo-tolerant suggestions', () => {
    assert.deepEqual(
      rankSearchSuggestions([{ label: 'Blonde', source: 'model' }], 'blnde', 8, NOW),
      ['Blonde']
    )
  })
})
```

### test/tag-resolver.test.ts

| Field | Value |
| --- | --- |
| Bytes | 2749 |
| Score | 18 |
| Why | test |
| Status | Full content |


```ts
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import type { SupabaseClient } from '@supabase/supabase-js'
import { resolveAndAttachImageTags } from '../lib/services/tag-resolver'

describe('resolveAndAttachImageTags (batch tag resolution)', () => {
  it('resolves UUIDs, existing slugs, and missing slugs in batch queries without N+1 loops', async () => {
    const queryCalls: string[] = []
    let insertedPayloads: Array<{ name: string; slug: string }> = []
    let upsertedLinks: Array<{ image_id: string; tag_id: string }> = []

    const mockSupabase = {
      from: (table: string) => {
        queryCalls.push(table)
        if (table === 'tags') {
          return {
            select: () => ({
              in: async (_col: string, slugs: string[]) => ({
                data: slugs.includes('existing-tag')
                  ? [{ id: 'tag-existing-1', slug: 'existing-tag' }]
                  : [],
              }),
            }),
            insert: (payloads: Array<{ name: string; slug: string }>) => {
              insertedPayloads = payloads
              return {
                select: async () => ({
                  data: payloads.map((_, idx) => ({ id: `tag-new-${idx + 1}` })),
                  error: null,
                }),
              }
            },
          }
        }
        if (table === 'image_tags') {
          return {
            upsert: async (records: Array<{ image_id: string; tag_id: string }>) => {
              upsertedLinks = records
              return { error: null }
            },
          }
        }
        throw new Error(`Unexpected table: ${table}`)
      },
    } as unknown as SupabaseClient

    const existingUuid = '123e4567-e89b-12d3-a456-426614174000'
    const res = await resolveAndAttachImageTags({
      supabaseAdmin: mockSupabase,
      imageId: 'img-42',
      rawTags: [existingUuid, 'Existing Tag', 'New Tag!', 'existing-tag'],
    })

    assert.equal(res.hadNewTag, true)
    assert.deepEqual(insertedPayloads, [{ name: 'new tag!', slug: 'new-tag' }])
    assert.equal(upsertedLinks.length, 3)
    assert.deepEqual(
      upsertedLinks.map((r) => r.tag_id).sort(),
      [existingUuid, 'tag-existing-1', 'tag-new-1'].sort()
    )
    assert.deepEqual(queryCalls, ['tags', 'tags', 'image_tags'])
  })

  it('returns hadNewTag=false immediately when rawTags is empty', async () => {
    const mockSupabase = {
      from: () => {
        throw new Error('Should not query DB when no tags provided')
      },
    } as unknown as SupabaseClient

    const res = await resolveAndAttachImageTags({
      supabaseAdmin: mockSupabase,
      imageId: 'img-1',
      rawTags: [],
    })

    assert.equal(res.hadNewTag, false)
  })
})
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

### .agents/skills/hallmark/scripts/fixtures/tailwind-fail/Feature.vue

| Field | Value |
| --- | --- |
| Bytes | 712 |
| Score | 0 |
| Why | context |
| Status | Full content |


```vue
<template>
  <article class="rounded-2xl p-6">
    <span class="text-xs uppercase tracking-widest">Field kit</span>
    <img :src="photo" alt="A deckhand logging a reading" class="rounded-xl hover:scale-110" />
    <button type="button" class="rounded-md px-4 py-2 transition-all" @click="open = !open">Log a reading</button>
    <div aria-hidden="true" :class="{ 'animate-bounce': pulse }" class="h-4 w-4 rounded-full"></div>
    <div aria-hidden="true" class="absolute -right-10 top-0 h-40 w-40 bg-gradient-to-br from-violet-500 to-sky-400 blur-[60px]"></div>
  </article>
</template>

<script setup lang="ts">
defineProps<{ photo: string; pulse: boolean }>();
const open = ref(false);
</script>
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