import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import { JsonLd } from '@/components/seo/json-ld'
import {
  getCategoryBySlug,
  getCategoryForSeo,
  getCategoryList,
  getGalleryImages,
} from '@/lib/data/public-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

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

  const title = `${cat.name} Porn Images - Free Full HD`
  const description = cat.description || `Browse ${cat.name} porn images in free full HD on GoonerHub.`
  const imageUrl = cat.thumbnail_url || '/og-image.png'

  return {
    title,
    description,
    alternates: {
      canonical: `/categories/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://gooner-hub.vercel.app/categories/${slug}`,
      images: [
        {
          url: imageUrl,
          alt: `${cat.name} Porn Images - Free Full HD`,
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

  const formattedImages = images.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? category.name,
      category_slug: cat?.slug ?? category.slug,
      model_name: mdl?.name ?? undefined,
      model_slug: mdl?.slug ?? undefined,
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
        '@type': 'CollectionPage',
        '@id': `https://gooner-hub.vercel.app/categories/${slug}#webpage`,
        url: `https://gooner-hub.vercel.app/categories/${slug}`,
        name: `${category.name} Porn Images - Free Full HD`,
        description: `Browse ${category.name} porn images in free full HD on GoonerHub.`,
        breadcrumb: {
          '@id': `https://gooner-hub.vercel.app/categories/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://gooner-hub.vercel.app/categories/${slug}#breadcrumb`,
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
            name: 'Categories',
            item: 'https://gooner-hub.vercel.app/categories',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.name,
            item: `https://gooner-hub.vercel.app/categories/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://gooner-hub.vercel.app/categories/${slug}#gallery`,
        name: `${category.name} Gallery`,
        url: `https://gooner-hub.vercel.app/categories/${slug}`,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${category.name} image`,
          contentUrl: img.src,
          caption: img.title || `${category.name} image`,
        })),
      },
    ],
  }

  const categoryHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-3 md:px-8">
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition"
        >
          ← All categories
        </Link>
        <h1 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
          {category.name}
        </h1>
      </div>
    </header>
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
        compactHeader
      />
    </>
  )
}
