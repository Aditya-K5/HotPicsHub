# TokenCap Project Graph

Generated: 10/10/2026, 9:36:42 PM

> **Language Support Note**: The graph only parses JS/TS imports
> (`.js`, `.jsx`, `.ts`, `.tsx`, `.mjs`, `.cjs`). Files in other languages
> (Python, Go, Rust, etc.) appear as isolated nodes with no edges.

## Changed Files

- .tokencap/constitution/constitution.yaml
- app/(public)/page.tsx
- app/layout.tsx
- components/explore-app.tsx
- components/footer.tsx

## File Relationships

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

scripts/sync-pornhub-ranks.ts
→ lib/services/pornhub-rank-sync.ts

test/admin-invalidation-wiring.test.ts
→ test/env.ts

test/cache-invalidation.test.ts
→ test/env.ts

test/cache-keys.test.ts
→ test/env.ts

test/cache-policy.test.ts
→ test/env.ts

test/cache-store.test.ts
→ test/env.ts
→ test/fake-redis.ts

test/guest-viewer-modal.test.ts
→ lib/recommendation/guest-profile.ts

test/rate-limit-and-counters.test.ts
→ test/env.ts

test/react-query.test.ts
→ test/env.ts

test/redis-failure-observability.test.ts
→ test/env.ts
→ test/fake-redis.ts

test/search-ranking.test.ts
→ test/env.ts

## Important Nodes

- lib/hooks/use-column-count.ts — hook
- lib/hooks/use-dwell-tracker.ts — hook
- lib/hooks/use-favorite-counts.ts — hook
- lib/utils/parse-profile-description.ts — utility
- test/admin-invalidation-wiring.test.ts — test
- test/cache-invalidation.test.ts — test
- test/cache-keys.test.ts — test
- test/cache-policy.test.ts — test
- test/cache-store.test.ts — test
- test/guest-viewer-modal.test.ts — test
- test/rate-limit-and-counters.test.ts — test
- test/react-query.test.ts — test
- test/redis-failure-observability.test.ts — test
- test/search-ranking.test.ts — test
- app/(public)/categories/[slug]/page.tsx — route
- app/(public)/categories/page.tsx — route
- app/(public)/celebrities/page.tsx — route
- app/(public)/celebrity/[slug]/page.tsx — route
- app/(public)/celebrity/page.tsx — route
- app/(public)/creator/[slug]/page.tsx — route
- app/(public)/creator/page.tsx — route
- app/(public)/creators/page.tsx — route
- app/(public)/favorites/page.tsx — route
- app/(public)/login/page.tsx — route
- app/(public)/page.tsx — route *(changed)*
- app/(public)/photo/[id]/page.tsx — route
- app/(public)/pornstar/page.tsx — route
- app/(public)/register/page.tsx — route
- app/(public)/tags/[slug]/page.tsx — route
- app/(public)/tags/page.tsx — route
- app/admin/bulk-upload/page.tsx — route
- app/admin/categories/page.tsx — route
- app/admin/celebrities/page.tsx — route
- app/admin/creators/page.tsx — route
- app/admin/images/page.tsx — route
- app/admin/layout.tsx — route
- app/admin/page.tsx — route
- app/admin/pornstars/page.tsx — route
- app/admin/tags/page.tsx — route
- app/admin/upload/page.tsx — route
- app/feed.xml/route.ts — route
- app/layout.tsx — route *(changed)*
- app/sitemap-images.xml/route.ts — route
- app/api/admin/celebrities/[id]/route.ts — api
- app/api/admin/celebrities/route.ts — api
- app/api/admin/creators/[id]/route.ts — api
- app/api/admin/creators/route.ts — api
- app/api/admin/indexnow/route.ts — api
- app/api/admin/upload/route.ts — api
- app/api/auth/login/route.ts — api
- app/api/auth/logout/route.ts — api
- app/api/auth/register/route.ts — api
- app/api/cron/sync-pornhub-ranks/route.ts — api
- app/api/events/route.ts — api
- app/api/feedback/route.ts — api
- app/api/health/route.ts — api
- app/api/images/related/route.ts — api
- app/api/images/route.ts — api
- app/api/recommendations/route.ts — api
- app/api/search/suggestions/route.ts — api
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
- components/add-celebrity-modal.tsx — component
- components/add-creator-modal.tsx — component
- components/add-model-modal.tsx — component
- components/admin-categories.tsx — component
- components/admin-images.tsx — component
- components/admin-pornstar-rank-sync-card.tsx — component
- components/admin-tags.tsx — component
- components/age-gate.tsx — component
- components/auth-form.tsx — component
- components/bulk-uploader.tsx — component
- components/celebrity-card.tsx — component
- components/celebrity-form.tsx — component
- components/celebrity-grid.tsx — component
- components/celebrity-management.tsx — component
- components/celebrity-selector.tsx — component
- components/celebrity-similar-nav.tsx — component
- components/cloudinary-uploader.tsx — component
- components/creator-card.tsx — component
- components/creator-form.tsx — component
- components/creator-grid.tsx — component
- components/creator-management.tsx — component
- components/creator-selector.tsx — component
- components/creator-similar-nav.tsx — component
- components/dots-ring.tsx — component
- components/explore-app.tsx — component *(changed)*
- components/favorite-count-badge.tsx — component
- components/feedback-panel.tsx — component
- components/footer.tsx — component *(changed)*
- components/image-skeleton.tsx — component
- components/image-viewer-modal.tsx — component
- components/model-card.tsx — component
- components/model-form.tsx — component
- components/model-gallery.tsx — component
- components/model-grid.tsx — component
- components/model-management.tsx — component
- components/model-selector.tsx — component
- components/model-similar-nav.tsx — component
- components/photo-share-button.tsx — component
- components/pinch-zoom-image.tsx — component
- components/profile-about-card.tsx — component
- components/providers/query-provider.tsx — component
- components/seo/breadcrumbs.tsx — component
- components/seo/faq-section.tsx — component
- components/seo/indexnow-admin-card.tsx — component
- components/seo/json-ld.tsx — component
- components/sidebar.tsx — component
- components/tag-combobox.tsx — component
- components/ui/button.tsx — component
- components/ui/cld-image.tsx — component
- components/user-icon.tsx — component
- lib/services/pornhub-rank-sync.ts — service
- lib/services/search-personalization.ts — service
- lib/services/search-ranking.ts — service
- app/(public)/models/[slug]/loading.tsx — database
- app/(public)/models/[slug]/page.tsx — database
- app/(public)/models/loading.tsx — database
- app/(public)/models/page.tsx — database
- app/admin/models/page.tsx — database
- app/api/admin/models/[id]/route.ts — database
- app/api/admin/models/route.ts — database
- app/api/admin/models/sync-ranks/route.ts — database
- app/api/models/[slug]/route.ts — database
- app/api/models/route.ts — database
- next.config.mjs — config
- postcss.config.mjs — config

