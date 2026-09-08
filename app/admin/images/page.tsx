import { AdminImagesLibrary } from '@/components/admin-images'
import { createAdminClient } from '@/lib/supabase/server'

export default async function ImagesPage() {
  const supabase = await createAdminClient()
  const { data: images } = await supabase.from('images').select('*').order('created_at', { ascending: false })

  return <AdminImagesLibrary initialImages={images || []} />
}
