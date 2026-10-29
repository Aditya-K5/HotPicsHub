import { ModelGrid } from '@/components/model-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export const metadata: Metadata = {
  title: {
    absolute: 'Hot Pornstars Photos & Videos – Nude Pics of Top Adult Stars | HotPicsHub',
  },
  description: 'Free pornstar nude pics & sexy photo galleries | HotPicsHub. Explore high-res sets of top adult stars, official profiles & trending galleries.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/pornstar',
  },
  openGraph: {
    title: 'Hot Pornstars Photos & Videos – Nude Pics of Top Adult Stars | HotPicsHub',
    description: 'Free pornstar nude pics & sexy photo galleries | HotPicsHub. Explore high-res sets of top adult stars, official profiles & trending galleries.',
    type: 'website',
    url: 'https://www.hotpicshub.online/pornstar',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Pornstars Directory — HotPicsHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'Hot Pornstars Photos & Videos – Nude Pics of Top Adult Stars | HotPicsHub',
    description: 'Free pornstar nude pics & sexy photo galleries | HotPicsHub. Explore high-res sets of top adult stars, official profiles & trending galleries.',
    images: ['/og-image.png'],
  },
}

export const revalidate = 3600

export default async function PornstarDirectoryPage() {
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
    pornhub_rank: m.pornhub_rank,
    pornhub_views: m.pornhub_views,
    pornhub_slug: m.pornhub_slug,
  }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.hotpicshub.online/pornstar#webpage',
        url: 'https://www.hotpicshub.online/pornstar',
        name: 'HotPicsHub Pornstars: All Adult Performers and Creators',
        description: 'Discover all adult pornstars on HotPicsHub with high-definition photo sets and profiles.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/pornstar#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/pornstar#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Pornstars',
            item: 'https://www.hotpicshub.online/pornstar',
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
        <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Pornstars' }]} className="mb-2 sm:mb-2.5" />
          <div className="mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-3 border-b border-border/40 pb-2.5 sm:pb-3">
            <div>
              <div className="flex items-center gap-2 sm:gap-2.5">
                <h1 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Top Pornstars
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedModels.length}
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-normal">
                Browse official profiles, high-resolution photo sets, and trending galleries of top pornstars.
              </p>
            </div>
          </div>
          <ModelGrid models={enrichedModels} isAdmin={isAdmin} />

          {/* SEO Content Section / Page Footer */}
          <section className="mt-6 sm:mt-8 rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 md:p-5 text-foreground" aria-label="About Pornstars on HotPicsHub">
            <h2 className="text-xs sm:text-sm font-semibold tracking-tight text-foreground mb-1">
              Explore Free Pornstar Pictures &amp; Sexy Adult Galleries
            </h2>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Everyone loves a sizzling hot pornstar. That&apos;s why HotPicsHub brings you thousands of the hottest girls in the adult industry in one place. Browse high-quality photos of the most beautiful women who love getting naked on camera and putting on an unforgettable show. From glamorous solo shots to hardcore scenes, our massive free image gallery captures every curve, every expression, and every wild moment in stunning detail. These luscious vixens are pure fire &mdash; explore the ultimate collection of free pornstar pictures and get lost in endless visual pleasure.
            </p>
          </section>
        </main>
      </ExploreApp>
    </>
  )
}
