<!-- TokenCap v1.6 Savings: baseline 454,078 tok → actual 65,433 tok (85.6% saved) -->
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
| Generated | 2026-09-23T01:22:25.474Z |
| Workspace | c:\Users\ap106\Downloads\V0-fixed(1) - Copy |
| Profile | balanced |
| Selected files | 54 |
| Source bytes | 219973 |
| Estimated source tokens | 55574 |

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
| Changed files | 86 |
| TODO notes | 24 |
| File budget used | 60% |
| Source budget used | 100% |
| Token estimate | 55574 |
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
| Git root | C:/Users/ap106/Downloads/V0-fixed(1) - Copy |

Recent commits:
```text
0fb3400 test: align search-ranking and react-query test suites with current models
af7434d Merge branch 'coderabbit/changes/aab78390' of https://github.com/Aditya-K5/V0-fixed-1----Copy
d30531d feat(search): add personalized fuzzy ranking and richer suggestions
2ee7dd9 fix: snapshot viewer images, drop events rate limit, add tests
29690d1 Merge branch 'origin/coderabbit/changes/7ae6a313' into main
0b744dc fix(recommendations): correct ranking, tracking, and pagination
876b120 feat(cache): add flushCounterToDatabase write-behind with compensating rollback
b4979a0 feat(cache): add Upstash Redis client with Vercel KV fallback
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
 M .tokencap/constitution/constitution-graph.html
 M .tokencap/constitution/constitution-history/constitution-2026-09-22.json
 M .tokencap/constitution/constitution.json
 M .tokencap/constitution/constitution.md
 M .tokencap/constitution/constitution.yaml
 M .tokencap/constitution/public-contracts.md
 M .tokencap/constitution/schema-invariants.yaml
 M .tokencap/constitution/security-boundaries.md
 M .tokencap/debug/notes.md
 M .tokencap/graph/summary.md
 M .tokencap/memory/current.md
 M .tokencap/memory/dev-notes.md
 M .tokencap/savings.json
 M .tokencap/snapshot.md
 M .tokencap/stats.json
 M app/(public)/categories/[slug]/page.tsx
 M app/(public)/categories/page.tsx
 M app/(public)/celebrity/[slug]/page.tsx
 M app/(public)/celebrity/page.tsx
 M app/(public)/creator/[slug]/page.tsx
 M app/(public)/creator/page.tsx
 M app/(public)/favorites/page.tsx
 M app/(public)/login/page.tsx
 M app/(public)/models/[slug]/page.tsx
 M app/(public)/page.tsx
 M app/(public)/photo/[id]/page.tsx
 M app/(public)/pornstar/page.tsx
 M app/(public)/register/page.tsx
 M app/(public)/tags/[slug]/page.tsx
 M app/(public)/tags/page.tsx
 M app/apple-icon.png
 M app/favicon.ico
 M app/icon.png
 M app/layout.tsx
 M app/manifest.ts
 M app/not-found.tsx
 M components/admin-categories.tsx
 M components/admin-images.tsx
 M components/admin-tags.tsx
 M components/age-gate.tsx
 M components/auth-form.tsx
 M components/bulk-uploader.tsx
 M components/celebrity-management.tsx
 M components/cloudinary-uploader.tsx
 M components/creator-management.tsx
 M components/explore-app.tsx
 M components/footer.tsx
 M components/model-management.tsx
 M components/sidebar.tsx
 M lib/recommendation/guest-profile.ts
 M lib/services/pornhub-rank-sync.ts
 M original-explore.tsx
 M public/apple-icon.png
 M public/favicon.ico
 M public/gh-logo.svg
 M public/goonerhub-logo-dark.svg
 M public/goonerhub-logo-light.svg
 M public/goonerhub-logo.svg
 M public/icon-16x16.png
 M public/icon-192x192.png
 M public/icon-32x32.png
 M public/icon-48x48.png
 M public/icon-512x512.png
 M public/icon-dark-32x32.png
 M public/icon-light-32x32.png
 M public/icon.png
 M public/icon.svg
?? public/hotpicshub-logo-dark.svg
?? public/hotpicshub-logo-light.svg
?? public/hotpicshub-logo.svg
?? scripts/generate-favicons.mjs
```

## Project Map

```text
.agents/
.agents/rules/
.context/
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
app/api/health/
app/api/images/
app/api/images/related/
app/api/models/
app/api/models/[slug]/
app/api/recommendations/
app/api/search/
app/api/search/suggestions/
components/
components/providers/
components/seo/
components/ui/
lib/
lib/actions/
lib/cache/
lib/data/
lib/hooks/
lib/queries/
lib/recommendation/
lib/seo/
lib/services/
lib/supabase/
public/
scripts/
test/
test-results/
.agents/rules/ponytail.md
.context/api-patterns.md
.context/architecture.md
.context/caching.md
.context/conventions.md
.context/database.md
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
.tokencap/constitution/constitution-history/constitution-2026-09-21.json
.tokencap/constitution/constitution-history/constitution-2026-09-22.json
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
alt-text-migration.sql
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
app/(public)/tags/[slug]/page.tsx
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
app/api/health/route.ts
app/api/images/related/route.ts
app/api/images/route.ts
app/api/models/[slug]/route.ts
app/api/models/route.ts
app/api/recommendations/route.ts
app/api/search/suggestions/route.ts
app/globals.css
app/layout.tsx
app/manifest.ts
app/not-found.tsx
app/robots.ts
app/sitemap.ts
category-thumbnail-migration.sql
celebrities-migration.sql
check-users.ts
components.json
components/add-celebrity-modal.tsx
components/add-creator-modal.tsx
... 133 more entries omitted
```

## File Manifest

| File | Bytes | Score | Why |
| --- | ---: | ---: | --- |
| .tokencap/agent/START_HERE.md | 1242 | 225 | changed, project-metadata, high-signal-doc |
| .tokencap/agent/architecture.md | 1084 | 155 | changed, high-signal-doc |
| .tokencap/agent/agent-pack.md | 6627 | 120 | changed |
| .tokencap/agent/allowed-context.json | 2796 | 120 | changed |
| .tokencap/agent/context-manifest.json | 7563 | 120 | changed |
| .tokencap/agent/model-instructions.md | 2460 | 120 | changed |
| .tokencap/agent/review-rules.md | 4034 | 120 | changed |
| .tokencap/agent/risk-map.md | 4248 | 120 | changed |
| .tokencap/agent/rules.md | 1723 | 120 | changed |
| .tokencap/agent/skills.md | 1934 | 120 | changed |
| .tokencap/agent/tech-stack.md | 537 | 120 | changed |
| .tokencap/brain/brain-index.json | 7159 | 120 | changed |
| .tokencap/constitution/api-contracts.yaml | 4262 | 120 | changed |
| .tokencap/constitution/public-contracts.md | 7357 | 120 | changed |
| .tokencap/constitution/schema-invariants.yaml | 577 | 120 | changed |
| .tokencap/constitution/security-boundaries.md | 1229 | 120 | changed |
| .tokencap/debug/notes.md | 499 | 120 | changed |
| .tokencap/memory/current.md | 6744 | 120 | changed |
| .tokencap/memory/dev-notes.md | 5001 | 120 | changed |
| .tokencap/savings.json | 3537 | 120 | changed |
| .tokencap/stats.json | 3036 | 120 | changed |
| app/(public)/categories/[slug]/page.tsx | 9703 | 120 | changed |
| app/(public)/categories/page.tsx | 7781 | 120 | changed |
| app/(public)/celebrity/page.tsx | 4717 | 120 | changed |
| app/(public)/creator/page.tsx | 4706 | 120 | changed |
| app/(public)/favorites/page.tsx | 2646 | 120 | changed |
| app/(public)/login/page.tsx | 321 | 120 | changed |
| app/(public)/page.tsx | 7531 | 120 | changed |
| app/(public)/pornstar/page.tsx | 5841 | 120 | changed |
| app/(public)/register/page.tsx | 336 | 120 | changed |
| app/(public)/tags/[slug]/page.tsx | 9262 | 120 | changed |
| app/(public)/tags/page.tsx | 6695 | 120 | changed |
| app/layout.tsx | 4768 | 120 | changed |
| app/manifest.ts | 809 | 120 | changed |
| app/not-found.tsx | 4898 | 120 | changed |
| components/admin-tags.tsx | 10684 | 120 | changed |
| components/age-gate.tsx | 6148 | 120 | changed |
| components/auth-form.tsx | 7406 | 120 | changed |
| components/footer.tsx | 8512 | 120 | changed |
| components/sidebar.tsx | 10936 | 120 | changed |
| lib/recommendation/guest-profile.ts | 4911 | 120 | changed |
| lib/services/pornhub-rank-sync.ts | 11657 | 120 | changed |
| scripts/generate-favicons.mjs | 5109 | 120 | changed |
| next.config.mjs | 2012 | 70 | project-metadata |
| package.json | 1231 | 70 | project-metadata |
| tsconfig.json | 647 | 70 | project-metadata |
| .context/architecture.md | 3051 | 35 | high-signal-doc |
| .tokencap/constitution/architecture-laws.md | 1638 | 35 | high-signal-doc |
| .vercel/README.txt | 520 | 35 | high-signal-doc |
| .github/workflows/sync-pornhub-ranks.yml | 1647 | 0 | context |
| .vercel/project.json | 120 | 0 | context |
| pnpm-workspace.yaml | 49 | 0 | context |
| public/3e25a933780c41c1b84ffa40e20ff6f2.txt | 32 | 0 | context |
| search-logic-test.mjs | 0 | 0 | context |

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
-  M .tokencap/constitution/constitution-graph.html
-  M .tokencap/constitution/constitution-history/constitution-2026-09-22.json
-  M .tokencap/constitution/constitution.json
-  M .tokencap/constitution/constitution.md
-  M .tokencap/constitution/constitution.yaml
-  M .tokencap/constitution/public-contracts.md
-  M .tokencap/constitution/schema-invariants.yaml
-  M .tokencap/constitution/security-boundaries.md
-  M .tokencap/debug/notes.md
-  M .tokencap/graph/summary.md
-  M .tokencap/memory/current.md
-  M .tokencap/memory/dev-notes.md
-  M .tokencap/savings.json
-  M .tokencap/snapshot.md
-  M .tokencap/stats.json
-  M app/(public)/categories/[slug]/page.tsx
-  M app/(public)/categories/page.tsx
-  M app/(public)/celebrity/[slug]/page.tsx
-  M app/(public)/celebrity/page.tsx
-  M app/(public)/creator/[slug]/page.tsx
-  M app/(public)/creator/page.tsx
-  M app/(public)/favorites/page.tsx
-  M app/(public)/login/page.tsx
-  M app/(public)/models/[slug]/page.tsx
-  M app/(public)/page.tsx
-  M app/(public)/photo/[id]/page.tsx
-  M app/(public)/pornstar/page.tsx
-  M app/(public)/register/page.tsx
-  M app/(public)/tags/[slug]/page.tsx
-  M app/(public)/tags/page.tsx
-  M app/apple-icon.png
-  M app/favicon.ico
-  M app/icon.png
-  M app/layout.tsx
-  M app/manifest.ts
-  M app/not-found.tsx
-  M components/admin-categories.tsx
-  M components/admin-images.tsx
-  M components/admin-tags.tsx
-  M components/age-gate.tsx
-  M components/auth-form.tsx
-  M components/bulk-uploader.tsx
-  M components/celebrity-management.tsx
-  M components/cloudinary-uploader.tsx
-  M components/creator-management.tsx
-  M components/explore-app.tsx
-  M components/footer.tsx
-  M components/model-management.tsx
-  M components/sidebar.tsx
-  M lib/recommendation/guest-profile.ts
-  M lib/services/pornhub-rank-sync.ts
-  M original-explore.tsx
-  M public/apple-icon.png
-  M public/favicon.ico
-  M public/gh-logo.svg
-  M public/goonerhub-logo-dark.svg
-  M public/goonerhub-logo-light.svg
-  M public/goonerhub-logo.svg
-  M public/icon-16x16.png
-  M public/icon-192x192.png
-  M public/icon-32x32.png
-  M public/icon-48x48.png
-  M public/icon-512x512.png
-  M public/icon-dark-32x32.png
-  M public/icon-light-32x32.png
-  M public/icon.png
-  M public/icon.svg
- ?? public/hotpicshub-logo-dark.svg
- ?? public/hotpicshub-logo-light.svg
- ?? public/hotpicshub-logo.svg
- ?? scripts/generate-favicons.mjs

## Git Diff Snippets

No diff available, or Git is unavailable.

## TODO / FIXME / HACK Notes

