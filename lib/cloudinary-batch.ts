import { cloudinary } from '@/lib/cloudinary'

export type CloudinaryUploadedPhoto = {
  secure_url: string
  public_id: string
  width: number
  height: number
}

/**
 * Upload 1..N image files to Cloudinary with bounded concurrency (default 3)
 * and clean up already-uploaded assets if any file fails.
 */
export async function uploadPhotosToCloudinary(
  files: File[],
  folder: string,
  concurrency = 3
): Promise<CloudinaryUploadedPhoto[]> {
  const results: Array<CloudinaryUploadedPhoto | undefined> = new Array(files.length)
  let nextIndex = 0

  async function worker() {
    while (true) {
      const idx = nextIndex++
      if (idx >= files.length) break
      const file = files[idx]
      const arrayBuffer = await file.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const fileUri = `data:${file.type};base64,${buffer.toString('base64')}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder,
        resource_type: 'image',
      })

      results[idx] = {
        secure_url: uploadResult.secure_url,
        public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
      }
    }
  }

  try {
    const workerCount = Math.min(concurrency, Math.max(1, files.length))
    await Promise.all(Array.from({ length: workerCount }, () => worker()))
    return results.filter((r): r is CloudinaryUploadedPhoto => Boolean(r))
  } catch (err) {
    const uploadedPublicIds = results
      .filter((r): r is CloudinaryUploadedPhoto => Boolean(r?.public_id))
      .map((r) => r.public_id)
    await destroyCloudinaryAssets(uploadedPublicIds)
    throw err
  }
}

export async function destroyCloudinaryAssets(publicIds: Array<string | null | undefined>) {
  const valid = publicIds.filter((id): id is string => Boolean(id))
  if (valid.length === 0) return
  await Promise.allSettled(valid.map((id) => cloudinary.uploader.destroy(id)))
}
