import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export type CloudinaryGalleryImage = {
  id: string
  title: string
  category: string
  tags: string[]
  src: string
  ratio: string
  description: string
}

export async function getCloudinaryFolderImages(folder = 'Home/Girls'): Promise<CloudinaryGalleryImage[]> {
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) return []

  try {
    const result = await cloudinary.api.resources({
      type: 'upload',
      resource_type: 'image',
      prefix: folder,
      max_results: 100,
      context: true,
      tags: true,
    })

    return result.resources.map((resource: { public_id: string; secure_url: string; width?: number; height?: number; context?: { custom?: Record<string, string> }; tags?: string[] }) => {
      const custom = resource.context?.custom ?? {}
      const title = custom.title || resource.public_id.split('/').pop()?.replace(/[-_]/g, ' ') || 'Untitled image'
      const category = custom.category || 'People'
      const tags = custom.tags?.split(',').map((tag) => tag.trim()).filter(Boolean) || resource.tags || ['Portrait']
      const ratio = (resource.width || 1) >= (resource.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]'

      return {
        id: resource.public_id,
        title,
        category,
        tags,
        src: resource.secure_url,
        ratio,
        description: custom.description || 'A curated image from the ImageGoon Girls collection.',
      }
    })
  } catch (error) {
    console.error('[v0] Cloudinary gallery load failed:', error)
    return []
  }
}
