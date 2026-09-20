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
        <main className="mx-auto max-w-[1500px] px-3.5 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Models' }]} className="mb-3 sm:mb-4" />
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-border/40 pb-4 sm:pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Top Pornstars & Models
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedModels.length}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Browse official profiles, high-resolution photo sets, and trending galleries of top adult models and pornstars.
              </p>
            </div>
          </div>
          <ModelGrid models={enrichedModels} />
        </main>
      </ExploreApp>
    </>
  )
}
