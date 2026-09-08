import { AdminTags } from '@/components/admin-tags'
import { createAdminClient } from '@/lib/supabase/server'

export default async function TagsPage() {
  const supabase = await createAdminClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')
  const { data: tags } = await supabase.from('tags').select('*').order('name')

  return <AdminTags initialCategories={categories || []} initialTags={tags || []} />
}
