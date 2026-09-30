'use client'

// ---------------------------------------------------------------------------
// Client-side event buffer
//
// Recommendation system removed: event buffering is disabled.
// ---------------------------------------------------------------------------

import type { UserEventPayload } from '@/lib/recommendation/types'

/**
 * Queue an event for batched submission (no-op since recommendation system was removed).
 */
export function queueEvent(_event?: UserEventPayload) {
  // Recommendation system removed: no-op
}
