import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import { CreatorManagement } from '@/components/creator-management'

export const dynamic = 'force-dynamic'

export default async function AdminCreatorsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) redirect('/')

  try {
    // Fetch creators for initial render
    const { data: creators } = await supabase
      .from('creators')
      .select('id, name, slug, description, seo_title, seo_description, thumbnail_url, created_at')
      .order('created_at', { ascending: false })

    const creatorIds = (creators || []).map(c => c.id)
    let countMap: Record<string, number> = {}

    if (creatorIds.length > 0) {
      const { data: imageCounts } = await supabase
        .from('images')
        .select('content_creator_id')
        .in('content_creator_id', creatorIds)

      for (const row of imageCounts || []) {
        if (row.content_creator_id) {
          countMap[row.content_creator_id] = (countMap[row.content_creator_id] || 0) + 1
        }
      }
    }

    const enrichedCreators = (creators || []).map(c => ({
      ...c,
      image_count: countMap[c.id] || 0,
    }))

    return <CreatorManagement initialCreators={enrichedCreators} />
  } catch (err) {
    console.warn('[AdminCreatorsPage] Server fetch failed (offline fallback):', err)
    return <CreatorManagement initialCreators={[]} />
  }
}