- .tokencap/memory/current.md:29 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:20:- No failing test outp
- .tokencap/memory/current.md:30 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:22:- .tokencap/memory/dev-notes.md:18:- No failing test ou
- .tokencap/memory/current.md:31 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:23:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:24:- .tokencap/snapshot.md:412:## TODO / FIXME / HACK Note
- .tokencap/memory/current.md:33 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:25:- .tokencap/snapshot.md:414:- .tokencap/memory/current.
- .tokencap/memory/current.md:34 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:415:- .tokencap/memory/dev-note
- .tokencap/memory/current.md:35 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:5419:- No failing test output o
- .tokencap/memory/current.md:36 - .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:5468:- No failing test output o
- .tokencap/memory/current.md:37 - .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:21:- .tokencap/memory/c
- .tokencap/memory/current.md:38 - .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:22:- .tokencap/memory/d
- .tokencap/memory/current.md:39 - .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:23:- .tokencap/snapshot
- .tokencap/memory/current.md:40 - .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:24:- .tokencap/snapshot
- .tokencap/memory/dev-notes.md:27 - .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:21:- .tokencap/memory/cur
- .tokencap/memory/dev-notes.md:28 - .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:22:- .tokencap/memory/dev
- .tokencap/memory/dev-notes.md:29 - .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:23:- .tokencap/snapshot.m
- .tokencap/memory/dev-notes.md:30 - .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:24:- .tokencap/snapshot.m
- .tokencap/memory/dev-notes.md:31 - .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:25:- .tokencap/snapshot.m
- .tokencap/memory/dev-notes.md:32 - .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:26:- .tokencap/snapshot.m
- .tokencap/memory/dev-notes.md:33 - .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:27:- .tokencap/snapshot.m
- .tokencap/memory/dev-notes.md:34 - .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:28:- .tokencap/snapshot.m
- .tokencap/memory/dev-notes.md:35 - .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/c
- .tokencap/memory/dev-notes.md:36 - .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/c
- .tokencap/memory/dev-notes.md:37 - .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/c
- .tokencap/memory/dev-notes.md:38 - .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/c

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

> Generated by TokenCap - 2026-09-22T18:11:45.837Z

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
| Bytes | 1084 |
| Score | 155 |
| Why | changed, high-signal-doc |
| Status | Full content |


```markdown
# Architecture - my-project

> Generated by TokenCap v0.8 - 2026-09-22T18:11:45.830Z

---

## Overview

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Unclassified, API, Utilities, Database.

---

## Architecture Pattern

```
Modular
```

---

## Subsystems

| Cluster | Files | Risk | Central File |
| --- | --- | --- | --- |
| **Frontend** | 66 | [HIGH] HIGH | `page.tsx` |
| **Unclassified** | 26 | [HIGH] HIGH | `sync-pornhub-ranks.yml` |
| **API** | 18 | [HIGH] HIGH | `route.ts` |
| **Utilities** | 18 | [LOW] LOW | `image-actions.ts` |
| **Database** | 11 | [MEDIUM] MEDIUM | `schema-invariants.yaml` |
| **Test (env)** | 11 | [HIGH] HIGH | `env.ts` |
| **Cache (logger)** | 10 | [HIGH] HIGH | `logger.ts` |
| **Queries (keys)** | 8 | [HIGH] HIGH | `keys.ts` |
| **Authentication** | 7 | [HIGH] HIGH | `page.tsx` |
| **. (guest-profile)** | 3 | [MEDIUM] MEDIUM | `guest-profile.ts` |
```

### .tokencap/agent/agent-pack.md

| Field | Value |
| --- | --- |
| Bytes | 6627 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Pack - my-project

> This file was auto-generated by **TokenCap v0.8**.
> Paste this entire file into ChatGPT, Claude, Gemini, Cursor, Windsurf, Cline, Roo Code, or OpenHands
> to give the AI agent full project intelligence before it touches any code.

**Generated:** 2026-09-22T18:11:45.834Z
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

No end-to-end layered dependency chain was verified from the import graph; treat this repository as modular until a concrete flow is established. **Frontend** is the largest detected subsystem by file count. Detected subsystems: Frontend, Unclassified, API, Utilities, Database.

---

## 3. Project Rules

- Business logic belongs in services
- Data models are defined in models/ - do not write SQL/ORM queries elsewhere
- Custom React hooks live in hooks/ - prefix with 'use'
- API route handlers live in api/ - keep them thin, delegate to services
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

- [HIGH] **Frontend** - HIGH: Frontend contains 66 modules with elevated risk.
- [HIGH] **Authentication** - HIGH: Authentication controls access to the entire application. Bugs here cause security breaches.
- [HIGH] **Unclassified: app/(public)/models/[slug]** - HIGH: Unclassified: app/(public)/models/[slug] contains 1 modules with elevated risk.
- [HIGH] **Unclassified: app/(public)/models** - HIGH: Unclassified: app/(public)/models contains 1 modules with elevated risk.
- [HIGH] **API** - HIGH: API layer is the public contract. Breaking changes here break all consumers.
- [HIGH] **Cache (logger)** - HIGH: Cache (logger) contains 10 modules with elevated risk. Most-connected file: logger.ts (6 importers).

---

## 6. Review Rules

When any of these files change, review ALL files in the group together:

### [HIGH] Frontend Review Group

Shared dependency chain (66 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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

Shared dependency chain (18 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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
- . (guest-profile)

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

### .tokencap/agent/allowed-context.json

| Field | Value |
| --- | --- |
| Bytes | 2796 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "other": [
    ".github/workflows/sync-pornhub-ranks*",
    ".tokencap/constitution/**",
    "app/**",
    "check-users*",
    "original-explore*",
    "pnpm-workspace*",
    "proxy*",
    "scripts/**",
    "verify-fix*"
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
    "app/api/search/suggestions/route*"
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
    "recommendation-sql-test*"
  ],
  "-guest-profile": [
    "guest-recommendation-test*",
    "lib/recommendation/guest-profile*",
    "test/guest-viewer-modal.test*"
  ],
  "services-pornhub-rank-sync": [
    "lib/services/pornhub-rank-sync*",
    "scripts/sync-pornhub-ranks*"
  ],
  "config": [
    "next-env.d*",
    "next.config*",
    "postcss.config*"
  ],
  "services": [
    "scripts/generate-favicons*"
  ],
  "-feed-merge": [
    "feed-merge-test*",
    "lib/recommendation/feed-merge*"
  ],
  "utilities": [
    "lib/**"
  ],
  "-diversity": [
    "lib/recommendation/diversity*",
    "recommendation-test*"
  ],
  "testing": [
    "scripts/**",
    "search-logic-test*"
  ]
}
```

### .tokencap/agent/context-manifest.json

| Field | Value |
| --- | --- |
| Bytes | 7563 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": "1.0.0",
  "generatedAt": "2026-09-22T18:11:45.839Z",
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
    ".-(guest-profile)",
    "services-(pornhub-rank-sync)",
    "config",
    "services",
    ".-(feed-merge)",
    "utilities",
    ".-(diversity)",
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
      "check-users*",
      "original-explore*",
      "pnpm-workspace*",
      "proxy*",
      "scripts/**",
      "verify-fix*"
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
      "app/api/search/suggestions/route*"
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
      "recommendation-sql-test*"
    ],
    "-guest-profile": [
      "guest-recommendation-test*",
      "lib/recommendation/guest-profile*",
      "test/guest-viewer-modal.test*"
    ],
    "services-pornhub-rank-sync": [
      "lib/services/pornhub-rank-sync*",
      "scripts/sync-pornhub-ranks*"
    ],
    "config": [
      "next-env.d*",
      "next.config*",
      "postcss.config*"
    ],
    "services": [
      "scripts/generate-favicons*"
    ],
    "-feed-merge": [
      "feed-merge-test*",
      "lib/recommendation/feed-merge*"
    ],
    "utilities": [
      "lib/**"
    ],
    "-diversity": [
      "lib/recommendation/diversity*",
      "recommendation-test*"
    ],
    "testing": [
      "scripts/**",
      "search-logic-test*"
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
    "unclassified:-.tokencap/constitution": [
      "architecture.md",
      "rules.md"
    ],
    "database": [
      "architecture.md",
      "rules.md"
    ],
    "unclassified:-app": [
      "architecture.md",
      "rules.md"
    ],
    "unclassified:-.": [
      "architecture.md",
      "rules.md"
    ],
    ".-(guest-profile)": [
      "architecture.md",
      "rules.md"
    ],
    "services-(pornhub-rank-sync)": [
      "architecture.md",
      "rules.md"
    ],
    "config": [
      "architecture.md",
      "rules.md"
    ],
    "services": [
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
| Bytes | 2460 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Model Instructions - my-project

> Generated by TokenCap v1.0.0 - 2026-09-22T18:11:45.838Z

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
- API route handlers live in api/ - keep them thin, delegate to services
- Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts
- Use Server Components by default; add 'use client' only when necessary
- API routes live in app/api/ as route.ts files
- E2E tests use Playwright - live in e2e/ or playwright/ directory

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

> Generated by TokenCap v0.8 - 2026-09-22T18:11:45.831Z
> When reviewing changes in any of these groups, review ALL listed files together.

---

## Frontend Review Group

**Risk:** [HIGH] HIGH

**Reason:** Shared dependency chain (66 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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

**Reason:** Shared dependency chain (18 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.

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
| Bytes | 4248 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Risk Map - my-project

> Generated by TokenCap v0.8 - 2026-09-22T18:11:45.832Z

---

## Summary

[HIGH] **HIGH clusters:** Frontend, Authentication, Unclassified: app/(public)/models/[slug], Unclassified: app/(public)/models, API, Cache (logger), Queries (keys), Test (env)

---

## Risk Areas

### [HIGH] Frontend

**Risk Level:** HIGH

**Why:** Frontend contains 66 modules with elevated risk.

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

### [MEDIUM] Unclassified: app

**Risk Level:** MEDIUM

**Why:** Unclassified: app contains 4 modules with elevated risk.

**Key Files:**

- `app/manifest.ts`
- `app/not-found.tsx`
- `app/robots.ts`
- `app/sitemap.ts`

### [MEDIUM] Unclassified: .

**Risk Level:** MEDIUM

**Why:** Unclassified: . contains 5 modules with elevated risk.

**Key Files:**

- `check-users.ts`
- `original-explore.tsx`
- `pnpm-workspace.yaml`
- `proxy.ts`
- `verify-fix.cjs`

### [MEDIUM] . (guest-profile)

**Risk Level:** MEDIUM

**Why:** . (guest-profile) contains 3 modules with elevated risk. Most-connected file: guest-profile.ts (2 importers).

**Key Files:**

- `guest-recommendation-test.mjs`
- `lib/recommendation/guest-profile.ts`
- `test/guest-viewer-modal.test.ts`

### [MEDIUM] Services (pornhub-rank-sync)

**Risk Level:** MEDIUM

**Why:** Services (pornhub-rank-sync) contains 2 modules with elevated risk. Most-connected file: pornhub-rank-sync.ts (1 importers).

**Key Files:**

- `lib/services/pornhub-rank-sync.ts`
- `scripts/sync-pornhub-ranks.ts`

### [MEDIUM] Config

**Risk Level:** MEDIUM

**Why:** Configuration controls runtime behavior. Misconfiguration causes outages.

**Key Files:**

- `next-env.d.ts`
- `next.config.mjs`
- `postcss.config.mjs`

### [MEDIUM] Services

**Risk Level:** MEDIUM

**Why:** Services contain core business logic. Errors propagate to all dependent features.

**Key Files:**

- `scripts/generate-favicons.mjs`
```

### .tokencap/agent/rules.md

| Field | Value |
| --- | --- |
| Bytes | 1723 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Project Rules - my-project

> Generated by TokenCap v0.8 - 2026-09-22T18:11:45.831Z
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

**Example:** `lib/hooks/use-dwell-tracker.ts`

### `api/`

**Rule:** API route handlers live in api/ - keep them thin, delegate to services

**Example:** `app/api/admin/celebrities/[id]/route.ts`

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
- API route handlers live in api/ - keep them thin, delegate to services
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
| Bytes | 1934 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# Agent Skills - my-project

> Generated by TokenCap v0.8 - 2026-09-22T18:11:45.833Z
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
- . (guest-profile)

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
- API route handlers live in api/ - keep them thin, delegate to services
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

> Generated by TokenCap v0.8 - 2026-09-22T18:11:45.829Z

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
| Bytes | 7159 |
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
    "app/manifest.ts",
    "app/not-found.tsx",
    "app/robots.ts",
    "app/sitemap.ts",
    "check-users.ts",
    "original-explore.tsx",
    "pnpm-workspace.yaml",
    "proxy.ts",
    "scripts/cron-weekly-sync.ts",
    "scripts/diagnose-mobile-scroll.ts",
    "scripts/indexnow-submit.mjs",
    "verify-fix.cjs"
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
    "components/cloudinary-uploader.tsx",
    "components/creator-card.tsx",
    "components/creator-form.tsx",
    "components/creator-grid.tsx",
    "components/creator-management.tsx",
    "components/creator-selector.tsx",
    "components/dots-ring.tsx",
    "components/explore-app.tsx",
    "components/favorite-count-badge.tsx",
    "components/footer.tsx",
    "components/image-skeleton.tsx",
    "components/image-viewer-modal.tsx",
    "components/pinch-zoom-image.tsx",
    "components/providers/query-provider.tsx",
    "components/seo/breadcrumbs.tsx",
    "components/seo/faq-section.tsx",
    "components/seo/indexnow-admin-card.tsx",
    "components/seo/json-ld.tsx",
    "components/sidebar.tsx",
    "components/tag-combobox.tsx",
    "components/theme-provider.tsx",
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
    "app/api/health/route.ts",
    "app/api/images/related/route.ts",
    "app/api/images/route.ts",
    "app/api/models/[slug]/route.ts",
    "app/api/models/route.ts",
    "app/api/recommendations/route.ts",
    "app/api/search/suggestions/route.ts"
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
    "recommendation-sql-test.mjs"
  ],
  ". (guest-profile)": [
    "guest-recommendation-test.mjs",
    "lib/recommendation/guest-profile.ts",
    "test/guest-viewer-modal.test.ts"
  ],
  "services (pornhub-rank-sync)": [
    "lib/services/pornhub-rank-sync.ts",
    "scripts/sync-pornhub-ranks.ts"
  ],
  "config": [
    "next-env.d.ts",
    "next.config.mjs",
    "postcss.config.mjs"
  ],
  "services": [
    "scripts/generate-favicons.mjs"
  ],
  ". (feed-merge)": [
    "feed-merge-test.mjs",
    "lib/recommendation/feed-merge.ts"
  ],
  "utilities": [
    "lib/actions/image-actions.ts",
    "lib/actions/taxonomy-actions.ts",
    "lib/data/gallery-queries.ts",
    "lib/data/public-gallery.ts",
    "lib/event-buffer.ts",
    "lib/hooks/use-dwell-tracker.ts",
    "lib/hooks/use-favorite-counts.ts",
    "lib/normalize.ts",
    "lib/recommendation/personalized-feed.ts",
    "lib/recommendation/types.ts",
    "lib/search-history.ts",
    "lib/seo/indexnow.ts",
    "lib/services/search-personalization.ts",
    "lib/services/search-ranking.ts",
    "lib/supabase/client.ts",
    "lib/supabase/public.ts",
    "lib/supabase/server.ts",
    "lib/utils.ts"
  ],
  ". (diversity)": [
    "lib/recommendation/diversity.ts",
    "recommendation-test.mjs"
  ],
  "testing": [
    "scripts/test-alt-text.ts",
    "scripts/test-pinch-zoom.ts",
    "search-logic-test.mjs"
  ]
}
```

### .tokencap/constitution/api-contracts.yaml

| Field | Value |
| --- | --- |
| Bytes | 4262 |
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

CONST-API-015: /api/health public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/health/route.ts

CONST-API-016: /api/images/related public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/related/route.ts

CONST-API-017: /api/images public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/images/route.ts

CONST-API-018: /api/models public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/route.ts

CONST-API-019: /api/models/[slug] public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/models/[slug]/route.ts

CONST-API-020: /api/recommendations public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/recommendations/route.ts

CONST-API-021: /api/search/suggestions public response structure must remain backward compatible.
  severity:   HIGH
  confidence: 0.72
  source:     nextjs
  derivedFrom: app/api/search/suggestions/route.ts
```

