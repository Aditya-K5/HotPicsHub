import { AdminTags } from '@/components/admin-tags'
import { createAdminClient } from '@/lib/supabase/server'

export default async function TagsPage() {
  try {
    const supabase = await createAdminClient()
    const { data: categories } = await supabase.from('categories').select('*').order('name')
    const { data: tags } = await supabase.from('tags').select('*').order('name')

    return <AdminTags initialCategories={categories || []} initialTags={tags || []} />
  } catch (err) {
    console.warn('[AdminTagsPage] Server fetch failed (offline fallback):', err)
    return <AdminTags initialCategories={[]} initialTags={[]} />
  }
}
