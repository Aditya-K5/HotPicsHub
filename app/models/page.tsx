import { ModelGrid } from '@/components/model-grid'
import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Models — Gooner Hub',
  description: 'Browse all models in the Gooner Hub gallery.',
}

export const dynamic = 'force-dynamic'

export default async function ModelsPage() {
  const supabase = await createClient()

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
    <div className="min-h-screen bg-canvas text-foreground">
      <header className="border-b border-border/60 bg-background px-4 py-6 md:px-8">
        <div className="mx-auto max-w-[1500px]">
          <a href="/" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition">
            ← Back
          </a>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Models</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {enrichedModels.length} {enrichedModels.length === 1 ? 'model' : 'models'}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        <ModelGrid models={enrichedModels} />
      </main>
    </div>
  )
}
