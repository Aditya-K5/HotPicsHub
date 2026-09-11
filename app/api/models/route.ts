import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

/**
 * GET /api/models
 * Returns all models with image counts for the public models page.
 */
export async function GET() {
  try {
    const supabase = await createClient()

    const { data: models, error } = await supabase
      .from('models')
      .select('id, name, slug, thumbnail_url, description')
      .order('name')

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (!models || models.length === 0) {
      return NextResponse.json({ models: [] })
    }

    // Fetch published image counts per model in one query
    const modelIds = models.map(m => m.id)
    const { data: imageCounts } = await supabase
      .from('images')
      .select('model_id')
      .in('model_id', modelIds)
      .eq('is_published', true)

    const countMap: Record<string, number> = {}
    for (const row of imageCounts || []) {
      if (row.model_id) {
        countMap[row.model_id] = (countMap[row.model_id] || 0) + 1
      }
    }

    const result = models.map(m => ({
      ...m,
      image_count: countMap[m.id] || 0,
    }))

    return NextResponse.json({ models: result })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
