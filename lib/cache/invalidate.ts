import 'server-only'

import { bumpSearchVersion, invalidateTags } from './index'
import {
  categoryChangeTags,
  celebrityChangeTags,
  creatorChangeTags,
  imageChangeTags,
  modelChangeTags,
  shouldBumpSearchVersion,
  taxonomyChangeTags,
  type ImageChangeContext,
} from './keys'

// ---------------------------------------------------------------------------
// Domain invalidation (phase 14).
//
// Every admin mutation funnels through one of these helpers so the invalidation
// contract lives in a single, reviewable place. They never throw: a failed
// invalidation must not fail the admin's upload/edit/delete — the affected
// entries simply expire on their own short TTL instead.
// ---------------------------------------------------------------------------

async function applyInvalidation(tags: string[], bumpSearch: boolean): Promise<void> {
  try {
    if (tags.length > 0) await invalidateTags(tags)
    if (bumpSearch) await bumpSearchVersion()
  } catch {
    // `invalidateTags` / `bumpSearchVersion` already log and swallow errors.
  }
}

/** Image created, edited, published/unpublished or deleted. */
export async function invalidateAfterImageChange(
  context: ImageChangeContext
): Promise<void> {
  await applyInvalidation(imageChangeTags(context), shouldBumpSearchVersion(context))
}

/** Model created, renamed or deleted. */
export async function invalidateAfterModelChange(
  slugs: Array<string | null | undefined>,
  options: { relatedChanged?: boolean; searchChanged?: boolean } = {}
): Promise<void> {
  await applyInvalidation(
    modelChangeTags(slugs, { relatedChanged: options.relatedChanged }),
    options.searchChanged === true
  )
}

/** Celebrity created, renamed or deleted. */
export async function invalidateAfterCelebrityChange(
  slugs: Array<string | null | undefined>,
  options: { relatedChanged?: boolean; searchChanged?: boolean } = {}
): Promise<void> {
  await applyInvalidation(
    celebrityChangeTags(slugs, { relatedChanged: options.relatedChanged }),
    options.searchChanged === true
  )
}

/** Creator created, renamed or deleted. */
export async function invalidateAfterCreatorChange(
  slugs: Array<string | null | undefined>,
  options: { relatedChanged?: boolean; searchChanged?: boolean } = {}
): Promise<void> {
  await applyInvalidation(
    creatorChangeTags(slugs, { relatedChanged: options.relatedChanged }),
    options.searchChanged === true
  )
}

/** Category created, renamed or deleted. */
export async function invalidateAfterCategoryChange(
  slugs: Array<string | null | undefined>,
  options: { searchChanged?: boolean } = {}
): Promise<void> {
  await applyInvalidation(categoryChangeTags(slugs), options.searchChanged === true)
}

/** Category thumbnail replaced (list payloads embed the thumbnail URL). */
export async function invalidateAfterCategoryThumbnailChange(): Promise<void> {
  await applyInvalidation(categoryChangeTags([]), false)
}

/** Tag created or deleted (tags only feed search/suggestions). */
export async function invalidateAfterTagChange(): Promise<void> {
  await applyInvalidation(taxonomyChangeTags(), true)
}