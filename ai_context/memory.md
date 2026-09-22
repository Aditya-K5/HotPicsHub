# Project memory

## Conventions

- (2026-09-22) Pornstar rankings can be triggered in the Admin UI via POST /api/admin/models/sync-ranks, which checks server-side admin credentials, queries Pornhub with polite rate-limiting, falls back gracefully to lib/data/pornhub-top100-seed.json, and revalidates /pornstar, /models, and /admin/models.
- (2026-09-22) Upstash Redis connected via Vercel integration marketplace uses UPSTASH_KV_REST_API_* or UPSTASH_REDIS_REST_*. lib/cache/redis.ts handles automatic resolution for both Vercel marketplace aliases and standard Upstash env vars. Rate limiting and temporary counters are exported from @/lib/cache.
- (2026-09-22) Two-tier counter architecture: Redis provides ephemeral rolling-window velocity counters (e.g. 24h views, 7d search query frequency, 60s rate limit windows); Supabase is the durable source of truth (user_events, search_events, images.favorites_count). Redis counters must never be queried as lifetime totals. flushCounterToDatabase provides safe atomic write-behind with compensating rollback.