### .tokencap/constitution/public-contracts.md

| Field | Value |
| --- | --- |
| Bytes | 7357 |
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

**/api/health public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/health/route.ts`

## 🟠 CONST-API-016 — HIGH

**/api/images/related public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/related/route.ts`

## 🟠 CONST-API-017 — HIGH

**/api/images public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/images/route.ts`

## 🟠 CONST-API-018 — HIGH

**/api/models public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/route.ts`

## 🟠 CONST-API-019 — HIGH

**/api/models/[slug] public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/models/[slug]/route.ts`

## 🟠 CONST-API-020 — HIGH

**/api/recommendations public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/recommendations/route.ts`

## 🟠 CONST-API-021 — HIGH

**/api/search/suggestions public response structure must remain backward compatible.**

> **Why:** Public API endpoints form the contract between this service and its consumers.

> **What breaks:** External integrations, mobile apps, or SDKs break if response shape changes.

*Files:* `app/api/search/suggestions/route.ts`
```

### .tokencap/constitution/schema-invariants.yaml

| Field | Value |
| --- | --- |
| Bytes | 577 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```yaml
# Schema Invariants
# TokenCap Constitution Engine

CONST-SCHEMA-001: UNIQUE constraint on (user_id, event_key) must not be removed without data audit.
  severity:   HIGH
  confidence: 0.85
  derivedFrom: recommendation-migration.sql

CONST-SCHEMA-002: public(image_id, tag_id) primary key must not change type or be removed.
  severity:   IMMUTABLE
  confidence: 0.95
  derivedFrom: supabase-schema.sql

CONST-SCHEMA-003: UNIQUE constraint on (user_id, image_id) must not be removed without data audit.
  severity:   HIGH
  confidence: 0.85
  derivedFrom: supabase-schema.sql
```

### .tokencap/constitution/security-boundaries.md

| Field | Value |
| --- | --- |
| Bytes | 1229 |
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

*Files:* `app/api/auth/login/route.ts`, `app/api/auth/register/route.ts`, `app/api/events/route.ts`, `lib/cache/index.ts`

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

<!-- Managed by TokenCap. Generated 2026-09-22T18:11:48.423Z. -->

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
| Bytes | 6744 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Memory

Generated: September 22, 2026 at 11:41 PM

**Branch:** `main`

## Current Task

Working on `main` with 88 uncommitted files:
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

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:20:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:22:- .tokencap/memory/dev-notes.md:18:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:23:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:24:- .tokencap/snapshot.md:412:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:25:- .tokencap/snapshot.md:414:- .tokencap/memory/current.md:20 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:415:- .tokencap/memory/dev-notes.md:18 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:5419:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:5468:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:20:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:22:- .tokencap/memory/dev-notes.md:18:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:23:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:24:- .tokencap/snapshot.md:412:## TODO / FIXME / HACK Notes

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
- .tokencap/constitution/compliance-rules.md
- .tokencap/constitution/constitution-graph.html
- .tokencap/constitution/constitution-history/constitution-2026-09-22.json
- .tokencap/constitution/constitution.json
- .tokencap/constitution/constitution.md
- .tokencap/constitution/constitution.yaml
- .tokencap/constitution/public-contracts.md
- .tokencap/constitution/schema-invariants.yaml
- .tokencap/constitution/security-boundaries.md
- .tokencap/debug/notes.md
- .tokencap/graph/summary.md
- .tokencap/memory/current.md
- .tokencap/memory/dev-notes.md
- .tokencap/savings.json
- .tokencap/snapshot.md
- .tokencap/stats.json
- app/(public)/categories/[slug]/page.tsx
- app/(public)/categories/page.tsx
- app/(public)/celebrity/[slug]/page.tsx
- app/(public)/celebrity/page.tsx
- app/(public)/creator/[slug]/page.tsx
- app/(public)/creator/page.tsx
- app/(public)/favorites/page.tsx
- app/(public)/login/page.tsx
- app/(public)/models/[slug]/page.tsx
- app/(public)/page.tsx
- app/(public)/photo/[id]/page.tsx
- app/(public)/pornstar/page.tsx
- app/(public)/register/page.tsx
- app/(public)/tags/[slug]/page.tsx
- app/(public)/tags/page.tsx
- app/apple-icon.png
- app/favicon.ico
- app/icon.png
- app/layout.tsx
- app/manifest.ts
- app/not-found.tsx
- components/admin-categories.tsx
- components/admin-images.tsx
- components/admin-tags.tsx
- components/age-gate.tsx
- components/auth-form.tsx
- components/bulk-uploader.tsx
- components/celebrity-management.tsx
- components/cloudinary-uploader.tsx
- components/creator-management.tsx
- components/explore-app.tsx
- components/footer.tsx
- components/model-management.tsx
- components/sidebar.tsx
- lib/recommendation/guest-profile.ts
- lib/services/pornhub-rank-sync.ts
- next-env.d.ts
- original-explore.tsx
- public/apple-icon.png
- public/favicon.ico
- public/gh-logo.svg
- public/goonerhub-logo-dark.svg
- public/goonerhub-logo-light.svg
- public/goonerhub-logo.svg
- public/icon-16x16.png
- public/icon-192x192.png
- public/icon-32x32.png
- public/icon-48x48.png
- public/icon-512x512.png
- public/icon-dark-32x32.png
- public/icon-light-32x32.png
- public/icon.png
- public/icon.svg
- public/hotpicshub-logo-dark.svg
- public/hotpicshub-logo-light.svg
- public/hotpicshub-logo.svg
- scripts/generate-favicons.mjs

## Next Steps

- Review the changed files and recent commits listed above.
```

### .tokencap/memory/dev-notes.md

