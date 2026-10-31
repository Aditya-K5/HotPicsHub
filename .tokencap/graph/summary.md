# TokenCap Project Graph

Generated: 10/31/2026, 10:51:00 AM

> **Language Support Note**: The graph only parses JS/TS imports
> (`.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`). Files in other languages
> (Python, Go, Rust, etc.) appear as isolated nodes with no edges.

## Changed Files

- app/(public)/categories/[slug]/page.tsx
- app/(public)/categories/page.tsx
- app/(public)/celebrity/[slug]/page.tsx
- app/(public)/celebrity/page.tsx
- app/(public)/creator/[slug]/page.tsx
- app/(public)/creator/page.tsx
- app/(public)/leaderboard/page.tsx
- app/(public)/models/[slug]/page.tsx
- app/(public)/page.tsx
- app/(public)/photo/[id]/page.tsx
- app/(public)/pornstar/page.tsx
- app/(public)/tags/[slug]/page.tsx
- app/(public)/upload/page.tsx
- app/api/auth/login/route.ts
- app/api/auth/logout/route.ts
- app/api/auth/register/route.ts
- app/api/cron/sync-pornhub-ranks/route.ts
- app/api/pornpics/image-proxy/route.ts
- app/auth/callback/route.ts
- app/layout.tsx
- components/add-celebrity-modal.tsx
- components/admin-categories.tsx
- components/admin-iafd-sync-card.tsx
- components/admin-images.tsx
- components/admin-nav.tsx
- components/admin-pornpics-import-page.tsx
- components/admin-pornstar-rank-sync-card.tsx
- components/admin-tags.tsx
- components/admin-upload-chart.tsx
- components/auth-form.tsx
- components/bulk-uploader.tsx
- components/celebrity-card.tsx
- components/celebrity-form.tsx
- components/celebrity-grid.tsx
- components/celebrity-management.tsx
- components/celebrity-selector.tsx
- components/cloudinary-uploader.tsx
- components/comments-panel.tsx
- components/creator-management.tsx
- components/explore-app.tsx
- components/grid-size-selector.tsx
- components/image-viewer-modal.tsx
- components/model-form.tsx
- components/model-grid.tsx
- components/model-management.tsx
- components/photo-owner-edit-button.tsx
- components/seo/faq-section.tsx
- components/seo/indexnow-admin-card.tsx
- components/sidebar.tsx
- components/sponsor-cta.tsx
- components/ui/cld-image.tsx
- components/user-edit-image-modal.tsx
- components/user-management.tsx
- components/user-upload-modal.tsx
- lib/actions/auth-actions.ts
- lib/auth-redirect.ts
- lib/auth-security.ts
- lib/services/pornpics.ts
- next.config.mjs
- proxy.ts

## File Relationships

.agents/skills/security-audit/validate-coverage-ledger.test.cjs
→ .agents/skills/security-audit/validate-coverage-ledger.cjs

.agents/skills/security-audit/validate-findings.test.cjs
→ .agents/skills/security-audit/validate-findings.cjs
→ .agents/skills/security-audit/validate-coverage-ledger.cjs

components/offline-banner.tsx
→ components/providers/offline-provider.tsx

components/offline-sync-indicator.tsx
→ components/providers/offline-provider.tsx
→ components/ui/button.tsx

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
⇒ lib/cache/logger.ts
⇒ lib/cache/redis.ts
⇒ lib/cache/rate-limit.ts
⇒ lib/cache/counters.ts

lib/cache/invalidate.ts
→ lib/cache/index.ts
→ lib/cache/keys.ts

lib/cache/rate-limit.ts
→ lib/cache/keys.ts
→ lib/cache/logger.ts
→ lib/cache/redis.ts

lib/cache/redis.ts
→ lib/cache/logger.ts
→ lib/cache/store.ts

lib/cache/store.ts
→ lib/cache/keys.ts
→ lib/cache/logger.ts
→ lib/cache/policy.ts

lib/offline/actions.ts
→ lib/offline/db.ts
→ lib/offline/types.ts
→ lib/offline/cache-store.ts

