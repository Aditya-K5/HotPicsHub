import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelDetail, getGalleryImages, getCategoryList, getModelsWithCounts, mapToGalleryImage } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { ModelSimilarNav } from '@/components/model-similar-nav'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ProfileAboutCard } from '@/components/profile-about-card'
import { SponsorCta } from '@/components/sponsor-cta'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

function buildModelSeoOverview({
  modelName,
  bioText,
  stats,
  imageCount,
  categories,
}: {
  modelName: string
  bioText?: string
  stats: Record<string, string>
  imageCount: number
  categories: Array<{ name: string; slug: string }>
}) {
  const catNames = categories.map((c) => c.name)
  const categorySnippet =
    catNames.length > 0
      ? `including ${catNames.slice(0, 4).join(', ')}`
      : 'curated adult photo galleries'

  const measurementsList: string[] = []
  if (stats['Height']) measurementsList.push(`standing ${stats['Height']}`)
  if (stats['Weight']) measurementsList.push(`weighing ${stats['Weight']}`)
  if (stats['Breast size'] || stats['Breast']) {
    measurementsList.push(`with ${stats['Breast size'] || stats['Breast']} bust measurements`)
  }
  if (stats['Breast type']) {
    measurementsList.push(`featuring ${stats['Breast type'].toLowerCase()} breasts`)
  }
  if (stats['Figure Measurements'] || stats['Body Measurements'] || stats['Measurements']) {
    measurementsList.push(`featuring ${stats['Figure Measurements'] || stats['Body Measurements'] || stats['Measurements']} body proportions`)
  }
  if (stats['Nationality']) measurementsList.push(`holding ${stats['Nationality']} nationality`)
  if (stats['Ethnicity']) measurementsList.push(`of ${stats['Ethnicity']} descent`)
  if (stats['Country of birth']) measurementsList.push(`originally from ${stats['Country of birth']}`)
  if (stats['Aliases']) measurementsList.push(`also performing as ${stats['Aliases']}`)

  const statsSentence =
    measurementsList.length > 0
      ? `Physical statistics and recorded attributes for ${modelName} include ${measurementsList.join(', ')}.`
      : `Physical attributes, verified body measurements, and career details for ${modelName} are maintained and updated regularly on HotPicsHub.`

  const bioParagraph = bioText
    ? bioText
    : `${modelName} is one of the most recognized adult entertainment models, celebrated for sultry photoshoots, sensual posing, and popular appearances across premium glamour productions and fan-favorite media.`

  const longTailParagraph = `Fans looking for ${modelName} photos, erotic sex photos, and exclusive leaked OnlyFans pictures will find an authentic, high-resolution archive right here on HotPicsHub. Our galleries feature ${imageCount} verified images highlighting ${modelName} across multiple themes and outfits ${categorySnippet}. From intimate solo bedroom sets and provocative lingerie glamour shots to hardcore erotic photoshoots, every gallery is presented in full resolution with ultra-crisp detail.`

  const closingParagraph = `${statsSentence} Every image is free to explore, with full zoom functionality and lightning-fast loading on mobile and desktop without forced registrations or paywalls. Discover the complete ${modelName} naked gallery below, explore similar popular pornstars, and bookmark this profile for the latest updates.`

  return {
    bioParagraph,
    longTailParagraph,
    closingParagraph,
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const model = await getModelDetail(slug)

  if (!model) {
    return {
      title: 'Model Not Found',
      robots: { index: false, follow: false },
    }
  }

  const { stats, text } = parseDescription(model.description || '')
  let seoDescription = text || `View all high-resolution nude photos and porn pics of ${model.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${model.name} photos, bio & body measurements (${statsStr}). ${seoDescription}`
  }

  const title = model.seo_title || `${model.name} - Naked Photos & Hot XXX Galleries`
  const description = model.seo_description || seoDescription.slice(0, 160)
  const imageUrl = model.thumbnail_url || '/og-image.png'

  const lastUploaded = model.last_uploaded_at || model.created_at || undefined

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/models/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/models/${slug}`,
      ...(lastUploaded ? { modifiedTime: lastUploaded } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${model.name} Naked Photos | HotPicsHub`,
        },
      ],
    },
    other: {
      ...(lastUploaded ? { 'article:modified_time': lastUploaded, 'og:updated_time': lastUploaded } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

export default async function ModelPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetches: user auth, categories, model details, and top models list from cache
  const [
    { data: userResp },
    categories,
    model,
    allModels,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getModelDetail(slug),
    getModelsWithCounts(),
  ])

  if (!model) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const { stats, text } = parseDescription(model.description || '')

  // Load published images for this model from cache
  const images = await getGalleryImages({ modelId: model.id, modelSlug: slug })

  // Pre-load the user's existing favorites for this model's images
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
        '@id': `https://www.hotpicshub.online/models/${slug}#webpage`,
        url: `https://www.hotpicshub.online/models/${slug}`,
        name: `${model.name} Naked Photos | HotPicsHub`,
        description: text || `View all high-resolution nude photos and porn pics of ${model.name} on HotPicsHub.`,
        dateModified: model.last_uploaded_at || model.created_at || undefined,
        datePublished: model.created_at || undefined,
        mainEntity: {
          '@type': 'Person',
          name: model.name,
          gender: stats['Gender'] || 'Female',
          jobTitle: 'Adult Film Actress',
          knowsAbout: ['Adult Entertainment', 'Pornographic Films', 'Glamour Photography'],
          image: model.thumbnail_url || 'https://www.hotpicshub.online/og-image.png',
          description: text || undefined,
          ...(stats['Birthday'] ? { birthDate: stats['Birthday'] } : {}),
          ...(stats['Nationality'] ? { nationality: stats['Nationality'] } : {}),
          ...(stats['Aliases'] ? { alternateName: stats['Aliases'].split(',').map((s) => s.trim()) } : {}),
          additionalProperty: Object.entries(stats).map(([k, v]) => ({
            '@type': 'PropertyValue',
            name: k,
            value: v,
          })),
        },
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/models/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/models/${slug}#breadcrumb`,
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
            name: 'Pornstars',
            item: 'https://www.hotpicshub.online/pornstar',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: model.name,
            item: `https://www.hotpicshub.online/models/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/models/${slug}#gallery`,
        name: model.seo_title || `${model.name} Nude Photo Gallery`,
        url: `https://www.hotpicshub.online/models/${slug}`,
        dateModified: model.last_uploaded_at || model.created_at || undefined,
        datePublished: model.created_at || undefined,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${model.name} nude photo`,
          contentUrl: img.src,
          caption: img.title || `${model.name} nude photo`,
          uploadDate: (img as any).created_at || undefined,
          datePublished: (img as any).created_at || undefined,
        })),
      },
    ],
  }

  const relatedModels = (allModels || []).filter((m) => m.slug !== slug).slice(0, 20)

  const modelHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 md:px-8 md:py-3">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Pornstars', href: '/pornstar' },
            { name: model.name },
          ]}
          className="mb-1 sm:mb-1.5"
        />

        <div className="mt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4 shrink-0">
            {/* Thumbnail */}
            <div className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted size-16 sm:size-[72px] md:size-20">
              {model.thumbnail_url ? (
                <CldImage
                  src={model.thumbnail_url}
                  alt={`${model.name} profile photo`}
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
                  {model.name}
                </h1>
                <VerifiedBadge className="size-4 sm:size-5" />
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <span>
                  {formattedImages.length}{' '}
                  {formattedImages.length === 1 ? 'image' : 'images'}
                </span>
                {model.last_uploaded_at && (
                  <>
                    <span className="text-border">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground/90">
                      <span>Updated</span>
                      <time dateTime={model.last_uploaded_at}>
                        {new Intl.DateTimeFormat('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(model.last_uploaded_at))}
                      </time>
                    </span>
                  </>
                )}
              </div>
              <div className="mt-1.5 sm:mt-2">
                <SponsorCta
                  label={`Watch ${model.name} in 4K`}
                  source={`model_hdr_${slug}`}
                  targetSite="vip4k"
                  variant="compact"
                />
              </div>
            </div>
          </div>

          {/* About & Stats Box */}
          <ProfileAboutCard name={model.name} stats={stats} text={text} />
        </div>

        {/* Top Similar Models Nav */}
        <ModelSimilarNav models={relatedModels} />
      </div>
    </header>
  )

  const modelCategories = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.category && img.category_slug)
        .map((img) => [img.category_slug, { name: img.category, slug: img.category_slug! }])
    ).values()
  )

  const seoOverview = buildModelSeoOverview({
    modelName: model.name,
    bioText: text,
    stats,
    imageCount: formattedImages.length,
    categories: modelCategories,
  })

  const modelFaqItems: FAQItem[] = [
    {
      question: `How many nude photos of ${model.name} are on HotPicsHub?`,
      answer: `HotPicsHub currently features ${formattedImages.length} high-resolution nude photos and sex galleries of ${model.name}, with new sets added regularly.`,
    },
    {
      question: `Are ${model.name}'s pictures free to view and download?`,
      answer: `Yes, all ${model.name} adult photos are completely free to view in full resolution and download without an account or subscription.`,
    },
    {
      question: `Are there ${model.name} OnlyFans photos or leaked sets available?`,
      answer: `HotPicsHub curates high-definition model photos, exclusive social media sets, and glamour photoshoots featuring ${model.name}. All available images are aggregated in original HD quality for free viewing.`,
    },
    ...(Object.keys(stats).length > 0
      ? [
        {
          question: `What are ${model.name}'s bio stats and body measurements?`,
          answer: `${model.name}'s recorded details: ${Object.entries(stats)
            .map(([k, v]) => `${k}: ${v}`)
            .join(', ')}.`,
        },
      ]
      : [
        {
          question: `What are ${model.name}'s body measurements?`,
          answer: `Body measurements and profile physical statistics for ${model.name} are updated as verified data becomes available from official modeling agencies and verified profiles.`,
        },
      ]),
    {
      question: `What categories does ${model.name} appear in?`,
      answer:
        modelCategories.length > 0
          ? `${model.name} is featured across multiple categories including ${modelCategories
            .map((c) => c.name)
            .join(', ')}.`
          : `${model.name} is featured in our top curated adult model galleries on HotPicsHub.`,
    },
  ]

  const modelFooter = (
    <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
      {/* 4K Model Sponsor Banner */}
      <SponsorCta
        label={`Unlock Full 4K Sets & Videos of ${model.name}`}
        sublabel={`Watch uninterrupted 4K scenes and full uncensored galleries featuring ${model.name}.`}
        source={`model_ftr_${slug}`}
        targetSite="vip4k"
        variant="banner"
      />

      {/* 150-300 word Long-Tail Model SEO Section */}
      <section className="rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-5 md:p-6">
        <h2 className="text-base sm:text-lg font-bold tracking-tight text-foreground md:text-xl mb-2.5 sm:mb-3">
          About {model.name} — OnlyFans Photos & Bio Measurements
        </h2>
        <div className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
          <p>{seoOverview.bioParagraph}</p>
          <p>{seoOverview.longTailParagraph}</p>
          <p>{seoOverview.closingParagraph}</p>
        </div>
      </section>

      {modelCategories.length > 0 && (
        <section className="rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 md:p-5">
          <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2 sm:mb-2.5">
            Browse {model.name} by Category
          </h2>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {modelCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {cat.name} Porn Pics
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={modelFaqItems}
        title={`${model.name} — Frequently Asked Questions`}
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
        headerContent={modelHeader}
        footerContent={modelFooter}
      />
    </>
  )
}
