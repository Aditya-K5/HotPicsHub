import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getImageDetail, getGalleryImages, getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { PhotoOwnerEditButton } from '@/components/photo-owner-edit-button'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { Footer } from '@/components/footer'
import { CldImage } from '@/components/ui/cld-image'
import { PinchZoomImage } from '@/components/pinch-zoom-image'
import { createClient } from '@/lib/supabase/server'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  Calendar,
  Hash,
  User,
  Folder,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Trophy,
} from 'lucide-react'
import type { Metadata } from 'next'
import { formatImageAltText } from '@/lib/seo/image-seo'
import { PhotoShareButton } from '@/components/photo-share-button'
import { PhotoEngagementBar } from '@/components/photo-engagement-bar'
import { CommentsPanel } from '@/components/comments-panel'
import { UserRankBadge } from '@/components/user-rank-badge'
import { SponsorCta } from '@/components/sponsor-cta'

export const revalidate = 3600 // ISR: re-render at most every hour for optimal crawl speed

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const image = await getImageDetail(id)

  if (!image) {
    return {
      title: 'Photo Not Found',
      robots: { index: false, follow: false },
    }
  }

  const catName = image.category?.name || 'Photos'
  const modelName = image.model?.name || ''
  const celebName = image.celebrity?.name || ''
  const creatorName = image.creator?.name || ''
  const isCelebrity = Boolean(
    celebName ||
    ['bollywood', 'hollywood', 'celebrity'].includes(catName.toLowerCase())
  )

  const personName = celebName || creatorName || modelName
  const descriptiveAlt = formatImageAltText({
    altText: image.alt_text,
    title: image.title,
    modelName: modelName,
    celebrityName: celebName,
    categoryName: catName,
    id: image.id,
  })

  const rawTitle = (image.title && image.title.trim()) || ''
  let fullTitle: string
  let description: string

  if (rawTitle) {
    const lower = rawTitle.toLowerCase()
    const hasHot = lower.includes('hot') || lower.includes('sexy')
    const hasPhotoWord = lower.includes('photo') || lower.includes('pic')
    let base = rawTitle
    if (personName && !lower.includes(personName.toLowerCase())) {
      base = `${personName} - ${rawTitle}`
    }
    if (!hasHot && !hasPhotoWord) {
      base = `${base} Hot & Sexy Photo`
    } else if (!hasPhotoWord) {
      base = `${base} Photo`
    }
    fullTitle = `${base} | HotPicsHub`
    description =
      isCelebrity
        ? `View full-size HD hot & sexy photo of ${personName || rawTitle} in ${catName}. ${descriptiveAlt} Free high-resolution wallpaper & photo on HotPicsHub.`
        : `View full-size HD photo of ${personName || rawTitle} in ${catName}. ${descriptiveAlt} Free download and gallery on HotPicsHub.`
  } else if (isCelebrity) {
    const titleBase = `${personName || 'Celebrity'} Hot & Sexy ${catName !== 'Uncategorized' && catName.toLowerCase() !== 'photos' ? catName + ' ' : ''}Photo`
    fullTitle = `${titleBase} | HotPicsHub`
    description =
      `View full-size HD hot & sexy photo of ${personName || 'celebrity'} in ${catName}. ${descriptiveAlt} Free high-resolution wallpaper & photo on HotPicsHub.`
  } else {
    const titleBase = `${personName ? `${personName} ` : ''}Hot ${catName !== 'Uncategorized' && catName.toLowerCase() !== 'photos' ? catName + ' ' : ''}Photo`
    fullTitle = `${titleBase} | HotPicsHub`
    description =
      `View full-size HD photo of ${personName || 'model'} in ${catName}. ${descriptiveAlt} Free download and gallery on HotPicsHub.`
  }

  return {
    title: fullTitle,
    description,
    keywords: personName
      ? [
          `${personName} hot photo`,
          `${personName} hot pic`,
          `${personName} hot pics`,
          `sexy ${personName}`,
          `${personName} sexy photo`,
          `${personName} ${catName.toLowerCase()} photo`,
          'hotpicshub',
        ]
      : [`hot ${catName.toLowerCase()} photo`, 'hotpicshub'],
    alternates: {
      canonical: `https://www.hotpicshub.online/photo/${id}`,
    },
    openGraph: {
      title: fullTitle,
      description,
      type: 'article',
      url: `https://www.hotpicshub.online/photo/${id}`,
      siteName: 'HotPicsHub',
      publishedTime: image.created_at,
      modifiedTime: image.created_at,
      images: [
        {
          url: image.image_url,
          width: image.width || 1200,
          height: image.height || 800,
          alt: descriptiveAlt,
        },
      ],
    },
    other: {
      'thumbnail': image.image_url,
      'article:published_time': image.created_at,
      'article:modified_time': image.created_at,
      'og:updated_time': image.created_at,
    },
    twitter: {
      card: 'summary_large_image',
      site: '@Aditya475737905',
      creator: '@Aditya475737905',
      title: fullTitle,
      description,
      images: [image.image_url],
    },
  }
}

