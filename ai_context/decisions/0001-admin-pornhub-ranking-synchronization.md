# 0001. Admin Pornhub Ranking Synchronization

- Date: 2026-09-22
- Status: accepted

## Context

Admin needs a 1-click button to sync pornstar rankings with Pornhub and immediately see updated ranks.

## Decision

Create POST /api/admin/models/sync-ranks with admin session validation, add Sync Rankings button and PH Rank column in ModelManagement table, and add a PornstarRankSyncCard in the main admin dashboard.

## Consequences

Rankings can be triggered anytime by authenticated admins, automatically updating Supabase and revalidating Next.js cache paths (/pornstar, /models, /admin/models).
