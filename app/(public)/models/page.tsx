import { ModelGrid } from '@/components/model-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Top Pornstars, Models & NSFW Babes - Nude Pics Directory | GoonerHub',
  description: 'Browse full profiles and high-resolution nude photos of top pornstars, erotic models, and influencers in full HD on GoonerHub.',
  alternates: {
    canonical: 'https://gooner-hub.vercel.app/models',
  },
  openGraph: {
    title: 'Top Pornstars, Models & NSFW Babes - Nude Pics Directory | GoonerHub',
    description: 'Browse full profiles and high-resolution nude photos of top pornstars, erotic models, and influencers in full HD on GoonerHub.',
    type: 'website',
    url: 'https://gooner-hub.vercel.app/models',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Pornstars & Models Directory — GoonerHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Pornstars, Models & NSFW Babes - Nude Pics Directory | GoonerHub',
    description: 'Browse full profiles and high-resolution nude photos of top pornstars, erotic models, and influencers in full HD on GoonerHub.',
    images: ['/og-image.png'],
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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://gooner-hub.vercel.app/models#webpage',
        url: 'https://gooner-hub.vercel.app/models',
        name: 'Top PornStar, Celebrities, Models, Influencer Images | GoonerHub',
        description: 'Browse top pornstars, celebrities, models, and influencer images in full HD on GoonerHub.',
        breadcrumb: {
          '@id': 'https://gooner-hub.vercel.app/models#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://gooner-hub.vercel.app/models#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://gooner-hub.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Models',
            item: 'https://gooner-hub.vercel.app/models',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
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
    </>
  )
}
