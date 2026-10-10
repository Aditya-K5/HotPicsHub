import { CelebrityGrid } from '@/components/celebrity-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCelebritiesWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export const metadata: Metadata = {
  title: {
    absolute: 'Celebrity Sexy Nude Pics – Bollywood & Hollywood Actress | HotPicsHub',
  },
  description: 'Hot & sexy celebrity photos on HotPicsHub. Browse high-resolution nude galleries, exclusive pics & verified profiles of famous Stars and Bollywood and Hollywood Actress updated daily.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/celebrity',
  },
  other: {
    'RATING': 'RTA-5042-1996-1400-1577-RTA',
  },
  openGraph: {
    title: 'Celebrity Sexy Nude Pics – Bollywood & Hollywood Actress | HotPicsHub',
    description: 'Hot & sexy celebrity photos on HotPicsHub. Browse high-resolution nude galleries, exclusive pics & verified profiles of famous Stars and Bollywood and Hollywood Actress updated daily.',
    type: 'website',
    url: 'https://www.hotpicshub.online/celebrity',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Popular Celebrity — HotPicsHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'Celebrity Sexy Nude Pics – Bollywood & Hollywood Actress | HotPicsHub',
    description: 'Hot & sexy celebrity photos on HotPicsHub. Browse high-resolution nude galleries, exclusive pics & verified profiles of famous Stars and Bollywood and Hollywood Actress updated daily.',
    images: ['/og-image.png'],
  },
}

export const dynamic = 'force-dynamic'

export default async function CelebrityDirectoryPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and celebrities with counts
  const [
    { data: userResp },
    categories,
    celebrities,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCelebritiesWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  const enrichedCelebrities = celebrities.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    thumbnail_url: c.thumbnail_url,
    image_count: c.image_count,
  }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.hotpicshub.online/celebrity#webpage',
        url: 'https://www.hotpicshub.online/celebrity',
        name: 'HotPicsHub Celebrities: All Famous Celebrity Nude Galleries & Profiles',
        description: 'Discover famous celebrities on HotPicsHub with high-definition photo sets, leaked pics, and profiles.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/celebrity#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/celebrity#breadcrumb',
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
            name: 'Celebrities',
            item: 'https://www.hotpicshub.online/celebrity',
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
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Celebrities' }]} className="mb-3 sm:mb-4" />
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 border-b border-border/40 pb-4 sm:pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  Popular Celebrity
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedCelebrities.length}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Browse verified profiles, high-resolution Sexy galleries, Hot and exclusive photo collections of famous celebrities.
              </p>
            </div>
          </div>
          <CelebrityGrid celebrities={enrichedCelebrities} />
        </main>
      </ExploreApp>
    </>
  )
}
