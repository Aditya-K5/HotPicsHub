'use client'

const MAX_DIMENSION = 2400
const OPTIMIZE_THRESHOLD_BYTES = 2.5 * 1024 * 1024

/**
 * Downscale/compress oversized static photos (JPG/PNG/WEBP/AVIF) before upload
 * so multi-photo sets upload faster without losing visible HD quality.
 * Animated GIFs and already-compact files are returned untouched.
 */
export async function optimizeImageFileForUpload(file: File): Promise<File> {
  if (typeof window === 'undefined' || typeof createImageBitmap === 'undefined') {
    return file
  }
  if (file.type === 'image/gif' || file.size <= OPTIMIZE_THRESHOLD_BYTES) {
    return file
  }
  if (!file.type.startsWith('image/')) {
    return file
  }

  try {
    const bitmap = await createImageBitmap(file)
    const { width, height } = bitmap
    const longest = Math.max(width, height)
    const scale = longest > MAX_DIMENSION ? MAX_DIMENSION / longest : 1
    const targetW = Math.max(1, Math.round(width * scale))
    const targetH = Math.max(1, Math.round(height * scale))

    const canvas = document.createElement('canvas')
    canvas.width = targetW
    canvas.height = targetH
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      bitmap.close()
      return file
    }

    ctx.drawImage(bitmap, 0, 0, targetW, targetH)
    bitmap.close()

    const outMime = file.type === 'image/webp' ? 'image/webp' : 'image/jpeg'
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), outMime, 0.88)
    )

    if (!blob || blob.size >= file.size) {
      return file
    }

    const baseName = file.name.replace(/\.[^/.]+$/, '') || 'photo'
    const ext = outMime === 'image/webp' ? 'webp' : 'jpg'
    return new File([blob], `${baseName}.${ext}`, {
      type: outMime,
      lastModified: file.lastModified,
    })
  } catch {
    return file
  }
}

export async function optimizeImageFilesForUpload(files: File[]): Promise<File[]> {
  return Promise.all(files.map((f) => optimizeImageFileForUpload(f)))
}
