import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

/**
 * GET /api/models/[slug]?page=1&limit=24
 * Returns model info and paginated images for the individual model page.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '24', 10) || 24))
    const from = (page - 1) * limit
    const to = from + limit - 1

    // Fetch the model
    const { data: model, error: modelError } = await supabase
      .from('models')
      .select('id, name, slug, thumbnail_url, description, created_at')
      .eq('slug', slug)
      .single()

    if (modelError || !model) {
      return NextResponse.json({ error: 'Model not found' }, { status: 404 })
    }

    // Fetch paginated images for this model
    const { data: images, error: imagesError, count } = await supabase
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
        favorites_count,
        category:categories(id, name, slug)
        `,
        { count: 'exact' }
      )
      .eq('model_id', model.id)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .range(from, to)

    if (imagesError) {
      return NextResponse.json({ error: imagesError.message }, { status: 500 })
    }

    const formattedImages = (images || []).map((img: any) => {
      const category = Array.isArray(img.category) ? img.category[0] : img.category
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
        ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
        favorites_count: img.favorites_count ?? 0,
      }
    })

    return NextResponse.json({
      model,
      images: formattedImages,
      pagination: {
        page,
        limit,
        total: count ?? 0,
        totalPages: Math.ceil((count ?? 0) / limit),
      },
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
