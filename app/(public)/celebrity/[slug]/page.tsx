import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCelebrityDetail, getGalleryImages, getCategoryList, getCelebritiesWithCounts, mapToGalleryImage } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { Sparkles } from 'lucide-react'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'
import { CelebritySimilarNav } from '@/components/celebrity-similar-nav'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const celebrity = await getCelebrityDetail(slug)

  if (!celebrity) {
    return {
      title: 'Celebrity Not Found',
      robots: { index: false, follow: false },
    }
  }

  const { stats, text } = parseDescription(celebrity.description || '')
  let seoDescription = text || `Browse high-resolution hot & sexy photos, photoshoot galleries, and verified profile of ${celebrity.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${celebrity.name} hot celebrity photos & bio (${statsStr}). ${seoDescription}`
  }

  const title = celebrity.seo_title || `${celebrity.name} Hot & Sexy Photos, HD Pics & Wallpapers | HotPicsHub`
  const description = celebrity.seo_description || seoDescription.slice(0, 160)
  const imageUrl = celebrity.thumbnail_url || '/og-image.png'

  const lastUploaded = celebrity.last_uploaded_at || celebrity.created_at || undefined

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: [
      `${celebrity.name} hot photo`,
      `${celebrity.name} hot pic`,
      `${celebrity.name} hot pics`,
      `sexy ${celebrity.name}`,
      `${celebrity.name} sexy photos`,
      `${celebrity.name} hd wallpaper`,
      `${celebrity.name} hot photoshoot`,
      'hotpicshub',
    ],
    alternates: {
      canonical: `https://www.hotpicshub.online/celebrity/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/celebrity/${slug}`,
      siteName: 'HotPicsHub',
      ...(lastUploaded ? { modifiedTime: lastUploaded } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${celebrity.name} Hot & Sexy Photos | HotPicsHub`,
        },
      ],
    },
    other: {
      ...(lastUploaded ? { 'article:modified_time': lastUploaded, 'og:updated_time': lastUploaded } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: '@Aditya475737905',
      creator: '@Aditya475737905',
      title,
      description,
      images: [imageUrl],
    },
  }
}

export default async function CelebrityProfilePage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetches: user auth, categories, celebrity details, and all celebrities from cache
  const [
    { data: userResp },
    categories,
    celebrity,
    allCelebrities,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCelebrityDetail(slug),
    getCelebritiesWithCounts(),
  ])

  if (!celebrity) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const { stats, text } = parseDescription(celebrity.description || '')

  // Load published images for this celebrity from cache
  const images = await getGalleryImages({ celebrityId: celebrity.id, celebritySlug: slug })

  // Pre-load the user's existing favorites for this celebrity's images
  let initialFavorites: string[] = []
  if (user) {
    const imageIds = images.map((img) => img.id)
    if (imageIds.length > 0) {
      const { data: favData } = await supabase
        .from('favorites')
        .select('image_id')
        .eq('user_id', user.id)
        .in('image_id', imageIds)
      initialFavorites = (favData || []).map((f) => f.image_id)
    }
  }

  const formattedImages = images.map(mapToGalleryImage)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `https://www.hotpicshub.online/celebrity/${slug}#webpage`,
        url: `https://www.hotpicshub.online/celebrity/${slug}`,
        name: `${celebrity.name} Hot & Sexy Photos | HotPicsHub`,
        description: text || `Browse high-resolution hot & sexy photos and photoshoot galleries of ${celebrity.name} on HotPicsHub.`,
        dateModified: celebrity.last_uploaded_at || celebrity.created_at || undefined,
        datePublished: celebrity.created_at || undefined,
        mainEntity: {
          '@type': 'Person',
          name: celebrity.name,
          jobTitle: 'Celebrity',
          image: celebrity.thumbnail_url || 'https://www.hotpicshub.online/og-image.png',
          description: text || undefined,
          additionalProperty: Object.entries(stats).map(([k, v]) => ({
            '@type': 'PropertyValue',
            name: k,
            value: v,
          })),
        },
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/celebrity/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/celebrity/${slug}#breadcrumb`,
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
          {
            '@type': 'ListItem',
            position: 3,
            name: celebrity.name,
            item: `https://www.hotpicshub.online/celebrity/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/celebrity/${slug}#gallery`,
        name: celebrity.seo_title || `${celebrity.name} Celebrity Photo Gallery`,
        url: `https://www.hotpicshub.online/celebrity/${slug}`,
        dateModified: celebrity.last_uploaded_at || celebrity.created_at || undefined,
        datePublished: celebrity.created_at || undefined,
        image: formattedImages.slice(0, 30).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${celebrity.name} hot sexy photo`,
          contentUrl: img.src,
          caption: img.title || `${celebrity.name} hot pic on HotPicsHub`,
          keywords: `${celebrity.name} hot photo, ${celebrity.name} hot pic, ${celebrity.name} hot pics, sexy ${celebrity.name}`,
          uploadDate: (img as any).created_at || undefined,
          datePublished: (img as any).created_at || undefined,
          author: {
            '@type': 'Person',
            name: celebrity.name,
          },
        })),
      },
    ],
  }

  const relatedCelebrities = (allCelebrities || []).filter((c) => c.slug !== slug).slice(0, 20)

  const celebrityHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 md:px-8 md:py-3">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Celebrities', href: '/celebrity' },
            { name: celebrity.name },
          ]}
          className="mb-1 sm:mb-1.5"
        />

        <div className="mt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4 shrink-0">
            {/* Thumbnail */}
            <div className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted size-16 sm:size-[72px] md:size-20">
              {celebrity.thumbnail_url ? (
                <CldImage
                  src={celebrity.thumbnail_url}
                  alt={`${celebrity.name} profile photo`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-xl sm:text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
                  {celebrity.name}
                </h1>
                <VerifiedBadge className="size-4 sm:size-5" />
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-xs text-amber-300 border border-amber-500/30 font-medium">
                  <Sparkles className="size-3 text-amber-400" />
                  Celebrity
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <span>
                  {formattedImages.length}{' '}
                  {formattedImages.length === 1 ? 'image' : 'images'}
                </span>
                {celebrity.last_uploaded_at && (
                  <>
                    <span className="text-border">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground/90">
                      <span>Updated</span>
                      <time dateTime={celebrity.last_uploaded_at}>
                        {new Intl.DateTimeFormat('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(celebrity.last_uploaded_at))}
                      </time>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* About & Stats Box */}
          <ProfileAboutCard name={celebrity.name} stats={stats} text={text} />
        </div>

        {/* Celebrity Similar Carousel Nav */}
        <CelebritySimilarNav celebrities={relatedCelebrities} />
      </div>
    </header>
  )

  const celebrityCategories = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.category && img.category_slug)
        .map((img) => [img.category_slug, { name: img.category, slug: img.category_slug! }])
    ).values()
  )

  const celebrityFaqItems: FAQItem[] = [
    {
      question: `How many hot and sexy photos of ${celebrity.name} are on HotPicsHub?`,
      answer: `HotPicsHub currently features ${formattedImages.length} high-resolution photos and galleries of ${celebrity.name}, with new sets added regularly.`,
    },
    {
      question: `Are ${celebrity.name}'s pictures free to view and download?`,
      answer: `Yes, all ${celebrity.name} photos are completely free to view in full resolution and download without an account or subscription.`,
    },
    ...(Object.keys(stats).length > 0
      ? [
        {
          question: `What are ${celebrity.name}'s bio details?`,
          answer: `${celebrity.name}'s recorded details: ${Object.entries(stats)
            .map(([k, v]) => `${k}: ${v}`)
            .join(', ')}.`,
        },
      ]
      : []),
    {
      question: `What categories does ${celebrity.name} appear in?`,
      answer:
        celebrityCategories.length > 0
          ? `${celebrity.name} is featured across multiple categories including ${celebrityCategories
            .map((c) => c.name)
            .join(', ')}.`
          : `${celebrity.name} is featured in our verified celebrity galleries on HotPicsHub.`,
    },
  ]

  const celebrityFooter = (
    <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
      {celebrityCategories.length > 0 && (
        <section className="rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 md:p-5">
          <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2 sm:mb-2.5">
            Browse {celebrity.name} by Category
          </h2>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {celebrityCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {cat.name} Pics
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={celebrityFaqItems}
        title={`${celebrity.name} — Frequently Asked Questions`}
      />
    </div>
  )

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialImages={formattedImages}
        initialFavorites={initialFavorites}
        initialCategories={categories || []}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
        headerContent={celebrityHeader}
        footerContent={celebrityFooter}
      />
    </>
  )
}
