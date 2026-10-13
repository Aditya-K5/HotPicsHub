import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import {
  getTagBySlug,
  getTagImages,
  getTagsWithCounts,
  getCategoryList,
} from '@/lib/data/public-gallery'
import { Hash } from 'lucide-react'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tag = await getTagBySlug(slug)

  if (!tag) {
    return {
      title: 'Tag Not Found',
      robots: { index: false, follow: false },
    }
  }

  const title = `${tag.name} Porn Pics - Free ${tag.name} Sex Photos & Nude Galleries`
  const description = `Browse the best free ${tag.name} porn pics and HD sex photos on HotPicsHub. Discover top adult models, galleries, and high-resolution images tagged with ${tag.name}.`

  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: `https://www.hotpicshub.online/tags/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.hotpicshub.online/tags/${slug}`,
      images: [
        {
          url: '/og-image.png',
          alt: `${tag.name} Porn Pics - Free High-Res Sex Photos`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
}

export default async function TagDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetch: auth, tag info, all tags (for related tags), categories (sidebar)
  const [
    { data: userResp },
    tag,
    allTags,
    categories,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getTagBySlug(slug),
    getTagsWithCounts(),
    getCategoryList(),
  ])

  if (!tag) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Fetch images for this tag
  const images = await getTagImages(tag.id, slug)

  // User favorites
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
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    const cel = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
    const cre = Array.isArray(img.creator) ? img.creator[0] : img.creator
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Uncategorized',
      category_slug: cat?.slug ?? undefined,
      model_name: mdl?.name ?? undefined,
      model_slug: mdl?.slug ?? undefined,
      celebrity_name: cel?.name ?? undefined,
      celebrity_slug: cel?.slug ?? undefined,
      creator_name: cre?.name ?? undefined,
      creator_slug: cre?.slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
      views: (img as any).views ?? 0,
      created_at: (img as any).created_at,
    }
  })

  // Sibling related tags (popular tags excluding this one)
  const relatedTags = allTags
    .filter((t) => t.slug !== slug && t.image_count > 0)
    .sort((a, b) => b.image_count - a.image_count)
    .slice(0, 10)

  // Unique models appearing in this tag
  const tagModels = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.model_name && img.model_slug)
        .map((img) => [img.model_slug, { name: img.model_name!, slug: img.model_slug! }])
    ).values()
  )

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `https://www.hotpicshub.online/tags/${slug}#webpage`,
        url: `https://www.hotpicshub.online/tags/${slug}`,
        name: `${tag.name} Porn Pics - Free ${tag.name} Sex Photos & Nude Galleries | HotPicsHub`,
        description: `Browse free HD ${tag.name} porn pics and nude adult galleries on HotPicsHub.`,
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/tags/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/tags/${slug}#breadcrumb`,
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
            name: 'Tags',
            item: 'https://www.hotpicshub.online/tags',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tag.name,
            item: `https://www.hotpicshub.online/tags/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/tags/${slug}#gallery`,
        name: `${tag.name} Gallery`,
        url: `https://www.hotpicshub.online/tags/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${tag.name} porn photo`,
          contentUrl: img.src,
          caption: img.title || `${tag.name} porn photo`,
        })),
      },
    ],
  }

  const tagFaqItems: FAQItem[] = [
    {
      question: `What kind of photos are in the ${tag.name} collection?`,
      answer: `The ${tag.name} collection features high-resolution porn pics, sexy nude photo shoots, and adult model galleries matching the "${tag.name}" theme.`,
    },
    {
      question: `Are all ${tag.name} pictures free to view and download?`,
      answer: `Yes, all ${tag.name} photos on HotPicsHub are 100% free with no paywalls or subscription required.`,
    },
    {
      question: `How frequently are new ${tag.name} photos added?`,
      answer: `Our library is updated regularly with newly uploaded and curated adult content from top models and creators.`,
    },
  ]

  const tagHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-2.5 md:py-3 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Tags', href: '/tags' },
            { name: `#${tag.name}` },
          ]}
          className="mb-1"
        />
        <div className="flex items-center gap-2">
          <Hash className="size-5 text-muted-foreground" />
          <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
            {tag.name} Porn Pics
          </h1>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed max-w-3xl">
          Browse our curated archive of free {tag.name} porn pics, naked babes, and erotic galleries. Showing {formattedImages.length} high-resolution photos.
        </p>
        {relatedTags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="text-xs font-medium text-muted-foreground mr-1">Related Tags:</span>
            {relatedTags.map((t) => (
              <Link
                key={t.id}
                href={`/tags/${t.slug}`}
                className="rounded-full border border-border/60 bg-muted/40 px-2.5 py-1 text-xs text-foreground/80 transition hover:bg-muted hover:text-foreground hover:border-foreground/20"
              >
                #{t.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )

  const tagFooter = (
    <div className="mt-8">
      {tagModels.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Models with #{tag.name} Photos
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {tagModels.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                className="rounded-full border border-border/60 bg-background/80 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
              >
                {m.name}
              </Link>
            ))}
          </div>
        </section>
      )}
      <FAQSection
        items={tagFaqItems}
        title={`#${tag.name} Porn Pics — FAQs`}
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
        headerContent={tagHeader}
        footerContent={tagFooter}
        compactHeader
      />
    </>
  )
}
