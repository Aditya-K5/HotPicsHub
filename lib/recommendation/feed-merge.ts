// ---------------------------------------------------------------------------
// Personalized feed merge — organic gallery + ranked recommendations
//
// The ranking has to be able to *re-order* the feed, not merely add to it. The
// unscoped home feed renders the whole published catalog, so filtering
// recommendations down to ids that are not already rendered emptied the list on
// every load and left the feed untouched: the engine ran, but its ranking never
// reached the UI.
//
// One slot after every `cadence` organic images is therefore reserved for the
// ranked recommendations, strongest first. An image that is both a
// recommendation and an organic entry keeps exactly one occurrence — it renders
// at the reserved slot instead of its original position, so it is moved
// (deferred), never dropped and never duplicated. Recommendations that are not
// in the feed at all extend it with new content.
//
// Deliberately pure and framework-free so it can be unit-tested with plain
// Node (see `feed-merge-test.mjs`), exactly like `diversify.ts`.
// ---------------------------------------------------------------------------

/** Structural minimum — satisfied by any gallery image that carries an id. */
export interface FeedMergeImage {
  id: string
}

/** Organic images between two reserved recommendation slots. */
export const RECOMMENDATION_CADENCE = 4

/**
 * Merge ranked recommendations into an organic feed.
 *
 * Guarantees:
 *   - No id is rendered twice.
 *   - No organic image is dropped: a claimed image moves to its reserved slot.
 *   - Output is never shorter than the organic input.
 *   - Deterministic: input order decides, nothing is shuffled or sampled.
 *
 * @param organic - Organic feed in its natural order
 * @param recommendations - Ranked recommendations, strongest first
 * @param cadence - Organic images between two reserved slots (default 4)
 * @returns The feed to render
 */
export function mergePersonalizedFeed<T extends FeedMergeImage>(
  organic: T[],
  recommendations: T[],
  cadence: number = RECOMMENDATION_CADENCE
): T[] {
  if (organic.length === 0 || recommendations.length === 0) return organic
  if (cadence < 1) throw new Error('mergePersonalizedFeed: cadence must be >= 1')

  // Defensive dedupe: one slot per image, first (highest) rank wins.
  const ranked: T[] = []
  const rankedIds = new Set<string>()
  for (const rec of recommendations) {
    if (rankedIds.has(rec.id)) continue
    rankedIds.add(rec.id)
    ranked.push(rec)
  }

  // One reserved slot per full group of organic images.
  const slots = Math.floor(organic.length / cadence)
  const promoted = ranked.slice(0, slots)
  const promotedIds = new Set(promoted.map((rec) => rec.id))

  // Organic images claimed by a promotion render at the reserved slot, so their
  // original entry is removed from the in-place stream.
  const kept = organic.filter((image) => !promotedIds.has(image.id))

  const merged: T[] = []
  let recIdx = 0
  for (let i = 0; i < kept.length; i++) {
    merged.push(kept[i])
    if ((i + 1) % cadence === 0 && recIdx < promoted.length) {
      merged.push(promoted[recIdx++])
    }
  }
  // Feed shorter than the reserved capacity → place whatever is left.
  while (recIdx < promoted.length) merged.push(promoted[recIdx++])

  // Recommendations past the reserved capacity keep the tail personal (a feed
  // shorter than one slot reaches this branch), skipping already-rendered ids.
  const renderedIds = new Set(merged.map((image) => image.id))
  for (let i = promoted.length; i < ranked.length; i++) {
    const rec = ranked[i]
    if (renderedIds.has(rec.id)) continue
    renderedIds.add(rec.id)
    merged.push(rec)
  }

  return merged
}
