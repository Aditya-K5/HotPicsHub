import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import {
  getCreatorDetail,
  getGalleryImages,
  getCategoryList,
  getCreatorsWithCounts,
  mapToGalleryImage,
} from '@/lib/data/public-gallery'
import { isChannelCreator } from '@/lib/data/gallery-queries'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { Video } from 'lucide-react'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'
import { CreatorSimilarNav } from '@/components/creator-similar-nav'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const creator = await getCreatorDetail(slug)

  if (!creator) {
    return {
      title: 'Creator Not Found',
      robots: { index: false, follow: false },
    }
  }

  const { stats, text } = parseDescription(creator.description || '')
  let seoDescription =
    text ||
    `View all high-resolution nude photos, leaked sex pics, and verified galleries of ${creator.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ')
    seoDescription = `${creator.name} content creator photos & bio (${statsStr}). ${seoDescription}`
  }

  const title = creator.seo_title || `${creator.name} - Leaked Photos & Sex Galleries`
  const description = creator.seo_description || seoDescription.slice(0, 160)
  const imageUrl = creator.thumbnail_url || '/og-image.png'

  const lastUploaded = creator.last_uploaded_at || creator.created_at || undefined

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/creator/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/creator/${slug}`,
      ...(lastUploaded ? { modifiedTime: lastUploaded } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${creator.name} Leaked Photos | HotPicsHub`,
        },
      ],
    },
    other: {
      ...(lastUploaded
        ? { 'article:modified_time': lastUploaded, 'og:updated_time': lastUploaded }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

export default async function CreatorProfilePage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetches: user auth, categories, creator details, and all creators from cache
  const [
    { data: userResp },
    categories,
    creator,
    allCreators,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCreatorDetail(slug),
    getCreatorsWithCounts(),
  ])

  if (!creator) notFound()

  // If this entry is actually a studio channel, redirect to the dedicated /channels route
  if (isChannelCreator(creator)) {
    redirect(`/channels/${slug}`)
  }

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const { stats, text } = parseDescription(creator.description || '')

  // Load published images for this creator from cache
  const images = await getGalleryImages({ creatorId: creator.id, creatorSlug: slug })

  // Pre-load the user's existing favorites for this creator's images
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
        '@id': `https://www.hotpicshub.online/creator/${slug}#webpage`,
        url: `https://www.hotpicshub.online/creator/${slug}`,
        name: `${creator.name} Leaked Photos | HotPicsHub`,
        description:
          text ||
          `View all high-resolution nude photos and leaked sex pics of ${creator.name} on HotPicsHub.`,
        dateModified: creator.last_uploaded_at || creator.created_at || undefined,
        datePublished: creator.created_at || undefined,
        mainEntity: {
          '@type': 'Person',
          name: creator.name,
          jobTitle: 'Content Creator',
          image: creator.thumbnail_url || 'https://www.hotpicshub.online/og-image.png',
          description: text || undefined,
          additionalProperty: Object.entries(stats).map(([k, v]) => ({
            '@type': 'PropertyValue',
            name: k,
            value: v,
          })),
        },
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/creator/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/creator/${slug}#breadcrumb`,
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
          {
            '@type': 'ListItem',
            position: 3,
            name: creator.name,
            item: `https://www.hotpicshub.online/creator/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/creator/${slug}#gallery`,
        name: creator.seo_title || `${creator.name} Content Creator Photo Gallery`,
        url: `https://www.hotpicshub.online/creator/${slug}`,
        dateModified: creator.last_uploaded_at || creator.created_at || undefined,
        datePublished: creator.created_at || undefined,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${creator.name} photo`,
          contentUrl: img.src,
          caption: img.title || `${creator.name} photo`,
          uploadDate: (img as any).created_at || undefined,
          datePublished: (img as any).created_at || undefined,
        })),
      },
    ],
  }

  const relatedCreators = (allCreators || []).filter((c) => c.slug !== slug).slice(0, 20)

  const creatorHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-3 md:py-3.5 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Creators', href: '/creator' },
            { name: creator.name },
          ]}
          className="mb-1.5"
        />

        <div className="mt-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-6">
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            {/* Thumbnail */}
            <div
              className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
              style={{ width: 80, height: 80 }}
            >
              {creator.thumbnail_url ? (
                <CldImage
                  src={creator.thumbnail_url}
                  alt={`${creator.name} profile photo`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {creator.name}
                </h1>
                <VerifiedBadge className="size-5 sm:size-6" />
                <span className="inline-flex items-center gap-1 rounded-md bg-pink-500/20 px-2 py-0.5 text-xs text-pink-300 border border-pink-500/30 font-medium">
                  <Video className="size-3 text-pink-400" />
                  Creator
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <span>
                  {formattedImages.length}{' '}
                  {formattedImages.length === 1 ? 'image' : 'images'}
                </span>
                {creator.last_uploaded_at && (
                  <>
                    <span className="text-border">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground/90">
                      <span>Updated</span>
                      <time dateTime={creator.last_uploaded_at}>
                        {new Intl.DateTimeFormat('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(creator.last_uploaded_at))}
                      </time>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* About & Stats Box */}
          <ProfileAboutCard name={creator.name} stats={stats} text={text} />
        </div>

        {/* Creator Similar Carousel Nav */}
        <CreatorSimilarNav creators={relatedCreators} />
      </div>
    </header>
  )

  const creatorCategories = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.category && img.category_slug)
        .map((img) => [img.category_slug, { name: img.category, slug: img.category_slug! }])
    ).values()
  )

  const creatorFaqItems: FAQItem[] = [
    {
      question: `How many nude photos of ${creator.name} are on HotPicsHub?`,
      answer: `HotPicsHub currently features ${formattedImages.length} high-resolution photos and galleries of ${creator.name}, with new sets added regularly.`,
    },
    {
      question: `Are ${creator.name}'s pictures free to view and download?`,
      answer: `Yes, all ${creator.name} photos are completely free to view in full resolution and download without an account or subscription.`,
    },
    ...(Object.keys(stats).length > 0
      ? [
          {
            question: `What are ${creator.name}'s bio details?`,
            answer: `${creator.name}'s recorded details: ${Object.entries(stats)
              .map(([k, v]) => `${k}: ${v}`)
              .join(', ')}.`,
          },
        ]
      : []),
    {
      question: `What categories does ${creator.name} appear in?`,
      answer:
        creatorCategories.length > 0
          ? `${creator.name} is featured across multiple categories including ${creatorCategories
              .map((c) => c.name)
              .join(', ')}.`
          : `${creator.name} is featured in our verified creator galleries on HotPicsHub.`,
    },
  ]

  const creatorFooter = (
    <div className="mt-8">
      {creatorCategories.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Browse {creator.name} by Category
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {creatorCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {cat.name} Pics
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={creatorFaqItems}
        title={`${creator.name} — Frequently Asked Questions`}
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
        headerContent={creatorHeader}
        footerContent={creatorFooter}
      />
    </>
  )
}
