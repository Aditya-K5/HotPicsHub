import type { MetadataRoute } from 'next'
import { getCategoriesWithCounts, getModelsWithCounts, getGalleryImages } from '@/lib/data/public-gallery'

export const revalidate = 3600 // Revalidate sitemap at most every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gooner-hub.vercel.app'
  const currentDate = new Date()

  // Fetch categories, models, and published images in parallel
  const [categories, models, allImages] = await Promise.all([
    getCategoriesWithCounts().catch((err) => {
      console.error('Failed to fetch categories for sitemap:', err)
      return []
    }),
    getModelsWithCounts().catch((err) => {
      console.error('Failed to fetch models for sitemap:', err)
      return []
    }),
    getGalleryImages().catch((err) => {
      console.error('Failed to fetch images for sitemap:', err)
      return []
    }),
  ])

  // Map images by category ID and model ID for instant O(1) lookup
  const imagesByCategoryId = new Map<string, string[]>()
  const imagesByModelId = new Map<string, string[]>()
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
      url: `${baseUrl}/models`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
      images: (models || [])
        .map((m) => m.thumbnail_url)
        .filter((url): url is string => Boolean(url))
        .slice(0, 50),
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

  return [...staticRoutes, ...categoryRoutes, ...modelRoutes]
}
