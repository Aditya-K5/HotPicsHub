import 'server-only'

import type { RecommendationProfile } from '@/lib/recommendation/types'
import { createAdminClient } from '@/lib/supabase/server'

function hasAffinity(profile: Partial<RecommendationProfile>): boolean {
  return ['categories', 'models', 'tags', 'short_term_tags'].some((key) => {
    const values = profile[key as keyof RecommendationProfile]
    return values && typeof values === 'object' && !Array.isArray(values) && Object.keys(values).length > 0
  })
}

/**
 * Load the recommendation profile already maintained by the feed engine.
 * Search treats this as a best-effort signal and remains fully functional if
 * the profile is missing, stale, or temporarily unavailable.
 */
export async function loadSearchPersonalization(userId: string): Promise<RecommendationProfile | null> {
  try {
    const adminClient = await createAdminClient()
    const { data, error } = await adminClient
      .from('profiles')
      .select('recommendation_profile')
      .eq('id', userId)
      .maybeSingle()

    if (error || !data?.recommendation_profile) return null
    const profile = data.recommendation_profile as RecommendationProfile
    return hasAffinity(profile) ? profile : null
  } catch (error) {
    console.error('[search] personalization lookup failed:', error)
    return null
  }
}
