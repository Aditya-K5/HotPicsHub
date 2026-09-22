# Project memory

## Conventions

- (2026-09-22) Pornstar rankings can be triggered in the Admin UI via POST /api/admin/models/sync-ranks, which checks server-side admin credentials, queries Pornhub with polite rate-limiting, falls back gracefully to lib/data/pornhub-top100-seed.json, and revalidates /pornstar, /models, and /admin/models.
