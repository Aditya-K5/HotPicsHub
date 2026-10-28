import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import { ModelManagement } from '@/components/model-management'

export const dynamic = 'force-dynamic'

export default async function AdminModelsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) redirect('/')

  try {
    // Fetch models for initial render
    const { data: models } = await supabase
      .from('models')
      .select('id, name, slug, description, seo_title, seo_description, thumbnail_url, created_at, pornhub_rank, pornhub_views, pornhub_slug, rank_updated_at')
      .order('created_at', { ascending: false })

    const modelIds = (models || []).map(m => m.id)
    let countMap: Record<string, number> = {}

    if (modelIds.length > 0) {
      const { data: imageCounts } = await supabase
        .from('images')
        .select('model_id')
        .in('model_id', modelIds)

      for (const row of imageCounts || []) {
        if (row.model_id) {
          countMap[row.model_id] = (countMap[row.model_id] || 0) + 1
        }
      }
    }

    const enrichedModels = (models || []).map(m => ({
      ...m,
      image_count: countMap[m.id] || 0,
    }))

    return <ModelManagement initialModels={enrichedModels} />
  } catch (err) {
    console.warn('[AdminModelsPage] Server fetch failed (offline fallback):', err)
    return <ModelManagement initialModels={[]} />
  }
}