lib/offline/cache-store.ts
→ lib/offline/db.ts

lib/offline/db.ts
→ lib/offline/types.ts

lib/offline/sync-engine.ts
→ lib/offline/db.ts
→ lib/offline/types.ts
→ lib/offline/cache-store.ts

lib/queries/categories.ts
→ lib/queries/keys.ts

lib/queries/images.ts
→ lib/queries/keys.ts

lib/queries/index.ts
⇒ lib/queries/keys.ts
⇒ lib/queries/related-images.ts
⇒ lib/queries/search.ts
⇒ lib/queries/models.ts
⇒ lib/queries/categories.ts
⇒ lib/queries/images.ts
⇒ lib/queries/recommendations.ts

lib/queries/models.ts
→ lib/queries/keys.ts

lib/queries/recommendations.ts
→ lib/queries/keys.ts

lib/queries/related-images.ts
→ lib/queries/keys.ts

lib/queries/search.ts
→ lib/queries/keys.ts

scripts/sync-iafd-data.ts
→ lib/services/iafd-service.ts

scripts/sync-pornhub-ranks.ts
→ lib/services/pornhub-rank-sync.ts

test/admin-invalidation-wiring.test.ts
→ test/env.ts

test/auth-flow.test.ts
→ lib/actions/auth-actions.ts

test/cache-invalidation.test.ts
→ test/env.ts

test/cache-keys.test.ts
→ test/env.ts

test/cache-policy.test.ts
→ test/env.ts

test/cache-store.test.ts
→ test/env.ts
→ test/fake-redis.ts

test/comment-actions.test.ts
→ test/env.ts
→ lib/actions/comment-actions.ts

test/gallery-sort-randomization.test.ts
→ lib/utils.ts
→ components/explore-app.tsx

test/guest-viewer-modal.test.ts
→ lib/recommendation/guest-profile.ts

test/iafd-parsing.test.ts
→ lib/services/iafd-service.ts
→ lib/utils/parse-profile-description.ts

test/lcp-image-optimization.test.ts
→ components/ui/cld-image.tsx

test/leaderboard.test.ts
→ lib/reputation.ts

test/likes-dislikes-views.test.ts
→ test/env.ts
→ lib/hooks/use-image-reactions.ts
→ components/favorite-count-badge.tsx

test/profile-activity.test.ts
→ test/env.ts
→ lib/actions/profile-actions.ts

test/rate-limit-and-counters.test.ts
→ test/env.ts

test/react-query.test.ts
→ test/env.ts

test/redis-failure-observability.test.ts
→ test/env.ts
→ test/fake-redis.ts

test/reputation-ranking.test.ts
→ test/env.ts
→ lib/reputation.ts

test/search-ranking.test.ts
→ test/env.ts

## Important Nodes

