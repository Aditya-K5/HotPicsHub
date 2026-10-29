import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/admin-guard';
import { createAdminClient } from '@/lib/supabase/server';
import { cloudinary } from '@/lib/cloudinary';
import { getPornpicsGallery, downloadPornpicsImage } from '@/lib/services/pornpics';
import { invalidateAfterImageChange } from '@/lib/cache/invalidate';

/**
 * POST /api/admin/pornpics/import
 *
 * Imports photos from a Pornpics gallery into Cloudinary and the HotPicsHub database.
 * Auto-links to matching models and tags.
 */
export async function POST(request: Request) {
  try {
    const user = await getAdminUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized: Admin access required' }, { status: 401 });
    }

    const body = await request.json();
    const {
      galleryUrl,
      categoryId,
      modelId,
      maxPhotos = 10,
      isPublished = true,
      customTags = [],
      selectedPhotoIds,
    } = body;

    if (!galleryUrl || typeof galleryUrl !== 'string') {
      return NextResponse.json({ error: 'galleryUrl is required' }, { status: 400 });
    }

    // 1. Fetch gallery details
    const gallery = await getPornpicsGallery(galleryUrl);
    if (!gallery || !gallery.images || gallery.images.length === 0) {
      return NextResponse.json({ error: 'No photos found in the specified gallery' }, { status: 404 });
    }

    const supabaseAdmin = await createAdminClient();

    // 2. Resolve Model (if not provided explicitly, attempt auto-match with existing models)
    let resolvedModelId: string | null = modelId || null;
    let resolvedModelName: string | null = null;

    if (!resolvedModelId && gallery.models.length > 0) {
      for (const m of gallery.models) {
        const { data: matchedModel } = await supabaseAdmin
          .from('models')
          .select('id, name')
          .or(`slug.eq.${m.slug},name.ilike.%${m.name}%`)
          .maybeSingle();

        if (matchedModel?.id) {
          resolvedModelId = matchedModel.id;
          resolvedModelName = matchedModel.name;
          break;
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

    // 4. Download and upload selected photos
    let photosToImport = gallery.images;
    if (Array.isArray(selectedPhotoIds) && selectedPhotoIds.length > 0) {
      const idSet = new Set(selectedPhotoIds.map(String));
      photosToImport = gallery.images.filter((img) => idSet.has(img.id));
    } else {
      const limit = Math.min(Math.max(Number(maxPhotos) || 10, 1), 50);
      photosToImport = gallery.images.slice(0, limit);
    }

    const importedImages: Array<{ id: string; title: string; url: string }> = [];
    const uploadFolder = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/Pornpics';

    for (let i = 0; i < photosToImport.length; i++) {
      const photo = photosToImport[i];
      try {
        // Download binary buffer from CDN
        const imageBuffer = await downloadPornpicsImage(photo.highResUrl);
        const dataUri = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;

        // Upload to Cloudinary
        const uploadResult = await cloudinary.uploader.upload(dataUri, {
          folder: uploadFolder,
          resource_type: 'image',
        });

        // Insert into Supabase images table
        const photoTitle = `${gallery.title} - Photo ${i + 1}`;
        const { data: dbImage, error: dbError } = await supabaseAdmin
          .from('images')
          .insert({
            title: photoTitle,
            alt_text: photo.alt || photoTitle,
            image_url: uploadResult.secure_url,
            cloudinary_public_id: uploadResult.public_id,
            width: uploadResult.width,
            height: uploadResult.height,
            category_id: categoryId || null,
            model_id: resolvedModelId,
            creator_id: user.id,
            is_published: isPublished,
          })
          .select('id, title, image_url')
          .single();

        if (dbError) {
          console.error('[Pornpics Import] DB Insert error:', dbError);
          continue;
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

        // Invalidate cache
        try {
          await invalidateAfterImageChange({
            modelSlugs: resolvedModelName ? [resolvedModelName.toLowerCase().replace(/\s+/g, '-')] : [],
            categorySlugs: [],
            searchChanged: true,
          });
        } catch {
          // Invalidation is non-blocking
        }

        importedImages.push({
          id: dbImage.id,
          title: dbImage.title,
          url: dbImage.image_url,
        });
      } catch (uploadErr) {
        console.error(`[Pornpics Import] Failed to import photo #${i + 1}:`, uploadErr);
      }
    }

    return NextResponse.json({
      success: true,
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
