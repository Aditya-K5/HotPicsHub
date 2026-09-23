import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCelebrityDetail, getGalleryImages, getCategoryList, getCelebritiesWithCounts } from '@/lib/data/public-gallery'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { VerifiedBadge } from '@/components/model-card'
import { Sparkles } from 'lucide-react'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

function parseDescription(description: string) {
  if (!description) return { stats: {}, text: '' }
  const lines = description.split('\n')
  const stats: Record<string, string> = {}
  const textLines: string[] = []

  const statKeys = ['Height', 'Weight', 'Body Measurements', 'Body measurements', 'Measurements', 'Ass', 'Breast', 'Ethnicity', 'Hair color', 'Country of birth', 'Tattoos', 'Occupation', 'Age', 'Known for']

  for (const line of lines) {
    let matched = false
    for (const key of statKeys) {
      if (line.trim().toLowerCase().startsWith(key.toLowerCase() + ':')) {
        const val = line.substring(line.indexOf(':') + 1).trim()
        if (val) stats[key] = val
        matched = true
        break
      }
    }
    if (!matched) {
      textLines.push(line)
    }
  }

  return { stats, text: textLines.join('\n').trim() }
}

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
  let seoDescription = text || `View all high-resolution nude photos, leaked sex pics, and verified galleries of ${celebrity.name} on HotPicsHub.`
  
  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${celebrity.name} celebrity nude pics & bio (${statsStr}). ${seoDescription}`
  }

  const title = `${celebrity.name} Nude Pics, Leaked Photos & Sex Galleries`
  const description = seoDescription.slice(0, 160)
  const imageUrl = celebrity.thumbnail_url || '/og-image.png'

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/celebrity/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/celebrity/${slug}`,
      images: [
        {
          url: imageUrl,
          alt: `${celebrity.name} Nude Pics & Leaked Photos | HotPicsHub`,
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

  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Celebrity',
      category_slug: cat?.slug ?? undefined,
      celebrity_name: celebrity.name,
      celebrity_slug: celebrity.slug,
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
        '@id': `https://www.hotpicshub.online/celebrity/${slug}#webpage`,
        url: `https://www.hotpicshub.online/celebrity/${slug}`,
        name: `${celebrity.name} Nude Pics & Leaked Photos | HotPicsHub`,
        description: text || `View all high-resolution nude photos and leaked sex pics of ${celebrity.name} on HotPicsHub.`,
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
        name: `${celebrity.name} Celebrity Photo Gallery`,
        url: `https://www.hotpicshub.online/celebrity/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${celebrity.name} photo`,
          contentUrl: img.src,
          caption: img.title || `${celebrity.name} photo`,
        })),
      },
    ],
  }

  const relatedCelebrities = (allCelebrities || []).filter((c) => c.slug !== slug).slice(0, 10)

  const celebrityHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Celebrities', href: '/celebrity' },
            { name: `${celebrity.name} Nude Pics` },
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
                  <span className="text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {celebrity.name} Nude Pics
                </h1>
                <VerifiedBadge className="size-5 sm:size-6" />
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-xs text-amber-300 border border-amber-500/30 font-medium">
                  <Sparkles className="size-3 text-amber-400" />
                  Celebrity
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {formattedImages.length}{' '}
                {formattedImages.length === 1 ? 'image' : 'images'}
              </p>
              {text && (
                <p className="mt-1 max-w-prose text-sm text-muted-foreground whitespace-pre-line">
                  {text}
                </p>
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

        {/* Related Celebrities horizontal strip */}
        {relatedCelebrities.length > 0 && (
          <div className="mt-6 border-t border-border/40 pt-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Other Famous Celebrities
              </span>
              <Link href="/celebrity" className="text-xs text-muted-foreground hover:text-foreground transition">
                View all →
              </Link>
            </div>
            <div className="relative">
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none" style={{ maskImage: 'linear-gradient(to right, black calc(100% - 48px), transparent)', WebkitMaskImage: 'linear-gradient(to right, black calc(100% - 48px), transparent)' }}>
                {relatedCelebrities.map((rc) => (
                  <Link
                    key={rc.id}
                    href={`/celebrity/${rc.slug}`}
                    className="group flex flex-col items-center gap-1.5 shrink-0 rounded-lg p-1 transition hover:bg-muted/40"
                    style={{ width: 72 }}
                  >
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border group-hover:border-foreground/40 bg-muted">
                      {rc.thumbnail_url ? (
                        <CldImage
                          src={rc.thumbnail_url}
                          alt={`${rc.name} photo`}
                          fill
                          sizes="56px"
                          className="object-cover transition group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs">👤</div>
                      )}
                    </div>
                    <span className="text-xs text-center line-clamp-1 text-foreground/80 group-hover:text-foreground">
                      {rc.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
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
      question: `How many nude photos of ${celebrity.name} are on HotPicsHub?`,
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
    <div className="mt-8">
      {celebrityCategories.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Browse {celebrity.name} by Category
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {celebrityCategories.map((cat) => (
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