- .agents/skills/hallmark/scripts/theme.test.mjs — test
- .agents/skills/security-audit/validate-coverage-ledger.test.cjs — test
- .agents/skills/security-audit/validate-findings.test.cjs — test
- lib/hooks/use-column-count.ts — hook
- lib/hooks/use-dwell-tracker.ts — hook
- lib/hooks/use-favorite-counts.ts — hook
- lib/hooks/use-image-reactions.ts — hook
- lib/utils/parse-profile-description.ts — utility
- test/admin-invalidation-wiring.test.ts — test
- test/auth-flow.test.ts — test
- test/cache-invalidation.test.ts — test
- test/cache-keys.test.ts — test
- test/cache-policy.test.ts — test
- test/cache-store.test.ts — test
- test/comment-actions.test.ts — test
- test/gallery-sort-randomization.test.ts — test
- test/guest-viewer-modal.test.ts — test
- test/iafd-parsing.test.ts — test
- test/lcp-image-optimization.test.ts — test
- test/leaderboard.test.ts — test
- test/likes-dislikes-views.test.ts — test
- test/profile-activity.test.ts — test
- test/rate-limit-and-counters.test.ts — test
- test/react-query.test.ts — test
- test/redis-failure-observability.test.ts — test
- test/reputation-ranking.test.ts — test
- test/search-ranking.test.ts — test
- app/(public)/2257/page.tsx — route
- app/(public)/categories/[slug]/page.tsx — route *(changed)*
- app/(public)/categories/page.tsx — route *(changed)*
- app/(public)/celebrities/page.tsx — route
- app/(public)/celebrity/[slug]/page.tsx — route *(changed)*
- app/(public)/celebrity/page.tsx — route *(changed)*
- app/(public)/contact/page.tsx — route
- app/(public)/creator/[slug]/page.tsx — route *(changed)*
- app/(public)/creator/page.tsx — route *(changed)*
- app/(public)/creators/page.tsx — route
- app/(public)/dmca/page.tsx — route
- app/(public)/favorites/page.tsx — route
- app/(public)/leaderboard/page.tsx — route *(changed)*
- app/(public)/login/page.tsx — route
- app/(public)/page.tsx — route *(changed)*
- app/(public)/photo/[id]/page.tsx — route *(changed)*
- app/(public)/pornstar/page.tsx — route *(changed)*
- app/(public)/privacy/page.tsx — route
- app/(public)/profile/page.tsx — route
- app/(public)/register/page.tsx — route
- app/(public)/tags/[slug]/page.tsx — route *(changed)*
- app/(public)/tags/page.tsx — route
- app/(public)/terms/page.tsx — route
- app/(public)/upload/page.tsx — route *(changed)*
- app/(public)/user/[id]/page.tsx — route
- app/admin/accounts/page.tsx — route
- app/admin/bulk-upload/page.tsx — route
- app/admin/categories/page.tsx — route
- app/admin/celebrities/page.tsx — route
- app/admin/creators/page.tsx — route
- app/admin/images/page.tsx — route
- app/admin/layout.tsx — route
- app/admin/page.tsx — route
- app/admin/pornpics/page.tsx — route
- app/admin/pornstars/page.tsx — route
- app/admin/tags/page.tsx — route
- app/admin/upload/page.tsx — route
- app/admin/users/page.tsx — route
- app/auth/callback/route.ts — route *(changed)*
- app/feed.xml/route.ts — route
- app/layout.tsx — route *(changed)*
- app/sitemap-images.xml/route.ts — route
- app/api/admin/celebrities/[id]/route.ts — api
- app/api/admin/celebrities/route.ts — api
- app/api/admin/creators/[id]/route.ts — api
- app/api/admin/creators/route.ts — api
- app/api/admin/indexnow/route.ts — api
- app/api/admin/pornpics/import-channel/route.ts — api
- app/api/admin/pornpics/import/route.ts — api
- app/api/admin/upload/route.ts — api
- app/api/auth/login/route.ts — api *(changed)*
- app/api/auth/logout/route.ts — api *(changed)*
- app/api/auth/register/route.ts — api *(changed)*
- app/api/contact/route.ts — api
- app/api/cron/sync-pornhub-ranks/route.ts — api *(changed)*
- app/api/events/route.ts — api
- app/api/feedback/route.ts — api
- app/api/health/route.ts — api
- app/api/images/related/route.ts — api
- app/api/images/route.ts — api
- app/api/pornpics/gallery/route.ts — api
- app/api/pornpics/image-proxy/route.ts — api *(changed)*
- app/api/pornpics/pornstar/route.ts — api
- app/api/pornpics/pornstars/route.ts — api
- app/api/pornpics/route.ts — api
- app/api/pornpics/search/route.ts — api
- app/api/recommendations/route.ts — api
- app/api/search/suggestions/route.ts — api
- app/api/upload/route.ts — api
- .agents/skills/hallmark/scripts/fixtures/tailwind-fail/Hero.tsx — component
- .agents/skills/hallmark/scripts/fixtures/tailwind-pass/Hero.tsx — component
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
- app/(public)/tags/loading.tsx — component
- app/not-found.tsx — component
- components/add-celebrity-modal.tsx — component *(changed)*
- components/add-creator-modal.tsx — component
- components/add-model-modal.tsx — component
- components/admin-categories.tsx — component *(changed)*
- components/admin-iafd-sync-card.tsx — component *(changed)*
- components/admin-images.tsx — component *(changed)*
- components/admin-nav.tsx — component *(changed)*
- components/admin-pornpics-import-page.tsx — component *(changed)*
- components/admin-pornstar-rank-sync-card.tsx — component *(changed)*
- components/admin-tags.tsx — component *(changed)*
- components/admin-upload-chart.tsx — component *(changed)*
- components/age-gate.tsx — component
- components/auth-form.tsx — component *(changed)*
- components/back-to-top.tsx — component
- components/bulk-uploader.tsx — component *(changed)*
- components/celebrity-card.tsx — component *(changed)*
- components/celebrity-form.tsx — component *(changed)*
- components/celebrity-grid.tsx — component *(changed)*
- components/celebrity-management.tsx — component *(changed)*
- components/celebrity-selector.tsx — component *(changed)*
- components/celebrity-similar-nav.tsx — component
- components/cloudinary-uploader.tsx — component *(changed)*
- components/comments-panel.tsx — component *(changed)*
- components/contact-form.tsx — component
- components/creator-card.tsx — component
- components/creator-form.tsx — component
- components/creator-grid.tsx — component
- components/creator-management.tsx — component *(changed)*
- components/creator-selector.tsx — component
- components/creator-similar-nav.tsx — component
- components/dots-ring.tsx — component
- components/explore-app.tsx — component *(changed)*
- components/favorite-count-badge.tsx — component
- components/feedback-panel.tsx — component
- components/footer.tsx — component
- components/gallery-card.tsx — component
- components/grid-size-selector.tsx — component *(changed)*
- components/image-skeleton.tsx — component
- components/image-viewer-modal.tsx — component *(changed)*
- components/legal/legal-page-shell.tsx — component
- components/model-card.tsx — component
- components/model-form.tsx — component *(changed)*
- components/model-gallery.tsx — component
- components/model-grid.tsx — component *(changed)*
- components/model-management.tsx — component *(changed)*
- components/model-selector.tsx — component
- components/model-similar-nav.tsx — component
- components/offline-banner.tsx — component
- components/offline-sync-indicator.tsx — component
- components/photo-engagement-bar.tsx — component
- components/photo-owner-edit-button.tsx — component *(changed)*
- components/photo-share-button.tsx — component
- components/pinch-zoom-image.tsx — component
- components/profile-about-card.tsx — component
- components/profile-view.tsx — component
- components/providers/offline-provider.tsx — component
- components/providers/query-provider.tsx — component
- components/seo/breadcrumbs.tsx — component
- components/seo/faq-section.tsx — component *(changed)*
- components/seo/indexnow-admin-card.tsx — component *(changed)*
- components/seo/json-ld.tsx — component
- components/sidebar.tsx — component *(changed)*
- components/sponsor-cta.tsx — component *(changed)*
- components/tag-combobox.tsx — component
- components/ui/button.tsx — component
- components/ui/cld-image.tsx — component *(changed)*
- components/user-edit-image-modal.tsx — component *(changed)*
- components/user-icon.tsx — component
- components/user-management.tsx — component *(changed)*
- components/user-rank-badge.tsx — component
- components/user-upload-modal.tsx — component *(changed)*
- lib/services/iafd-service.ts — service
- lib/services/pornhub-rank-sync.ts — service
- lib/services/pornpics.ts — service *(changed)*
- lib/services/search-personalization.ts — service
- lib/services/search-ranking.ts — service
- app/(public)/models/[slug]/loading.tsx — database
- app/(public)/models/[slug]/page.tsx — database *(changed)*
- app/(public)/models/loading.tsx — database
- app/(public)/models/page.tsx — database
- app/admin/models/page.tsx — database
- app/api/admin/models/[id]/route.ts — database
- app/api/admin/models/iafd/route.ts — database
- app/api/admin/models/iafd/sync-all/route.ts — database
- app/api/admin/models/route.ts — database
- app/api/admin/models/sync-ranks/route.ts — database
- app/api/models/[slug]/route.ts — database
- app/api/models/route.ts — database
- next.config.mjs — config *(changed)*
- postcss.config.mjs — config

