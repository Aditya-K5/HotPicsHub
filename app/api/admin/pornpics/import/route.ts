import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/admin-guard';
import { createAdminClient } from '@/lib/supabase/server';
import { cloudinary } from '@/lib/cloudinary';
import {
  getPornpicsGallery,
  parsePornpicsGalleryHtml,
  downloadPornpicsImage,
  PornpicsGallery,
  PornpicsGalleryImage,
} from '@/lib/services/pornpics';
import { invalidateAfterImageChange, invalidateAfterModelChange } from '@/lib/cache/invalidate';

export const dynamic = 'force-dynamic';
export const maxDuration = 60; // Allow full 60 seconds on Vercel/serverless

/**
 * POST /api/admin/pornpics/import
 *
 * Imports photos from a Pornpics gallery into HotPicsHub.
 *
 * Supports two storage modes:
 * 1. Direct CDN Mode (uploadToCloudinary = false):
 *    Directly links cdni.pornpics.com URLs. Instant (0.1s), zero Cloudinary quota used, zero timeouts.
 * 2. Cloudinary Mode (uploadToCloudinary = true):
 *    Uploads high-res images to Cloudinary for permanent cloud hosting.
 */
export async function POST(request: Request) {
  try {
    const user = await getAdminUser();
    if (!user) {
      const hasAdminEnv = !!process.env.ADMIN_USER_ID;
      return NextResponse.json(
        {
          error: hasAdminEnv
            ? 'Unauthorized: Admin access required. Please sign in with an admin account.'
            : 'Unauthorized: ADMIN_USER_ID is not configured in environment variables on this deployment.',
        },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      galleryUrl,
      galleryData,
      rawHtml,
      categoryId,
      modelId,
      maxPhotos = 10,
      isPublished = true,
      customTags = [],
      selectedPhotoIds,
      uploadToCloudinary = false, // Default: Direct CDN mode (Instant, 100% Free)
    } = body;

    // Verify Cloudinary configuration ONLY if Cloudinary upload was explicitly requested
    if (uploadToCloudinary) {
      if (
        !process.env.CLOUDINARY_CLOUD_NAME ||
        !process.env.CLOUDINARY_API_KEY ||
        !process.env.CLOUDINARY_API_SECRET
      ) {
        return NextResponse.json(
          {
            error:
              'Cloudinary credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are missing on the deployed site. You can uncheck "Upload to Cloudinary" to import directly via CDN with zero dependencies.',
          },
          { status: 500 }
        );
      }
    }

    // 1. Resolve gallery details (from client galleryData, rawHtml, or remote URL)
    let gallery: PornpicsGallery;
    if (galleryData && Array.isArray(galleryData.images) && galleryData.images.length > 0) {
      gallery = galleryData;
    } else if (rawHtml && typeof rawHtml === 'string' && rawHtml.trim()) {
      gallery = parsePornpicsGalleryHtml(rawHtml, galleryUrl || 'https://www.pornpics.com/');
    } else {
      if (!galleryUrl || typeof galleryUrl !== 'string') {
        return NextResponse.json(
          { error: 'galleryUrl, galleryData, or rawHtml is required' },
          { status: 400 }
        );
      }
      gallery = await getPornpicsGallery(galleryUrl);
    }

    if (!gallery || !gallery.images || gallery.images.length === 0) {
      return NextResponse.json({ error: 'No photos found in the specified gallery' }, { status: 404 });
    }

    const supabaseAdmin = await createAdminClient();

    // 2. Resolve Model (auto-match if not provided)
    let resolvedModelId: string | null = modelId || null;
    let resolvedModelName: string | null = null;

    if (!resolvedModelId && gallery.models.length > 0) {
      for (const m of gallery.models) {
        const cleanModelSlug = m.slug || m.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const { data: matchedModel } = await supabaseAdmin
          .from('models')
          .select('id, name')
          .or(`slug.eq.${cleanModelSlug},name.ilike.%${m.name}%`)
          .maybeSingle();

        if (matchedModel?.id) {
          resolvedModelId = matchedModel.id;
          resolvedModelName = matchedModel.name;
          break;
        } else {
          // Auto-create model in models table so photos are linked to this pornstar
          const previewThumb = gallery.images[0]?.highResUrl || null;
          const { data: newModel } = await supabaseAdmin
            .from('models')
            .insert({
              name: m.name,
              slug: cleanModelSlug,
              thumbnail_url: previewThumb,
              description: `Official photo gallery and profile for ${m.name}.`,
            })
            .select('id, name')
            .maybeSingle();

          if (newModel?.id) {
            resolvedModelId = newModel.id;
            resolvedModelName = newModel.name;
            await invalidateAfterModelChange([cleanModelSlug]).catch(() => {});
            break;
          }
        }
      }
    }

    // 3. Resolve Tags (gallery tags + categories + customTags)
    const rawTagNames = [
      ...gallery.tags.map((t) => t.name),
      ...gallery.categories.map((c) => c.name),
      ...customTags,
    ];

    const resolvedTagIds: string[] = [];
    const uniqueTagNames = Array.from(new Set(rawTagNames.map((t) => t.trim().toLowerCase()).filter(Boolean)));

    for (const tagName of uniqueTagNames) {
      const slug = tagName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      if (!slug) continue;

      const { data: existingTag } = await supabaseAdmin
        .from('tags')
        .select('id')
        .eq('slug', slug)
        .maybeSingle();

      if (existingTag?.id) {
        resolvedTagIds.push(existingTag.id);
      } else {
        const { data: newTag } = await supabaseAdmin
          .from('tags')
          .insert({ name: tagName, slug })
          .select('id')
          .single();

        if (newTag?.id) {
          resolvedTagIds.push(newTag.id);
        }
      }
    }

    // 4. Determine Photos to Import
    let photosToImport: PornpicsGalleryImage[] = gallery.images;
    if (Array.isArray(selectedPhotoIds) && selectedPhotoIds.length > 0) {
      const idSet = new Set(selectedPhotoIds.map(String));
      photosToImport = gallery.images.filter((img) => idSet.has(img.id));
    } else {
      const limit = Math.min(Math.max(Number(maxPhotos) || 10, 1), 50);
      photosToImport = gallery.images.slice(0, limit);
    }

    const uploadFolder = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/Pornpics';

    // Helper: Process single photo (Direct CDN URL or Cloudinary upload)
    const processPhoto = async (photo: PornpicsGalleryImage, idx: number) => {
      let finalImageUrl = photo.highResUrl;
      let finalPublicId: string | null = null;
      let imgWidth = photo.width || 1280;
      let imgHeight = photo.height || 853;

      if (uploadToCloudinary) {
        let uploadResult: any = null;
        try {
          // Direct URL ingest on Cloudinary
          uploadResult = await cloudinary.uploader.upload(photo.highResUrl, {
            folder: uploadFolder,
            resource_type: 'image',
          });
        } catch {
          // Fallback: download buffer
          try {
            const imageBuffer = await downloadPornpicsImage(photo.highResUrl);
            const dataUri = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;
            uploadResult = await cloudinary.uploader.upload(dataUri, {
              folder: uploadFolder,
              resource_type: 'image',
            });
          } catch (err: any) {
            console.error(`[Pornpics Import] Failed to upload photo #${idx + 1} to Cloudinary:`, err);
            return null;
          }
        }

        if (uploadResult?.secure_url) {
          finalImageUrl = uploadResult.secure_url;
          finalPublicId = uploadResult.public_id;
          imgWidth = uploadResult.width;
          imgHeight = uploadResult.height;
        }
      }

      // Insert into Supabase images table
      const photoTitle = `${gallery.title} - Photo ${idx + 1}`;
      const { data: dbImage, error: dbError } = await supabaseAdmin
        .from('images')
        .insert({
          title: photoTitle,
          alt_text: photo.alt || photoTitle,
          image_url: finalImageUrl,
          cloudinary_public_id: finalPublicId,
          width: imgWidth,
          height: imgHeight,
          category_id: categoryId || null,
          model_id: resolvedModelId,
          creator_id: user.id,
          is_published: isPublished,
        })
        .select('id, title, image_url')
        .single();

      if (dbError) {
        console.error('[Pornpics Import] DB Insert error:', dbError);
        return null;
      }

      // Attach tags
      if (resolvedTagIds.length > 0) {
        const tagRecords = resolvedTagIds.map((tagId) => ({
          image_id: dbImage.id,
          tag_id: tagId,
        }));
        try {
          await supabaseAdmin.from('image_tags').insert(tagRecords);
        } catch {
          // Non-critical tag link error
        }
      }

      return {
        id: dbImage.id,
        title: dbImage.title,
        url: dbImage.image_url,
      };
    };

    // If direct CDN mode: run all inserts in parallel for lightning-fast completion (<0.2s)
    // If Cloudinary upload mode: run in concurrent batches of 3
    const importedImages: Array<{ id: string; title: string; url: string }> = [];

    if (!uploadToCloudinary) {
      const results = await Promise.all(
        photosToImport.map((photo, idx) => processPhoto(photo, idx))
      );
      for (const res of results) {
        if (res) importedImages.push(res);
      }
    } else {
      const CONCURRENCY = 3;
      for (let i = 0; i < photosToImport.length; i += CONCURRENCY) {
        const slice = photosToImport.slice(i, i + CONCURRENCY);
        const batchResults = await Promise.all(
          slice.map((photo, offset) => processPhoto(photo, i + offset))
        );
        for (const res of batchResults) {
          if (res) importedImages.push(res);
        }
      }
    }

    // Invalidate cache
    try {
      await invalidateAfterImageChange({
        modelSlugs: resolvedModelName ? [resolvedModelName.toLowerCase().replace(/\s+/g, '-')] : [],
        categorySlugs: [],
        searchChanged: true,
      });
    } catch {
      // Invalidation failure is non-blocking
    }

    return NextResponse.json({
      success: true,
      mode: uploadToCloudinary ? 'cloudinary' : 'direct-cdn',
      galleryTitle: gallery.title,
      totalInGallery: gallery.imageCount,
      importedCount: importedImages.length,
      modelLinked: resolvedModelName,
      images: importedImages,
    });
  } catch (error: any) {
    console.error('[/api/admin/pornpics/import] Error:', error);
    return NextResponse.json({ error: error.message || 'Import failed' }, { status: 500 });
  }
}
