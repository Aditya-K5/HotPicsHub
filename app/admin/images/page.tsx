import { AdminImagesLibrary } from '@/components/admin-images'
import { createAdminClient } from '@/lib/supabase/server'

export default async function ImagesPage() {
  try {
    const supabase = await createAdminClient()
    const { data: images } = await supabase
      .from('images')
      .select('*, category:categories(id, name), model:models(id, name, slug, thumbnail_url), celebrity:celebrities(id, name, slug, thumbnail_url), creator:creators(id, name, slug, thumbnail_url), image_tags(tag:tags(id, name, slug))')
      .order('created_at', { ascending: false })
    const { data: categories } = await supabase.from('categories').select('id, name').order('name')

    // Collect unique uploader IDs to fetch profile details
    const uploaderIds = Array.from(new Set((images || []).map(img => img.creator_id).filter(Boolean))) as string[]

    let profileMap = new Map<string, { id: string; email: string; name: string | null; role: string; avatar_url: string | null }>()
    if (uploaderIds.length > 0) {
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, email, name, role, avatar_url')
        .in('id', uploaderIds)

      if (profiles) {
        profileMap = new Map(profiles.map(p => [p.id, p]))
      }
    }

    const enrichedImages = (images || []).map(img => ({
      ...img,
      uploader: img.creator_id ? profileMap.get(img.creator_id) || null : null,
    }))

    return <AdminImagesLibrary initialImages={enrichedImages} categories={categories || []} />
  } catch (err) {
    console.warn('[AdminImagesPage] Server fetch failed (offline fallback):', err)
    return <AdminImagesLibrary initialImages={[]} categories={[]} />
  }
}
