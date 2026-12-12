import type { SupabaseClient } from '@supabase/supabase-js'

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * Batch-resolves UUIDs or tag names to tag IDs and associates them with an image
 * in at most 3 database roundtrips instead of O(N) sequential queries.
 */
export async function resolveAndAttachImageTags({
  supabaseAdmin,
  imageId,
  rawTags,
}: {
  supabaseAdmin: SupabaseClient
  imageId: string
  rawTags: string[]
}): Promise<{ hadNewTag: boolean }> {
  if (rawTags.length === 0) {
    return { hadNewTag: false }
  }

  const resolvedIds = new Set<string>()
  const slugToName = new Map<string, string>()

  for (const raw of rawTags) {
    const trimmed = raw.trim()
    if (!trimmed) continue
    if (UUID_REGEX.test(trimmed)) {
      resolvedIds.add(trimmed)
      continue
    }
    const normalizedName = trimmed.toLowerCase().replace(/\s+/g, ' ')
    const slug = normalizedName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    if (slug && !slugToName.has(slug)) {
      slugToName.set(slug, normalizedName)
    }
  }

  let hadNewTag = false

  if (slugToName.size > 0) {
    const slugs = Array.from(slugToName.keys())
    const { data: existingTags } = await supabaseAdmin
      .from('tags')
      .select('id, slug')
      .in('slug', slugs)

    const existingSlugs = new Set<string>()
    for (const row of existingTags ?? []) {
      if (row.id) resolvedIds.add(row.id)
      if (row.slug) existingSlugs.add(row.slug)
    }

    const missingPayloads = slugs
      .filter((slug) => !existingSlugs.has(slug))
      .map((slug) => ({ name: slugToName.get(slug)!, slug }))

    if (missingPayloads.length > 0) {
      const { data: insertedTags, error: insertError } = await supabaseAdmin
        .from('tags')
        .insert(missingPayloads)
        .select('id')

      if (insertedTags && insertedTags.length > 0) {
        hadNewTag = true
        for (const tag of insertedTags) {
          if (tag.id) resolvedIds.add(tag.id)
        }
      } else if (insertError) {
        // Fallback: re-fetch any concurrently created slugs
        const { data: racedTags } = await supabaseAdmin
          .from('tags')
          .select('id')
          .in(
            'slug',
            missingPayloads.map((p) => p.slug)
          )
        for (const row of racedTags ?? []) {
          if (row.id) resolvedIds.add(row.id)
        }
      }
    }
  }

  if (resolvedIds.size > 0) {
    const records = Array.from(resolvedIds).map((tagId) => ({
      image_id: imageId,
      tag_id: tagId,
    }))
    try {
      await supabaseAdmin.from('image_tags').upsert(records, {
        onConflict: 'image_id,tag_id',
        ignoreDuplicates: true,
      })
    } catch (err) {
      console.warn('[tag-resolver] Tag association warning:', err)
    }
  }

  return { hadNewTag }
}