## All Scanned Files

Total: 206 JS/TS files scanned.

### 🛣️ Route (29)

- app/(public)/categories/[slug]/page.tsx
- app/(public)/categories/page.tsx
- app/(public)/celebrities/page.tsx
- app/(public)/celebrity/[slug]/page.tsx
- app/(public)/celebrity/page.tsx
- app/(public)/creator/[slug]/page.tsx
- app/(public)/creator/page.tsx
- app/(public)/creators/page.tsx
- app/(public)/favorites/page.tsx
- app/(public)/login/page.tsx
- app/(public)/page.tsx *(changed)*
- app/(public)/photo/[id]/page.tsx
- app/(public)/pornstar/page.tsx
- app/(public)/register/page.tsx
- app/(public)/tags/[slug]/page.tsx
- app/(public)/tags/page.tsx
- app/admin/bulk-upload/page.tsx
- app/admin/categories/page.tsx
- app/admin/celebrities/page.tsx
- app/admin/creators/page.tsx
- app/admin/images/page.tsx
- app/admin/layout.tsx
- app/admin/page.tsx
- app/admin/pornstars/page.tsx
- app/admin/tags/page.tsx
- app/admin/upload/page.tsx
- app/feed.xml/route.ts
- app/layout.tsx *(changed)*
- app/sitemap-images.xml/route.ts

### 🔌 Api (17)

