import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import {
  getCreatorDetail,
  getGalleryImages,
  getCategoryList,
  getChannelsWithCounts,
  getChannelFeaturedModels,
  mapToGalleryImage,
} from '@/lib/data/public-gallery'
import { isChannelCreator } from '@/lib/data/gallery-queries'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/json-ld'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import { ChannelProfileView } from '@/components/channel-profile-view'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const channel = await getCreatorDetail(slug)

  if (!channel) {
    return {
      title: 'Studio Channel Not Found',
      robots: { index: false, follow: false },
    }
  }

  const { stats, text } = parseDescription(channel.description || '')
  let seoDescription =
    text ||
    `Browse all high-resolution nude photos, verified pornstar galleries, and studio productions from ${channel.name} on HotPicsHub.`

  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ')
    seoDescription = `${channel.name} adult studio photos & bio (${statsStr}). ${seoDescription}`
  }

  const title =
    channel.seo_title || `${channel.name} - Studio Channel Photos & Featured Pornstars`
  const description = channel.seo_description || seoDescription.slice(0, 160)
  const imageUrl = channel.thumbnail_url || '/og-image.png'

  const lastUploaded = channel.last_uploaded_at || channel.created_at || undefined

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.hotpicshub.online/channels/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'profile',
      url: `https://www.hotpicshub.online/channels/${slug}`,
      ...(lastUploaded ? { modifiedTime: lastUploaded } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${channel.name} Studio Channel Photos | HotPicsHub`,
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

export default async function ChannelDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Parallel fetches: user auth, categories, channel details, and all channels from cache
  const [
    { data: userResp },
    categories,
    channel,
    allChannels,
  ] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getCreatorDetail(slug),
    getChannelsWithCounts(),
  ])

  if (!channel) notFound()

  // If this entry is actually a content creator, redirect to the dedicated /creator route
  if (!isChannelCreator(channel)) {
    redirect(`/creator/${slug}`)
  }

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)
  const { stats, text } = parseDescription(channel.description || '')

  // Load published images and featured performers for this channel
  const [images, featuredModels] = await Promise.all([
    getGalleryImages({ creatorId: channel.id, creatorSlug: slug }),
    getChannelFeaturedModels(channel.id),
  ])

  // Pre-load user favorites for this channel's images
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
        '@id': `https://www.hotpicshub.online/channels/${slug}#webpage`,
        url: `https://www.hotpicshub.online/channels/${slug}`,
        name: `${channel.name} Studio Channel Photos & Featured Stars | HotPicsHub`,
        description:
          text ||
          `Browse all high-resolution photos, verified pornstars, and studio productions of ${channel.name} on HotPicsHub.`,
        dateModified: channel.last_uploaded_at || channel.created_at || undefined,
        datePublished: channel.created_at || undefined,
        mainEntity: {
          '@type': 'Organization',
          name: channel.name,
          image: channel.thumbnail_url || 'https://www.hotpicshub.online/og-image.png',
          description: text || undefined,
        },
        breadcrumb: {
          '@id': `https://www.hotpicshub.online/channels/${slug}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/channels/${slug}#breadcrumb`,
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
            name: 'Channels',
            item: 'https://www.hotpicshub.online/channels',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: channel.name,
            item: `https://www.hotpicshub.online/channels/${slug}`,
          },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `https://www.hotpicshub.online/channels/${slug}#gallery`,
        name: channel.seo_title || `${channel.name} Studio Channel Photo Gallery`,
        url: `https://www.hotpicshub.online/channels/${slug}`,
        dateModified: channel.last_uploaded_at || channel.created_at || undefined,
        datePublished: channel.created_at || undefined,
        image: formattedImages.slice(0, 20).map((img) => ({
          '@type': 'ImageObject',
          name: img.title || `${channel.name} photo`,
          contentUrl: img.src,
          caption: img.title || `${channel.name} photo`,
          uploadDate: (img as any).created_at || undefined,
        })),
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialCategories={categories || []}
        isLoggedIn={!!user}
        isAdmin={isAdmin}
      >
        <ChannelProfileView
          channel={channel}
          initialImages={formattedImages}
          featuredModels={featuredModels}
          allChannels={allChannels || []}
          initialFavorites={initialFavorites}
          isLoggedIn={!!user}
          isAdmin={isAdmin}
          categories={categories || []}
        />
      </ExploreApp>
    </>
  )
}
