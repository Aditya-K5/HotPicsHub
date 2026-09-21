import { AdminImagesLibrary } from '@/components/admin-images'
import { createAdminClient } from '@/lib/supabase/server'

export default async function ImagesPage() {
  const supabase = await createAdminClient()
  const { data: images } = await supabase
    .from('images')
    .select('*, category:categories(id, name), model:models(id, name, slug, thumbnail_url), celebrity:celebrities(id, name, slug, thumbnail_url), creator:creators(id, name, slug, thumbnail_url), image_tags(tag:tags(id, name, slug))')
    .order('created_at', { ascending: false })
  const { data: categories } = await supabase.from('categories').select('id, name').order('name')

  return <AdminImagesLibrary initialImages={images || []} categories={categories || []} />
}