| Field | Value |
| --- | --- |
| Bytes | 5001 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```markdown
# TokenCap Notes

<!-- Managed by TokenCap. Generated 2026-09-22T18:11:48.423Z. -->

## Current Task

Working on `main` with 87 uncommitted files:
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

- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:29:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:20:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:30:- .tokencap/memory/current.md:22:- .tokencap/memory/dev-notes.md:18:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:31:- .tokencap/memory/current.md:23:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:32:- .tokencap/memory/current.md:24:- .tokencap/snapshot.md:412:## TODO / FIXME / HACK Notes
- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:33:- .tokencap/memory/current.md:25:- .tokencap/snapshot.md:414:- .tokencap/memory/current.md:20 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:34:- .tokencap/memory/current.md:26:- .tokencap/snapshot.md:415:- .tokencap/memory/dev-notes.md:18 - No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:35:- .tokencap/memory/current.md:27:- .tokencap/snapshot.md:5419:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:36:- .tokencap/memory/current.md:28:- .tokencap/snapshot.md:5468:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/current.md:37:- .tokencap/memory/dev-notes.md:27:- .tokencap/memory/current.md:21:- .tokencap/memory/current.md:20:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/current.md:38:- .tokencap/memory/dev-notes.md:28:- .tokencap/memory/current.md:22:- .tokencap/memory/dev-notes.md:18:- No failing test output or TODO/FIXME markers detected.
- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/current.md:39:- .tokencap/memory/dev-notes.md:29:- .tokencap/memory/current.md:23:- .tokencap/snapshot.md:47:| TODO notes | 2 |
- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/current.md:40:- .tokencap/memory/dev-notes.md:30:- .tokencap/memory/current.md:24:- .tokencap/snapshot.md:412:## TODO / FIXME / HACK Notes

## Recent Commits

- 0fb3400 test: align search-ranking and react-query test suites with current models
- af7434d Merge branch 'coderabbit/changes/aab78390' of https://github.com/Aditya-K5/V0-fixed-1----Copy
- d30531d feat(search): add personalized fuzzy ranking and richer suggestions
- 2ee7dd9 fix: snapshot viewer images, drop events rate limit, add tests
- 29690d1 Merge branch 'origin/coderabbit/changes/7ae6a313' into main
- 0b744dc fix(recommendations): correct ranking, tracking, and pagination
- 876b120 feat(cache): add flushCounterToDatabase write-behind with compensating rollback
- b4979a0 feat(cache): add Upstash Redis client with Vercel KV fallback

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
| Bytes | 3537 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "baseline": {
    "tokens": 453629,
    "dollars": 1.134073
  },
  "actual": {
    "tokens": 65533,
    "dollars": 0.163833
  },
  "savings": {
    "tokens": 388096,
    "dollars": 0.9702400000000001,
    "percent": 85.6
  },
  "generatedAt": "2026-09-22T18:11:44.992Z",
  "profile": "balanced",
  "stats": {
    "version": 2,
    "runCount": 7,
    "totalTokensSaved": 2563463,
    "lastBuildSavings": 388096,
    "lastBuildAt": "2026-09-22T18:11:44.992Z",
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
      2400000
    ],
    "newMilestones": [
      2200000,
      2400000
    ],
    "notice": "TokenCap has saved 2,563,463 context tokens across 7 builds.",
    "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression.",
    "tokenizerProfile": "tokencap-estimate-v1",
    "runs": [
      {
        "generatedAt": "2026-09-21T17:54:59.232Z",
        "profile": "balanced",
        "baselineTokens": 327779,
        "snapshotTokens": 62836,
        "savedTokens": 264943,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-22T15:39:32.810Z",
        "profile": "balanced",
        "baselineTokens": 414982,
        "snapshotTokens": 63917,
        "savedTokens": 351065,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-22T17:44:19.224Z",
        "profile": "balanced",
        "baselineTokens": 445250,
        "snapshotTokens": 49125,
        "savedTokens": 396125,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-22T17:59:21.261Z",
        "profile": "balanced",
        "baselineTokens": 449947,
        "snapshotTokens": 62311,
        "savedTokens": 387636,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-22T18:03:41.449Z",
        "profile": "balanced",
        "baselineTokens": 452172,
        "snapshotTokens": 64648,
        "savedTokens": 387524,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-22T18:08:42.791Z",
        "profile": "balanced",
        "baselineTokens": 453108,
        "snapshotTokens": 65034,
        "savedTokens": 388074,
        "tokenizerProfile": "tokencap-estimate-v1",
        "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
      },
      {
        "generatedAt": "2026-09-22T18:11:44.992Z",
        "profile": "balanced",
        "baselineTokens": 453629,
        "snapshotTokens": 65533,
        "savedTokens": 388096,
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
| Bytes | 3036 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```json
{
  "version": 2,
  "runCount": 7,
  "totalTokensSaved": 2563463,
  "lastBuildSavings": 388096,
  "lastBuildAt": "2026-09-22T18:11:44.992Z",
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
    2400000
  ],
  "newMilestones": [
    2200000,
    2400000
  ],
  "notice": "TokenCap has saved 2,563,463 context tokens across 7 builds.",
  "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression.",
  "tokenizerProfile": "tokencap-estimate-v1",
  "runs": [
    {
      "generatedAt": "2026-09-21T17:54:59.232Z",
      "profile": "balanced",
      "baselineTokens": 327779,
      "snapshotTokens": 62836,
      "savedTokens": 264943,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-22T15:39:32.810Z",
      "profile": "balanced",
      "baselineTokens": 414982,
      "snapshotTokens": 63917,
      "savedTokens": 351065,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-22T17:44:19.224Z",
      "profile": "balanced",
      "baselineTokens": 445250,
      "snapshotTokens": 49125,
      "savedTokens": 396125,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-22T17:59:21.261Z",
      "profile": "balanced",
      "baselineTokens": 449947,
      "snapshotTokens": 62311,
      "savedTokens": 387636,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-22T18:03:41.449Z",
      "profile": "balanced",
      "baselineTokens": 452172,
      "snapshotTokens": 64648,
      "savedTokens": 387524,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-22T18:08:42.791Z",
      "profile": "balanced",
      "baselineTokens": 453108,
      "snapshotTokens": 65034,
      "savedTokens": 388074,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    },
    {
      "generatedAt": "2026-09-22T18:11:44.992Z",
      "profile": "balanced",
      "baselineTokens": 453629,
      "snapshotTokens": 65533,
      "savedTokens": 388096,
      "tokenizerProfile": "tokencap-estimate-v1",
      "baselineDefinition": "Eligible redacted text source files before ranking, selection, or compression."
    }
  ]
}
```

### app/(public)/categories/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 9703 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import {
  getCategoryBySlug,
  getCategoryForSeo,
  getCategoryList,
  getGalleryImages,
} from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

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

  const title = `${cat.name} Porn Pics - Free ${cat.name} Sex Photos & Nude Images`
  const description = cat.description || `Browse the best ${cat.name} porn pics and high-resolution sex photos for free on HotPicsHub. Updated daily with top models and galleries.`
  const imageUrl = cat.thumbnail_url || '/og-image.png'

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
      images: [
        {
          url: imageUrl,
          alt: `${cat.name} Porn Pics - Free High Res Sex Photos`,
        },
      ],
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
  const supabase = await createClient()

  // Parallel: user auth + category detail + sidebar categories
  const [
    { data: userResp },
    category,
    allCategoriesData,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryBySlug(slug),
    getCategoryList(),
  ])

  if (!category) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Fetch published images for this category from cache
  const images = await getGalleryImages({ categoryId: category.id, categorySlug: slug })

  // Pre-load favorites for the logged-in user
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

  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? category.name,
      category_slug: cat?.slug ?? category.slug,
      model_name: mdl?.name ?? undefined,
      model_slug: mdl?.slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `https://www.hotpicshub.online/categories/${slug}#webpage`,
        url: `https://www.hotpicshub.online/categories/${slug}`,
        name: `${category.name} Porn Pics - Free ${category.name} Sex Photos & Nude Images | HotPicsHub`,
        description: `Browse the best ${category.name} porn pics and high-resolution sex photos for free on HotPicsHub.`,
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
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${category.name} porn photo`,
          contentUrl: img.src,
          caption: img.title || `${category.name} porn photo`,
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
      <div className="mx-auto max-w-[1500px] px-4 py-3 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Categories', href: '/categories' },
            { name: `${category.name} Porn Pics` },
          ]}
          className="mb-1"
        />
        <h1 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
          {category.name} Porn Pics
        </h1>
        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed max-w-3xl">
          {categoryIntroText}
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
        initialFavorites={initialFavorites}
        initialCategories={allCategoriesData || []}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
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
| Bytes | 7781 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Flame } from 'lucide-react'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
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

import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export default async function CategoriesPage() {
  const supabase = await createClient()
  
  const [
    { data: userResp },
    allCategories,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoriesWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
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
        isLoggedIn={!!user}
        isAdmin={isAdmin}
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
                {topCategories.map((category) => (
                  <CategoryCard key={category.id} category={category} />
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
              {allCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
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

function CategoryCard({ category }: { category: any }) {
  const imageCount = category.image_count ?? category.images?.[0]?.count ?? 0

  return (
    <Link 
      href={`/categories/${category.slug}`}
      className="group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[16/10] transition-transform hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {category.thumbnail_url ? (
        <CldImage 
          src={category.thumbnail_url} 
          alt={category.name} 
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}
      
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
      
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
| Bytes | 4717 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { CelebrityGrid } from '@/components/celebrity-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCelebritiesWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export const metadata: Metadata = {
  title: 'Celebrities - Hot & sexy Photos',
  description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of famous celebrities in full HD on HotPicsHub.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/celebrity',
  },
  openGraph: {
    title: 'Celebrities - Hot & sexy Photos | HotPicsHub',
    description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of famous celebrities in full HD on HotPicsHub.',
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
    title: 'Celebrities - Hot & sexy Photos | HotPicsHub',
    description: 'Browse full profiles, high-resolution sexy photos, leaked sex pics, and verified galleries of famous celebrities in full HD on HotPicsHub.',
    images: ['/og-image.png'],
  },
}

export const dynamic = 'force-dynamic'

export default async function CelebrityDirectoryPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and celebrities with counts
  const [
    { data: userResp },
    categories,
    celebrities,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCelebritiesWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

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
        isLoggedIn={!!user} 
        isAdmin={isAdmin}
      >
        <main className="mx-auto max-w-[1500px] px-3.5 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Celebrities' }]} className="mb-3 sm:mb-4" />
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-border/40 pb-4 sm:pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Popular Celebrity 
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedCelebrities.length}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Browse verified profiles, high-resolution nude galleries, and exclusive photo collections of famous celebrities.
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

### app/(public)/creator/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 4706 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { CreatorGrid } from '@/components/creator-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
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

export const dynamic = 'force-dynamic'

export default async function CreatorDirectoryPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and creators with counts
  const [
    { data: userResp },
    categories,
    creators,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCreatorsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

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
        isLoggedIn={!!user} 
        isAdmin={isAdmin}
      >
        <main className="mx-auto max-w-[1500px] px-3.5 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Creators' }]} className="mb-3 sm:mb-4" />
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-border/40 pb-4 sm:pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Popular Creators
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedCreators.length}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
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

### app/(public)/favorites/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 2646 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'


export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient()
  const { data: userResp } = await supabase.auth.getUser()
  const user = userResp?.user
  const userName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.user_metadata?.username ||
    user?.email?.split('@')[0] ||
    'Your'

  return {
    title: `${userName} Favorite Images - Free Hot Photos, Sexy Models, Full HD | HotPicsHub`,
    description: `${userName} favorite images on HotPicsHub.`,
    alternates: {
      canonical: '/favorites',
    },
    robots: {
      index: false,
      follow: false,
    },
  }
}

export default async function FavoritesPage() {
  const supabase = await createClient()

  const [
    { data: userResp },
    { data: categoriesResp },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('categories').select('*').order('name')
  ])

  const user = userResp?.user
  if (!user) {
    redirect('/login')
  }

  // We only fetch favorite images for the user
  const { data: favoriteData } = await supabase.from('favorites').select('image_id').eq('user_id', user.id)
  const favorites = favoriteData?.map(f => f.image_id) || []

  let imagesResp: any[] = []
  if (favorites.length > 0) {
    const { data } = await supabase.from('images')
      .select('*, category:categories(name, slug), model:models(name, slug)')
      .in('id', favorites)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
    imagesResp = data || []
  }

  // Format images for the frontend
  const formattedImages = imagesResp.map(img => {
    return {
      id: img.id,
      title: img.title,
      description: img.description || '',
      category: img.category?.name || 'Uncategorized',
      category_slug: img.category?.slug || undefined,
      model_name: img.model?.name || undefined,
      model_slug: img.model?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const isAdmin = isUserAdmin(user)

  return <ExploreApp 
    initialImages={formattedImages} 
    initialFavorites={favorites}
    initialShowFavorites={true}
    isLoggedIn={!!user}
    initialCategories={categoriesResp || []}
    isAdmin={isAdmin}
  />
}
```

### app/(public)/login/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 321 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login to HotPicsHub',
  description: 'Sign in to your HotPicsHub account.',
  alternates: {
    canonical: '/login',
  },
}

export default function LoginPage() {
  return <AuthForm />
}
```

### app/(public)/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 7531 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getPersonalizedFirstPage } from '@/lib/recommendation/personalized-feed'
import { mergePersonalizedFeed } from '@/lib/recommendation/feed-merge'
import type { FormattedRecommendation } from '@/lib/recommendation/types'
import type { GalleryImage } from '@/components/explore-app'


import { getGalleryImages, getCategoryList, getPublishedImageCount } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

/**
 * Recommendation guard (perf escape hatch).
 *
 * The unscoped feed renders *every* published image, so when the catalog is
 * small the engine can only re-order what is already on screen — it cannot add
 * anything the visitor does not already have. Setting this to `true` skips the
 * `/api/recommendations` request entirely in that case: one less query per
 * home-page view, at the cost of an un-personalized feed order.
 *
 * It is `false` by default because skipping the request also skips the
 * re-ordering that makes the recommendations useful. Remove the guard (or flip
 * this flag) once the catalog outgrows a single page of the feed, where the
 * engine starts contributing genuinely new images as well.
 */
const SKIP_RECOMMENDATIONS_WHEN_FEED_COVERS_CATALOG = false

export const metadata: Metadata = {
  title: {
    absolute: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
  },
  description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/',
  },
  openGraph: {
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
    url: 'https://www.hotpicshub.online/',
  },
}

import { JsonLd } from '@/components/seo/json-ld'

export default async function Page() {
  const supabase = await createClient()

  const [{ data: userResp }, images, categories] = await Promise.all([
    supabase.auth.getUser(),
    getGalleryImages(),
    getCategoryList(),
  ])

  let favorites: string[] = []
  if (userResp?.user) {
    const { data } = await supabase
      .from('favorites')
      .select('image_id')
      .eq('user_id', userResp.user.id)
    if (data) favorites = data.map((f) => f.image_id)
  }

  // Format images for the frontend
  const formattedImages: GalleryImage[] = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title,
      alt_text: (img as any).alt_text || undefined,
      description: img.description || '',
      category: cat?.name || 'Uncategorized',
      category_slug: cat?.slug || undefined,
      model_name: mdl?.name || undefined,
      model_slug: mdl?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
    }
  })

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // ── Recommendation guard ───────────────────────────────────────────
  // When this render already covers the whole published catalog the engine can
  // only re-order on-screen content, so the request is pointless *if* you want
  // the perf back (see the flag above). The count is cached, and it is only
  // fetched when the guard is actually switched on, so the default path pays
  // nothing extra.
  let feedCoversCatalog = false
  if (SKIP_RECOMMENDATIONS_WHEN_FEED_COVERS_CATALOG) {
    try {
      feedCoversCatalog = images.length >= (await getPublishedImageCount())
    } catch {
      // A failed count must never break or de-personalize the feed.
      feedCoversCatalog = false
    }
  }

  // ── Server-side personalization (Step 2) ─────────────────────────
  // For a signed-in user with engagement history, rank the first page with the
  // same engine the JSON endpoint uses and fold it into the feed *before*
  // render, so the HTML itself is personalized — no post-hydration reflow, no
  // extra client fetch. Anything can fail here (cold-start, Redis, DB); every
  // failure path just leaves the organic order untouched.
  let personalizedImages: FormattedRecommendation[] | null = null
  if (user && !feedCoversCatalog) {
    personalizedImages = await getPersonalizedFirstPage(user.id, 24)
  }

  // The ranked items are merged in with the same reserved-slot merge the client
  // used in Step 1, so the order in the HTML already matches what the client
  // would produce. With the first page ranked here, the client no longer needs
  // to fetch or re-rank: `personalizedFeed={false}` (below) disables both, and
  // the component's Step-1 client merge remains the path for any future page
  // that renders without a server-ranked feed.
  const initialImages = personalizedImages
    ? mergePersonalizedFeed<GalleryImage>(formattedImages, personalizedImages)
    : formattedImages

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.hotpicshub.online/#website',
        url: 'https://www.hotpicshub.online/',
        name: 'HotPicsHub',
        description: 'Free Images of Your Favorite Model - XXX, Sexy, Hot',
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
        url: 'https://www.hotpicshub.online/',
        logo: 'https://www.hotpicshub.online/icon.png',
      },
      {
        '@type': 'ImageGallery',
        '@id': 'https://www.hotpicshub.online/#gallery',
        name: 'HotPicsHub Image Gallery',
        url: 'https://www.hotpicshub.online/',
        description: 'Curated high definition gallery of models and themes',
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${img.category} image`,
          contentUrl: img.src,
          caption: img.title || `${img.category} image`,
        })),
      },
    ],
  }

  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <ExploreApp 
        initialImages={initialImages} 
        initialFavorites={favorites}
        isLoggedIn={!!user}
        recommendationUserId={user?.id}
        initialCategories={categories || []}
        personalizedFeed={!personalizedImages && !feedCoversCatalog}
      />
    </>
  )
}
```

### app/(public)/pornstar/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 5841 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { ModelGrid } from '@/components/model-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export const metadata: Metadata = {
  title: 'Top Pornstars - Nude Pics Directory',
  description: 'Browse full profiles and high-resolution nude photos of top pornstars and adult creators in full HD on HotPicsHub.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/pornstar',
  },
  openGraph: {
    title: 'Top Pornstars - Nude Pics Directory | HotPicsHub',
    description: 'Browse full profiles and high-resolution nude photos of top pornstars and adult creators in full HD on HotPicsHub.',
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
    title: 'Top Pornstars - Nude Pics Directory | HotPicsHub',
    description: 'Browse full profiles and high-resolution nude photos of top pornstars and adult creators in full HD on HotPicsHub.',
    images: ['/og-image.png'],
  },
}

export const dynamic = 'force-dynamic'

export default async function PornstarDirectoryPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and models with counts from Redis/DB
  const [
    { data: userResp },
    categories,
    models,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getModelsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Map to the shape expected by ModelGrid
  const enrichedModels = models.map((m) => ({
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
        isLoggedIn={!!user} 
        isAdmin={isAdmin}
      >
        <main className="mx-auto max-w-[1500px] px-3.5 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Pornstars' }]} className="mb-3 sm:mb-4" />
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-border/40 pb-4 sm:pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Top Pornstars
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedModels.length}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Browse official profiles, high-resolution photo sets, and trending galleries of top pornstars.
              </p>
            </div>
          </div>
          <ModelGrid models={enrichedModels} isAdmin={isAdmin} />

          {/* SEO Content Section / Page Footer */}
          <section className="mt-10 sm:mt-12 rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-5 md:p-6 text-foreground" aria-label="About Pornstars on HotPicsHub">
            <h2 className="text-xs sm:text-sm font-semibold tracking-tight text-foreground mb-1.5">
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

### app/(public)/register/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 336 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Register to HotPicsHub',
  description: 'Create a new HotPicsHub account.',
  alternates: {
    canonical: '/register',
  },
}

export default function RegisterPage() {
  return <AuthForm register />
}
```

