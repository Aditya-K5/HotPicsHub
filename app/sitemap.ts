import type { MetadataRoute } from 'next'
import { getCategoryList, getModelsWithCounts } from '@/lib/data/public-gallery'

export const revalidate = 3600 // Revalidate sitemap at most every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gooner-hub.vercel.app'
  const currentDate = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/models`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ]

  let categoryRoutes: MetadataRoute.Sitemap = []
  try {
    const categories = await getCategoryList()
    categoryRoutes = (categories || []).map((cat) => ({
      url: `${baseUrl}/categories/${cat.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
    }))
  } catch (error) {
    console.error('Failed to fetch categories for sitemap:', error)
  }

  let modelRoutes: MetadataRoute.Sitemap = []
  try {
    const models = await getModelsWithCounts()
    modelRoutes = (models || []).map((model) => ({
      url: `${baseUrl}/models/${model.slug}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.7,
    }))
  } catch (error) {
    console.error('Failed to fetch models for sitemap:', error)
  }

  return [...staticRoutes, ...categoryRoutes, ...modelRoutes]
}
