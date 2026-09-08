import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const supabase = await createClient()
  const { searchParams } = new URL(request.url)

  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '20')
  const category = searchParams.get('category')
  const tags = searchParams.get('tags')?.split(',').filter(Boolean) || []
  const query = searchParams.get('q')?.trim()

  const from = (page - 1) * limit
  const to = from + limit - 1

  let dbQuery = supabase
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
      creator_id,
      is_published,
      created_at,
      updated_at,
      category:categories (id, name, slug),
      tags:image_tags (tag:tags (id, name, slug))
    `,
      { count: 'exact' }
    )
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .range(from, to)

  if (category) {
    dbQuery = dbQuery.eq('category.slug', category)
  }

  if (tags.length > 0) {
    dbQuery = dbQuery.contains('tags.tag.slug', tags)
  }

  if (query) {
    dbQuery = dbQuery.or(
      `title.ilike.%${query}%,description.ilike.%${query}%,category.name.ilike.%${query}%`
    )
  }

  const { data: images, error, count } = await dbQuery

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const formattedImages = images?.map((img: any) => {
    // Supabase returns the joined category either as an object or a single-element array
    const category = Array.isArray(img.category) ? img.category[0] : img.category
    return {
      id: img.id,
      title: img.title,
      description: img.description,
      image_url: img.image_url,
      cloudinary_public_id: img.cloudinary_public_id,
      width: img.width,
      height: img.height,
      category: category?.name || 'Uncategorized',
      category_slug: category?.slug,
      tags: img.tags?.map((t: any) => t.tag?.name).filter(Boolean) || [],
      tag_slugs: img.tags?.map((t: any) => t.tag?.slug).filter(Boolean) || [],
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      created_at: img.created_at,
    }
  })

  return NextResponse.json({
    images: formattedImages,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit),
    },
  })
}