## All Scanned Files

Total: 299 JS/TS files scanned.

### 🛣️ Route (42)

- app/(public)/2257/page.tsx
- app/(public)/categories/[slug]/page.tsx *(changed)*
- app/(public)/categories/page.tsx *(changed)*
- app/(public)/celebrities/page.tsx
- app/(public)/celebrity/[slug]/page.tsx *(changed)*
- app/(public)/celebrity/page.tsx *(changed)*
- app/(public)/contact/page.tsx
- app/(public)/creator/[slug]/page.tsx *(changed)*
- app/(public)/creator/page.tsx *(changed)*
- app/(public)/creators/page.tsx
- app/(public)/dmca/page.tsx
- app/(public)/favorites/page.tsx
- app/(public)/leaderboard/page.tsx *(changed)*
- app/(public)/login/page.tsx
- app/(public)/page.tsx *(changed)*
- app/(public)/photo/[id]/page.tsx *(changed)*
- app/(public)/pornstar/page.tsx *(changed)*
- app/(public)/privacy/page.tsx
- app/(public)/profile/page.tsx
- app/(public)/register/page.tsx
- app/(public)/tags/[slug]/page.tsx *(changed)*
- app/(public)/tags/page.tsx
- app/(public)/terms/page.tsx
- app/(public)/upload/page.tsx *(changed)*
- app/(public)/user/[id]/page.tsx
- app/admin/accounts/page.tsx
- app/admin/bulk-upload/page.tsx
- app/admin/categories/page.tsx
- app/admin/celebrities/page.tsx
- app/admin/creators/page.tsx
- app/admin/images/page.tsx
- app/admin/layout.tsx
- app/admin/page.tsx
- app/admin/pornpics/page.tsx
- app/admin/pornstars/page.tsx
- app/admin/tags/page.tsx
- app/admin/upload/page.tsx
- app/admin/users/page.tsx
- app/auth/callback/route.ts *(changed)*
- app/feed.xml/route.ts
- app/layout.tsx *(changed)*
- app/sitemap-images.xml/route.ts

