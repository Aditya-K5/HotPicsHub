import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Flame } from 'lucide-react'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { CldImage } from '@/components/ui/cld-image'
import { getCategoriesWithCounts } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Top Porn Categories & Nude Image Galleries',
  description: 'Explore all adult image categories on HotPicsHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/categories',
  },
  openGraph: {
    title: 'Top Porn Categories & Nude Image Galleries | HotPicsHub',
    description: 'Explore all adult image categories on HotPicsHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
    type: 'website',
    url: 'https://www.hotpicshub.online/categories',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Top Porn Categories — HotPicsHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Porn Categories & Nude Image Galleries | HotPicsHub',
    description: 'Explore all adult image categories on HotPicsHub. Browse high-resolution sex photos and galleries sorted by niche, body type, and model.',
    images: ['/og-image.png'],
  },
}

export const revalidate = 3600

import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export default async function CategoriesPage() {
  const supabase = await createClient()
  
  const [
    { data: userResp },
    allCategories,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoriesWithCounts(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const topCategories = allCategories.filter(c => c.is_top_category)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.hotpicshub.online/categories#webpage',
        url: 'https://www.hotpicshub.online/categories',
        name: 'HotPicsHub Categories: Find your Favorite Image Category',
        description: 'Explore all image categories on HotPicsHub. Find your favorite models, themes, and curated high-definition galleries.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/categories#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/categories#breadcrumb',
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
            name: 'Categories',
            item: 'https://www.hotpicshub.online/categories',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialCategories={allCategories}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
      >
        <div className="w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-10">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Categories' }]} />
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl">
                Top Porn Categories & Nude Image Galleries
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Browse all curated adult categories, genres, and themes with high-resolution photo sets.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              {allCategories.length} {allCategories.length === 1 ? 'category' : 'categories'}
            </p>
          </div>

          {/* Top Categories Section */}
          {topCategories.length > 0 && (
            <section>
              <div className="mb-6 flex items-center gap-3">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Top Categories</h2>
                <Flame className="size-6 text-orange-500" fill="currentColor" />
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {topCategories.map((category, idx) => (
                  <CategoryCard key={category.id} category={category} priority={idx < 2} isAboveTheFold={idx < 4} />
                ))}
              </div>
            </section>
          )}

          {/* All Categories Section */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                All Categories
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {allCategories.map((category, idx) => (
                <CategoryCard key={category.id} category={category} isAboveTheFold={topCategories.length === 0 && idx < 4} />
              ))}

              {allCategories.length === 0 && (
                <div className="col-span-full py-12 text-center border rounded-2xl bg-card border-dashed">
                  <h3 className="text-lg font-medium">No Categories Found</h3>
                  <p className="text-muted-foreground text-sm mt-1">Check back later for new content.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </ExploreApp>
    </>
  )
}

function CategoryCard({ 
  category, 
  priority = false, 
  isAboveTheFold = true 
}: { 
  category: any
  priority?: boolean
  isAboveTheFold?: boolean
}) {
  const imageCount = category.image_count ?? category.images?.[0]?.count ?? 0

  return (
    <Link 
      href={`/categories/${category.slug}`}
      className={`group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[16/10] [@media(hover:hover)]:transition-transform [@media(hover:hover)]:hover:scale-[1.02] [@media(hover:hover)]:hover:shadow-xl [@media(hover:hover)]:hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'category-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
    >
      {category.thumbnail_url ? (
        <CldImage 
          src={category.thumbnail_url} 
          alt={category.name} 
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-500 [@media(hover:hover)]:group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}
      
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 [@media(hover:hover)]:transition-opacity [@media(hover:hover)]:group-hover:opacity-100" />
      
      {/* Content at the bottom left */}
      <div className="absolute bottom-0 left-0 p-4 w-full">
        <h2 className="text-white font-bold text-lg md:text-xl truncate drop-shadow-sm flex items-center gap-2">
          {category.name}
          {category.is_top_category && <Flame className="size-4 text-orange-500 shrink-0" fill="currentColor" />}
        </h2>
        <p className="text-white/80 text-sm font-medium mt-0.5">
          {imageCount.toLocaleString()} {imageCount === 1 ? 'Image' : 'Images'}
        </p>
      </div>
    </Link>
  )
}
