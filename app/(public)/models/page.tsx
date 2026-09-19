import { ModelGrid } from '@/components/model-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Top PornStar, Celebrities, Models, Influencer Images | GoonerHub',
  description: 'Browse all models in the Gooner Hub gallery.',
  alternates: {
    canonical: '/models',
  },
}

export const dynamic = 'force-dynamic'

export default async function ModelsPage() {
  const supabase = await createClient()
  const [{ data: userResp }, categories, enrichedModels] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getModelsWithCounts(),
  ])
  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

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
