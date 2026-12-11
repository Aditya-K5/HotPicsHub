# my-project

> Project summary from TokenCap. `tokencap make` rebuilds it; `tokencap analyze health` says whether it still matches the code.

- Type: Next.js
- Indexed: 331 files in 20 modules
- Core features: Components (public-gallery), Collections (server), Components (button), Services (admin-guard), Test (env), Components (image-actions), Components (image-skeleton), Queries (normalize)

## How to work here

- Before a task: call MCP `tokencap_files` with the task; it returns the files to read, ranked, in this chat. `tokencap_search` finds a symbol or text; `tokencap_impact` lists callers before an edit.
- Without MCP: `tokencap ask "<task>"` writes the same list, with why, to `.tokencap/context.md`.
- Before a commit: `tokencap analyze review` writes `.tokencap/review.md`: changed areas, risk and the tests to run.
- Decisions worth keeping go in `.tokencap/memory.json` through `tokencap analyze memory add`.
- Follow the rules below, never hard-code secrets, and never skip validation at API boundaries.
- Playbooks in the TokenCap skill: New Codebase Onboarding, Code Review, Refactoring, Debugging, Architecture Review and Verification, Session Handoff.

## Project memory

- Nothing recorded yet. Record a decision, constraint, gotcha or convention with `tokencap analyze memory add`.

## Rules

- `services/`: Business logic belongs in services (e.g. `lib/services/instagram-sync.ts`)
- `models/`: Data models are defined in models/ - do not write SQL/ORM queries elsewhere (e.g. `app/(public)/models/[slug]/loading.tsx`)
- `hooks/`: Custom React hooks live in hooks/ - prefix with 'use' (e.g. `lib/hooks/use-favorite-counts.ts`)
- `utils/`: Shared utilities live in utils/ - keep them pure and side-effect free (e.g. `lib/utils/parse-profile-description.ts`)
- `lib/`: Core library code lives in lib/ - keep it framework-agnostic (e.g. `lib/data/public-gallery.ts`)
- `components/`: UI components live in components/ - keep them presentational (e.g. `components/legal/legal-page-shell.tsx`)
- `app/`: App Router entry points live in app/ - follow Next.js file conventions (e.g. `app/(public)/2257/page.tsx`)
- `api/`: API route handlers live in api/ - keep them thin, delegate to services (e.g. `app/api/admin/celebrities/[id]/route.ts`)
- `constants/`: Magic strings and numbers are defined in constants/ (e.g. `lib/constants/admin-templates.ts`)
- `test/`: Tests live in test/ - co-locate unit tests near the file under test (e.g. `test/admin-invalidation-wiring.test.ts`)
- **Next.js**: Follow Next.js App Router conventions: page.tsx, layout.tsx, route.ts; Use Server Components by default; add 'use client' only when necessary; API routes live in app/api/ as route.ts files
- **Playwright**: E2E tests use Playwright - live in e2e/ or playwright/ directory
- Use TypeScript strictly - avoid `any` types
- Write tests for all service-layer functions

## Tech stack

- Languages: TypeScript
- Frameworks: Next.js, React
- Testing: Playwright
- Build tools: Tailwind CSS
- Cloud SDKs: Vercel
- External services: External API via NEXT_PUBLIC_SUPABASE_URL: https://owlvukupgfjmjuhwuhql.supabase.co
- Other dependencies: @base-ui/react, @supabase/ssr, @supabase/supabase-js, @tanstack/react-query, @upstash/redis, @vercel/analytics, @vercel/speed-insights, class-variance-authority

## Architecture

Pattern: Component Layer -> Service Layer

The import graph supports a **Component Layer -> Service Layer** flow. Observed imports: explore-app.tsx -> image-actions.ts; explore-app.tsx -> search-history.ts; explore-app.tsx -> client.ts. **Components (public-gallery)** is the largest detected subsystem by file count. Detected subsystems: Components (public-gallery), Collections (server), Components (button), Services (admin-guard), Test (env).

