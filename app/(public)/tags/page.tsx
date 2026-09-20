import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getTagsWithCounts, getCategoryList } from '@/lib/data/public-gallery'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { Tag as TagIcon, Hash, Flame } from 'lucide-react'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Top Porn Tags & NSFW Image Themes',
  description:
    'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
  alternates: {
    canonical: 'https://gooner-hub.vercel.app/tags',
  },
  openGraph: {
    title: 'Top Porn Tags & NSFW Image Themes | GoonerHub',
    description:
      'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
    type: 'website',
    url: 'https://gooner-hub.vercel.app/tags',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Porn Tags & NSFW Themes — GoonerHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Porn Tags & NSFW Image Themes | GoonerHub',
    description:
      'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
    images: ['/og-image.png'],
  },
}

export default async function TagsPage() {
  const supabase = await createClient()

  const [{ data: userResp }, categories, tags] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getTagsWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Popular tags with at least 1 image, sorted by count descending
  const popularTags = [...tags].sort((a, b) => b.image_count - a.image_count).filter((t) => t.image_count > 0)

  // Alphabetical grouping for directory browsing
  const alphabeticalTags = [...tags].sort((a, b) => a.name.localeCompare(b.name))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://gooner-hub.vercel.app/tags#webpage',
        url: 'https://gooner-hub.vercel.app/tags',
        name: 'Top Porn Tags & NSFW Image Themes | GoonerHub',
        description:
          'Browse all adult image tags, themes, and niches on GoonerHub. Explore thousands of high-resolution sex photos and galleries sorted by tag.',
        breadcrumb: {
          '@id': 'https://gooner-hub.vercel.app/tags#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://gooner-hub.vercel.app/tags#breadcrumb',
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
            name: 'Tags',
            item: 'https://gooner-hub.vercel.app/tags',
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
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Tags' }]} className="mb-4" />

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-6">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Top Porn Tags & NSFW Themes
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse our complete index of {tags.length} adult niches, body types, clothing styles, and photo themes.
              </p>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              {tags.length} {tags.length === 1 ? 'tag' : 'tags'}
            </p>
          </div>

          {/* Popular Tags Section */}
          {popularTags.length > 0 && (
            <section className="mb-10">
              <div className="mb-4 flex items-center gap-2">
                <Flame className="size-5 text-orange-500" />
                <h2 className="text-xl font-bold tracking-tight">Most Popular Tags</h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {popularTags.slice(0, 30).map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/tags/${tag.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:border-foreground/30 hover:bg-muted hover:text-foreground"
                  >
                    <Hash className="size-3 text-muted-foreground transition group-hover:text-foreground" />
                    <span>{tag.name}</span>
                    <span className="rounded-full bg-background/80 px-2 py-0.5 text-[10px] text-muted-foreground">
                      {tag.image_count}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* All Tags Index */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <TagIcon className="size-5 text-muted-foreground" />
              <h2 className="text-xl font-bold tracking-tight">All Tags Directory (A-Z)</h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {alphabeticalTags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/tags/${tag.slug}`}
                  className="flex items-center justify-between rounded-xl border border-border/50 bg-background/60 p-2.5 text-xs transition hover:border-foreground/30 hover:bg-muted/50"
                >
                  <span className="truncate font-medium text-foreground">{tag.name}</span>
                  <span className="ml-1 text-[11px] text-muted-foreground tabular-nums">
                    {tag.image_count}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </ExploreApp>
    </>
  )
}
