'use client'

// ---------------------------------------------------------------------------
// Dwell time tracker hook
//
// Measures how long a user views an image in the viewer modal.
// Handles all edge cases: image navigation, tab switching, modal close,
// page navigation, and component unmount.
//
// Dwell time is capped at 30 seconds — leaving the modal open indefinitely
// provides no additional signal. Events below 2 seconds are ignored.
// ---------------------------------------------------------------------------

import { useEffect, useRef, useCallback } from 'react'
import { queueEvent } from '@/lib/event-buffer'

const MIN_DWELL_MS = 2_000
const MAX_DWELL_MS = 30_000

/**
 * Track dwell time for the currently viewed image.
 *
 * @param imageId - The ID of the currently viewed image (or undefined if none)
 * @param isLoggedIn - Only record events for authenticated users
 */
export function useDwellTracker(
  imageId: string | undefined,
  isLoggedIn: boolean
) {
  const startRef = useRef<number>(0)
  const imageRef = useRef<string | undefined>(undefined)
  const sentRef = useRef(false)

  // Flush the current dwell event (if meaningful)
  const flush = useCallback(() => {
    if (!imageRef.current || sentRef.current || !isLoggedIn) return

    const elapsed = Date.now() - startRef.current
    if (elapsed >= MIN_DWELL_MS) {
      sentRef.current = true
      const cappedMs = Math.min(elapsed, MAX_DWELL_MS)
      queueEvent({
        image_id: imageRef.current,
        event_type: 'dwell',
        payload: { dwell_ms: cappedMs },
      })
    }
  }, [isLoggedIn])

  // Start/restart timer when the viewed image changes
  useEffect(() => {
    // Flush previous image's dwell before starting the new one
    flush()

    // Start new session
    imageRef.current = imageId
    startRef.current = Date.now()
    sentRef.current = false
  }, [imageId, flush])

  // Flush on visibility change (tab switch, minimize)
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        flush()
      } else {
        // Resumed — restart timer for the current image
        startRef.current = Date.now()
        sentRef.current = false
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [flush])

  // Flush on unmount (modal close, page navigation)
  useEffect(() => {
    return () => {
      flush()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
