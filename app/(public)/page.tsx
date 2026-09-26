import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getPersonalizedFirstPage } from '@/lib/recommendation/personalized-feed'
import { mergePersonalizedFeed } from '@/lib/recommendation/feed-merge'
import type { FormattedRecommendation } from '@/lib/recommendation/types'
import type { GalleryImage } from '@/components/explore-app'


import { getGalleryImages, getCategoryList, getPublishedImageCount } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

/**
 * Recommendation guard (perf escape hatch).
 *
 * The unscoped feed renders *every* published image, so when the catalog is
 * small the engine can only re-order what is already on screen — it cannot add
 * anything the visitor does not already have. Setting this to `true` skips the
 * `/api/recommendations` request entirely in that case: one less query per
 * home-page view, at the cost of an un-personalized feed order.
 *
 * It is `false` by default because skipping the request also skips the
 * re-ordering that makes the recommendations useful. Remove the guard (or flip
 * this flag) once the catalog outgrows a single page of the feed, where the
 * engine starts contributing genuinely new images as well.
 */
const SKIP_RECOMMENDATIONS_WHEN_FEED_COVERS_CATALOG = false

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

  // ── Recommendation guard ───────────────────────────────────────────
  // When this render already covers the whole published catalog the engine can
  // only re-order on-screen content, so the request is pointless *if* you want
  // the perf back (see the flag above). The count is cached, and it is only
  // fetched when the guard is actually switched on, so the default path pays
  // nothing extra.
  let feedCoversCatalog = false
  if (SKIP_RECOMMENDATIONS_WHEN_FEED_COVERS_CATALOG) {
    try {
      feedCoversCatalog = images.length >= (await getPublishedImageCount())
    } catch {
      // A failed count must never break or de-personalize the feed.
      feedCoversCatalog = false
    }
  }

  // ── Server-side personalization (Step 2) ─────────────────────────
  // For a signed-in user with engagement history, rank the first page with the
  // same engine the JSON endpoint uses and fold it into the feed *before*
  // render, so the HTML itself is personalized — no post-hydration reflow, no
  // extra client fetch. Anything can fail here (cold-start, Redis, DB); every
  // failure path just leaves the organic order untouched.
  let personalizedImages: FormattedRecommendation[] | null = null
  if (user && !feedCoversCatalog) {
    personalizedImages = await getPersonalizedFirstPage(user.id, 24)
  }

  // The ranked items are merged in with the same reserved-slot merge the client
  // used in Step 1, so the order in the HTML already matches what the client
  // would produce. With the first page ranked here, the client no longer needs
  // to fetch or re-rank: `personalizedFeed={false}` (below) disables both, and
  // the component's Step-1 client merge remains the path for any future page
  // that renders without a server-ranked feed.
  const initialImages = personalizedImages
    ? mergePersonalizedFeed<GalleryImage>(formattedImages, personalizedImages)
    : formattedImages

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
        initialImages={initialImages} 
        initialFavorites={favorites}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
        recommendationUserId={user?.id}
        initialCategories={categories || []}
        personalizedFeed={!personalizedImages && !feedCoversCatalog}
      />
    </>
  )
}
