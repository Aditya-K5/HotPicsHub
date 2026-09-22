import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getModelDetail, getGalleryImages, getCategoryList, getModelsWithCounts } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

function parseDescription(description: string) {
  if (!description) return { stats: {}, text: '' }
  const lines = description.split('\n')
  const stats: Record<string, string> = {}
  const textLines: string[] = []

  const statKeys = [
    'Height',
    'Weight',
    'Body Measurements',
    'Body measurements',
    'Measurements',
    'Ass',
    'Breast',
    'Ethnicity',
    'Hair color',
    'Country of birth',
    'Tattoos',
  ]

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) continue

    let matched = false
    for (const key of statKeys) {
      if (line.toLowerCase().startsWith(key.toLowerCase() + ':')) {
        const val = line.substring(line.indexOf(':') + 1).trim()
        if (val) {
          const canonicalKey = key.toLowerCase().includes('measurement')
            ? 'Body Measurements'
            : key
          stats[canonicalKey] = val
        }
        matched = true
        break
      }
    }

    if (!matched) {
      if (/^(about|bio):\s*/i.test(line)) {
        const cleaned = line.replace(/^(about|bio):\s*/i, '').trim()
        if (cleaned) textLines.push(cleaned)
      } else {
        textLines.push(line)
      }
    }
  }

  return { stats, text: textLines.join('\n\n').trim() }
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
  let seoDescription = text || `View all high-resolution nude photos and porn pics of ${model.name} on GoonerHub.`
  
  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${model.name} nude pics, bio & body measurements (${statsStr}). ${seoDescription}`
  }

  const title = `${model.name} Nude Pics & Naked Photos - Hot XXX Galleries`
  const description = seoDescription.slice(0, 160)
  const imageUrl = model.thumbnail_url || '/og-image.png'

  return {
    title,
    description,
    alternates: {
      canonical: `https://gooner-hub.vercel.app/models/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://gooner-hub.vercel.app/models/${slug}`,
      images: [
        {
          url: imageUrl,
          alt: `${model.name} Nude Pics & Naked Photos | GoonerHub`,
        },
      ],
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

  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Uncategorized',
      category_slug: cat?.slug ?? undefined,
      model_name: model.name,
      model_slug: model.slug,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `https://gooner-hub.vercel.app/models/${slug}#webpage`,
        url: `https://gooner-hub.vercel.app/models/${slug}`,
        name: `${model.name} Nude Pics & Naked Photos | GoonerHub`,
        description: text || `View all high-resolution nude photos and porn pics of ${model.name} on GoonerHub.`,
        mainEntity: {
          '@type': 'Person',
          name: model.name,
          gender: 'Female',
          jobTitle: 'Adult Film Actress',
          knowsAbout: ['Adult Entertainment', 'Pornographic Films', 'Glamour Photography'],
          image: model.thumbnail_url || 'https://gooner-hub.vercel.app/og-image.png',
          description: text || undefined,
          additionalProperty: Object.entries(stats).map(([k, v]) => ({
            '@type': 'PropertyValue',
            name: k,
            value: v,
          })),
        },
        breadcrumb: {
          '@id': `https://gooner-hub.vercel.app/models/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://gooner-hub.vercel.app/models/${slug}#breadcrumb`,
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
            name: 'Pornstars',
            item: 'https://gooner-hub.vercel.app/pornstar',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: model.name,
            item: `https://gooner-hub.vercel.app/models/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://gooner-hub.vercel.app/models/${slug}#gallery`,
        name: `${model.name} Nude Photo Gallery`,
        url: `https://gooner-hub.vercel.app/models/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${model.name} nude photo`,
          contentUrl: img.src,
          caption: img.title || `${model.name} nude photo`,
        })),
      },
    ],
  }

  const relatedModels = (allModels || []).filter((m) => m.slug !== slug).slice(0, 10)

  const modelHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Pornstars', href: '/pornstar' },
            { name: `${model.name} Nude Pics` },
          ]}
          className="mb-4"
        />

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Thumbnail */}
            <div
              className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
              style={{ width: 80, height: 80 }}
            >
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
                  <span className="text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {model.name} Nude Pics
                </h1>
                <VerifiedBadge className="size-5 sm:size-6" />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {formattedImages.length}{' '}
                {formattedImages.length === 1 ? 'image' : 'images'}
              </p>
              {text && (
                <div className="mt-3 max-w-2xl">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                    About {model.name}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {text}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Stats block */}
          {Object.keys(stats).length > 0 && (
            <div className="flex flex-col gap-1.5 text-sm shrink-0 sm:ml-auto bg-muted/30 p-4 rounded-xl border border-border/40 min-w-[200px]">
              {Object.entries(stats).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between gap-6">
                  <span className="text-muted-foreground">{key}</span>
                  <span className="font-semibold text-foreground text-right">{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Models / Top Pornstars horizontal strip */}
        {relatedModels.length > 0 && (
          <div className="mt-6 border-t border-border/40 pt-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Top Pornstars & Similar Models
              </span>
              <Link href="/models" className="text-xs text-muted-foreground hover:text-foreground transition">
                View all →
              </Link>
            </div>
            <div className="relative">
              <div 
                className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none touch-pan-x" 
                style={{ overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' }}
              >
                {relatedModels.map((rm) => (
                  <Link
                    key={rm.id}
                    href={`/models/${rm.slug}`}
                    className="group flex flex-col items-center gap-1.5 shrink-0 rounded-lg p-1 [@media(hover:hover)]:transition [@media(hover:hover)]:hover:bg-muted/40"
                    style={{ width: 72 }}
                  >
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border [@media(hover:hover)]:group-hover:border-foreground/40 bg-muted">
                      {rm.thumbnail_url ? (
                        <CldImage
                          src={rm.thumbnail_url}
                          alt={`${rm.name} nude porn pics`}
                          fill
                          sizes="56px"
                          className="object-cover [@media(hover:hover)]:transition [@media(hover:hover)]:group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs">👤</div>
                      )}
                    </div>
                    <span className="text-xs text-center line-clamp-1 text-foreground/80 [@media(hover:hover)]:group-hover:text-foreground">
                      {rm.name}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="pointer-events-none absolute right-0 top-0 bottom-2 w-10 bg-gradient-to-l from-background to-transparent z-10" />
            </div>
          </div>
        )}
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

  const modelFaqItems: FAQItem[] = [
    {
      question: `How many nude photos of ${model.name} are on GoonerHub?`,
      answer: `GoonerHub currently features ${formattedImages.length} high-resolution nude photos and sex galleries of ${model.name}, with new sets added regularly.`,
    },
    {
      question: `Are ${model.name}'s pictures free to view and download?`,
      answer: `Yes, all ${model.name} adult photos are completely free to view in full resolution and download without an account or subscription.`,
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
      : []),
    {
      question: `What categories does ${model.name} appear in?`,
      answer:
        modelCategories.length > 0
          ? `${model.name} is featured across multiple categories including ${modelCategories
              .map((c) => c.name)
              .join(', ')}.`
          : `${model.name} is featured in our top curated adult model galleries on GoonerHub.`,
    },
  ]

  const modelFooter = (
    <div className="mt-8">
      {modelCategories.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Browse {model.name} by Category
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {modelCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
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
