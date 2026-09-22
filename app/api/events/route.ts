import { createClient, createAdminClient } from '@/lib/supabase/server'
import { invalidateTags } from '@/lib/cache'
import { CACHE_TAG } from '@/lib/cache/keys'
import { NextResponse } from 'next/server'

const MAX_EVENTS_PER_REQUEST = 50
const MAX_EVENTS_PER_MINUTE = 200
const RATE_WINDOW_MS = 60_000

/** Sliding-window per-user rate limiter (in-memory, per server instance) */
const rateWindows = new Map<string, number[]>()

function isRateLimited(userId: string, eventCount: number): boolean {
  const now = Date.now()
  const recent = (rateWindows.get(userId) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  )
  if (recent.length + eventCount > MAX_EVENTS_PER_MINUTE) {
    rateWindows.set(userId, recent)
    return true
  }
  for (let i = 0; i < eventCount; i++) recent.push(now)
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
  'impression',
])
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

/**
 * POST /api/events
 *
 * Batched event ingestion endpoint. Accepts up to 50 events per request,
 * rate-limited to 200 events per user per minute.
 * The user_id is always derived server-side from the auth session — any
 * client-supplied user_id is overwritten.
 * Each interaction carries a stable event id: transport retries are skipped,
 * while genuine repeated actions remain distinct training signals.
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

    if (isRateLimited(user.id, events.length)) {
      return NextResponse.json(
        { error: 'Too many events (max 200/minute)' },
        { status: 429 }
      )
    }

    // Validate and sanitize each event, injecting the server-derived user_id
    const safeEvents = []
    const searchRows = []
    for (const event of events) {
      if (!event.image_id || typeof event.image_id !== 'string' || !UUID_RE.test(event.image_id)) continue
      if (!event.event_id || typeof event.event_id !== 'string' || !UUID_RE.test(event.event_id)) continue
      if (!VALID_EVENT_TYPES.has(event.event_type)) continue

      // Sanitize payload
      const payload: Record<string, unknown> = {}
      if (
        event.event_type === 'dwell' &&
        typeof event.payload?.dwell_ms === 'number' &&
        Number.isFinite(event.payload.dwell_ms)
      ) {
        // Cap dwell at 30 seconds
        payload.dwell_ms = Math.min(Math.max(0, event.payload.dwell_ms), 30_000)
      }
      if (event.event_type === 'search_click' && typeof event.payload?.query === 'string') {
        payload.query = event.payload.query.slice(0, 200) // cap query length
      }
      if (event.event_type === 'impression') {
        if (event.payload?.surface === 'for_you' || event.payload?.surface === 'more_like_this') {
          payload.surface = event.payload.surface
        }
        if (typeof event.payload?.position === 'number' && Number.isInteger(event.payload.position)) {
          payload.position = Math.min(Math.max(0, event.payload.position), 10_000)
        }
      }

      safeEvents.push({
        user_id: user.id, // always server-derived
        event_key: event.event_id,
        image_id: event.image_id,
        event_type: event.event_type,
        payload,
      })

      // Search intent is stored separately (short-lived, 7-day window — spec §1b)
      if (event.event_type === 'search_click' && typeof payload.query === 'string') {
        searchRows.push({
          event_key: event.event_id,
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

    // Retry-safe upsert: genuine repeated interactions have distinct event keys,
    // while re-sending the same buffered event is a no-op.
    const { data: insertedEvents, error } = await adminClient
      .from('user_events')
      .upsert(safeEvents, {
        onConflict: 'user_id,event_key',
        ignoreDuplicates: true,
      })
      .select('event_key')

    if (error) {
      console.error('[/api/events] insert error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const insertedKeys = new Set(
      (insertedEvents ?? []).map((event) => event.event_key)
    )
    const newSearchRows = searchRows
      .filter((row) => insertedKeys.has(row.event_key))
      .map(({ event_key: _eventKey, ...row }) => row)

    if (newSearchRows.length > 0) {
      const { error: searchError } = await adminClient
        .from('search_events')
        .insert(newSearchRows)
      if (searchError) {
        // Non-fatal: search intent is supplementary signal
        console.warn('[/api/events] search_events insert failed:', searchError)
      }
    }


    // Make the next recommendation request rebuild from these events and avoid
    // serving the user's pre-interaction first page from Redis.
    const hasNewPreferenceSignal = safeEvents.some(
      (event) => insertedKeys.has(event.event_key) && event.event_type !== 'impression'
    )
    if (hasNewPreferenceSignal) {
      await adminClient
        .from('profiles')
        .update({ profile_updated_at: null })
        .eq('id', user.id)
      await invalidateTags([CACHE_TAG.personalizedFeed(user.id)])
    }

    return NextResponse.json({ ok: true, inserted: insertedKeys.size })
  } catch (err: any) {
    console.error('[/api/events] unexpected error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