Layers: Component Layer -> Service Layer

Evidence for the pattern (observed imports):
- `explore-app.tsx -> image-actions.ts`
- `explore-app.tsx -> search-history.ts`
- `explore-app.tsx -> client.ts`

Important files (understand these before changing code):
- `lib/supabase/server.ts`
- `lib/data/public-gallery.ts`
- `components/explore-app.tsx`
- `lib/admin-guard.ts`
- `components/ui/cld-image.tsx`
- `lib/auth-admin.ts`
- `components/seo/breadcrumbs.tsx`
- `components/ui/button.tsx`
- `lib/cloudinary.ts`
- `components/image-skeleton.tsx`

Subsystems:
- **Components (public-gallery)**: 47 files, HIGH, central `public-gallery.ts`; uses Components (image-actions), Components (legal-page-shell), Collections (server)
- **Collections (server)**: 46 files, HIGH, central `server.ts`; uses Components (public-gallery), Components (button), Services (admin-guard)
- **Components (button)**: 43 files, HIGH, central `button.tsx`; uses Collections (server), Components (public-gallery), Components (image-actions)
- **Services (admin-guard)**: 40 files, HIGH, central `admin-guard.ts`; uses Collections (server), Components (button), Test (env)
- **Test (env)**: 38 files, HIGH, central `env.ts`; uses Collections (server), Components (public-gallery), Queries (normalize)
- **Unclassified**: 22 files, LOW, central `openai.yaml`
- **Components (image-actions)**: 22 files, HIGH, central `image-actions.ts`; uses Collections (server), Components (public-gallery), Components (button)
- **Components (image-skeleton)**: 19 files, HIGH, central `image-skeleton.tsx`; uses Components (public-gallery), Components (image-actions)
- **Testing**: 10 files, LOW, central `theme.test.mjs`
- **Queries (normalize)**: 10 files, HIGH, central `normalize.ts`; uses Test (env)

Critical dependency chains:
- page.tsx -> legal-page-shell.tsx -> footer.tsx
- page.tsx -> explore-app.tsx -> image-viewer-modal.tsx -> json-ld.tsx
- page.tsx -> explore-app.tsx -> image-viewer-modal.tsx -> cld-image.tsx

## Constitution

Score: 96 / 100

Never violate:
- `CONST-SCHEMA-BE7A28` (IMMUTABLE): public(collection_id, user_id) primary key must not change type or be removed.
- `CONST-SCHEMA-B2B9B6` (IMMUTABLE): public(follower_id, following_id) primary key must not change type or be removed.
- `CONST-SCHEMA-39FE4B` (IMMUTABLE): public(image_id, tag_id) primary key must not change type or be removed.
- `CONST-SEC-E58E40` (CRITICAL): Encryption implementation must remain algorithm-compatible.
- `CONST-SEC-C1EDC7` (CRITICAL): Environment secrets must never be hardcoded in source files.
- `CONST-SEC-A2EA57` (CRITICAL): Environment variable files (.env) must never be committed to version control.
- `CONST-COMP-1A246E` (CRITICAL): Payment processing (PCI-DSS) - all Stripe/payment code requires compliance review.
- `CONST-COMP-9F837A` (CRITICAL): GDPR compliance - personal data handling must preserve user rights (consent, erasure, portability).

Full constitution: `tokencap analyze constitution` (MCP `tokencap_constitution`).

## Risk and review

HIGH: API, Collections (server), Components (button), Components (image-actions), Components (image-skeleton), Components (legal-page-shell), Components (public-gallery), Frontend, Queries (normalize), Services (admin-guard), Test (env)

Check the blast radius before editing (MCP `tokencap_impact`). Where marked, review all listed files together.

