// ---------------------------------------------------------------------------
// Shared types for the recommendation system
// ---------------------------------------------------------------------------

/** Shape of the cached user preference profile (stored as JSONB on profiles) */
export interface RecommendationProfile {
  categories: Record<string, number>      // category_id → -1–1 blended score
  tags: Record<string, number>            // tag_id → -1–1 blended score
  models: Record<string, number>          // model_id → -1–1 blended score
  short_categories: Record<string, number>
  short_tags: Record<string, number>
  short_models: Record<string, number>
  long_categories: Record<string, number>
  long_tags: Record<string, number>
  long_models: Record<string, number>
  short_term_tags: Record<string, number> // tag_id → 0–1 (7-day search window)
  seen_images: string[]                   // last 500 viewed image IDs
  computed_at: string                     // ISO timestamp
}

/** Events that the client can report */
export type EventType =
  | 'view'
  | 'dwell'
  | 'favorite'
  | 'unfavorite'
  | 'download'
  | 'share'
  | 'search_click'
  | 'skip'
  | 'impression'

/** Shape of a single event sent from the client to the events API */
export interface UserEventPayload {
  /** Stable across retries, so network failures cannot double-count an event. */
  event_id?: string
  image_id: string
  event_type: EventType
  payload?: {
    dwell_ms?: number
    query?: string
    surface?: 'for_you' | 'more_like_this'
    position?: number
  }
}

/** Shape of a scored image returned by the rank_candidates RPC */
export interface ScoredImage {
  image_id: string
  final_score: number
  category_id: string | null
  model_id: string | null
  title: string
  image_url: string
  width: number | null
  height: number | null
  category_name: string | null
  category_slug: string | null
  model_name_out: string | null
  model_slug: string | null
  favorites_count: number
}

/** Shape of a related image returned by the get_related_images RPC */
export interface RelatedImage {
  image_id: string
  similarity_score: number
  title: string
  image_url: string
  width: number | null
  height: number | null
  category_name: string | null
  category_slug: string | null
  model_name: string | null
  model_slug: string | null
  favorites_count: number
}

/** API response from /api/recommendations */
export interface RecommendationsResponse {
  images: FormattedRecommendation[]
  nextCursor: string | null
  hasMore: boolean
}

/** API response from /api/images/related */
export interface RelatedImagesResponse {
  images: FormattedRecommendation[]
}

/** Formatted image for the client (matches GalleryImage shape) */
export interface FormattedRecommendation {
  id: string
  title: string
  category: string
  category_slug?: string
  model_name?: string
  model_slug?: string
  celebrity_name?: string
  celebrity_slug?: string
  creator_name?: string
  creator_slug?: string
  src: string
  ratio: string
  description?: string
  alt_text?: string
  width?: number
  height?: number
  favorites_count: number
  /** Marks items whose actual viewport exposure should be measured. */
  is_recommended?: boolean
}
