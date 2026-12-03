import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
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
import { destroyCloudinaryAssets } from '@/lib/cloudinary-batch';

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
      importAsCarousel = false,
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

    // 2. Resolve Model (look up slug/name when provided, or auto-match/create if omitted)
    let resolvedModelId: string | null = modelId || null;
    let resolvedModelName: string | null = null;
    let resolvedModelSlug: string | null = null;

    if (resolvedModelId) {
      const { data: chosenModel } = await supabaseAdmin
        .from('models')
        .select('id, name, slug')
        .eq('id', resolvedModelId)
        .maybeSingle();
      if (chosenModel?.id) {
        resolvedModelId = chosenModel.id;
        resolvedModelName = chosenModel.name;
        resolvedModelSlug = chosenModel.slug;
      }
    }

    if (!resolvedModelId && gallery.models.length > 0) {
      for (const m of gallery.models) {
        const cleanModelSlug = m.slug || m.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const { data: matchedModel } = await supabaseAdmin
          .from('models')
          .select('id, name, slug')
          .or(`slug.eq.${cleanModelSlug},name.ilike.%${m.name}%`)
          .maybeSingle();

        if (matchedModel?.id) {
          resolvedModelId = matchedModel.id;
          resolvedModelName = matchedModel.name;
          resolvedModelSlug = matchedModel.slug;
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
            .select('id, name, slug')
            .maybeSingle();

          if (newModel?.id) {
            resolvedModelId = newModel.id;
            resolvedModelName = newModel.name;
            resolvedModelSlug = newModel.slug;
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

    type ProcessedPornpicsPhoto = {
      url: string;
      public_id: string | null;
      width: number;
      height: number;
      alt: string | null;
    };

    const resolvePhotoAsset = async (
      photo: PornpicsGalleryImage,
      idx: number
    ): Promise<ProcessedPornpicsPhoto | null> => {
      let finalImageUrl = photo.highResUrl;
      let finalPublicId: string | null = null;
      let imgWidth = photo.width || 1280;
      let imgHeight = photo.height || 853;

      if (uploadToCloudinary) {
        let uploadResult: any = null;
        try {
          uploadResult = await cloudinary.uploader.upload(photo.highResUrl, {
            folder: uploadFolder,
            resource_type: 'image',
          });
        } catch {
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

      return {
        url: finalImageUrl,
        public_id: finalPublicId,
        width: imgWidth,
        height: imgHeight,
        alt: photo.alt || null,
      };
    };

    const attachTags = async (imageId: string) => {
      if (resolvedTagIds.length === 0) return;
      const tagRecords = resolvedTagIds.map((tagId) => ({
        image_id: imageId,
        tag_id: tagId,
      }));
      try {
        await supabaseAdmin.from('image_tags').insert(tagRecords);
      } catch {
        // Non-critical tag link error
      }
    };

    const importedImages: Array<{ id: string; title: string; url: string }> = [];
    let totalPhotosSaved = 0;

    if (importAsCarousel) {
      // Resolve all selected photos first (parallel for direct CDN, concurrency 3 for Cloudinary)
      const processed: ProcessedPornpicsPhoto[] = [];
      if (!uploadToCloudinary) {
        const results = await Promise.all(
          photosToImport.map((photo, idx) => resolvePhotoAsset(photo, idx))
        );
        for (const res of results) {
          if (res) processed.push(res);
        }
      } else {
        const CONCURRENCY = 3;
        for (let i = 0; i < photosToImport.length; i += CONCURRENCY) {
          const slice = photosToImport.slice(i, i + CONCURRENCY);
          const batchResults = await Promise.all(
            slice.map((photo, offset) => resolvePhotoAsset(photo, i + offset))
          );
          for (const res of batchResults) {
            if (res) processed.push(res);
          }
        }
      }

      // Group into carousel posts of up to 20 photos each
      const CAROUSEL_CHUNK_SIZE = 20;
      const chunks: ProcessedPornpicsPhoto[][] = [];
      for (let i = 0; i < processed.length; i += CAROUSEL_CHUNK_SIZE) {
        chunks.push(processed.slice(i, i + CAROUSEL_CHUNK_SIZE));
      }

      for (let cIdx = 0; cIdx < chunks.length; cIdx++) {
        const chunk = chunks[cIdx];
        const primary = chunk[0];
        const extraImages = chunk.slice(1).map((p) => ({
          url: p.url,
          public_id: p.public_id,
          width: p.width,
          height: p.height,
        }));
        const postTitle =
          chunks.length > 1 ? `${gallery.title} (Part ${cIdx + 1})` : gallery.title;

        const basePayload = {
          title: postTitle,
          alt_text: primary.alt || postTitle,
          image_url: primary.url,
          cloudinary_public_id: primary.public_id,
          width: primary.width,
          height: primary.height,
          category_id: categoryId || null,
          model_id: resolvedModelId,
          creator_id: user.id,
          is_published: isPublished,
        };

        let { data: dbImage, error: dbError } = await supabaseAdmin
          .from('images')
          .insert({
            ...basePayload,
            ...(extraImages.length > 0 ? { extra_images: extraImages } : {}),
          })
          .select('id, title, image_url')
          .single();

        if (dbError && dbError.message?.includes('extra_images')) {
          const retry = await supabaseAdmin
            .from('images')
            .insert(basePayload)
            .select('id, title, image_url')
            .single();
          dbImage = retry.data;
          dbError = retry.error;
          if (!dbError && extraImages.length > 0) {
            await destroyCloudinaryAssets(extraImages.map((item) => item.public_id));
          }
        }

        if (dbError || !dbImage) {
          console.error('[Pornpics Import] Carousel DB Insert error:', dbError);
          await destroyCloudinaryAssets(chunk.map((item) => item.public_id));
          continue;
        }

        await attachTags(dbImage.id);
        importedImages.push({
          id: dbImage.id,
          title: dbImage.title,
          url: dbImage.image_url,
        });
        totalPhotosSaved += chunk.length;
      }
    } else {
      // Helper: Process single photo as an individual image row
      const processPhoto = async (photo: PornpicsGalleryImage, idx: number) => {
        const asset = await resolvePhotoAsset(photo, idx);
        if (!asset) return null;

        const photoTitle = `${gallery.title} - Photo ${idx + 1}`;
        const { data: dbImage, error: dbError } = await supabaseAdmin
          .from('images')
          .insert({
            title: photoTitle,
            alt_text: asset.alt || photoTitle,
            image_url: asset.url,
            cloudinary_public_id: asset.public_id,
            width: asset.width,
            height: asset.height,
            category_id: categoryId || null,
            model_id: resolvedModelId,
            creator_id: user.id,
            is_published: isPublished,
          })
          .select('id, title, image_url')
          .single();

        if (dbError || !dbImage) {
          console.error('[Pornpics Import] DB Insert error:', dbError);
          if (asset.public_id) await destroyCloudinaryAssets([asset.public_id]);
          return null;
        }

        await attachTags(dbImage.id);

        return {
          id: dbImage.id,
          title: dbImage.title,
          url: dbImage.image_url,
        };
      };

      // If direct CDN mode: run all inserts in parallel for lightning-fast completion (<0.2s)
      // If Cloudinary upload mode: run in concurrent batches of 3
      if (!uploadToCloudinary) {
        const results = await Promise.all(
          photosToImport.map((photo, idx) => processPhoto(photo, idx))
        );
        for (const res of results) {
          if (res) {
            importedImages.push(res);
            totalPhotosSaved += 1;
          }
        }
      } else {
        const CONCURRENCY = 3;
        for (let i = 0; i < photosToImport.length; i += CONCURRENCY) {
          const slice = photosToImport.slice(i, i + CONCURRENCY);
          const batchResults = await Promise.all(
            slice.map((photo, offset) => processPhoto(photo, i + offset))
          );
          for (const res of batchResults) {
            if (res) {
              importedImages.push(res);
              totalPhotosSaved += 1;
            }
          }
        }
      }
    }

    // Revalidate Next.js routes & Redis cache
    let categorySlug: string | undefined;
    if (categoryId) {
      const { data: cat } = await supabaseAdmin
        .from('categories')
        .select('slug')
        .eq('id', categoryId)
        .maybeSingle();
      categorySlug = cat?.slug;
    }

    revalidatePath('/');
    revalidatePath('/admin/images');
    if (resolvedModelId) {
      revalidatePath('/models');
      revalidatePath('/models/[slug]', 'page');
      revalidatePath('/pornstar');
    }
    if (categorySlug) {
      revalidatePath('/categories');
      revalidatePath('/categories/[slug]', 'page');
    }

    try {
      await invalidateAfterImageChange({
        modelSlugs: resolvedModelSlug
          ? [resolvedModelSlug]
          : resolvedModelName
            ? [resolvedModelName.toLowerCase().replace(/\s+/g, '-')]
            : [],
        categorySlugs: categorySlug ? [categorySlug] : [],
        searchChanged: true,
      });
    } catch {
      // Invalidation failure is non-blocking
    }

    return NextResponse.json({
      success: true,
      mode: uploadToCloudinary ? 'cloudinary' : 'direct-cdn',
      importAsCarousel: Boolean(importAsCarousel),
      galleryTitle: gallery.title,
      totalInGallery: gallery.imageCount,
      importedCount: importedImages.length,
      photosCount: totalPhotosSaved,
      modelLinked: resolvedModelName,
      images: importedImages,
    });
  } catch (error: any) {
    console.error('[/api/admin/pornpics/import] Error:', error);
    return NextResponse.json({ error: error.message || 'Import failed' }, { status: 500 });
  }
}
