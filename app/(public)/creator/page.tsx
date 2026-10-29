import { CreatorGrid } from '@/components/creator-grid'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCreatorsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export const metadata: Metadata = {
  title: 'Content Creators - Hot & sexy Photos',
  description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of popular content creators in full HD on HotPicsHub.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/creator',
  },
  openGraph: {
    title: 'Content Creators - Hot & sexy Photos | HotPicsHub',
    description: 'Browse full profiles, high-resolution nude photos, leaked sex pics, and verified galleries of popular content creators in full HD on HotPicsHub.',
    type: 'website',
    url: 'https://www.hotpicshub.online/creator',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Popular Creators — HotPicsHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Content Creators - Hot & sexy Photos | HotPicsHub',
    description: 'Browse full profiles, high-resolution sexy photos, leaked sex pics, and verified galleries of popular content creators in full HD on HotPicsHub.',
    images: ['/og-image.png'],
  },
}

export const revalidate = 3600

export default async function CreatorDirectoryPage() {
  const supabase = await createClient()

  // Parallel fetch: user auth, categories for sidebar, and creators with counts
  const [
    { data: userResp },
    categories,
    creators,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCreatorsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  const enrichedCreators = creators.map((c) => ({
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
        '@id': 'https://www.hotpicshub.online/creator#webpage',
        url: 'https://www.hotpicshub.online/creator',
        name: 'HotPicsHub Creators: All Famous Content Creator Nude Galleries & Profiles',
        description: 'Discover popular content creators on HotPicsHub with high-definition photo sets, leaked pics, and profiles.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/creator#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/creator#breadcrumb',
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
            name: 'Creators',
            item: 'https://www.hotpicshub.online/creator',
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
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Creators' }]} className="mb-2 sm:mb-2.5" />
          <div className="mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-3 border-b border-border/40 pb-2.5 sm:pb-3">
            <div>
              <div className="flex items-center gap-2 sm:gap-2.5">
                <h1 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                  Popular Creators
                </h1>
                <span className="inline-flex items-center rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-muted-foreground">
                  {enrichedCreators.length}
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground max-w-2xl leading-normal">
                Browse verified profiles, high-resolution nude galleries, and exclusive photo collections of famous content creators.
              </p>
            </div>
          </div>
          <CreatorGrid creators={enrichedCreators} />
        </main>
      </ExploreApp>
    </>
  )
}