### 🔌 Api (27)

- app/api/admin/celebrities/[id]/route.ts
- app/api/admin/celebrities/route.ts
- app/api/admin/creators/[id]/route.ts
- app/api/admin/creators/route.ts
- app/api/admin/indexnow/route.ts
- app/api/admin/pornpics/import-channel/route.ts
- app/api/admin/pornpics/import/route.ts
- app/api/admin/upload/route.ts
- app/api/auth/login/route.ts *(changed)*
- app/api/auth/logout/route.ts *(changed)*
- app/api/auth/register/route.ts *(changed)*
- app/api/contact/route.ts
- app/api/cron/sync-pornhub-ranks/route.ts *(changed)*
- app/api/events/route.ts
- app/api/feedback/route.ts
- app/api/health/route.ts
- app/api/images/related/route.ts
- app/api/images/route.ts
- app/api/pornpics/gallery/route.ts
- app/api/pornpics/image-proxy/route.ts *(changed)*
- app/api/pornpics/pornstar/route.ts
- app/api/pornpics/pornstars/route.ts
- app/api/pornpics/route.ts
- app/api/pornpics/search/route.ts
- app/api/recommendations/route.ts
- app/api/search/suggestions/route.ts
- app/api/upload/route.ts

### 🧩 Component (85)

