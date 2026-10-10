import { ExploreApp, type GalleryImage } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getGalleryImages, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    absolute: 'Free Hot and Sexy Pics of Pornstar & Celebrity Photo Galleries | HotPicsHub',
  },
  description: 'Free HD Hot Pics & nude model galleries at HotPicsHub. Explore thousands of naked adult models, pornstars, Popular Actress & erotic photos updated daily.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/',
  },
  other: {
    'RATING': 'RTA-5042-1996-1400-1577-RTA',
  },
  openGraph: {
    title: 'Free Hot and Sexy Pics of Pornstar & Celebrity Photo Galleries | HotPicsHub',
    description: 'Free HD Hot Pics & nude model galleries at HotPicsHub. Explore thousands of naked adult models, pornstars, Popular Actress & erotic photos updated daily.',
    url: 'https://www.hotpicshub.online/',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Aditya475737905',
    creator: '@Aditya475737905',
    title: 'Free Hot and Sexy Pics of Pornstar & Celebrity Photo Galleries | HotPicsHub',
    description: 'Free HD Hot Pics & nude model galleries at HotPicsHub. Explore thousands of naked adult models, pornstars, Popular Actress & erotic photos updated daily.',
    images: ['/og-image.png'],
  },
}

import { JsonLd } from '@/components/seo/json-ld'

export default async function Page() {
  const supabase = await createClient()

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

  // Format images for the frontend
  const formattedImages: GalleryImage[] = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title,
      alt_text: (img as any).alt_text || undefined,
      description: img.description || '',
      category: cat?.name || 'Uncategorized',
      category_slug: cat?.slug || undefined,
      model_name: mdl?.name || undefined,
      model_slug: mdl?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
      views: (img as any).views ?? 0,
      created_at: img.created_at,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
    }
  })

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
        alternateName: ['hotpicshub', 'Hot Pics Hub', 'hotpicshub.online'],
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
        initialImages={formattedImages} 
        initialFavorites={favorites}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
        initialCategories={categories || []}
        footerContent={
          <section className="mt-14 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-8 text-foreground" aria-label="About HotPicsHub">
            <h2 className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
              About HotPicsHub: Free HD Porn Pics &amp; Sexy Photos
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
              Welcome to <strong>HotPicsHub</strong> &mdash; your destination for the finest collection of free HD adult photography, hot pics hd, and nude galleries. At HotPicsHub, we showcase thousands of handpicked high-resolution images of top pornstars, erotic models, and celebrated creators updated daily. Whether you are looking for stunning glamour photoshoots, solo sets, or categorized adult galleries, HotPicsHub provides fast, high-quality, and free access across mobile and desktop.
            </p>
          </section>
        }
      />
    </>
  )
}