### app/(public)/tags/[slug]/page.tsx

| Field | Value |
| --- | --- |
| Bytes | 9262 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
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

export const dynamic = 'force-dynamic'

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
  const supabase = await createClient()

  // Parallel fetch: auth, tag info, all tags (for related tags), categories (sidebar)
  const [
    { data: userResp },
    tag,
    allTags,
    categories,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getTagBySlug(slug),
    getTagsWithCounts(),
    getCategoryList(),
  ])

  if (!tag) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Fetch images for this tag
  const images = await getTagImages(tag.id, slug)

  // User favorites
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

  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Uncategorized',
      category_slug: cat?.slug ?? undefined,
      model_name: mdl?.name ?? undefined,
      model_slug: mdl?.slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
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
      <div className="mx-auto max-w-[1500px] px-4 py-3 md:px-8">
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
        initialFavorites={initialFavorites}
        initialCategories={categories || []}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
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
| Bytes | 6695 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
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
  twitter: {
    card: 'summary_large_image',
    title: 'Top Porn Tags & NSFW Image Themes | HotPicsHub',
    description:
      'Browse all adult image tags, themes, and niches on HotPicsHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
    images: ['/og-image.png'],
  },
}

export default async function TagsPage() {
  const supabase = await createClient()

  const [{ data: userResp }, categories, tags] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getTagsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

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
        isLoggedIn={!!user}
        isAdmin={isAdmin}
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
                  className="flex items-center justify-between rounded-xl border border-border/50 bg-background/60 p-2.5 text-xs transition hover:border-foreground/30 hover:bg-muted/50"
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

### app/layout.tsx

| Field | Value |
| --- | --- |
| Bytes | 4768 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Michroma } from 'next/font/google'
import { cookies } from 'next/headers'
import { AgeGate } from '@/components/age-gate'

const bankGothicFallback = Michroma({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bankgothic',
  display: 'swap',
})
import { ThemeProvider } from '@/components/theme-provider'
import { QueryProvider } from '@/components/providers/query-provider'
import './globals.css'


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hotpicshub.online'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    template: '%s | HotPicsHub',
  },
  description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
  keywords: ['porn pics', 'sex photos', 'free porn pictures', 'nude models', 'pornstars', 'XXX images', 'adult galleries', 'hotpicshub'],
  generator: 'v0.app',
  other: {
    rating: 'RTA-5042-1996-1400-1577-RTA',
    RATING: 'RTA-5042-1996-1400-1577-RTA',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.hotpicshub.online',
    siteName: 'HotPicsHub',
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HotPicsHub — Free Porn Pics & High Resolution Sex Photos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
    images: ['/og-image.png'],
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
      'msvalidate.01': process.env.BING_SITE_VERIFICATION || '3e25a933780c41c1b84ffa40e20ff6f2',
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Read the age-verification cookie on the server so returning verified
  // users experience zero overlay or flash, while allowing search engine
  // crawlers to index the underlying page content.
  const cookieStore = await cookies()
  const ageVerified = cookieStore.get('age_verified')?.value === 'true'

  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className={`antialiased ${bankGothicFallback.variable}`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <QueryProvider>
            <AgeGate verified={ageVerified}>{children}</AgeGate>
            {process.env.NODE_ENV === 'production' && <Analytics />}
            <SpeedInsights />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### app/manifest.ts

| Field | Value |
| --- | --- |
| Bytes | 809 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'HotPicsHub — Free Porn Pics & High Resolution Sex Photos',
    short_name: 'HotPicsHub',
    description: 'Browse thousands of high-resolution porn pics, naked adult models, and NSFW galleries for free on HotPicsHub.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
```

### app/not-found.tsx

| Field | Value |
| --- | --- |
| Bytes | 4898 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
import Link from 'next/link'
import { Home, Compass } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas text-foreground flex flex-col items-center justify-center p-4">
      <style suppressHydrationWarning>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes shadow {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(0.8); opacity: 0.1; }
        }
        @keyframes eyeGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(255,255,255,0.8)); }
          50% { filter: drop-shadow(0 0 6px rgba(255,255,255,1)); }
        }
        .animate-ghost-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-ghost-shadow {
          animation: shadow 3s ease-in-out infinite;
        }
        .animate-eye-glow {
          animation: eyeGlow 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-ghost-float, .animate-ghost-shadow, .animate-eye-glow {
            animation: none;
          }
        }
      `}</style>

      {/* Header / Logo minimal area */}
      <header className="absolute top-0 left-0 w-full p-4 md:p-8 flex items-center justify-between z-10">
        <Link href="/" className="flex shrink-0 items-center whitespace-nowrap select-none" aria-label="HotPicsHub home">
          <span
            className="text-lg font-semibold tracking-tight uppercase whitespace-nowrap leading-none"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
          >
            HotPicsHub
          </span>
          <span className="inline-flex items-center rounded border border-white/20 bg-white/10 px-1.5 py-[2px] text-[8px] font-bold tracking-wider uppercase text-white select-none font-sans ml-1.5 leading-none">
            BETA
          </span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center text-center max-w-2xl relative z-10">

        {/* Animated Ghost SVG */}
        <div className="relative mb-8 w-48 h-56 flex flex-col items-center justify-end">
          <div className="animate-ghost-float w-32 h-40 relative z-10">
            <svg viewBox="0 0 100 120" className="w-full h-full fill-white drop-shadow-2xl dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              {/* Body */}
              <path
                d="M10,60 C10,10 90,10 90,60 L90,110 C85,100 75,115 65,105 C55,95 45,110 35,105 C25,100 15,115 10,110 Z"
                className="fill-white dark:fill-white/90"
              />
              {/* Eyes */}
              <circle cx="35" cy="50" r="5" className="fill-slate-900 animate-eye-glow" />
              <circle cx="65" cy="50" r="5" className="fill-slate-900 animate-eye-glow" />
              {/* Blushes */}
              <ellipse cx="25" cy="58" rx="4" ry="2" className="fill-pink-400 opacity-60" />
              <ellipse cx="75" cy="58" rx="4" ry="2" className="fill-pink-400 opacity-60" />
            </svg>
          </div>
          {/* Floor Shadow */}
          <div className="w-24 h-4 bg-foreground rounded-[50%] animate-ghost-shadow blur-md absolute bottom-0" />
        </div>

        <h1
          className="text-7xl md:text-9xl font-bold mb-4 tracking-tighter"
          style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
        >
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold mb-3 tracking-tight">
          Looks like this image wandered off.
        </h2>

        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          The page you're looking for doesn't exist, has been moved, or may have been removed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <Home className="size-4" />
            Back to Home
          </Link>
        </div>
      </main>

      {/* Ambient background glow (optional, adds to the "premium" feel) */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <div className="h-[40rem] w-[40rem] rounded-full bg-primary/5 blur-[100px]" />
      </div>
    </div>
  )
}
```

### components/admin-tags.tsx

| Field | Value |
| --- | --- |
| Bytes | 10684 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { Upload, Images, Tags, Layers, Plus, Trash2, Loader2, User, Sparkles, Grid3x3 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { useTheme } from 'next-themes'
import { createCategory, deleteCategory, createTag, deleteTag } from '@/lib/actions/taxonomy-actions'

type Taxonomy = { id: string, name: string, slug: string }

const adminNav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/bulk-upload', label: 'Bulk upload', icon: Layers },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/categories', label: 'Categories', icon: Grid3x3 },
  { href: '/admin/tags', label: 'Search Tags', icon: Tags },
  { href: '/admin/pornstars', label: 'Pornstars', icon: User },
  { href: '/admin/celebrities', label: 'Celebrities', icon: Sparkles },
]

function AdminSidebar({ active }: { active: string }) {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-border p-6 md:block">
      <a href="/" className="flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
        <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />HotPicsHub Studio
      </a>
      <nav className="mt-12 flex flex-col gap-2 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} className={`rounded-xl px-3 py-2.5 transition ${active === link.href ? 'bg-muted' : 'text-muted-foreground hover:bg-muted'}`} href={link.href}>
            {link.icon && <link.icon className="mr-2 inline size-4" />}{link.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function AdminMobileNav({ active }: { active: string }) {
  return (
    <div className="border-b border-border md:hidden">
      <div className="flex items-center p-4">
        <a href="/" className="flex items-center gap-2 text-sm font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
          <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />HotPicsHub Studio
        </a>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} href={link.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${active === link.href ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted'}`}>{link.label}</a>
        ))}
      </nav>
    </div>
  )
}

