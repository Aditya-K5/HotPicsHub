// ---------------------------------------------------------------------------
// Rule-based diversity re-ranker
//
// NOT MMR — this is a clear, deterministic rule set that prevents monotonous
// feeds by limiting consecutive items from the same model/category and
// injecting controlled exploration of unexplored categories.
// ---------------------------------------------------------------------------

import type { ScoredImage } from '@/lib/recommendation/types'

/**
 * Re-ranks a scored list to ensure visual diversity.
 *
 * Rules:
 *   - No more than 3 consecutive images from the same model
 *   - No more than 4 consecutive images from the same category
 *   - Reserve about `explorationRate` of the early feed for categories the
 *     user has NOT engaged with, while retaining every candidate
 *
 * "Explored" = category present in the user's preference profile with any
 * positive engagement event (i.e., `exploredCategoryIds` is non-empty for it).
 *
 * @param images - Scored images in descending relevance order
 * @param exploredCategoryIds - Set of category UUIDs the user has engaged with
 * @param explorationRate - Fraction of the feed allocated to unexplored categories (0–1)
 * @returns Re-ranked array with diversity constraints applied
 */
export function diversifyFeed(
  images: ScoredImage[],
  exploredCategoryIds: Set<string>,
  explorationRate: number = 0.1
): ScoredImage[] {
  if (images.length <= 1) return images

  const result: ScoredImage[] = []
  const explorationBudget = Math.min(
    Math.max(0, Math.ceil(images.length * explorationRate)),
    images.length
  )

  // Move a small number of unexplored items into evenly spaced discovery
  // slots. Do this only when the profile has established interests: for a new
  // user, every category is technically unexplored and SQL rank should stand.
  let remaining = [...images]
  if (exploredCategoryIds.size > 0 && explorationBudget > 0) {
    const discoveries = images
      .filter(
        (image) =>
          image.category_id && !exploredCategoryIds.has(image.category_id)
      )
      .slice(0, explorationBudget)
    const discoveryIds = new Set(discoveries.map((image) => image.image_id))
    const ordered = images.filter((image) => !discoveryIds.has(image.image_id))

    discoveries.forEach((image, index) => {
      const slot = Math.min(
        ordered.length,
        Math.max(1, Math.floor(((index + 1) * images.length) / (discoveries.length + 1)))
      )
      ordered.splice(slot, 0, image)
    })
    remaining = ordered
  }

  while (remaining.length > 0) {
    let picked = false

    for (let i = 0; i < remaining.length; i++) {
      const candidate = remaining[i]

      // ── Consecutive model limit (max 3) ──────────────────────────
      if (candidate.model_id) {
        const recentModels = result.slice(-3).map((r) => r.model_id)
        if (
          recentModels.length === 3 &&
          recentModels.every((m) => m === candidate.model_id)
        ) {
          continue // would be 4th consecutive from same model — skip
        }
      }

      // ── Consecutive category limit (max 4) ───────────────────────
      if (candidate.category_id) {
        const recentCats = result.slice(-4).map((r) => r.category_id)
        if (
          recentCats.length === 4 &&
          recentCats.every((c) => c === candidate.category_id)
        ) {
          continue // would be 5th consecutive from same category — skip
        }
      }

      result.push(candidate)
      remaining.splice(i, 1)
      picked = true
      break
    }

    // If no candidate passed all rules, force-pick the highest scored remaining
    if (!picked) {
      result.push(remaining.shift()!)
    }
  }

  return result
}
