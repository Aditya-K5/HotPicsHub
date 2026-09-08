import { CloudinaryUploader } from '@/components/cloudinary-uploader'
import { createAdminClient } from '@/lib/supabase/server'

export default async function UploadPage() {
  const supabase = await createAdminClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')
  const { data: tags } = await supabase.from('tags').select('*').order('name')

  return <CloudinaryUploader categories={categories || []} allTags={tags || []} />
}
