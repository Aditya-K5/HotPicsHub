import { createClient, createAdminClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type { FormattedRecommendation } from '@/lib/recommendation/types'

/**
 * GET /api/images/related?imageId=<uuid>&limit=<n>
 *
 * Returns images similar to the specified image, using server-side
 * similarity scoring (model, category, tags, aspect ratio, popularity).
 *
 * For authenticated users, results are personalized with user affinity.
 * Falls back to a simple same-category query if the RPC is unavailable.
 */
export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const imageId = url.searchParams.get('imageId')
    const limit = Math.min(
      Math.max(1, parseInt(url.searchParams.get('limit') ?? '48', 10) || 48),
      100
    )

    if (!imageId) {
      return NextResponse.json(
        { error: 'imageId is required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const adminClient = await createAdminClient()

    // Call the get_related_images RPC (works for both anon and authenticated)
    const { data: related, error } = await adminClient.rpc(
      'get_related_images',
      {
        p_image_id: imageId,
        p_user_id: user?.id ?? null,
        p_limit: limit,
      }
    )

    if (error) {
      console.error('[/api/images/related] RPC error:', error)
      // Fall back to simple category-based query
      return categoryFallback(adminClient, imageId, limit)
    }

    if (!related || related.length === 0) {
      return categoryFallback(adminClient, imageId, limit)
    }

    const images: FormattedRecommendation[] = related.map((img: any) => ({
      id: img.image_id,
      title: img.title ?? '',
      category: img.category_name ?? 'Uncategorized',
      category_slug: img.category_slug ?? undefined,
      model_name: img.model_name ?? undefined,
      model_slug: img.model_slug ?? undefined,
      src: img.image_url,
      ratio:
        (img.width ?? 1) >= (img.height ?? 1)
          ? 'aspect-[4/3]'
          : 'aspect-[3/4]',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
    }))

    // Log impressions for quality metrics (spec §8, best-effort,
    // authenticated users only — the table requires a user_id)
    if (user) {
      const { error: impError } = await adminClient
        .from('recommendation_impressions')
        .insert(
          related.map((img: any, i: number) => ({
            user_id: user.id,
            image_id: img.image_id,
            surface: 'more_like_this',
            position: i,
          }))
        )
      if (impError) {
        console.warn(
          '[/api/images/related] impression logging failed:',
          impError
        )
      }
    }

    return NextResponse.json({ images })
  } catch (err: any) {
    console.error('[/api/images/related] unexpected error:', err)
    return NextResponse.json({ images: [] })
  }
}

/**
 * Fallback: if the RPC is not available, fetch images from the same category.
 */
async function categoryFallback(
  adminClient: any,
  imageId: string,
  limit: number
) {
  try {
    // Get the anchor image's category
    const { data: anchor } = await adminClient
      .from('images')
      .select('category_id')
      .eq('id', imageId)
      .single()

    if (!anchor?.category_id) {
      return NextResponse.json({ images: [] })
    }

    const { data: sameCategory } = await adminClient
      .from('images')
      .select(
        'id, title, image_url, width, height, favorites_count, category:categories(name, slug), model:models(name, slug)'
      )
      .eq('is_published', true)
      .eq('category_id', anchor.category_id)
      .neq('id', imageId)
      .order('favorites_count', { ascending: false })
      .limit(limit)

    const images: FormattedRecommendation[] = (sameCategory ?? []).map(
      (img: any) => {
        const cat = Array.isArray(img.category)
          ? img.category[0]
          : img.category
        const mdl = Array.isArray(img.model) ? img.model[0] : img.model
        return {
          id: img.id,
          title: img.title ?? '',
          category: cat?.name ?? 'Uncategorized',
          category_slug: cat?.slug ?? undefined,
          model_name: mdl?.name ?? undefined,
          model_slug: mdl?.slug ?? undefined,
          src: img.image_url,
          ratio:
            (img.width ?? 1) >= (img.height ?? 1)
              ? 'aspect-[4/3]'
              : 'aspect-[3/4]',
          width: img.width ?? undefined,
          height: img.height ?? undefined,
          favorites_count: img.favorites_count ?? 0,
        }
      }
    )

    return NextResponse.json({ images })
  } catch {
    return NextResponse.json({ images: [] })
  }
}