export function AdminTags({
  initialCategories = [],
  initialTags = []
}: {
  initialCategories: Taxonomy[],
  initialTags: Taxonomy[]
}) {
  const [categories, setCategories] = useState<Taxonomy[]>(initialCategories)
  const [tags, setTags] = useState<Taxonomy[]>(initialTags)

  const [categoryName, setCategoryName] = useState('')
  const [tagName, setTagName] = useState('')

  const [loading, setLoading] = useState<Record<string, boolean>>({})
  const { resolvedTheme } = useTheme()

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault()
    const name = categoryName.trim()
    if (!name) return
    const id = 'add-category'
    setBusy(id, true)
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    const res = await createCategory(name, slug)
    if (res.error) {
      toast.error(res.error)
    } else if (res.category) {
      if (!categories.some(c => c.id === res.category.id)) {
        setCategories(current => [...current, res.category])
      }
      setCategoryName('')
      toast.success(`Category “${res.category.name}” created`)
    }
    setBusy(id, false)
  }

  async function handleAddTag(e: React.FormEvent) {
    e.preventDefault()
    const name = tagName.trim()
    if (!name) return
    const id = 'add-tag'
    setBusy(id, true)
    const res = await createTag(name)
    if (res.error || !res.tag) {
      toast.error(res.error || 'Failed to create tag')
    } else {
      if (!tags.some(t => t.id === res.tag.id)) {
        setTags(current => [...current, res.tag])
      }
      setTagName('')
      toast.success(`Tag “${res.tag.name}” created`)
    }
    setBusy(id, false)
  }

  async function handleDeleteCategory(category: Taxonomy) {
    if (!confirm('Delete this category?')) return
    setBusy(category.id, true)
    const res = await deleteCategory(category.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setCategories(current => current.filter(c => c.id !== category.id))
      toast.success(`Category “${category.name}” deleted`)
    }
    setBusy(category.id, false)
  }

  async function handleDeleteTag(tag: Taxonomy) {
    if (!confirm('Delete this tag?')) return
    setBusy(tag.id, true)
    const res = await deleteTag(tag.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setTags(current => current.filter(t => t.id !== tag.id))
      toast.success(`Tag “${tag.name}” deleted`)
    }
    setBusy(tag.id, false)
  }

  return <div className="min-h-screen bg-background text-foreground">
    <Toaster theme={(resolvedTheme as any) || 'system'} />
    <AdminMobileNav active="/admin/tags" />
    <div className="mx-auto flex max-w-7xl">
      <AdminSidebar active="/admin/tags" />
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Categories & Tags</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manage the taxonomy used to organize your images.</p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Categories Section */}
          <section>
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="font-semibold text-lg mb-4">Categories</h2>

              <form onSubmit={handleAddCategory} className="flex gap-2 mb-6">
                <input
                  value={categoryName}
                  onChange={e => setCategoryName(e.target.value)}
                  className="flex-1 h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                  placeholder="New category name"
                />
                <Button type="submit" disabled={loading['add-category'] || !categoryName.trim()} className="h-11 px-4 rounded-xl shrink-0">
                  {loading['add-category'] ? <Loader2 className="animate-spin size-4" /> : <><Plus className="size-4 mr-2" />Add</>}
                </Button>
              </form>

              <ul className="flex flex-col gap-2">
                {categories.map(category => (
                  <li key={category.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                    <div>
                      <span className="font-medium text-sm">{category.name}</span>
                      <span className="text-xs text-muted-foreground ml-3 font-mono">{category.slug}</span>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(category)}
                      disabled={loading[category.id]}
                      aria-label={`Delete category ${category.name}`}
                      className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition disabled:opacity-50"
                    >
                      {loading[category.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                    </button>
                  </li>
                ))}
                {categories.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No categories created yet.</p>}
              </ul>
            </div>
          </section>

          {/* Tags Section */}
          <section>
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="font-semibold text-lg mb-1">Search tags</h2>
              <p className="mb-4 text-sm text-muted-foreground">Internal search metadata — hidden from site visitors and used only by the public search box.</p>

              <form onSubmit={handleAddTag} className="flex gap-2 mb-6">
                <input
                  value={tagName}
                  onChange={e => setTagName(e.target.value)}
                  className="flex-1 h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                  placeholder="New search tag (e.g. anime, naruto)"
                />
                <Button type="submit" disabled={loading['add-tag'] || !tagName.trim()} className="h-11 px-4 rounded-xl shrink-0">
                  {loading['add-tag'] ? <Loader2 className="animate-spin size-4" /> : <><Plus className="size-4 mr-2" />Add</>}
                </Button>
              </form>

              <ul className="flex flex-col gap-2">
                {tags.map(tag => (
                  <li key={tag.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                    <div>
                      <span className="font-medium text-sm">{tag.name}</span>
                      <span className="text-xs text-muted-foreground ml-3 font-mono">{tag.slug}</span>
                    </div>
                    <button
                      onClick={() => handleDeleteTag(tag)}
                      disabled={loading[tag.id]}
                      aria-label={`Delete tag ${tag.name}`}
                      className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition disabled:opacity-50"
                    >
                      {loading[tag.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                    </button>
                  </li>
                ))}
                {tags.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No tags created yet.</p>}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>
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

### components/auth-form.tsx

| Field | Value |
| --- | --- |
| Bytes | 7406 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { login, signup, resetPassword } from '@/lib/actions/auth-actions'

interface AuthFormProps {
  register?: boolean
}

const brandFont = { fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }

export function AuthForm({ register = false }: AuthFormProps) {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [isForgotPassword, setIsForgotPassword] = useState(false)
  const [isPending, startTransition] = useTransition()

  function resetStates() {
    setError('')
    setMessage('')
  }

  async function handleFormAction(formData: FormData) {
    resetStates()
    startTransition(async () => {
      if (isForgotPassword) {
        const result = await resetPassword(formData)
        if (result?.error) {
          setError(result.error)
        } else {
          setMessage('Check your email for the password reset link.')
        }
        return
      }
      const result = register ? await signup(formData) : await login(formData)
      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <div className="grid min-h-screen place-items-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md">
        <a href="/" className="mx-auto flex w-fit items-center gap-2 font-semibold">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </span>
          <span style={brandFont}>HotPicsHub</span>
        </a>
        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
          <h1 className="text-2xl font-semibold">
            {isForgotPassword ? 'Reset password' : register ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {isForgotPassword
              ? 'Enter your email to receive a password reset link.'
              : register
                ? 'Save inspiration and build your visual library.'
                : 'Sign in to continue exploring.'}
          </p>
          <form action={handleFormAction} className="mt-7 flex flex-col gap-4">
            {error && (
              <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
            {message && (
              <p className="rounded-xl bg-green-500/10 p-3 text-sm text-green-600 dark:text-green-400" role="status">
                {message}
              </p>
            )}
            <label className="flex flex-col gap-2 text-sm">
              <span>Email</span>
              <input
                type="email"
                name="email"
                className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                placeholder="you@example.com"
                required
                autoComplete="email"
                disabled={isPending}
              />
            </label>
            {!isForgotPassword && (
              <label className="flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>Password</span>
                  {!register && (
                    <button
                      type="button"
                      onClick={() => { setIsForgotPassword(true); resetStates() }}
                      className="text-xs text-muted-foreground hover:text-foreground hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="h-11 w-full rounded-xl border border-input bg-background px-3 pr-10 outline-none focus:ring-4 focus:ring-ring/10"
                    placeholder="••••••••"
                    required
                    autoComplete={register ? 'new-password' : 'current-password'}
                    disabled={isPending}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </label>
            )}
            {register && !isForgotPassword && (
              <label className="flex flex-col gap-2 text-sm">
                <span>Display name</span>
                <input
                  name="display_name"
                  className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                  placeholder="Your name"
                  disabled={isPending}
                />
              </label>
            )}
            <Button type="submit" className="mt-2 h-11 rounded-xl" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="animate-spin mr-2" data-icon="inline-start" />
                  {isForgotPassword ? 'Sending...' : register ? 'Creating account...' : 'Signing in...'}
                </>
              ) : (
                isForgotPassword ? 'Send reset link' : register ? 'Create account' : 'Sign in'
              )}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isForgotPassword ? (
              <>Remembered your password?{' '}
                <button
                  type="button"
                  onClick={() => { setIsForgotPassword(false); resetStates() }}
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Sign in
                </button>
              </>
            ) : register ? (
              <>Already have an account?{' '}
                <a
                  className="font-medium text-foreground underline underline-offset-4"
                  href="/login"
                  onClick={(e) => { e.preventDefault(); router.push('/login'); router.refresh() }}
                >
                  Sign in
                </a>
              </>
            ) : (
              <>New to HotPicsHub?{' '}
                <a
                  className="font-medium text-foreground underline underline-offset-4"
                  href="/register"
                  onClick={(e) => { e.preventDefault(); router.push('/register'); router.refresh() }}
                >
                  Create an account
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
```

### components/footer.tsx

| Field | Value |
| --- | --- |
| Bytes | 8512 |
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
    { name: 'Bollywood Nudes', slug: 'bollywood' },
  ]

  const models = [
    { name: 'Eva Elfie Nude Pics', slug: 'eva-elfie' },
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
              Hot Pics Hub is a free adult photo directory and nude model archive. Browse thousands of high-definition porn pics, naked adult models, and curated erotic galleries updated daily.
            </p>
            <div className="mt-2 rounded-lg border border-border/60 bg-background/60 p-3 text-[11px] text-muted-foreground leading-normal">
              <span className="font-semibold text-foreground block mb-1">18+ Adult Content Notice</span>
              This website contains sexually explicit material intended solely for consenting adults aged 18 and older (or legal age in your jurisdiction). Labeled with RTA (Restricted to Adults) website classification.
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
              Directory & Legal
            </h3>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Home Feed
                </Link>
              </li>
              <li>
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
                  Tags & Themes Directory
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
            <div className="mt-5 text-[11px] text-muted-foreground/80 leading-relaxed border-t border-border/40 pt-3">
              <p>All records required by 18 U.S.C. 2257 are maintained by respective content keepers. All models were at least 18 years old at the time of creation.</p>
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

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} HotPicsHub. Free Porn Pics & Sex Photos. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="rounded border border-border/60 px-2 py-0.5">RTA-5042-1996-1400-1577-RTA</span>
            <span>18+ Adults Only</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
```

### components/sidebar.tsx

| Field | Value |
| --- | --- |
| Bytes | 10936 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```tsx
'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Home, Grid3x3, User, Sparkles, Video, Heart, X, Menu, Shield, LogIn, UserPlus } from 'lucide-react'

export type SidebarCategory = { id: string; name: string; slug?: string }

interface SidebarProps {
  categories?: SidebarCategory[]
  activePath?: string
  isLoggedIn?: boolean
  /** Controlled open state for mobile drawer (optional) */
  mobileOpen?: boolean
  onMobileClose?: () => void
  isCollapsed?: boolean
  onExpand?: () => void
  isFavoritesActive?: boolean
  onFavoritesClick?: () => void
}

// ---------------------------------------------------------------------------
// Shared nav item renderer
// ---------------------------------------------------------------------------
function NavItem({
  href,
  icon: Icon,
  label,
  active,
  onClick,
  isCollapsed,
}: {
  href: string
  icon: React.ElementType
  label: string
  active?: boolean
  onClick?: (e: React.MouseEvent) => void
  isCollapsed?: boolean
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      title={label}
      aria-current={active ? 'page' : undefined}
      className={`group relative flex items-center rounded-xl py-3 text-[15px] font-medium transition-colors duration-200 overflow-hidden ${
        active
          ? 'bg-muted text-foreground'
          : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
      } ${isCollapsed ? 'w-12 h-12 justify-center px-0 mx-auto' : 'w-full px-4'}`}
    >
      <Icon className={`shrink-0 ${isCollapsed ? 'size-[22px]' : 'size-[18px]'}`} />
      <span className={`whitespace-nowrap transition-all duration-200 ${isCollapsed ? 'opacity-0 w-0 ml-0 hidden' : 'opacity-100 ml-3.5'}`}>
        {label}
      </span>
      
      {/* Tooltip for collapsed mode */}
      {isCollapsed && (
        <div className="absolute left-[52px] z-50 rounded-md bg-foreground px-2.5 py-1.5 text-xs font-semibold text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap">
          {label}
        </div>
      )}
    </Link>
  )
}

export function Sidebar({
  categories = [],
  activePath,
  isLoggedIn,
  isCollapsed,
  isFavoritesActive,
  onFavoritesClick,
}: SidebarProps) {
  return (
    <aside
      className="hidden md:flex w-full shrink-0 flex-col bg-background h-full"
      aria-label="Main navigation"
    >
      <div className={`flex flex-col gap-1.5 py-4 ${isCollapsed ? 'px-3' : 'px-3'}`}>
        <NavItem
          href="/"
          icon={Home}
          label="Home"
          active={activePath === '/'}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/categories"
          icon={Grid3x3}
          label="Categories"
          active={activePath?.startsWith('/categories') ?? false}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/pornstar"
          icon={User}
          label="Pornstars"
          active={activePath?.startsWith('/pornstar') || activePath?.startsWith('/models') || false}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/celebrity"
          icon={Sparkles}
          label="Celebrities"
          active={activePath?.startsWith('/celebrity') || activePath?.startsWith('/celebrities') || false}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/creator"
          icon={Video}
          label="Creators"
          active={activePath?.startsWith('/creator') || activePath?.startsWith('/creators') || false}
          isCollapsed={isCollapsed}
        />

        {isLoggedIn && (
          <NavItem
            href="/favorites"
            icon={Heart}
            label="Favorites"
            active={isFavoritesActive || activePath === '/favorites'}
            isCollapsed={isCollapsed}
          />
        )}
      </div>
    </aside>
  )
}

// ---------------------------------------------------------------------------
// Mobile drawer
// ---------------------------------------------------------------------------
export function MobileSidebarDrawer({
  categories = [],
  activePath,
  isLoggedIn,
  isAdmin,
  open,
  onClose,
  isFavoritesActive,
}: {
  categories?: SidebarCategory[]
  activePath?: string
  isLoggedIn?: boolean
  isAdmin?: boolean
  open: boolean
  onClose: () => void
  isFavoritesActive?: boolean
  onFavoritesClick?: () => void
}) {
  const drawerRef = useRef<HTMLDivElement>(null)

  // Close on Escape key
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="absolute left-0 top-0 bottom-0 w-72 bg-background border-r border-border shadow-2xl flex flex-col"
        style={{ animation: 'slideInLeft 200ms ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-4">
          <Link
            href="/"
            className="flex items-center text-base font-semibold tracking-tight uppercase whitespace-nowrap select-none"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            onClick={onClose}
          >
            <span className="whitespace-nowrap leading-none">HotPicsHub</span>
            <span className="inline-flex items-center rounded border border-white/20 bg-white/10 px-1.5 py-[2px] text-[8px] font-bold tracking-wider uppercase text-white select-none font-sans ml-1.5 leading-none">
              BETA
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition"
            aria-label="Close navigation menu"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 overflow-y-auto p-4">
          <NavItem
            href="/"
            icon={Home}
            label="Home"
            active={activePath === '/'}
            onClick={onClose}
          />

          <NavItem
            href="/categories"
            icon={Grid3x3}
            label="Categories"
            active={activePath?.startsWith('/categories') ?? false}
            onClick={onClose}
          />

          <NavItem
            href="/pornstar"
            icon={User}
            label="Pornstars"
            active={activePath?.startsWith('/pornstar') || activePath?.startsWith('/models') || false}
            onClick={onClose}
          />

          <NavItem
            href="/celebrity"
            icon={Sparkles}
            label="Celebrities"
            active={activePath?.startsWith('/celebrity') || activePath?.startsWith('/celebrities') || false}
            onClick={onClose}
          />

          <NavItem
            href="/creator"
            icon={Video}
            label="Creators"
            active={activePath?.startsWith('/creator') || activePath?.startsWith('/creators') || false}
            onClick={onClose}
          />

          {isLoggedIn && (
            <NavItem
              href="/favorites"
              icon={Heart}
              label="Favorites"
              active={isFavoritesActive || activePath === '/favorites'}
              onClick={onClose}
            />
          )}

          {/* Category links for crawler and mobile discovery */}
          {categories.length > 0 && (
            <div className="mt-2 flex flex-col gap-1 border-t border-border/60 pt-3">
              <span className="px-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Browse Categories
              </span>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={onClose}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    activePath === `/categories/${cat.slug}`
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}

          {/* Admin dashboard (mobile) */}
          {isLoggedIn && isAdmin && (
            <NavItem
              href="/admin"
              icon={Shield}
              label="Admin Dashboard"
              onClick={onClose}
            />
          )}

          {/* Auth links (mobile) — moved here from the removed header hamburger menu */}
          {!isLoggedIn && (
            <div className="mt-2 flex flex-col gap-2 border-t border-border/60 pt-4">
              <NavItem
                href="/login"
                icon={LogIn}
                label="Log in"
                onClick={onClose}
              />
              <NavItem
                href="/register"
                icon={UserPlus}
                label="Register"
                onClick={onClose}
              />
            </div>
          )}
        </nav>
      </div>

      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Hamburger button (for the header)
// ---------------------------------------------------------------------------
export function HamburgerButton({
  onClick,
  className,
}: {
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open navigation menu"
      className={`grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground md:hidden ${className ?? ''}`}
    >
      <Menu className="size-4" />
    </button>
  )
}
```

### lib/recommendation/guest-profile.ts

| Field | Value |
| --- | --- |
| Bytes | 4911 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
// Lightweight, privacy-preserving personalization for signed-out visitors.
// It stores only content ids/labels and aggregate affinities in this browser;
// no IP address, fingerprint, or server-side anonymous identity is created.

export interface GuestProfile {
  categories: Record<string, number>
  models: Record<string, number>
  seen: string[]
  interactions: number
  updatedAt: number
}

export interface GuestImage {
  id: string
  category?: string
  category_slug?: string
  model_name?: string
  model_slug?: string
}

export type GuestSignal = 'view' | 'favorite' | 'download' | 'search_click'

const STORAGE_KEY = 'hotpicshub:recommendation-profile:v1'
const LEGACY_STORAGE_KEY = 'goonerhub:recommendation-profile:v1'
const MAX_SEEN = 200
const SIGNAL_WEIGHT: Record<GuestSignal, number> = {
  view: 0.1,
  search_click: 0.35,
  favorite: 1,
  download: 0.8,
}

function emptyProfile(): GuestProfile {
  return { categories: {}, models: {}, seen: [], interactions: 0, updatedAt: Date.now() }
}

function contentKey(slug: string | undefined, name: string | undefined): string | null {
  const value = (slug || name || '').trim().toLowerCase()
  return value || null
}

function decayMap(values: Record<string, number>, factor: number): Record<string, number> {
  return Object.fromEntries(
    Object.entries(values)
      .map(([key, value]) => [key, value * factor] as const)
      .filter(([, value]) => value >= 0.01)
  )
}

export function readGuestProfile(): GuestProfile {
  if (typeof window === 'undefined') return emptyProfile()
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY)
    const parsed = JSON.parse(raw ?? '') as Partial<GuestProfile>
    if (!parsed || typeof parsed !== 'object') return emptyProfile()
    return {
      categories: parsed.categories && typeof parsed.categories === 'object' ? parsed.categories : {},
      models: parsed.models && typeof parsed.models === 'object' ? parsed.models : {},
      seen: Array.isArray(parsed.seen) ? parsed.seen.filter((id): id is string => typeof id === 'string').slice(0, MAX_SEEN) : [],
      interactions: Number.isFinite(parsed.interactions) ? Math.max(0, parsed.interactions!) : 0,
      updatedAt: Number.isFinite(parsed.updatedAt) ? parsed.updatedAt! : Date.now(),
    }
  } catch {
    return emptyProfile()
  }
}

export function recordGuestInteraction(
  image: GuestImage,
  signal: GuestSignal,
  profile: GuestProfile = readGuestProfile()
): GuestProfile {
  const now = Date.now()
  const days = Math.max(0, (now - profile.updatedAt) / 86_400_000)
  // Gentle decay retains durable tastes while letting a new session react.
  const decay = Math.pow(0.98, days)
  const next: GuestProfile = {
    categories: decayMap(profile.categories, decay),
    models: decayMap(profile.models, decay),
    seen: [image.id, ...profile.seen.filter((id) => id !== image.id)].slice(0, MAX_SEEN),
    interactions: profile.interactions + 1,
    updatedAt: now,
  }
  const weight = SIGNAL_WEIGHT[signal]
  const category = contentKey(image.category_slug, image.category)
  const model = contentKey(image.model_slug, image.model_name)
  if (category) next.categories[category] = (next.categories[category] ?? 0) + weight
  if (model) next.models[model] = (next.models[model] ?? 0) + weight

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage can be disabled or full. In-memory state still adapts this view.
  }
  return next
}

/** Re-rank the existing public feed without hiding or duplicating any item. */
export function personalizeGuestFeed<T extends GuestImage>(
  images: T[],
  profile: GuestProfile
): T[] {
  if (profile.interactions < 2 || images.length < 2) return images
  const seen = new Set(profile.seen)
  const scored = images.map((image, index) => {
    const category = contentKey(image.category_slug, image.category)
    const model = contentKey(image.model_slug, image.model_name)
    const affinity =
      (category ? profile.categories[category] ?? 0 : 0) * 0.45 +
      (model ? profile.models[model] ?? 0 : 0) * 0.55
    return { image, index, affinity, score: affinity - (seen.has(image.id) ? 0.35 : 0) }
  })

  const relevant = scored
    .filter((item) => item.affinity > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
  const exploration = scored.filter((item) => item.affinity === 0)
  const ordered = [...relevant]

  // One discovery item after each four relevant items prevents a closed loop.
  let insertIndex = 4
  for (const item of exploration) {
    if (insertIndex <= ordered.length) {
      ordered.splice(insertIndex, 0, item)
      insertIndex += 5
    } else {
      ordered.push(item)
    }
  }

  return ordered.map((item) => item.image)
}
```

### lib/services/pornhub-rank-sync.ts

| Field | Value |
| --- | --- |
| Bytes | 11657 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```ts
/**
 * lib/services/pornhub-rank-sync.ts
 *
 * Core service for syncing performer rankings between Pornhub and HotPicsHub.
 * Supports:
 * - Direct HTTP scraping with realistic browser emulation
 * - Polite rate limiting (1.8s - 2.5s jittered delay between requests)
 * - USA proxy / VPN routing via undici ProxyAgent
 * - Static seed fallback (lib/data/pornhub-top100-seed.json)
 * - Supabase models table upsert and cache revalidation
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { ProxyAgent } from 'undici'
import seedBenchmark from '../data/pornhub-top100-seed.json'

export interface ScrapedPerformer {
  rank: number
  name: string
  slug: string
  views?: number
  viewsFormatted?: string
}

export interface SyncOptions {
  supabaseUrl?: string
  supabaseKey?: string
  proxyUrl?: string
  timeoutMs?: number
  forceBenchmark?: boolean
  maxPages?: number
}

export interface SyncResult {
  success: boolean
  source: 'live-scrape' | 'benchmark-snapshot'
  proxyUsed: string | null
  totalDbModels: number
  matchedCount: number
  updatedModels: Array<{
    id?: string
    name: string
    rank: number
    views?: number
    slug: string
  }>
  timestamp: string
  error?: string
}

// ---------------------------------------------------------------------------
// 1. Static Seed Fallback (Top 100+ Performer Leaderboard)
// ---------------------------------------------------------------------------
export const BENCHMARK_LEADERBOARD: ScrapedPerformer[] = seedBenchmark as ScrapedPerformer[]

// ---------------------------------------------------------------------------
// 2. Helpers: Normalization, Parsing & Polite Pacing
// ---------------------------------------------------------------------------
export function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim()
}

export function parseViewsString(str: string): number | undefined {
  if (!str) return undefined
  const cleaned = str.toUpperCase().trim()
  const num = parseFloat(cleaned.replace(/[^0-9.]/g, ''))
  if (isNaN(num)) return undefined

  if (cleaned.includes('B')) return Math.round(num * 1_000_000_000)
  if (cleaned.includes('M')) return Math.round(num * 1_000_000)
  if (cleaned.includes('K')) return Math.round(num * 1_000)
  return Math.round(num)
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Returns a polite delay with random jitter (default: 1.8s - 2.5s)
 * Prevents triggering Cloudflare rate limits and IP reputation penalties.
 */
export function getPoliteDelay(baseMs = 1800, jitterMs = 700): number {
  return baseMs + Math.floor(Math.random() * jitterMs)
}

const ROTATING_USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0',
]

// ---------------------------------------------------------------------------
// 3. Live Pornhub Page Scraper (with Proxy & Polite Pacing)
// ---------------------------------------------------------------------------
export async function scrapePornhubPage(
  pageNumber = 1,
  proxyUrl?: string,
  timeoutMs = 8000
): Promise<ScrapedPerformer[]> {
  const urls = [
    `https://www.pornhub.org/pornstars?page=${pageNumber}`,
    `https://www.pornhub.com/pornstars?page=${pageNumber}`,
  ]

  const userAgent =
    ROTATING_USER_AGENTS[Math.floor(Math.random() * ROTATING_USER_AGENTS.length)]

  const headers = {
    'User-Agent': userAgent,
    'Accept':
      'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
    'Sec-Ch-Ua': '"Chromium";v="130", "Google Chrome";v="130"',
    'Sec-Ch-Ua-Mobile': '?0',
    'Sec-Ch-Ua-Platform': '"Windows"',
    'Sec-Fetch-Dest': 'document',
    'Sec-Fetch-Mode': 'navigate',
    'Sec-Fetch-Site': 'none',
    'Sec-Fetch-User': '?1',
    'Upgrade-Insecure-Requests': '1',
  }

  const dispatcher = proxyUrl ? new ProxyAgent(proxyUrl) : undefined

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i]

    // Polite delay before secondary endpoint attempt
    if (i > 0) {
      await sleep(getPoliteDelay(1800, 700))
    }

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), timeoutMs)

    try {
      const fetchOpts: any = {
        headers,
        signal: controller.signal,
        redirect: 'follow',
      }
      if (dispatcher) {
        fetchOpts.dispatcher = dispatcher
      }

      const res = await fetch(url, fetchOpts)
      clearTimeout(timeout)

      if (!res.ok) continue

      const html = await res.text()

      // Regex parse pornstar / model items from HTML
      const performerRegex = /<li[^>]*class="[^"]*pornstarItem[^"]*"[^>]*>([\s\S]*?)<\/li>/gi
      const performers: ScrapedPerformer[] = []
      let match: RegExpExecArray | null

      while ((match = performerRegex.exec(html)) !== null) {
        const block = match[1]

        // Extract rank
        const rankMatch =
          /class="[^"]*rank_number[^"]*"[^>]*>\s*#?(\d+)/i.exec(block) ||
          /class="[^"]*rank[^"]*"[^>]*>\s*#?(\d+)/i.exec(block)

        // Extract name & link (supports both /pornstar/ and /model/ URLs)
        const titleMatch =
          /<a[^>]*href="\/(?:pornstar|model)\/([^"?#]+)"[^>]*title="([^"]+)"/i.exec(block) ||
          /<a[^>]*href="\/(?:pornstar|model)\/([^"?#]+)"[^>]*>([\s\S]*?)<\/a>/i.exec(block)

        // Extract views
        const viewsMatch = /class="[^"]*views[^"]*"[^>]*>([\s\S]*?)<\/span>/i.exec(block)

        if (rankMatch && titleMatch) {
          const rank = parseInt(rankMatch[1], 10)
          const slug = titleMatch[1].trim()
          const name = titleMatch[2].replace(/<[^>]+>/g, '').trim()
          const rawViews = viewsMatch ? viewsMatch[1].replace(/<[^>]+>/g, '').trim() : ''

          performers.push({
            rank,
            name,
            slug,
            views: parseViewsString(rawViews),
            viewsFormatted: rawViews,
          })
        }
      }

      if (performers.length > 0) {
        return performers
      }
    } catch {
      clearTimeout(timeout)
    }
  }

  throw new Error('All live endpoints unreachable (network block or anti-bot challenge active).')
}

// ---------------------------------------------------------------------------
// 4. Multi-Page Polite Scraper
// ---------------------------------------------------------------------------
export async function scrapeMultiPageLeaderboard(
  maxPages = 2,
  proxyUrl?: string,
  timeoutMs = 8000
): Promise<ScrapedPerformer[]> {
  const allPerformers: ScrapedPerformer[] = []

  for (let page = 1; page <= maxPages; page++) {
    if (page > 1) {
      // Polite delay between consecutive page fetches (1.8s - 2.5s with random jitter)
      await sleep(getPoliteDelay(1800, 700))
    }

    try {
      const pagePerformers = await scrapePornhubPage(page, proxyUrl, timeoutMs)
      allPerformers.push(...pagePerformers)
    } catch (err) {
      if (page === 1) throw err
      // If later pages fail, keep whatever earlier pages retrieved
      break
    }
  }

  return allPerformers
}

// ---------------------------------------------------------------------------
// 5. Main Service Function: syncPornhubRankings
// ---------------------------------------------------------------------------
export async function syncPornhubRankings(options: SyncOptions = {}): Promise<SyncResult> {
  const supabaseUrl =
    options.supabaseUrl ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL
  const supabaseKey =
    options.supabaseKey ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase URL and Key must be provided or configured in environment.')
  }

  const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false },
  })

  // Detect proxy from options or environment
  const proxyUrl =
    options.proxyUrl ||
    process.env.PORNHUB_SYNC_PROXY ||
    process.env.HTTPS_PROXY ||
    process.env.HTTP_PROXY ||
    process.env.ALL_PROXY ||
    null

  // 1. Fetch current models from Supabase
  const { data: dbModels, error: dbError } = await supabase
    .from('models')
    .select('id, name, slug, pornhub_rank, pornhub_views')

  if (dbError) {
    throw new Error(`Failed to fetch models from Supabase: ${dbError.message}`)
  }

  // 2. Fetch Leaderboard (Live scrape or fallback benchmark)
  let leaderboard: ScrapedPerformer[] = []
  let source: 'live-scrape' | 'benchmark-snapshot' = 'live-scrape'

  if (options.forceBenchmark) {
    leaderboard = BENCHMARK_LEADERBOARD
    source = 'benchmark-snapshot'
  } else {
    try {
      const livePerformers = await scrapeMultiPageLeaderboard(
        options.maxPages || 1,
        proxyUrl || undefined,
        options.timeoutMs
      )
      if (livePerformers && livePerformers.length > 0) {
        leaderboard = livePerformers
        source = 'live-scrape'
      } else {
        throw new Error('Empty performer list returned from live scrape.')
      }
    } catch {
      // Graceful fallback to verified benchmark
      leaderboard = BENCHMARK_LEADERBOARD
      source = 'benchmark-snapshot'
    }
  }

  // 3. Match and Update Models in Supabase
  const now = new Date().toISOString()
  const updatedModels: Array<{ id?: string; name: string; rank: number; views?: number; slug: string }> = []

  for (const model of dbModels || []) {
    const normModelName = normalize(model.name)
    const normModelSlug = normalize(model.slug)

    const match = leaderboard.find((p) => {
      const normPName = normalize(p.name)
      const normPSlug = normalize(p.slug)
      return (
        normPName === normModelName ||
        normPSlug === normModelSlug ||
        normPName.includes(normModelName) ||
        normModelName.includes(normPName)
      )
    })

    if (match) {
      const updates = {
        pornhub_rank: match.rank,
        pornhub_views: match.views ?? model.pornhub_views,
        pornhub_slug: match.slug,
        rank_updated_at: now,
      }

      const { error: updateErr } = await supabase
        .from('models')
        .update(updates)
        .eq('id', model.id)

      if (!updateErr) {
        updatedModels.push({
          id: model.id,
          name: model.name,
          rank: match.rank,
          views: match.views,
          slug: match.slug,
        })
      }
    }
  }

  // Revalidate Next.js cache for /pornstar and related routes if running in server runtime
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/pornstar')
    revalidatePath('/models')
    revalidatePath('/admin/models')
    revalidatePath('/admin/pornstars')
    revalidatePath('/admin')
  } catch {
    // revalidatePath is a no-op outside Next.js request context
  }

  return {
    success: true,
    source,
    proxyUsed: proxyUrl,
    totalDbModels: dbModels?.length || 0,
    matchedCount: updatedModels.length,
    updatedModels,
    timestamp: now,
  }
}
```

### scripts/generate-favicons.mjs

| Field | Value |
| --- | --- |
| Bytes | 5109 |
| Score | 120 |
| Why | changed |
| Status | Full content |


```mjs
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const SOURCE_IMAGE_PATH = 'C:/Users/ap106/.gemini/antigravity-ide/brain/b2eb037f-8227-4395-9ec6-f30b8e8c1c9e/.user_uploaded/media_1790098843131.png';
const ROOT_DIR = process.cwd();

async function generate() {
  console.log('Loading source image from:', SOURCE_IMAGE_PATH);
  const sourceBuffer = fs.readFileSync(SOURCE_IMAGE_PATH);
  const base64Data = sourceBuffer.toString('base64');
  const dataUri = `data:image/png;base64,${base64Data}`;

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(`<!DOCTYPE html><html><body><img id="src" src="${dataUri}" /></body></html>`);
  await page.waitForSelector('#src');

  async function resize(size) {
    return await page.evaluate(async (targetSize) => {
      const img = document.getElementById('src');
      const canvas = document.createElement('canvas');
      canvas.width = targetSize;
      canvas.height = targetSize;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, targetSize, targetSize);
      const dataUrl = canvas.toDataURL('image/png');
      return dataUrl.split(',')[1];
    }, size);
  }

  console.log('Generating resized PNGs...');
  const png16 = Buffer.from(await resize(16), 'base64');
  const png32 = Buffer.from(await resize(32), 'base64');
  const png48 = Buffer.from(await resize(48), 'base64');
  const png180 = Buffer.from(await resize(180), 'base64');
  const png192 = Buffer.from(await resize(192), 'base64');
  const png512 = sourceBuffer; // Exact original 512x512

  await browser.close();

  // Helper to create ICO buffer from PNG frames
  function createIco(frames) {
    // frames: array of { width, height, buffer }
    const numFrames = frames.length;
    const headerSize = 6 + numFrames * 16;
    let totalSize = headerSize;
    for (const frame of frames) {
      totalSize += frame.buffer.length;
    }

    const ico = Buffer.alloc(totalSize);
    // Header
    ico.writeUInt16LE(0, 0); // Reserved
    ico.writeUInt16LE(1, 2); // 1 = ICO
    ico.writeUInt16LE(numFrames, 4); // Count

    let offset = headerSize;
    for (let i = 0; i < numFrames; i++) {
      const frame = frames[i];
      const entryOffset = 6 + i * 16;
      ico.writeUInt8(frame.width >= 256 ? 0 : frame.width, entryOffset);
      ico.writeUInt8(frame.height >= 256 ? 0 : frame.height, entryOffset + 1);
      ico.writeUInt8(0, entryOffset + 2); // Color palette
      ico.writeUInt8(0, entryOffset + 3); // Reserved
      ico.writeUInt16LE(1, entryOffset + 4); // Color planes
      ico.writeUInt16LE(32, entryOffset + 6); // Bits per pixel
      ico.writeUInt32LE(frame.buffer.length, entryOffset + 8); // Size of image data
      ico.writeUInt32LE(offset, entryOffset + 12); // Offset of image data

      frame.buffer.copy(ico, offset);
      offset += frame.buffer.length;
    }
    return ico;
  }

  const icoBuffer = createIco([
    { width: 16, height: 16, buffer: png16 },
    { width: 32, height: 32, buffer: png32 },
    { width: 48, height: 48, buffer: png48 },
  ]);

  // Write files
  const filesToWrite = [
    // App router metadata icons
    { path: path.join(ROOT_DIR, 'app', 'favicon.ico'), buffer: icoBuffer },
    { path: path.join(ROOT_DIR, 'app', 'icon.png'), buffer: png512 },
    { path: path.join(ROOT_DIR, 'app', 'apple-icon.png'), buffer: png180 },

    // Public directory icons
    { path: path.join(ROOT_DIR, 'public', 'favicon.ico'), buffer: icoBuffer },
    { path: path.join(ROOT_DIR, 'public', 'icon.png'), buffer: png512 },
    { path: path.join(ROOT_DIR, 'public', 'icon-512x512.png'), buffer: png512 },
    { path: path.join(ROOT_DIR, 'public', 'icon-192x192.png'), buffer: png192 },
    { path: path.join(ROOT_DIR, 'public', 'icon-48x48.png'), buffer: png48 },
    { path: path.join(ROOT_DIR, 'public', 'icon-32x32.png'), buffer: png32 },
    { path: path.join(ROOT_DIR, 'public', 'icon-dark-32x32.png'), buffer: png32 },
    { path: path.join(ROOT_DIR, 'public', 'icon-light-32x32.png'), buffer: png32 },
    { path: path.join(ROOT_DIR, 'public', 'icon-16x16.png'), buffer: png16 },
    { path: path.join(ROOT_DIR, 'public', 'apple-icon.png'), buffer: png180 },
  ];

  for (const item of filesToWrite) {
    fs.writeFileSync(item.path, item.buffer);
    console.log(`Saved: ${item.path} (${item.buffer.length} bytes)`);
  }

  // Also create public/icon.svg and public/gh-logo.svg
  const svgContent = `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <image href="${dataUri}" width="512" height="512"/>
</svg>\n`;

  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'icon.svg'), svgContent);
  console.log('Saved: public/icon.svg');

  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'gh-logo.svg'), svgContent);
  console.log('Saved: public/gh-logo.svg (updated to new PH brand logo)');

  console.log('All icons and favicons successfully updated!');
}