- HIGH **API**: API layer is the public contract. Breaking changes here break all consumers. Shared dependency chain (3 files). Central file: route.ts with 0 importers. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `app/api/events/route.ts`, `app/api/pornpics/image-proxy/route.ts`, `app/api/pornpics/route.ts`
- HIGH **Collections (server)**: Collections (server) contains 46 modules with elevated risk. Most-connected file: server.ts (51 importers). Shared dependency chain (46 files). Central file: server.ts with 51 importers. Changes here affect 4 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `lib/supabase/server.ts`, `lib/` (auth-admin.ts, auth-security.ts, auth-redirect.ts), `lib/data/` (collection-queries.ts, public-gallery.ts), `lib/actions/` (collection-actions.ts, profile-actions.ts), `app/admin/models/page.tsx`, `lib/utils/redgifs.ts`, `components/collections/collection-detail.tsx`, `components/` (auth-form.tsx, explore-app.tsx), `components/seo/breadcrumbs.tsx`, `app/(public)/upload/page.tsx`
- HIGH **Components (button)**: Components (button) contains 43 modules with elevated risk. Most-connected file: button.tsx (19 importers). Shared dependency chain (43 files). Central file: button.tsx with 19 importers. Changes here affect 4 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `components/ui/button.tsx`, `components/` (admin-nav.tsx, offline-sync-indicator.tsx, model-selector.tsx, celebrity-selector.tsx, creator-selector.tsx, admin-instagram-sync-page.tsx, auth-form.tsx, feedback-panel.tsx), `lib/offline/` (actions.ts, cache-store.ts), `lib/constants/admin-templates.ts`, `components/providers/offline-provider.tsx`, `app/(public)/upload/page.tsx`
- HIGH **Components (image-actions)**: Components (image-actions) contains 22 modules with elevated risk. Most-connected file: image-actions.ts (10 importers). Shared dependency chain (22 files). Central file: image-actions.ts with 10 importers. Changes here affect 4 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `lib/actions/` (image-actions.ts, comment-actions.ts), `lib/supabase/client.ts`, `components/` (user-rank-badge.tsx, user-edit-image-modal.tsx, comments-panel.tsx, back-to-top.tsx, gallery-card.tsx, profile-view.tsx), `lib/reputation.ts`, `lib/hooks/use-image-reactions.ts`, `components/collections/save-to-collection-modal.tsx`, `app/(public)/photo/[id]/page.tsx`, `app/(public)/upload/page.tsx`
- HIGH **Components (image-skeleton)**: Components (image-skeleton) contains 19 modules with elevated risk. Most-connected file: image-skeleton.tsx (15 importers). Shared dependency chain (19 files). Central file: image-skeleton.tsx with 15 importers. Changes here affect 4 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `components/` (image-skeleton.tsx, grid-size-selector.tsx, explore-app.tsx), `app/(public)/models/[slug]/loading.tsx`, `app/(public)/models/loading.tsx`, `lib/hooks/` (use-column-count.ts, use-favorite-counts.ts), `lib/utils/view-dedupe.ts`, `app/(public)/categories/[slug]/loading.tsx`, `app/(public)/categories/loading.tsx`, `app/(public)/celebrity/[slug]/loading.tsx`, `app/(public)/celebrity/loading.tsx`, `app/(public)/creator/[slug]/loading.tsx`, `lib/utils.ts`, `lib/actions/image-actions.ts`, `components/ui/cld-image.tsx`
- HIGH **Components (legal-page-shell)**: Components (legal-page-shell) contains 8 modules with elevated risk. Most-connected file: legal-page-shell.tsx (5 importers). Shared dependency chain (8 files). Central file: legal-page-shell.tsx with 5 importers. Changes here affect 3 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `components/legal/legal-page-shell.tsx`, `components/` (footer.tsx, contact-form.tsx, explore-app.tsx), `app/(public)/2257/page.tsx`, `app/(public)/contact/page.tsx`, `app/(public)/dmca/page.tsx`, `app/(public)/privacy/page.tsx`, `app/(public)/terms/page.tsx`, `components/seo/breadcrumbs.tsx`, `app/(public)/photo/[id]/page.tsx`
- HIGH **Components (public-gallery)**: Components (public-gallery) contains 47 modules with elevated risk. Most-connected file: public-gallery.ts (28 importers). Shared dependency chain (47 files). Central file: public-gallery.ts with 28 importers. Changes here affect 4 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `lib/data/public-gallery.ts`, `components/` (explore-app.tsx, model-card.tsx), `components/ui/cld-image.tsx`, `components/seo/` (breadcrumbs.tsx, json-ld.tsx, faq-section.tsx), `lib/utils.ts`, `lib/utils/` (gallery-photos.ts, parse-profile-description.ts), `app/(public)/collections/[slug]/page.tsx`, `app/(public)/collections/page.tsx`, `app/(public)/community/[slug]/page.tsx`, `app/(public)/community/page.tsx`
- HIGH **Frontend**: Frontend contains 4 modules with elevated risk. Shared dependency chain (4 files). Central file: page.tsx with 0 importers. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `app/(public)/models/page.tsx`, `app/(public)/celebrities/page.tsx`, `app/(public)/creators/page.tsx`, `app/admin/accounts/page.tsx`
- HIGH **Queries (normalize)**: Queries (normalize) contains 10 modules with elevated risk. Most-connected file: normalize.ts (8 importers). Shared dependency chain (10 files). Central file: normalize.ts with 8 importers. Changes here affect 4 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `lib/normalize.ts`, `lib/queries/` (keys.ts, index.ts, categories.ts, images.ts, related-images.ts, search.ts, models.ts, recommendations.ts), `test/react-query.test.ts`, `components/` (explore-app.tsx, image-viewer-modal.tsx), `lib/data/` (gallery-queries.ts, public-gallery.ts)
- HIGH **Services (admin-guard)**: Services (admin-guard) contains 40 modules with elevated risk. Most-connected file: admin-guard.ts (22 importers). Shared dependency chain (40 files). Central file: admin-guard.ts with 22 importers. Changes here affect 4 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `lib/` (admin-guard.ts, cloudinary.ts, cloudinary-batch.ts), `lib/cache/invalidate.ts`, `lib/services/` (instagram-sync.ts, pornpics.ts, iafd-service.ts, instagram-sync-utils.ts, pornhub-rank-sync.ts), `lib/seo/indexnow.ts`, `lib/actions/` (image-actions.ts, taxonomy-actions.ts, user-actions.ts), `lib/supabase/server.ts`
- HIGH **Test (env)**: Test (env) contains 38 modules with elevated risk. Most-connected file: env.ts (14 importers). Shared dependency chain (38 files). Central file: env.ts with 14 importers. Changes here affect 4 neighboring module(s) outside this cluster. Changes in this group carry HIGH risk - review all listed files together.
  Review together: `test/env.ts`, `lib/cache/` (keys.ts, index.ts, policy.ts, logger.ts, http.ts, redis.ts, store.ts), `lib/recommendation/types.ts`, `lib/supabase/public.ts`, `app/api/auth/login/route.ts`, `app/api/auth/register/route.ts`, `lib/actions/` (auth-actions.ts, image-actions.ts)
- MEDIUM **Background (sync-helpers)**: Background (sync-helpers) contains 4 modules with elevated risk. Most-connected file: sync-helpers.js (3 importers).
  Key files: `extensions/instagram-importer/background/service-worker.js`, `extensions/instagram-importer/shared/sync-helpers.js`, `extensions/instagram-importer/sidepanel/sidepanel.js`, `test/instagram-sync.test.ts`
- MEDIUM **Security Audit (validate-coverage-ledger)**: Security Audit (validate-coverage-ledger) contains 4 modules with elevated risk. Most-connected file: validate-coverage-ledger.cjs (2 importers).
  Key files: `.agents/skills/security-audit/` (validate-coverage-ledger.cjs, validate-coverage-ledger.test.cjs, validate-findings.cjs, validate-findings.test.cjs)
