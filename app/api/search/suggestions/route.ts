import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { HTTP_CACHE } from '@/lib/cache/policy'
import { getSearchSuggestions } from '@/lib/data/public-gallery'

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
 *
 * Caching: the answer depends only on `q`, so the term is normalised
 * (trim / lowercase / collapse whitespace) before it becomes a Redis key and a
 * CDN key. " Pink Hair ", "pink hair" and "PINK  HAIR" therefore share one
 * entry instead of generating a fresh Supabase query per keystroke. Header is
 * public for 30s with a 120s stale-while-revalidate window.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const term = searchParams.get('q') ?? ''

  try {
    const suggestions = await getSearchSuggestions(term)
    return jsonPublic({ suggestions }, HTTP_CACHE.searchSuggestions)
  } catch (error) {
    console.error('[/api/search/suggestions] error:', error)
    // Soft-fail: suggestions are a nice-to-have, never a hard failure
    return jsonNoStore({ suggestions: [] })
  }
}