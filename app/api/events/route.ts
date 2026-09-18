import { createClient, createAdminClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

const MAX_EVENTS_PER_REQUEST = 50
const MAX_EVENTS_PER_MINUTE = 200
const RATE_WINDOW_MS = 60_000

/** Sliding-window per-user rate limiter (in-memory, per server instance) */
const rateWindows = new Map<string, number[]>()

function isRateLimited(userId: string): boolean {
  const now = Date.now()
  const recent = (rateWindows.get(userId) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  )
  if (recent.length >= MAX_EVENTS_PER_MINUTE) {
    rateWindows.set(userId, recent)
    return true
  }
  recent.push(now)
  rateWindows.set(userId, recent)
  // Occasionally prune fully-stale users so the map can't grow unbounded
  if (rateWindows.size > 5_000) {
    for (const [uid, ts] of rateWindows) {
      if (ts.every((t) => now - t >= RATE_WINDOW_MS)) rateWindows.delete(uid)
    }
  }
  return false
}

const VALID_EVENT_TYPES = new Set([
  'view',
  'dwell',
  'favorite',
  'unfavorite',
  'download',
  'share',
  'search_click',
  'skip',
])

/**
 * POST /api/events
 *
 * Batched event ingestion endpoint. Accepts up to 50 events per request,
 * rate-limited to 200 events per user per minute.
 * The user_id is always derived server-side from the auth session — any
 * client-supplied user_id is overwritten.
 * Duplicates within the same calendar day are silently skipped (the unique
 * dedup index on user_events) without failing the rest of the batch.
 */
export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (isRateLimited(user.id)) {
      return NextResponse.json(
        { error: 'Too many events (max 200/minute)' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const events = body?.events

    if (!Array.isArray(events) || events.length === 0) {
      return NextResponse.json(
        { error: 'events must be a non-empty array' },
        { status: 400 }
      )
    }

    if (events.length > MAX_EVENTS_PER_REQUEST) {
      return NextResponse.json(
        { error: `Too many events (max ${MAX_EVENTS_PER_REQUEST})` },
        { status: 429 }
      )
    }

    // Validate and sanitize each event, injecting the server-derived user_id
    const safeEvents = []
    const searchRows = []
    for (const event of events) {
      if (!event.image_id || typeof event.image_id !== 'string') continue
      if (!VALID_EVENT_TYPES.has(event.event_type)) continue

      // Sanitize payload
      const payload: Record<string, unknown> = {}
      if (event.event_type === 'dwell' && typeof event.payload?.dwell_ms === 'number') {
        // Cap dwell at 30 seconds
        payload.dwell_ms = Math.min(Math.max(0, event.payload.dwell_ms), 30_000)
      }
      if (event.event_type === 'search_click' && typeof event.payload?.query === 'string') {
        payload.query = event.payload.query.slice(0, 200) // cap query length
      }

      safeEvents.push({
        user_id: user.id, // always server-derived
        image_id: event.image_id,
        event_type: event.event_type,
        payload,
      })

      // Search intent is stored separately (short-lived, 7-day window — spec §1b)
      if (event.event_type === 'search_click' && typeof payload.query === 'string') {
        searchRows.push({
          user_id: user.id,
          query: payload.query,
          image_id: event.image_id,
          clicked: true,
        })
      }
    }

    if (safeEvents.length === 0) {
      return NextResponse.json({ ok: true, inserted: 0 })
    }

    const adminClient = await createAdminClient()

    // upsert + ignoreDuplicates: one duplicate event in the batch must not
    // reject the whole insert — the user_events_dedup_unique constraint on
    // (user_id, image_id, event_type, event_date) makes same-day duplicates
    // a no-op (ON CONFLICT ... DO NOTHING) instead of an error.
    const { error } = await adminClient
      .from('user_events')
      .upsert(safeEvents, {
        onConflict: 'user_id,image_id,event_type,event_date',
        ignoreDuplicates: true,
      })

    if (error) {
      console.error('[/api/events] insert error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (searchRows.length > 0) {
      const { error: searchError } = await adminClient
        .from('search_events')
        .insert(searchRows)
      if (searchError) {
        // Non-fatal: search intent is supplementary signal
        console.warn('[/api/events] search_events insert failed:', searchError)
      }
    }

    return NextResponse.json({ ok: true, inserted: safeEvents.length })
  } catch (err: any) {
    console.error('[/api/events] unexpected error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