- .agents/skills/hallmark/scripts/fixtures/tailwind-fail/Hero.tsx
- .agents/skills/hallmark/scripts/fixtures/tailwind-pass/Hero.tsx
- app/(public)/categories/[slug]/loading.tsx
- app/(public)/categories/loading.tsx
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
- components/add-celebrity-modal.tsx *(changed)*
- components/add-creator-modal.tsx
- components/add-model-modal.tsx
- components/admin-categories.tsx *(changed)*
- components/admin-iafd-sync-card.tsx *(changed)*
- components/admin-images.tsx *(changed)*
- components/admin-nav.tsx *(changed)*
- components/admin-pornpics-import-page.tsx *(changed)*
- components/admin-pornstar-rank-sync-card.tsx *(changed)*
- components/admin-tags.tsx *(changed)*
- components/admin-upload-chart.tsx *(changed)*
- components/age-gate.tsx
- components/auth-form.tsx *(changed)*
- components/back-to-top.tsx
- components/bulk-uploader.tsx *(changed)*
- components/celebrity-card.tsx *(changed)*
- components/celebrity-form.tsx *(changed)*
- components/celebrity-grid.tsx *(changed)*
- components/celebrity-management.tsx *(changed)*
- components/celebrity-selector.tsx *(changed)*
- components/celebrity-similar-nav.tsx
- components/cloudinary-uploader.tsx *(changed)*
- components/comments-panel.tsx *(changed)*
- components/contact-form.tsx
- components/creator-card.tsx
- components/creator-form.tsx
- components/creator-grid.tsx
- components/creator-management.tsx *(changed)*
- components/creator-selector.tsx
- components/creator-similar-nav.tsx
- components/dots-ring.tsx
- components/explore-app.tsx *(changed)*
- components/favorite-count-badge.tsx
- components/feedback-panel.tsx
- components/footer.tsx
- components/gallery-card.tsx
- components/grid-size-selector.tsx *(changed)*
- components/image-skeleton.tsx
- components/image-viewer-modal.tsx *(changed)*
- components/legal/legal-page-shell.tsx
- components/model-card.tsx
- components/model-form.tsx *(changed)*
- components/model-gallery.tsx
- components/model-grid.tsx *(changed)*
- components/model-management.tsx *(changed)*
- components/model-selector.tsx
- components/model-similar-nav.tsx
- components/offline-banner.tsx
- components/offline-sync-indicator.tsx
- components/photo-engagement-bar.tsx
- components/photo-owner-edit-button.tsx *(changed)*
- components/photo-share-button.tsx
- components/pinch-zoom-image.tsx
- components/profile-about-card.tsx
- components/profile-view.tsx
- components/providers/offline-provider.tsx
- components/providers/query-provider.tsx
- components/seo/breadcrumbs.tsx
- components/seo/faq-section.tsx *(changed)*
- components/seo/indexnow-admin-card.tsx *(changed)*
- components/seo/json-ld.tsx
- components/sidebar.tsx *(changed)*
- components/sponsor-cta.tsx *(changed)*
- components/tag-combobox.tsx
- components/ui/button.tsx
- components/ui/cld-image.tsx *(changed)*
- components/user-edit-image-modal.tsx *(changed)*
- components/user-icon.tsx
- components/user-management.tsx *(changed)*
- components/user-rank-badge.tsx
- components/user-upload-modal.tsx *(changed)*

### ⚙️ Service (5)

- lib/services/iafd-service.ts
- lib/services/pornhub-rank-sync.ts
- lib/services/pornpics.ts *(changed)*
- lib/services/search-personalization.ts
- lib/services/search-ranking.ts

### 🗄️ Database (12)

- app/(public)/models/[slug]/loading.tsx
- app/(public)/models/[slug]/page.tsx *(changed)*
- app/(public)/models/loading.tsx
- app/(public)/models/page.tsx
- app/admin/models/page.tsx
- app/api/admin/models/[id]/route.ts
- app/api/admin/models/iafd/route.ts
- app/api/admin/models/iafd/sync-all/route.ts
- app/api/admin/models/route.ts
- app/api/admin/models/sync-ranks/route.ts
- app/api/models/[slug]/route.ts
- app/api/models/route.ts

### 🔧 Config (2)

- next.config.mjs *(changed)*
- postcss.config.mjs

### 📄 Unknown (99)

