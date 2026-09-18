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
 *   - Up to `explorationRate` of the feed can come from categories the user
 *     has NOT engaged with (controlled exploration, not unconditional)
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
  const remaining = [...images]
  const explorationBudget = Math.floor(images.length * explorationRate)
  let explorationUsed = 0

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

      // ── Exploration budget ───────────────────────────────────────
      if (
        candidate.category_id &&
        !exploredCategoryIds.has(candidate.category_id)
      ) {
        if (explorationUsed >= explorationBudget) continue
        explorationUsed++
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
