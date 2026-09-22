'use client'

// ---------------------------------------------------------------------------
// Client-side event buffer
//
// Batches recommendation events and sends them to the server in groups.
// Uses sendBeacon on page unload to avoid losing events.
// ---------------------------------------------------------------------------

import type { UserEventPayload } from '@/lib/recommendation/types'

interface BufferedEvent extends UserEventPayload {
  /** Injected by the API layer — not trusted from client */
  user_id?: string
}

const buffer: BufferedEvent[] = []
let timer: ReturnType<typeof setTimeout> | null = null
const MAX_BATCH = 50
const FLUSH_INTERVAL_MS = 5_000

/**
 * Queue an event for batched submission.
 * Events are flushed every 5 seconds or when the buffer reaches 50 events.
 */
export function queueEvent(event: UserEventPayload) {
  buffer.push({
    ...event,
    event_id: event.event_id ?? crypto.randomUUID(),
  })
  if (buffer.length >= MAX_BATCH) {
    flushBuffer()
  } else if (!timer) {
    timer = setTimeout(flushBuffer, FLUSH_INTERVAL_MS)
  }
}

async function flushBuffer() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  if (buffer.length === 0) return

  const batch = buffer.splice(0, MAX_BATCH)

  try {
    const res = await fetch('/api/events', {
      method: 'POST',
      body: JSON.stringify({ events: batch }),
      headers: { 'Content-Type': 'application/json' },
    })
    if (!res.ok) {
      // Put events back for retry only on server/network errors (not auth failures)
      if (res.status !== 401 && res.status !== 403) {
        buffer.unshift(...batch)
        scheduleRetry()
      }
    } else if (buffer.length > 0) {
      scheduleRetry()
    }
  } catch {
    // Network error — put events back for retry
    buffer.unshift(...batch)
    scheduleRetry()
  }
}

function scheduleRetry() {
  if (!timer && buffer.length > 0) {
    timer = setTimeout(flushBuffer, FLUSH_INTERVAL_MS)
  }
}

// Flush remaining events on page unload using sendBeacon
if (typeof window !== 'undefined') {
  const flushOnExit = () => {
    if (buffer.length > 0) {
      const batch = buffer.splice(0)
      navigator.sendBeacon(
        '/api/events',
        new Blob(
          [JSON.stringify({ events: batch })],
          { type: 'application/json' }
        )
      )
    }
  }
  window.addEventListener('pagehide', flushOnExit)
}