generate().catch(console.error);
```

### next.config.mjs

| Field | Value |
| --- | --- |
| Bytes | 2012 |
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
    unoptimized: true,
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
| Bytes | 1231 |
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
    "sync:ranks:daemon": "tsx scripts/cron-weekly-sync.ts"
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
    "next-themes": "^0.4.6",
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
| Bytes | 647 |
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

### .github/workflows/sync-pornhub-ranks.yml

| Field | Value |
| --- | --- |
| Bytes | 1647 |
| Score | 0 |
| Why | context |
| Status | Full content |


```yaml
name: Sync Pornhub Performer Rankings (Backup Runner)

# Secondary / Backup Runner for Pornhub Performer Ranking Sync
# Note: Primary weekly sync is scheduled via Vercel Cron (see vercel.json).
# This GitHub Actions workflow provides an on-demand manual trigger and USA cloud runner backup
# to prevent wasting GitHub Actions build minutes and avoid duplicate Sunday runs.

on:
  # Allow manual 1-click trigger from GitHub Actions tab
  workflow_dispatch:
    inputs:
      force_benchmark:
        description: 'Force using static Top-100 seed fallback instead of live scrape'
        type: boolean
        default: false

  # (Optional) Uncomment below if you ever wish to re-enable automated Sunday schedule on GitHub:
  # schedule:
  #   - cron: '0 3 * * 0' # Sunday at 03:00 UTC

jobs:
  sync:
    name: Sync Pornhub Performer Rankings (USA Cloud Runner)
    # GitHub hosted runner executes in USA Azure data centers (unblocked access to Pornhub)
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Run Ranking Sync Script
        run: |
          if [ "${{ github.event.inputs.force_benchmark }}" = "true" ]; then
            npm run sync:ranks -- --benchmark
          else
            npm run sync:ranks
          fi
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          SUPABASE_SERVICE_ROLE_KEY: ${{ secrets.SUPABASE_SERVICE_ROLE_KEY }}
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

### pnpm-workspace.yaml

| Field | Value |
| --- | --- |
| Bytes | 49 |
| Score | 0 |
| Why | context |
| Status | Full content |


```yaml
minimumReleaseAgeExclude:
  - '@next/*'
  - next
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

### search-logic-test.mjs

| Field | Value |
| --- | --- |
| Bytes | 0 |
| Score | 0 |
| Why | context |
| Status | Full content |


```mjs

```