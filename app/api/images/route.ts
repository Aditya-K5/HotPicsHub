import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

/**
 * Public images API.
 *
 * GET /api/images?q=<query>&page=<n>&limit=<n>&category=<slug>
 *
 * Tags are internal search metadata managed from the admin dashboard. They are
 * intentionally excluded from this API's response — the `q` search matches
 * against hidden tags server-side (via the image_tags join), but the tag data
 * itself never leaves the database.
 *
 * Search ranking priority:
 *   1. Exact full-phrase title match           (+200)
 *   2. Title starts with full phrase           (+100)
 *   3. Title contains full phrase              (+60)
 *   4. Exact single-term title match           (+80 per term)
 *   5. Title contains single term              (+50 per term)
 *   6. Exact tag == full phrase                (+70)
 *   7. Exact tag == single term                (+55 per term)
 *   8. Tag contains single term                (+35 per term)
 *   9. Description contains full phrase        (+40)
 *  10. Description contains single term        (+15 per term)
 *  11. All terms matched anywhere              (+25 bonus)
 */
export async function GET(request: Request) {
  const supabase = await createClient()
  const { searchParams } = new URL(request.url)

  // Guard against NaN / out-of-range values from malformed query params
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20))
  const categoryParam = searchParams.get('category')
  const rawQuery = searchParams.get('q')?.trim() ?? ''

  const from = (page - 1) * limit
  const to = from + limit - 1

  // Normalise: collapse whitespace, strip PostgREST/LIKE special chars
  const sanitizedQuery = rawQuery.replace(/[(),%_\\]/g, ' ').replace(/\s+/g, ' ').trim()

  // ---------------------------------------------------------------------------
  // Base query builder — fetches the fields needed for display + scoring.
  // The tags join is fetched for scoring only; formatImage() strips it.
  // ---------------------------------------------------------------------------
  const buildBaseQuery = () => {
    let q = supabase
      .from('images')
      .select(
        `
        id,
        title,
        description,
        image_url,
        cloudinary_public_id,
        width,
        height,
        category_id,
        model_id,
        creator_id,
        is_published,
        created_at,
        updated_at,
        favorites_count,
        category:categories (id, name, slug),
        model:models (id, name, slug),
        image_tags (tag:tags (id, name))
      `,
        { count: 'exact' }
      )
      .eq('is_published', true)
      .order('created_at', { ascending: false })

    if (categoryParam) {
      // Filter by category slug via the joined category table
      q = q.eq('category.slug', categoryParam)
    }

    return q
  }

  // ---------------------------------------------------------------------------
  // SEARCH PATH
  // ---------------------------------------------------------------------------
  if (sanitizedQuery) {
    // Split into individual terms; dedup; cap at 8 to bound URL length
    const terms = Array.from(
      new Set(sanitizedQuery.toLowerCase().split(/\s+/).filter(Boolean))
    ).slice(0, 8)

    const phrase = sanitizedQuery.toLowerCase() // full normalised phrase

    // ------------------------------------------------------------------
    // 1. Text matches (title + description ILIKE per term)
    // ------------------------------------------------------------------
    const textFilter = terms
      .flatMap((t) => [`title.ilike.%${t}%`, `description.ilike.%${t}%`])
      .join(',')

    // ------------------------------------------------------------------
    // 2. Tag-matched image IDs
    // ------------------------------------------------------------------
    const tagFilterStr = terms.map((t) => `name.ilike.%${t}%`).join(',')

    // 3. Model-matched image IDs — find models whose name matches the query,
    //    then fetch images belonging to those models.
    const modelFilterStr = terms.map((t) => `name.ilike.%${t}%`).join(',')

    const [textRes, tagRes, modelRes] = await Promise.all([
      buildBaseQuery().or(textFilter).range(0, 499),
      supabase
        .from('tags')
        .select('id, name')
        .or(tagFilterStr)
        .limit(100),
      supabase
        .from('models')
        .select('id, name, slug')
        .or(modelFilterStr)
        .limit(20),
    ])

    if (textRes.error) {
      console.error('[/api/images] text search error:', textRes.error)
      return NextResponse.json({ error: textRes.error.message }, { status: 500 })
    }
    if (tagRes.error) {
      console.error('[/api/images] tag lookup error:', tagRes.error)
      return NextResponse.json({ error: tagRes.error.message }, { status: 500 })
    }
    if (modelRes.error) {
      console.error('[/api/images] model lookup error:', modelRes.error)
      // Non-fatal — continue without model results
    }

    const matchingTagIds = (tagRes.data ?? []).map((r: any) => r.id as string)
    const matchingModels = (!modelRes.error && modelRes.data) ? modelRes.data : []
    const matchingModelIds = matchingModels.map((m: any) => m.id as string)

    // Fetch images that have at least one matching tag via image_tags junction
    let tagMatchedImages: any[] = []
    if (matchingTagIds.length > 0) {
      // Get image IDs from the junction table
      const { data: junctionRows, error: junctionErr } = await supabase
        .from('image_tags')
        .select('image_id')
        .in('tag_id', matchingTagIds)
        .limit(400)

      if (!junctionErr && junctionRows && junctionRows.length > 0) {
        const tagImageIds = [...new Set(junctionRows.map((r: any) => r.image_id as string))]

        const { data: tagImgs, error: tagImgErr } = await buildBaseQuery()
          .in('id', tagImageIds)
          .limit(400)

        if (!tagImgErr && tagImgs) {
          tagMatchedImages = tagImgs
        }
      }
    }

    // Fetch images belonging to model name matches
    let modelMatchedImages: any[] = []
    if (matchingModelIds.length > 0) {
      const { data: modelImgs, error: modelImgErr } = await buildBaseQuery()
        .in('model_id', matchingModelIds)
        .limit(400)
      if (!modelImgErr && modelImgs) {
        modelMatchedImages = modelImgs
      }
    }

    // Merge text + tag + model matched images, deduplicating by id
    const byId = new Map<string, any>()
    for (const img of [...(textRes.data ?? []), ...tagMatchedImages, ...modelMatchedImages]) {
      if (!byId.has(img.id)) byId.set(img.id, img)
    }

    // ------------------------------------------------------------------
    // Per-image relevance scoring
    // ------------------------------------------------------------------
    const scored = Array.from(byId.values()).map((img: any) => {
      const title = (img.title ?? '').toLowerCase()
      const description = (img.description ?? '').toLowerCase()
      const categoryRow = Array.isArray(img.category) ? img.category[0] : img.category
      const categoryName = (categoryRow?.name ?? '').toLowerCase()
      const modelRow = Array.isArray(img.model) ? img.model[0] : img.model
      const modelName = (modelRow?.name ?? '').toLowerCase()

      // Collect tag names from the nested join result
      const tagNames: string[] = (img.image_tags ?? [])
        .map((row: any) => {
          const tag = row?.tag
          return (Array.isArray(tag) ? tag[0]?.name : tag?.name) ?? ''
        })
        .map((n: string) => n.toLowerCase())
        .filter(Boolean)

      let score = 0

      // ---- Phrase-level bonuses (the full query as a single string) --------
      if (title === phrase) score += 200
      else if (title.startsWith(phrase)) score += 100
      else if (title.includes(phrase)) score += 60

      if (tagNames.some((t) => t === phrase)) score += 70
      if (description.includes(phrase)) score += 40
      if (modelName === phrase) score += 60
      else if (modelName.includes(phrase)) score += 35

      // ---- Per-term scoring ------------------------------------------------
      let matchedTerms = 0
      for (const term of terms) {
        let termMatched = false

        if (title === term) { score += 80; termMatched = true }
        else if (title.includes(term)) { score += 50; termMatched = true }

        if (tagNames.some((t) => t === term)) { score += 55; termMatched = true }
        else if (tagNames.some((t) => t.includes(term))) { score += 35; termMatched = true }

        if (description.includes(term)) { score += 15; termMatched = true }
        if (categoryName.includes(term)) { score += 5; termMatched = true }
        if (modelName === term) { score += 40; termMatched = true }
        else if (modelName.includes(term)) { score += 20; termMatched = true }

        if (termMatched) matchedTerms++
      }

      // Bonus for matching every query term (full-coverage match)
      if (matchedTerms === terms.length) score += 25

      return { img, score }
    })

    // Sort by relevance desc, then recency desc as tiebreaker
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return new Date(b.img.created_at).getTime() - new Date(a.img.created_at).getTime()
    })

    // Apply category filter after merge (for tag-matched images the join
    // filter may not have propagated correctly)
    const filtered = categoryParam
      ? scored.filter(({ img }) => {
          const cat = Array.isArray(img.category) ? img.category[0] : img.category
          return cat?.slug === categoryParam
        })
      : scored

    const total = filtered.length
    const paged = filtered.slice(from, from + limit)

    return NextResponse.json({
      images: paged.map(({ img }) => formatImage(img)),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  }

  // ---------------------------------------------------------------------------
  // NO SEARCH — paginated browse
  // ---------------------------------------------------------------------------
  const { data: images, error, count } = await buildBaseQuery().range(from, to)

  if (error) {
    console.error('[/api/images] browse error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    images: (images ?? []).map((img: any) => formatImage(img)),
    pagination: {
      page,
      limit,
      total: count ?? 0,
      totalPages: Math.ceil((count ?? 0) / limit),
    },
  })
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Format a raw Supabase row for the public API.
 * The image_tags join (used internally for search scoring) is deliberately
 * omitted so hidden search tags are never exposed to clients.
 */
function formatImage(img: any) {
  // Supabase returns the joined category either as an object or a single-element array
  const category = Array.isArray(img.category) ? img.category[0] : img.category
  const model = Array.isArray(img.model) ? img.model[0] : img.model
  return {
    id: img.id,
    title: img.title,
    description: img.description,
    image_url: img.image_url,
    cloudinary_public_id: img.cloudinary_public_id,
    width: img.width,
    height: img.height,
    category: category?.name ?? 'Uncategorized',
    category_slug: category?.slug,
    model_id: img.model_id ?? null,
    model_name: model?.name ?? null,
    model_slug: model?.slug ?? null,
    ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    favorites_count: img.favorites_count ?? 0,
    created_at: img.created_at,
    // NOTE: image_tags / tags intentionally excluded
  }
}