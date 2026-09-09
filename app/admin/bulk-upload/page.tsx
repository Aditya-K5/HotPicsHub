import { BulkUploader } from '@/components/bulk-uploader'
import { createAdminClient } from '@/lib/supabase/server'

export default async function BulkUploadPage() {
  const supabase = await createAdminClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')
  const { data: tags } = await supabase.from('tags').select('*').order('name')

  return <BulkUploader categories={categories || []} allTags={tags || []} />
}
