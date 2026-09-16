import { ModelGrid } from '@/components/model-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Models — Gooner Hub',
  description: 'Browse all models in the Gooner Hub gallery.',
}

export const dynamic = 'force-dynamic'

export default async function ModelsPage() {
  const supabase = await createClient()
  const { data: userResp } = await supabase.auth.getUser()
  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  
  // Fetch all categories for sidebar
  const { data: categories } = await supabase
    .from('categories')
    .select('id, name, slug')
    .order('name')

  // Fetch all models
  const { data: models } = await supabase
    .from('models')
    .select('id, name, slug, thumbnail_url, description')
    .order('name')

  const modelIds = (models || []).map(m => m.id)

  // Fetch image counts in one query
  let countMap: Record<string, number> = {}
  if (modelIds.length > 0) {
    const { data: imageCounts } = await supabase
      .from('images')
      .select('model_id')
      .in('model_id', modelIds)
      .eq('is_published', true)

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

  return (
    <ExploreApp 
      initialCategories={categories || []} 
      isLoggedIn={!!user} 
      isAdmin={isAdmin}
    >
      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Models</h1>
          <p className="text-sm text-muted-foreground">
            {enrichedModels.length} {enrichedModels.length === 1 ? 'model' : 'models'}
          </p>
        </div>
        <ModelGrid models={enrichedModels} />
      </main>
    </ExploreApp>
  )
}
