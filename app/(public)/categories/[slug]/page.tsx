import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { JsonLd } from '@/components/seo/json-ld'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import {
  getCategoryBySlug,
  getCategoryForSeo,
  getCategoryList,
  getGalleryImages,
  mapToGalleryImage,
} from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = await getCategoryForSeo(slug)

  if (!cat) {
    return {
      title: 'Category Not Found',
      robots: { index: false, follow: false },
    }
  }

  const title = cat.seo_title || `${cat.name} Porn Pics - Free ${cat.name} Sex Photos & Nude Images`
  const description = cat.seo_description || cat.description || `Browse the best ${cat.name} porn pics and high-resolution sex photos for free on HotPicsHub. Updated daily with top models and galleries.`
  const imageUrl = cat.thumbnail_url || '/og-image.png'

  const lastUploaded = cat.last_uploaded_at || undefined

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/categories/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.hotpicshub.online/categories/${slug}`,
      ...(lastUploaded ? { modifiedTime: lastUploaded } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${cat.name} Porn Pics - Free High Res Sex Photos`,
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

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel: user auth + category detail + sidebar categories
  const [
    { data: userResp },
    category,
    allCategoriesData,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryBySlug(slug),
    getCategoryList(),
  ])

  if (!category) notFound()

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Fetch published images for this category from cache
  const images = await getGalleryImages({ categoryId: category.id, categorySlug: slug })

  // Pre-load favorites for the logged-in user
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
        '@type': 'CollectionPage',
        '@id': `https://www.hotpicshub.online/categories/${slug}#webpage`,
        url: `https://www.hotpicshub.online/categories/${slug}`,
        name: category.seo_title || `${category.name} Porn Pics - Free ${category.name} Sex Photos & Nude Images | HotPicsHub`,
        description: category.seo_description || `Browse the best ${category.name} porn pics and high-resolution sex photos for free on HotPicsHub.`,
        dateModified: category.last_uploaded_at || undefined,
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/categories/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/categories/${slug}#breadcrumb`,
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
            name: 'Categories',
            item: 'https://www.hotpicshub.online/categories',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.name,
            item: `https://www.hotpicshub.online/categories/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/categories/${slug}#gallery`,
        name: `${category.name} Gallery`,
        url: `https://www.hotpicshub.online/categories/${slug}`,
        dateModified: category.last_uploaded_at || undefined,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${category.name} porn photo`,
          contentUrl: img.src,
          caption: img.title || `${category.name} porn photo`,
          uploadDate: (img as any).created_at || undefined,
          datePublished: (img as any).created_at || undefined,
        })),
      },
    ],
  }

  const relatedCategories = (allCategoriesData || []).filter((c) => c.slug !== slug).slice(0, 8)

  const categoryModels = Array.from(
    new Map(
      formattedImages
        .filter((img) => img.model_name && img.model_slug)
        .map((img) => [img.model_slug, { name: img.model_name!, slug: img.model_slug! }])
    ).values()
  )

  const categoryIntroText =
    `Browse our curated archive of free ${category.name} porn pics, hot naked adult models, and high-resolution sex photo galleries. Explore hundreds of HD adult images updated daily for your viewing pleasure.`

  const faqItems: FAQItem[] = [
    {
      question: `Are all ${category.name} porn photos free on HotPicsHub?`,
      answer: `Yes, all ${category.name} porn pics and nude galleries on HotPicsHub are 100% free to browse in full resolution with no paywalls, hidden fees, or subscription required.`,
    },
    {
      question: `What image quality can I expect in the ${category.name} gallery?`,
      answer: `All ${category.name} photos are delivered in crisp high-definition (HD) via Cloudinary CDN, optimized for both mobile and desktop screens.`,
    },
    {
      question: `How often is the ${category.name} collection updated?`,
      answer: `Our adult photo archives are updated regularly with fresh content, trending adult models, and newly curated ${category.name} photo sets.`,
    },
    {
      question: `Can I download full-size ${category.name} images?`,
      answer: `Yes, you can click on any image to open the viewer modal and use the direct download button to save high-resolution copies directly to your device.`,
    },
  ]

  const categoryHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-2.5 md:py-3 md:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Categories', href: '/categories' },
            { name: `${category.name} Porn Pics` },
          ]}
          className="mb-1"
        />
        <h1 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
          {category.seo_title || `${category.name} Porn Pics`}
        </h1>
        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
          <span>
            {formattedImages.length}{' '}
            {formattedImages.length === 1 ? 'image' : 'images'}
          </span>
          {category.last_uploaded_at && (
            <>
              <span className="text-border">•</span>
              <span className="inline-flex items-center gap-1 text-muted-foreground/90">
                <span>Updated</span>
                <time dateTime={category.last_uploaded_at}>
                  {new Intl.DateTimeFormat('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  }).format(new Date(category.last_uploaded_at))}
                </time>
              </span>
            </>
          )}
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed max-w-3xl">
          {category.seo_description || categoryIntroText}
        </p>
        {relatedCategories.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="text-xs font-medium text-muted-foreground mr-1">Related:</span>
            {relatedCategories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className="rounded-full border border-border/60 bg-muted/40 px-2.5 py-1 text-xs text-foreground/80 transition hover:bg-muted hover:text-foreground hover:border-foreground/20"
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )

  const categoryFooter = (
    <div className="mt-8">
      {categoryModels.length > 0 && (
        <section className="mb-6 rounded-2xl border border-border/60 bg-muted/20 p-5 md:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Top Models in {category.name}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {categoryModels.map((m) => (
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
        items={faqItems}
        title={`${category.name} Porn Pics — FAQs`}
      />
    </div>
  )

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialImages={formattedImages}
        initialFavorites={initialFavorites}
        initialCategories={allCategoriesData || []}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
        headerContent={categoryHeader}
        footerContent={categoryFooter}
        compactHeader
      />
    </>
  )
}