export default async function PhotoDetailPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()
  const [{ data: userResp }, image, categories] = await Promise.all([
    supabase.auth.getUser(),
    getImageDetail(id),
    getCategoryList(),
  ])
  const currentUser = userResp?.user
  const isAdmin = isUserAdmin(currentUser)
  const isOwner = Boolean(currentUser && (currentUser.id === image?.creator_id || isAdmin))

  if (!image) notFound()

  // Fetch related photos (by category or model)
  const relatedImages = await getGalleryImages(
    image.model?.id
      ? { modelId: image.model.id, modelSlug: image.model.slug }
      : image.category?.id
      ? { categoryId: image.category.id, categorySlug: image.category.slug }
      : {}
  )

  let otherImages = relatedImages.filter((img) => img.id !== image.id).slice(0, 12)

  // Ensure 12 related photos are always linked for optimal crawl depth and user engagement
  if (otherImages.length < 12) {
    const existingIds = new Set([image.id, ...otherImages.map((img) => img.id)])
    const fallbackList = await getGalleryImages(
      image.model?.id && image.category?.id
        ? { categoryId: image.category.id, categorySlug: image.category.slug }
        : {}
    )
    for (const extraImg of fallbackList) {
      if (!existingIds.has(extraImg.id)) {
        otherImages.push(extraImg)
        existingIds.add(extraImg.id)
        if (otherImages.length >= 12) break
      }
    }
  }

  const catName = image.category?.name || 'Uncategorized'
  const catSlug = image.category?.slug
  const modelName = image.model?.name
  const modelSlug = image.model?.slug
  const celebName = image.celebrity?.name
  const celebSlug = image.celebrity?.slug
  const creatorName = image.creator?.name
  const creatorSlug = image.creator?.slug
  const personName = celebName || creatorName || modelName
  const isCelebrity = Boolean(
    celebName ||
    ['bollywood', 'hollywood', 'celebrity'].includes(catName.toLowerCase())
  )
  const rawTitle = (image.title && image.title.trim()) || ''
  const photoName =
    rawTitle ||
    (isCelebrity
      ? `${personName || 'Celebrity'} Hot & Sexy ${catName !== 'Uncategorized' && catName.toLowerCase() !== 'photos' ? catName + ' ' : ''}Photo`
      : `${personName ? `${personName} ` : ''}Hot ${catName !== 'Uncategorized' && catName.toLowerCase() !== 'photos' ? catName + ' ' : ''}Photo`)

  const lowerCat = (catSlug || '').toLowerCase()
  const sponsorTarget: 'mature4k' | 'black4k' | 'vip4k' =
    lowerCat.includes('mature') || lowerCat.includes('milf')
      ? 'mature4k'
      : lowerCat.includes('ebony') || lowerCat.includes('black')
      ? 'black4k'
      : 'vip4k'

  const descriptiveAlt = formatImageAltText({
    altText: image.alt_text,
    title: image.title,
    modelName: modelName,
    celebrityName: celebName,
    categoryName: catName,
    id: image.id,
  })

  const breadcrumbItems = [
    { name: 'Home', href: '/' },
    { name: 'Categories', href: '/categories' },
    ...(catSlug ? [{ name: `${catName}`, href: `/categories/${catSlug}` }] : []),
    ...(celebSlug
      ? [{ name: celebName || 'Celebrity', href: `/celebrity/${celebSlug}` }]
      : modelSlug
      ? [{ name: modelName || 'Model', href: `/models/${modelSlug}` }]
      : []),
    { name: rawTitle || (personName ? `${personName} Photo` : 'Photo') },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ImageObject',
        '@id': `https://www.hotpicshub.online/photo/${id}#image`,
        url: `https://www.hotpicshub.online/photo/${id}`,
        contentUrl: image.image_url,
        name: rawTitle || photoName,
        caption: rawTitle || descriptiveAlt,
        description: descriptiveAlt,
        width: image.width ? `${image.width} px` : undefined,
        height: image.height ? `${image.height} px` : undefined,
        datePublished: image.created_at,
        dateModified: image.created_at,
        uploadDate: image.created_at,
        ...(isCelebrity && personName
          ? {
              keywords: `${personName} hot photo, ${personName} hot pic, ${personName} hot pics, ${personName} sexy photo, ${personName} hd wallpaper`,
            }
          : {}),
        ...(celebName
          ? {
              author: {
                '@type': 'Person',
                name: celebName,
                url: celebSlug ? `https://www.hotpicshub.online/celebrity/${celebSlug}` : undefined,
              },
            }
          : creatorName
          ? {
              author: {
                '@type': 'Person',
                name: creatorName,
                url: creatorSlug ? `https://www.hotpicshub.online/creator/${creatorSlug}` : undefined,
              },
            }
          : modelName
          ? {
              author: {
                '@type': 'Person',
                name: modelName,
                url: modelSlug ? `https://www.hotpicshub.online/models/${modelSlug}` : undefined,
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `https://www.hotpicshub.online/photo/${id}#breadcrumb`,
        itemListElement: breadcrumbItems.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: item.href ? `https://www.hotpicshub.online${item.href}` : `https://www.hotpicshub.online/photo/${id}`,
        })),
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
        <header className="border-b border-border/60 bg-background md:bg-background/80 md:backdrop-blur sticky top-0 z-30">
          <div className="mx-auto max-w-[1500px] px-4 py-3 md:px-8 flex items-center justify-between">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight uppercase whitespace-nowrap select-none leading-none"
              style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            >
              HotPicsHub
            </Link>
            <div className="flex items-center gap-3">
              <Link
                href="/categories"
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition"
              >
                Categories
              </Link>
              <Link
                href="/models"
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition"
              >
                Models
              </Link>
              <Link
                href="/tags"
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition"
              >
                Tags
              </Link>
              <Link
                href="/leaderboard"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition ml-1"
              >
                <Trophy className="size-3" />
                <span>Leaderboard</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 flex-1 w-full">
          <Breadcrumbs items={breadcrumbItems} className="mb-4" />

          {/* Photo Showcase Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Image Viewer Display */}
            <div className="lg:col-span-8 flex flex-col items-center">
              <div className="relative w-full rounded-2xl overflow-hidden border border-border/80 bg-black/60 shadow-2xl flex items-center justify-center min-h-[420px] max-h-[85vh]">
                <PinchZoomImage className="w-full flex items-center justify-center">
                  <CldImage
                    src={image.image_url}
                    alt={descriptiveAlt}
                    width={image.width || 1200}
                    height={image.height || 1600}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="max-h-[85vh] w-auto h-auto object-contain mx-auto"
                    priority
                  />
                </PinchZoomImage>

                {/* Adjacent photo navigation arrows for crawlability & user browsing */}
                {image.prevImageId && (
                  <Link
                    href={`/photo/${image.prevImageId}`}
                    className="absolute left-3 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/85 md:bg-black/60 md:backdrop-blur border border-white/20 text-white transition hover:bg-black/90 hover:scale-105"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="size-6" />
                  </Link>
                )}
                {image.nextImageId && (
                  <Link
                    href={`/photo/${image.nextImageId}`}
                    className="absolute right-3 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/85 md:bg-black/60 md:backdrop-blur border border-white/20 text-white transition hover:bg-black/90 hover:scale-105"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="size-6" />
                  </Link>
                )}
              </div>

              {/* Action bar below image */}
              <div className="mt-4 flex w-full items-center justify-between gap-3 px-1">
                <span className="text-xs text-muted-foreground">
                  Photo ID: <span className="font-mono text-foreground/80">{image.id.slice(0, 8)}</span>
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {isOwner && (
                    <PhotoOwnerEditButton
                      image={{
                        id: image.id,
                        title: image.title || '',
                        image_url: image.image_url,
                        category_id: image.category_id,
                        category: image.category,
                        tags: image.tags,
                      }}
                      categories={categories}
                    />
                  )}
                  <PhotoShareButton
                    photoId={image.id}
                    imageUrl={image.image_url}
                    title={descriptiveAlt}
                    modelName={personName}
                    modelSlug={celebSlug || modelSlug}
                    categoryName={catName}
                  />
                  <a
                    href={image.image_url}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:bg-muted hover:border-foreground/30"
                  >
                    <Download className="size-3.5" />
                    Download HD
                  </a>
                </div>
              </div>

              {/* Interactive Engagement Bar: Views, Likes, Dislikes */}
              <PhotoEngagementBar
                imageId={image.id}
                initialLikes={image.favorites_count ?? 0}
                initialDislikes={image.dislikes_count ?? 0}
                initialViews={image.views ?? 0}
                autoIncrementView={true}
                className="w-full mt-3.5"
              />

              {/* 4K Sponsor CTA Banner */}
              <div className="w-full mt-4">
                <SponsorCta
                  label={personName ? `Watch ${personName} in Full 4K Ultra-HD` : 'Watch Full 4K Ultra-HD Video & Gallery'}
                  sublabel="Direct 4K Video Stream • Exclusive Uncensored Sets • Instant Access"
                  source={`photo_main_${image.id}`}
                  targetSite={sponsorTarget}
                  variant="banner"
                />
              </div>

              {/* Photo Comments Section */}
              <CommentsPanel
                imageId={image.id}
                isLoggedIn={!!currentUser}
                className="w-full mt-6 rounded-2xl border border-border/80 overflow-hidden shadow-md"
              />
            </div>

            {/* Right: Meta, Model, Category, Tags Information */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="rounded-2xl border border-border/70 bg-muted/20 p-5 md:p-6">
                <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">
                  {photoName}
                </h1>

                <div className="mt-6 divide-y divide-border/40 text-xs">
                  {/* Uploader Attribution ("Uploaded by Whom") */}
                  {image.uploader ? (
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <User className="size-3.5 text-primary" /> Uploaded by:
                      </span>
                      <Link
                        href={`/user/${image.uploader.id}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:underline group/uploader"
                      >
                        {image.uploader.avatar_url ? (
                          <img
                            src={image.uploader.avatar_url}
                            alt={image.uploader.name}
                            className="size-4 rounded-full object-cover shrink-0 ring-1 ring-border"
                          />
                        ) : null}
                        <span className="group-hover/uploader:text-primary transition-colors">{image.uploader.name}</span>
                        {image.uploader.rank_tier && (
                          <UserRankBadge tier={image.uploader.rank_tier} title={image.uploader.rank_title} size="xs" />
                        )}
                      </Link>
                    </div>
                  ) : (
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <User className="size-3.5 text-muted-foreground" /> Uploaded by:
                      </span>
                      <span className="text-muted-foreground">HotPicsHub Community</span>
                    </div>
                  )}
                  {modelName && modelSlug && (
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <User className="size-3.5" /> Model:
                      </span>
                      <Link
                        href={`/models/${modelSlug}`}
                        className="font-semibold text-foreground hover:underline"
                      >
                        {modelName} →
                      </Link>
                    </div>
                  )}

                  {celebName && celebSlug && (
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <User className="size-3.5" /> Celebrity:
                      </span>
                      <Link
                        href={`/celebrity/${celebSlug}`}
                        className="font-semibold text-foreground hover:underline"
                      >
                        {celebName} →
                      </Link>
                    </div>
                  )}

                  {creatorName && creatorSlug && (
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <User className="size-3.5" /> Creator:
                      </span>
                      <Link
                        href={`/creator/${creatorSlug}`}
                        className="font-semibold text-foreground hover:underline"
                      >
                        {creatorName} →
                      </Link>
                    </div>
                  )}

                  {catSlug && catSlug.toLowerCase() !== 'uncategorized' && (!catName || catName.toLowerCase() !== 'uncategorized') && (
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Folder className="size-3.5" /> Category:
                      </span>
                      <Link
                        href={`/categories/${catSlug}`}
                        className="font-semibold text-foreground hover:underline"
                      >
                        {catName} Porn Pics →
                      </Link>
                    </div>
                  )}

                  {image.created_at && (
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Calendar className="size-3.5" /> Added:
                      </span>
                      <span className="text-muted-foreground">
                        {new Date(image.created_at).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  )}

                  <div className="py-2.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Eye className="size-3.5" /> Total Views:
                    </span>
                    <span className="font-semibold text-foreground tabular-nums">
                      {(image.views ?? 0).toLocaleString()}
                    </span>
                  </div>

                  <div className="py-2.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-emerald-500">
                      <ThumbsUp className="size-3.5" /> Likes:
                    </span>
                    <span className="font-semibold text-foreground tabular-nums">
                      {(image.favorites_count ?? 0).toLocaleString()}
                    </span>
                  </div>

                  <div className="py-2.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-rose-500">
                      <ThumbsDown className="size-3.5" /> Dislikes:
                    </span>
                    <span className="font-semibold text-foreground tabular-nums">
                      {(image.dislikes_count ?? 0).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Tags associated with this image */}
                {image.tags.length > 0 && (
                  <div className="mt-6 border-t border-border/40 pt-4">
                    <span className="text-xs font-semibold text-muted-foreground block mb-2">
                      Tags & Themes:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {image.tags.map((tag) => (
                        <Link
                          key={tag.id}
                          href={`/tags/${tag.slug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-muted transition"
                        >
                          <Hash className="size-2.5 text-muted-foreground" />
                          {tag.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar Sponsor Card */}
              <SponsorCta
                label={personName ? `${personName} — Official 4K Paysite` : 'VIP 4K Ultra-HD Access'}
                sublabel="Access 10,000+ uncut 4K movies, VR scenes, and private sets on VIP 4K."
                source={`photo_side_${image.id}`}
                targetSite={sponsorTarget}
                variant="sidebar"
              />
            </div>
          </div>

          {/* Related Images Section */}
          {otherImages.length > 0 && (
            <section className="mt-14 border-t border-border/60 pt-10">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold tracking-tight">
                    {modelName ? `More Nude Photos of ${modelName}` : `More ${catName} Porn Pics`}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Continue browsing related high-resolution adult galleries.
                  </p>
                </div>
                {modelSlug ? (
                  <Link
                    href={`/models/${modelSlug}`}
                    className="text-xs font-semibold text-foreground hover:underline"
                  >
                    View All {modelName} Photos →
                  </Link>
                ) : catSlug ? (
                  <Link
                    href={`/categories/${catSlug}`}
                    className="text-xs font-semibold text-foreground hover:underline"
                  >
                    View All {catName} Photos →
                  </Link>
                ) : null}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                {otherImages.map((rel, relIdx) => {
                  const relCat = Array.isArray(rel.category) ? rel.category[0] : rel.category
                  const relMdl = Array.isArray(rel.model) ? rel.model[0] : rel.model
                  const relModelName = relMdl?.name || (rel.model_id === image.model?.id ? modelName : '')
                  const relCatName = relCat?.name || (rel.category_id === image.category?.id ? catName : 'Adult')
                  
                  // SEO anchor keyword formatting (e.g. "{model} {category} picture")
                  const relAnchorText = rel.alt_text || rel.title || `${relModelName ? `${relModelName} ` : ''}${relCatName} picture`
                  const relCardLabel = rel.title || `${relModelName ? `${relModelName} ` : ''}${relCatName} Photo`

                  return (
                    <Link
                      key={rel.id}
                      href={`/photo/${rel.id}`}
                      aria-label={`View ${relAnchorText}`}
                      title={relAnchorText}
                      className={`group relative overflow-hidden rounded-xl border border-border/60 bg-muted/40 aspect-[3/4] block [@media(hover:hover)]:transition [@media(hover:hover)]:hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring ${
                        relIdx >= 6 ? 'photo-card-deferred' : ''
                      }`}
                      style={{
                        contain: 'paint layout',
                      }}
                    >
                      <CldImage
                        src={rel.image_url}
                        alt={relAnchorText}
                        width={Math.min(rel.width || 400, 400)}
                        height={rel.width && rel.height ? Math.round(Math.min(rel.width || 400, 400) * (rel.height / rel.width)) : 600}
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                        className="h-full w-full object-cover [@media(hover:hover)]:transition [@media(hover:hover)]:duration-200 [@media(hover:hover)]:group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2 transition duration-200">
                        <span className="block text-[11px] font-medium text-white/90 truncate">
                          {relCardLabel}
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
        </main>

        <Footer />
      </div>
    </>
  )
}
