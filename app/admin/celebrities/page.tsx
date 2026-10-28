import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import { CelebrityManagement } from '@/components/celebrity-management'

export const dynamic = 'force-dynamic'

export default async function AdminCelebritiesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) redirect('/')

  try {
    // Fetch celebrities for initial render
    const { data: celebrities } = await supabase
      .from('celebrities')
      .select('id, name, slug, description, seo_title, seo_description, thumbnail_url, created_at')
      .order('created_at', { ascending: false })

    const celebrityIds = (celebrities || []).map(c => c.id)
    let countMap: Record<string, number> = {}

    if (celebrityIds.length > 0) {
      const { data: imageCounts } = await supabase
        .from('images')
        .select('celebrity_id')
        .in('celebrity_id', celebrityIds)

      for (const row of imageCounts || []) {
        if (row.celebrity_id) {
          countMap[row.celebrity_id] = (countMap[row.celebrity_id] || 0) + 1
        }
      }
    }

    const enrichedCelebrities = (celebrities || []).map(c => ({
      ...c,
      image_count: countMap[c.id] || 0,
    }))

    return <CelebrityManagement initialCelebrities={enrichedCelebrities} />
  } catch (err) {
    console.warn('[AdminCelebritiesPage] Server fetch failed (offline fallback):', err)
    return <CelebrityManagement initialCelebrities={[]} />
  }
}
