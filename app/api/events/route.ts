import { NextResponse } from 'next/server'

/**
 * POST /api/events
 * Recommendation system removed: event ingestion is disabled.
 */
export async function POST() {
  return NextResponse.json({ ok: true, inserted: 0 })
}
