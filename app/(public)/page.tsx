import { ExploreApp, type GalleryImage } from '@/components/explore-app'
import {
  getGalleryImages,
  getCategoryList,
  getModelsWithCounts,
  getCelebritiesWithCounts,
  getCreatorsWithCounts,
  getTagsWithCounts,
  mapToGalleryImage,
} from '@/lib/data/public-gallery'
import type { HomeDiscoveryData } from '@/components/home-discovery-nav'
import type { Metadata } from 'next'

export const revalidate = 3600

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
}

import { JsonLd } from '@/components/seo/json-ld'
import { seededShuffleArray } from '@/lib/utils'

export default async function Page() {
  const gallerySeed = 'landing-feed'

  const [images, categories, models, celebrities, creators, tags] = await Promise.all([
    getGalleryImages(),
    getCategoryList(),
    getModelsWithCounts().catch(() => []),
    getCelebritiesWithCounts().catch(() => []),
    getCreatorsWithCounts().catch(() => []),
    getTagsWithCounts().catch(() => []),
  ])

  const sortByCount = <T extends { image_count?: number }>(list: T[]) =>
    [...list].sort((a, b) => (b.image_count ?? 0) - (a.image_count ?? 0))

  const discoveryData: HomeDiscoveryData = {
    pornstars: sortByCount(models)
      .slice(0, 30)
      .map((m) => ({
        id: m.id,
        name: m.name,
        slug: m.slug,
        thumbnail_url: m.thumbnail_url,
        href: `/models/${m.slug}`,
        kind: 'pornstar',
      })),
    bollywood: sortByCount(celebrities)
      .slice(0, 30)
      .map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        thumbnail_url: c.thumbnail_url,
        href: `/celebrity/${c.slug}`,
        kind: 'bollywood',
      })),
    creators: sortByCount(creators)
      .slice(0, 30)
      .map((cr) => ({
        id: cr.id,
        name: cr.name,
        slug: cr.slug,
        thumbnail_url: cr.thumbnail_url,
        href: `/creator/${cr.slug}`,
        kind: 'creator',
      })),
    categories: (categories || []).slice(0, 18).map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      thumbnail_url: cat.thumbnail_url ?? null,
      href: `/categories/${cat.slug}`,
      kind: 'category',
    })),
    tags: sortByCount(tags)
      .slice(0, 18)
      .map((t) => ({
        id: t.id,
        name: t.name,
        slug: t.slug,
        href: `/tags/${t.slug}`,
        kind: 'tag',
      })),
  }

  // Format images for the frontend (with complete uploader attribution and community comments)
  const baseImages: GalleryImage[] = images.map(mapToGalleryImage)

  const formattedImages: GalleryImage[] = seededShuffleArray(baseImages, gallerySeed)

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
        initialCategories={categories || []}
        discoveryData={discoveryData}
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
