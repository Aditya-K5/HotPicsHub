import { ExploreApp, type GalleryImage } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getGalleryImages, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    absolute: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
  },
  description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD sexy photos, celebrity pics, and nude model galleries. Explore 1,000 of high-resolution photos of your favorite models, actresses, pornstars, and celebrities updated daily.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/',
  },
  keywords: [
    'HotPicsHub',
    'Hot Pics Hub',
    'hot pics hub',
    'hotpicshub',
    'free hd adult photos',
    'celebrity pics',
    'porn pics',
    'free porn pictures',
    'nude models',
    'celebrity hot photo',
    'hot pics hd',
  ],
  openGraph: {
    title: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
    description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD adult photos, celebrity pics, and nude model galleries. Explore exclusive high-resolution photos of your favorite models, pornstars, and celebrities updated daily.',
    url: 'https://www.hotpicshub.online/',
    siteName: 'HotPicsHub',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'HotPicsHub (Hot Pics Hub) — Free Hot & Sexy Celebrity Photos & Pornstar Pics',
    description: 'HotPicsHub (Hot Pics Hub) is the premier platform for free HD adult photos, celebrity pics, and nude model galleries. Explore 1000 of high-resolution photos of your favorite models, pornstars, and celebrities updated daily.',
    images: ['/og-image.png'],
  },
}

import { JsonLd } from '@/components/seo/json-ld'
import { seededShuffleArray } from '@/lib/utils'
import { cookies } from 'next/headers'

export default async function Page() {
  const supabase = await createClient()

  const cookieStore = await cookies()
  const existingSeed = cookieStore.get('hph_gallery_seed')?.value
  const gallerySeed = existingSeed || String(Date.now() ^ Math.floor(Math.random() * 1000000000))

  if (!existingSeed) {
    try {
      cookieStore.set('hph_gallery_seed', gallerySeed, { path: '/', sameSite: 'lax' })
    } catch {}
  }

  const [{ data: userResp }, images, categories] = await Promise.all([
    supabase.auth.getUser(),
    getGalleryImages(),
    getCategoryList(),
  ])

  let favorites: string[] = []
  if (userResp?.user) {
    const { data } = await supabase
      .from('favorites')
      .select('image_id')
      .eq('user_id', userResp.user.id)
    if (data) favorites = data.map((f) => f.image_id)
  }

  // Format images for the frontend (randomized using session seed so back/forward or browsing pages doesn't re-shuffle)
  const baseImages: GalleryImage[] = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    const cel = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
    const cre = Array.isArray(img.creator) ? img.creator[0] : img.creator
    return {
      id: img.id,
      title: img.title,
      alt_text: (img as any).alt_text || undefined,
      description: img.description || '',
      category: cat?.name || 'Uncategorized',
      category_slug: cat?.slug || undefined,
      model_name: mdl?.name || undefined,
      model_slug: mdl?.slug || undefined,
      celebrity_name: cel?.name || undefined,
      celebrity_slug: cel?.slug || undefined,
      creator_name: cre?.name || undefined,
      creator_slug: cre?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
      views: (img as any).views ?? 0,
      created_at: img.created_at,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
    }
  })

  const formattedImages: GalleryImage[] = seededShuffleArray(baseImages, gallerySeed)

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.hotpicshub.online/#website',
        url: 'https://www.hotpicshub.online/',
        name: 'HotPicsHub',
        alternateName: ['hotpicshub', 'Hot Pics Hub', 'hotpicshub.online', 'HotPicsHub Online'],
        description: 'HotPicsHub is the premier free adult photo platform featuring high-resolution nude galleries of models, pornstars, and celebrities.',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://www.hotpicshub.online/?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.hotpicshub.online/#organization',
        name: 'HotPicsHub',
        legalName: 'HotPicsHub (Hot Pics Hub)',
        alternateName: ['Hot Pics Hub', 'hotpicshub', 'hotpicshub.online', 'HotPicsHub Online'],
        url: 'https://www.hotpicshub.online/',
        logo: 'https://www.hotpicshub.online/icon.png',
        sameAs: [
          'https://x.com/Aditya475737905',
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': 'https://www.hotpicshub.online/#gallery',
        name: 'HotPicsHub Free HD Adult Photo Gallery',
        url: 'https://www.hotpicshub.online/',
        description: 'Curated high definition gallery of models and themes on HotPicsHub',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://www.hotpicshub.online/',
        },
        image: formattedImages.slice(0, 30).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${img.model_name ? img.model_name + ' ' : ''}${img.category} hot photo`,
          contentUrl: img.src,
          caption: `${img.title || (img.model_name ? img.model_name + ' Hot Photo' : 'HD Photo')} on HotPicsHub`,
        })),
      },
    ],
  }

  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <ExploreApp 
        initialImages={formattedImages.slice(0, 24)} 
        totalCount={formattedImages.length}
        gallerySeed={gallerySeed}
        initialFavorites={favorites}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
        initialCategories={categories || []}
        footerContent={
          <section
            key="about-hotpicshub"
            className="mt-14 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-8 text-foreground"
            aria-label="About HotPicsHub"
          >
            <h2 className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
              About HotPicsHub (Hot Pics Hub): Free HD Adult Photos &amp; Celebrity Pics
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
              Welcome to <strong>HotPicsHub</strong> (also known as <strong>Hot Pics Hub</strong>) &mdash; your premier destination for the finest collection of free HD adult photos, celebrity pics, and nude model galleries updated daily. Explore exclusive high-resolution photos of your favorite models, pornstars, and celebrities across 1000s of handpicked photo sets. Whether you are looking for stunning celebrity glamour photoshoots or categorized adult galleries, HotPicsHub provides fast, high-quality, and completely free access across mobile and desktop.
            </p>
          </section>
        }
      />
    </>
  )
}
