import { ModelGrid } from '@/components/model-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Top Pornstars, Models & NSFW Babes - Nude Pics Directory',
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

import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export default async function ModelsPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and models with counts from Redis/DB
  const [
    { data: userResp },
    categories,
    models,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getModelsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Map to the shape expected by ModelGrid
  const enrichedModels = models.map((m) => ({
    id: m.id,
    name: m.name,
    slug: m.slug,
    description: m.description,
    thumbnail_url: m.thumbnail_url,
    image_count: m.image_count,
  }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://gooner-hub.vercel.app/models#webpage',
        url: 'https://gooner-hub.vercel.app/models',
        name: 'GoonerHub Models: All Adult Models and Creators',
        description: 'Discover all adult models and pornstars on GoonerHub with high-definition photo sets and profiles.',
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
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Models' }]} className="mb-4" />
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Top Pornstars & Nude Adult Models Directory
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Explore photo galleries and high-resolution nude sets of your favorite adult film stars and babes.
              </p>
            </div>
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
