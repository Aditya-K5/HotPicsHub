import { ExploreApp, type GalleryImage } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getGalleryImages, getCategoryList } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    absolute: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
  },
  description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/',
  },
  openGraph: {
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
    url: 'https://www.hotpicshub.online/',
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
        description: 'Free Images of Your Favorite Model - XXX, Sexy, Hot',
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
        url: 'https://www.hotpicshub.online/',
        logo: 'https://www.hotpicshub.online/icon.png',
      },
      {
        '@type': 'ImageGallery',
        '@id': 'https://www.hotpicshub.online/#gallery',
        name: 'HotPicsHub Image Gallery',
        url: 'https://www.hotpicshub.online/',
        description: 'Curated high definition gallery of models and themes',
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${img.category} image`,
          contentUrl: img.src,
          caption: img.title || `${img.category} image`,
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
      />
    </>
  )
}
