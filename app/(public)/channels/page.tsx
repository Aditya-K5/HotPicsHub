import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getChannelsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ChannelsDirectoryView } from '@/components/channels-directory-view'
import { Tv } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Studio Channels & Adult Production Hubs - Hot & Sexy Photos',
  description:
    'Browse official studio channels, verified production houses, high-resolution galleries, and featured pornstars on HotPicsHub.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/channels',
  },
  openGraph: {
    title: 'Studio Channels & Adult Production Hubs | HotPicsHub',
    description:
      'Browse official studio channels, verified production houses, high-resolution galleries, and featured pornstars on HotPicsHub.',
    type: 'website',
    url: 'https://www.hotpicshub.online/channels',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Popular Studio Channels — HotPicsHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Studio Channels & Adult Production Hubs | HotPicsHub',
    description:
      'Browse official studio channels, verified production houses, high-resolution galleries, and featured pornstars on HotPicsHub.',
    images: ['/og-image.png'],
  },
}

export const revalidate = 3600

export default async function ChannelsDirectoryPage() {
  const supabase = await createClient()

  const [
    { data: userResp },
    categories,
    channels,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getChannelsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.hotpicshub.online/channels#webpage',
        url: 'https://www.hotpicshub.online/channels',
        name: 'HotPicsHub Studio Channels: Official Adult Studios & Galleries',
        description:
          'Discover top studio channels and production houses on HotPicsHub with high-definition photo sets and verified pornstars.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/channels#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/channels#breadcrumb',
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
            name: 'Channels',
            item: 'https://www.hotpicshub.online/channels',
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
        <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-4 md:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Channels' },
            ]}
            className="mb-4"
          />

          {/* Directory Hero Header */}
          <div className="mb-8 rounded-3xl border border-border/60 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-background p-6 md:p-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 text-xs font-semibold">
                <Tv className="size-3.5 text-pink-400" />
                Production Hubs
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              Studio Channels &amp; Production Houses
            </h1>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
              Explore verified studio channels, official adult network photos, and the famous pornstars who star in them. Click any studio to browse their high-resolution archives and filter by model.
            </p>
          </div>

          <ChannelsDirectoryView channels={channels} />
        </main>
      </ExploreApp>
    </>
  )
}
