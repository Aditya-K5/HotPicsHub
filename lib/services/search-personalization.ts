import 'server-only'

import type { RecommendationProfile } from '@/lib/recommendation/types'

/**
 * Recommendation system removed: search operates without user personalization.
 */
export async function loadSearchPersonalization(_userId: string): Promise<RecommendationProfile | null> {
  return null
}
