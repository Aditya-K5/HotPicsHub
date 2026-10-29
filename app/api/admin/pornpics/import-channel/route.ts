import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/admin-guard';
import { createAdminClient } from '@/lib/supabase/server';
import { cloudinary } from '@/lib/cloudinary';
import { getPornpicsChannel, getPornpicsGallery, downloadPornpicsImage } from '@/lib/services/pornpics';
import { invalidateAfterImageChange, invalidateAfterCreatorChange } from '@/lib/cache/invalidate';

const CREATORS_FOLDER = process.env.CLOUDINARY_CREATORS_FOLDER || 'Creators/Thumbnails';
const UPLOAD_FOLDER = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/Pornpics';

/**
 * POST /api/admin/pornpics/import-channel
 *
 * Imports an entire Pornpics channel/studio:
 * 1. Creates or matches the Creator in the database (with logo upload to Cloudinary).
 * 2. Fetches channel galleries and imports photos into the library.
 * 3. Associates all imported images with content_creator_id and matching models/tags.
 */
export async function POST(request: Request) {
  try {
    const user = await getAdminUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized: Admin access required' }, { status: 401 });
    }

    const body = await request.json();
    const {
      channelUrl,
      maxGalleries = 3,
      photosPerGallery = 5,
      categoryId,
      createCreator = true,
    } = body;

    if (!channelUrl || typeof channelUrl !== 'string') {
      return NextResponse.json({ error: 'channelUrl is required' }, { status: 400 });
    }

    const galleryLimit = Math.min(Math.max(Number(maxGalleries) || 3, 1), 10);
    const photoLimit = Math.min(Math.max(Number(photosPerGallery) || 5, 1), 20);

    // 1. Fetch channel metadata and gallery listings
    const channel = await getPornpicsChannel(channelUrl, { limit: galleryLimit });
    if (!channel || channel.galleries.length === 0) {
      return NextResponse.json(
        { error: `No galleries found for channel "${channel.name || channelUrl}"` },
        { status: 404 }
      );
    }

    const supabaseAdmin = await createAdminClient();

    // 2. Find or Create Creator in Database
    let creatorId: string | null = null;
    let creatorSlug: string = channel.slug;

    const { data: existingCreator } = await supabaseAdmin
      .from('creators')
      .select('id, name, slug')
      .or(`slug.eq.${channel.slug},name.ilike.%${channel.name}%`)
      .maybeSingle();

    if (existingCreator?.id) {
      creatorId = existingCreator.id;
      creatorSlug = existingCreator.slug;
    } else if (createCreator) {
      let uploadedLogoUrl: string | null = null;

      if (channel.logoUrl) {
        try {
          const logoBuffer = await downloadPornpicsImage(channel.logoUrl);
          const dataUri = `data:image/png;base64,${logoBuffer.toString('base64')}`;
          const uploadRes = await cloudinary.uploader.upload(dataUri, {
            folder: CREATORS_FOLDER,
            resource_type: 'image',
          });
          uploadedLogoUrl = uploadRes.secure_url;
        } catch (logoErr) {
          console.warn('[Channel Import] Logo upload failed, continuing without thumbnail:', logoErr);
        }
      }

      const { data: newCreator, error: createError } = await supabaseAdmin
        .from('creators')
        .insert({
          name: channel.name,
          slug: channel.slug,
          description: channel.description || `Official channel for ${channel.name}`,
          thumbnail_url: uploadedLogoUrl,
          seo_title: `${channel.name} Photos & Galleries`,
          seo_description: `Browse latest high resolution photos from ${channel.name}`,
        })
        .select('id, name, slug')
        .single();

      if (createError) {
        console.error('[Channel Import] Failed to create creator:', createError);
      } else if (newCreator?.id) {
        creatorId = newCreator.id;
        creatorSlug = newCreator.slug;
        await invalidateAfterCreatorChange([creatorSlug]).catch(() => {});
      }
    }

    // 3. Import Galleries
    const galleriesToProcess = channel.galleries.slice(0, galleryLimit);
    const importedGalleriesReport: Array<{
      title: string;
      photosImported: number;
    }> = [];
    let totalPhotosImported = 0;

    for (const galItem of galleriesToProcess) {
      try {
        const fullGallery = await getPornpicsGallery(galItem.galleryUrl);
        if (!fullGallery || fullGallery.images.length === 0) continue;

        // Auto-match model if available
        let resolvedModelId: string | null = null;
        if (fullGallery.models.length > 0) {
          const m = fullGallery.models[0];
          const { data: matchedModel } = await supabaseAdmin
            .from('models')
            .select('id')
            .or(`slug.eq.${m.slug},name.ilike.%${m.name}%`)
            .maybeSingle();
          if (matchedModel?.id) {
            resolvedModelId = matchedModel.id;
          }
        }

        // Resolve tags for this gallery
        const tagNames = [
          ...fullGallery.tags.map((t) => t.name),
          ...fullGallery.categories.map((c) => c.name),
        ];
        const uniqueTagNames = Array.from(new Set(tagNames.map((t) => t.trim().toLowerCase()).filter(Boolean)));
        const tagIds: string[] = [];

        for (const tName of uniqueTagNames) {
          const tSlug = tName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
          if (!tSlug) continue;

          const { data: existingTag } = await supabaseAdmin
            .from('tags')
            .select('id')
            .eq('slug', tSlug)
            .maybeSingle();

          if (existingTag?.id) {
            tagIds.push(existingTag.id);
          } else {
            const { data: newTag } = await supabaseAdmin
              .from('tags')
              .insert({ name: tName, slug: tSlug })
              .select('id')
              .single();
            if (newTag?.id) tagIds.push(newTag.id);
          }
        }

        const photos = fullGallery.images.slice(0, photoLimit);
        let gallerySuccessCount = 0;

        for (let pIdx = 0; pIdx < photos.length; pIdx++) {
          const photo = photos[pIdx];
          try {
            const imgBuffer = await downloadPornpicsImage(photo.highResUrl);
            const dataUri = `data:image/jpeg;base64,${imgBuffer.toString('base64')}`;

            const uploadResult = await cloudinary.uploader.upload(dataUri, {
              folder: UPLOAD_FOLDER,
              resource_type: 'image',
            });

            const photoTitle = `${fullGallery.title} - Photo ${pIdx + 1}`;
            const { data: dbImage, error: imgError } = await supabaseAdmin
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
                content_creator_id: creatorId,
                creator_id: user.id,
                is_published: true,
              })
              .select('id')
              .single();

            if (imgError) continue;

            // Link tags
            if (tagIds.length > 0) {
              const tagRows = tagIds.map((tid) => ({
                image_id: dbImage.id,
                tag_id: tid,
              }));
              try {
                await supabaseAdmin.from('image_tags').insert(tagRows);
              } catch {
                // Non-critical
              }
            }

            gallerySuccessCount++;
            totalPhotosImported++;
          } catch (photoErr) {
            console.error(`[Channel Import] Photo upload error:`, photoErr);
          }
        }

        importedGalleriesReport.push({
          title: fullGallery.title,
          photosImported: gallerySuccessCount,
        });
      } catch (galErr) {
        console.error(`[Channel Import] Error processing gallery:`, galErr);
      }
    }

    // Invalidate overall image cache
    try {
      await invalidateAfterImageChange({
        creatorSlugs: creatorSlug ? [creatorSlug] : [],
        searchChanged: true,
      });
    } catch {}

    return NextResponse.json({
      success: true,
      channel: {
        name: channel.name,
        slug: channel.slug,
        creatorId,
      },
      importedGalleriesCount: importedGalleriesReport.length,
      totalPhotosImported,
      galleries: importedGalleriesReport,
    });
  } catch (error: any) {
    console.error('[/api/admin/pornpics/import-channel] Error:', error);
    return NextResponse.json({ error: error.message || 'Channel import failed' }, { status: 500 });
  }
}