- .agents/skills/hallmark/agents/openai.yaml
- .agents/skills/hallmark/scripts/capture.mjs
- .agents/skills/hallmark/scripts/imagegen.mjs
- .agents/skills/hallmark/scripts/install-hook.mjs
- .agents/skills/hallmark/scripts/install.mjs
- .agents/skills/hallmark/scripts/lint-hook.mjs
- .agents/skills/hallmark/scripts/picture.mjs
- .agents/skills/hallmark/scripts/refcheck.mjs
- .agents/skills/hallmark/scripts/sloplint-render.mjs
- .agents/skills/hallmark/scripts/sloplint.mjs
- .agents/skills/hallmark/scripts/theme.mjs
- .agents/skills/security-audit/validate-coverage-ledger.cjs
- .agents/skills/security-audit/validate-findings.cjs
- .github/workflows/sync-pornhub-ranks.yml
- .tokencap/constitution/api-contracts.yaml
- .tokencap/constitution/constitution.yaml
- .tokencap/constitution/schema-invariants.yaml
- app/manifest.ts
- app/robots.ts
- app/sitemap.ts
- lib/actions/auth-actions.ts *(changed)*
- lib/actions/comment-actions.ts
- lib/actions/image-actions.ts
- lib/actions/model-actions.ts
- lib/actions/profile-actions.ts
- lib/actions/taxonomy-actions.ts
- lib/actions/user-actions.ts
- lib/admin-guard.ts
- lib/auth-admin.ts
- lib/auth-redirect.ts *(changed)*
- lib/auth-security.ts *(changed)*
- lib/cache/counters.ts
- lib/cache/http.ts
- lib/cache/index.ts
- lib/cache/invalidate.ts
- lib/cache/keys.ts
- lib/cache/logger.ts
- lib/cache/policy.ts
- lib/cache/rate-limit.ts
- lib/cache/redis.ts
- lib/cache/store.ts
- lib/cloudinary.ts
- lib/constants/admin-templates.ts
- lib/data/avatar-styles.ts
- lib/data/gallery-queries.ts
- lib/data/public-gallery.ts
- lib/event-buffer.ts
- lib/normalize.ts
- lib/offline/actions.ts
- lib/offline/cache-store.ts
- lib/offline/db.ts
- lib/offline/network-status.ts
- lib/offline/sync-engine.ts
- lib/offline/types.ts
- lib/queries/categories.ts
- lib/queries/images.ts
- lib/queries/index.ts
- lib/queries/keys.ts
- lib/queries/models.ts
- lib/queries/recommendations.ts
- lib/queries/related-images.ts
- lib/queries/search.ts
- lib/recommendation/diversity.ts
- lib/recommendation/feed-merge.ts
- lib/recommendation/guest-profile.ts
- lib/recommendation/personalized-feed.ts
- lib/recommendation/types.ts
- lib/reputation.ts
- lib/search-history.ts
- lib/seo/image-seo.ts
- lib/seo/indexnow.ts
- lib/supabase/client.ts
- lib/supabase/public.ts
- lib/supabase/server.ts
- lib/supabase/unwrap.ts
- lib/utils.ts
- next-env.d.ts
- proxy.ts *(changed)*
- scratch/test-curl-exec.ts
- scratch/test-sequence.ts
- scripts/cron-weekly-sync.ts
- scripts/diagnose-masonry.ts
- scripts/diagnose-mobile-scroll.ts
- scripts/generate-favicons.mjs
- scripts/indexnow-submit.mjs
- scripts/sync-iafd-data.ts
- scripts/sync-pornhub-ranks.ts
- scripts/test-all-scrolling.ts
- scripts/test-alt-text.ts
- scripts/test-pinch-zoom.ts
- scripts/test-tools/check-users.ts
- scripts/test-tools/feed-merge-test.mjs
- scripts/test-tools/guest-recommendation-test.mjs
- scripts/test-tools/recommendation-sql-test.mjs
- scripts/test-tools/recommendation-test.mjs
- scripts/test-tools/search-logic-test.mjs
- scripts/test-tools/verify-fix.cjs
- test/env.ts
- test/fake-redis.ts
