import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

/**
 * GET /api/search/suggestions?q=<term>
 *
 * Returns up to 8 deduplicated suggestion strings derived from image titles
 * and hidden search-tag names. Tag names are used purely for building the
 * suggestion list — they are never returned as a labelled field, so normal
 * users cannot tell whether a suggestion came from a title or a tag.
 *
 * Security:
 * - Uses the anon Supabase client so RLS applies (only published images).
 * - Whitespace-normalized and length-capped to prevent abuse.
 * - No tag data (ids, slugs, raw names) is returned — only the matched phrase.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  // Trim and normalise whitespace (collapse multiple spaces to one)
  const raw = searchParams.get('q') ?? ''
  const term = raw.replace(/\s+/g, ' ').trim()

  // Empty or absurdly long queries get an immediate empty response
  if (!term || term.length > 120) {
    return NextResponse.json({ suggestions: [] })
  }

  // Sanitise: strip PostgREST/LIKE special characters to avoid injection or
  // broken filter syntax. The replace turns them into spaces so multi-word
  // queries still work.
  const safe = term.replace(/[(),%_\\]/g, ' ').replace(/\s+/g, ' ').trim()
  if (!safe) {
    return NextResponse.json({ suggestions: [] })
  }

  const supabase = await createClient()

  // --- 1. Title suggestions ---------------------------------------------------
  // Fetch a small set of published image titles that contain the query term.
  // We take more than the final cap so we have room to deduplicate.
  const titlePromise = supabase
    .from('images')
    .select('title')
    .eq('is_published', true)
    .ilike('title', `%${safe}%`)
    .not('title', 'eq', '')
    .limit(20)

  // --- 2. Tag-name suggestions -----------------------------------------------
  // Fetch tag names that match the term. These feed into the suggestion list
  // as plain search phrases — the word "tag" is never surfaced to the user.
  const tagPromise = supabase
    .from('tags')
    .select('name')
    .ilike('name', `%${safe}%`)
    .limit(20)

  const [titleRes, tagRes] = await Promise.all([titlePromise, tagPromise])

  // Soft-fail: if both queries error, return empty rather than 500
  const titleRows: string[] = (titleRes.data ?? []).map((r: any) => r.title as string).filter(Boolean)
  const tagRows: string[] = (tagRes.data ?? []).map((r: any) => r.name as string).filter(Boolean)

  // Deduplicate case-insensitively while preserving the first-seen casing.
  // Priority: exact prefix-matches → other matches, then alphabetical.
  const seen = new Set<string>()
  const suggestions: string[] = []

  const normalised = safe.toLowerCase()

  // Helper: push a candidate into the deduplicated list
  function push(label: string) {
    const key = label.trim().toLowerCase()
    if (!key || seen.has(key)) return
    seen.add(key)
    suggestions.push(label.trim())
  }

  // Titles that start with the query go first (stronger relevance signal)
  for (const t of titleRows) {
    if (t.toLowerCase().startsWith(normalised)) push(t)
  }
  // Tags that start with the query
  for (const t of tagRows) {
    if (t.toLowerCase().startsWith(normalised)) push(t)
  }
  // Then titles that merely contain the query
  for (const t of titleRows) push(t)
  // Then tag names that merely contain the query
  for (const t of tagRows) push(t)

  return NextResponse.json({ suggestions: suggestions.slice(0, 8) })
}
