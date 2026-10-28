import { AdminCategories } from '@/components/admin-categories'
import { createAdminClient } from '@/lib/supabase/server'

export default async function CategoriesPage() {
  try {
    const supabase = await createAdminClient()
    const { data: categories } = await supabase.from('categories').select('*').order('name')

    return <AdminCategories initialCategories={categories || []} />
  } catch (err) {
    console.warn('[AdminCategoriesPage] Server fetch failed (offline fallback):', err)
    return <AdminCategories initialCategories={[]} />
  }
}