- app/api/admin/celebrities/[id]/route.ts
- app/api/admin/celebrities/route.ts
- app/api/admin/creators/[id]/route.ts
- app/api/admin/creators/route.ts
- app/api/admin/indexnow/route.ts
- app/api/admin/upload/route.ts
- app/api/auth/login/route.ts
- app/api/auth/logout/route.ts
- app/api/auth/register/route.ts
- app/api/cron/sync-pornhub-ranks/route.ts
- app/api/events/route.ts
- app/api/feedback/route.ts
- app/api/health/route.ts
- app/api/images/related/route.ts
- app/api/images/route.ts
- app/api/recommendations/route.ts
- app/api/search/suggestions/route.ts

### 🧩 Component (62)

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
- components/add-celebrity-modal.tsx
- components/add-creator-modal.tsx
- components/add-model-modal.tsx
- components/admin-categories.tsx
- components/admin-images.tsx
- components/admin-pornstar-rank-sync-card.tsx
- components/admin-tags.tsx
- components/age-gate.tsx
- components/auth-form.tsx
- components/bulk-uploader.tsx
- components/celebrity-card.tsx
- components/celebrity-form.tsx
- components/celebrity-grid.tsx
- components/celebrity-management.tsx
- components/celebrity-selector.tsx
- components/celebrity-similar-nav.tsx
- components/cloudinary-uploader.tsx
- components/creator-card.tsx
- components/creator-form.tsx
- components/creator-grid.tsx
- components/creator-management.tsx
- components/creator-selector.tsx
- components/creator-similar-nav.tsx
- components/dots-ring.tsx
- components/explore-app.tsx *(changed)*
- components/favorite-count-badge.tsx
- components/feedback-panel.tsx
- components/footer.tsx *(changed)*
- components/image-skeleton.tsx
- components/image-viewer-modal.tsx
- components/model-card.tsx
- components/model-form.tsx
- components/model-gallery.tsx
- components/model-grid.tsx
- components/model-management.tsx
- components/model-selector.tsx
- components/model-similar-nav.tsx
- components/photo-share-button.tsx
- components/pinch-zoom-image.tsx
- components/profile-about-card.tsx
- components/providers/query-provider.tsx
- components/seo/breadcrumbs.tsx
- components/seo/faq-section.tsx
- components/seo/indexnow-admin-card.tsx
- components/seo/json-ld.tsx
- components/sidebar.tsx
- components/tag-combobox.tsx
- components/ui/button.tsx
- components/ui/cld-image.tsx
- components/user-icon.tsx

### ⚙️ Service (3)

- lib/services/pornhub-rank-sync.ts
- lib/services/search-personalization.ts
- lib/services/search-ranking.ts

### 🗄️ Database (10)

- app/(public)/models/[slug]/loading.tsx
- app/(public)/models/[slug]/page.tsx
- app/(public)/models/loading.tsx
- app/(public)/models/page.tsx
- app/admin/models/page.tsx
- app/api/admin/models/[id]/route.ts
- app/api/admin/models/route.ts
- app/api/admin/models/sync-ranks/route.ts
- app/api/models/[slug]/route.ts
- app/api/models/route.ts

### 🔧 Config (2)

- next.config.mjs
- postcss.config.mjs

### 📄 Unknown (69)

- .github/workflows/sync-pornhub-ranks.yml
- .tokencap/constitution/api-contracts.yaml
- .tokencap/constitution/constitution.yaml *(changed)*
- .tokencap/constitution/schema-invariants.yaml
- app/manifest.ts
- app/robots.ts
- app/sitemap.ts
- lib/actions/auth-actions.ts
- lib/actions/image-actions.ts
- lib/actions/model-actions.ts
- lib/actions/taxonomy-actions.ts
- lib/admin-guard.ts
- lib/auth-admin.ts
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
- lib/data/gallery-queries.ts
- lib/data/public-gallery.ts
- lib/event-buffer.ts
- lib/normalize.ts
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
- lib/search-history.ts
- lib/seo/image-seo.ts
- lib/seo/indexnow.ts
- lib/supabase/client.ts
- lib/supabase/public.ts
- lib/supabase/server.ts
- lib/supabase/unwrap.ts
- lib/utils.ts
- next-env.d.ts
- proxy.ts
- scripts/cron-weekly-sync.ts
- scripts/diagnose-masonry.ts
- scripts/diagnose-mobile-scroll.ts
- scripts/generate-favicons.mjs
- scripts/indexnow-submit.mjs
- scripts/sync-pornhub-ranks.ts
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
