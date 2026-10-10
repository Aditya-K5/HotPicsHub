import type { MetadataRoute } from 'next'
import {
  getCategoriesWithCounts,
  getModelsWithCounts,
  getCelebritiesWithCounts,
  getCreatorsWithCounts,
  getTagsWithCounts,
  getGalleryImages,
} from '@/lib/data/public-gallery'

export const revalidate = 3600 // Revalidate sitemap at most every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hotpicshub.online').replace(/\/+$/, '')
  const currentDate = new Date()

  // Fetch categories, models, celebrities, creators, tags, and published images in parallel
  const [categories, models, celebrities, creators, tags, allImages] = await Promise.all([
    getCategoriesWithCounts().catch((err) => {
      console.error('Failed to fetch categories for sitemap:', err)
      return []
    }),
    getModelsWithCounts().catch((err) => {
      console.error('Failed to fetch models for sitemap:', err)
      return []
    }),
    getCelebritiesWithCounts().catch((err) => {
      console.error('Failed to fetch celebrities for sitemap:', err)
      return []
    }),
    getCreatorsWithCounts().catch((err) => {
      console.error('Failed to fetch creators for sitemap:', err)
      return []
    }),
    getTagsWithCounts().catch((err) => {
      console.error('Failed to fetch tags for sitemap:', err)
      return []
    }),
    getGalleryImages().catch((err) => {
      console.error('Failed to fetch images for sitemap:', err)
      return []
    }),
  ])

  // Map images by category ID, model ID, celebrity ID, and creator ID for instant O(1) lookup
  const imagesByCategoryId = new Map<string, string[]>()
  const imagesByModelId = new Map<string, string[]>()
  const imagesByCelebrityId = new Map<string, string[]>()
  const imagesByCreatorId = new Map<string, string[]>()
  const homeImageUrls: string[] = []

  for (const img of allImages || []) {
    if (!img.image_url) continue
    if (homeImageUrls.length < 50) {
      homeImageUrls.push(img.image_url)
    }
    if (img.category_id) {
      const existing = imagesByCategoryId.get(img.category_id) || []
      if (existing.length < 50) {
        existing.push(img.image_url)
        imagesByCategoryId.set(img.category_id, existing)
      }
    }
    if (img.model_id) {
      const existing = imagesByModelId.get(img.model_id) || []
      if (existing.length < 50) {
        existing.push(img.image_url)
        imagesByModelId.set(img.model_id, existing)
      }
    }
    if (img.celebrity_id) {
      const existing = imagesByCelebrityId.get(img.celebrity_id) || []
      if (existing.length < 50) {
        existing.push(img.image_url)
        imagesByCelebrityId.set(img.celebrity_id, existing)
      }
    }
    if ((img as any).content_creator_id) {
      const existing = imagesByCreatorId.get((img as any).content_creator_id) || []
      if (existing.length < 50) {
        existing.push(img.image_url)
        imagesByCreatorId.set((img as any).content_creator_id, existing)
      }
    }
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
      images: homeImageUrls.length > 0 ? homeImageUrls : undefined,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
      images: (categories || [])
        .map((c) => c.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
    },
    {
      url: `${baseUrl}/pornstar`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
      images: (models || [])
        .map((m) => m.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
    },
    {
      url: `${baseUrl}/celebrity`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
      images: (celebrities || [])
        .map((c) => c.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
    },
    {
      url: `${baseUrl}/creator`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
      images: (creators || [])
        .map((c) => c.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
    },
    {
      url: `${baseUrl}/tags`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ]

  const categoryRoutes: MetadataRoute.Sitemap = (categories || []).map((cat) => {
    const catImages = imagesByCategoryId.get(cat.id) || []
    const combinedImages = [
      ...(cat.thumbnail_url ? [cat.thumbnail_url] : []),
      ...catImages,
    ].slice(0, 50)

    return {
      url: `${baseUrl}/categories/${cat.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: combinedImages.length > 0 ? combinedImages : undefined,
    }
  })

  const modelRoutes: MetadataRoute.Sitemap = (models || []).map((model) => {
    const modelImages = imagesByModelId.get(model.id) || []
    const combinedImages = [
      ...(model.thumbnail_url ? [model.thumbnail_url] : []),
      ...modelImages,
    ].slice(0, 50)

    return {
      url: `${baseUrl}/models/${model.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: combinedImages.length > 0 ? combinedImages : undefined,
    }
  })

  const celebrityRoutes: MetadataRoute.Sitemap = (celebrities || []).map((celebrity) => {
    const celebrityImages = imagesByCelebrityId.get(celebrity.id) || []
    const combinedImages = [
      ...(celebrity.thumbnail_url ? [celebrity.thumbnail_url] : []),
      ...celebrityImages,
    ].slice(0, 50)

    return {
      url: `${baseUrl}/celebrity/${celebrity.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: combinedImages.length > 0 ? combinedImages : undefined,
    }
  })

  const creatorRoutes: MetadataRoute.Sitemap = (creators || []).map((creator) => {
    const creatorImages = imagesByCreatorId.get(creator.id) || []
    const combinedImages = [
      ...(creator.thumbnail_url ? [creator.thumbnail_url] : []),
      ...creatorImages,
    ].slice(0, 50)

    return {
      url: `${baseUrl}/creator/${creator.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
      images: combinedImages.length > 0 ? combinedImages : undefined,
    }
  })

  const tagRoutes: MetadataRoute.Sitemap = (tags || [])
    .filter((t) => t.image_count > 0)
    .map((tag) => ({
      url: `${baseUrl}/tags/${tag.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.6,
    }))

  const photoRoutes: MetadataRoute.Sitemap = (allImages || [])
    .filter((img) => Boolean(img.id))
    .map((img) => {
      const isCeleb = Boolean(
        img.celebrity_id ||
        (Array.isArray(img.celebrity) && img.celebrity.length > 0) ||
        (img.celebrity && (img.celebrity as any).name)
      )
      return {
        url: `${baseUrl}/photo/${img.id}`,
        lastModified: img.created_at ? new Date(img.created_at) : currentDate,
        changeFrequency: 'monthly',
        priority: isCeleb ? 0.8 : 0.6,
        images: img.image_url ? [img.image_url] : undefined,
      }
    })

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...modelRoutes,
    ...celebrityRoutes,
    ...creatorRoutes,
    ...tagRoutes,
    ...photoRoutes,
  ]
}
