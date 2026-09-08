import { AdminDashboard } from '@/components/explore-app'
import { createAdminClient } from '@/lib/supabase/server'

export default async function AdminPage() { 
  const supabase = await createAdminClient()
  
  // Fetch stats concurrently
  const [
    { count: publishedCount },
    { count: pendingCount },
    { count: favoritesCount },
    { data: publishedImages }
  ] = await Promise.all([
    supabase.from('images').select('*', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('images').select('*', { count: 'exact', head: true }).eq('is_published', false),
    supabase.from('favorites').select('*', { count: 'exact', head: true }),
    supabase.from('images').select('created_at, views').eq('is_published', true)
  ])

  // Calculate Total Views
  const totalViews = (publishedImages || []).reduce((sum, img) => sum + (img.views || 0), 0)
  const formattedViews = totalViews > 999999 ? (totalViews / 1000000).toFixed(1) + 'M' : totalViews > 999 ? (totalViews / 1000).toFixed(1) + 'K' : totalViews.toString()

  // Calculate Library Activity (Last 30 Days)
  const now = new Date()
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(now.getDate() - 29)

  const dailyCounts = Array(30).fill(0)

  ;(publishedImages || []).forEach(img => {
    const imgDate = new Date(img.created_at)
    if (imgDate >= thirtyDaysAgo) {
      const diffTime = now.getTime() - imgDate.getTime()
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
      const index = 29 - diffDays
      if (index >= 0 && index < 30) {
        dailyCounts[index] += 1
      }
    }
  })

  const maxCount = Math.max(...dailyCounts, 1) // avoid div by zero
  const libraryActivity = dailyCounts.map(count => Math.round((count / maxCount) * 100))

  const stats = {
    published: publishedCount || 0,
    views: formattedViews,
    favorites: favoritesCount || 0,
    pending: pendingCount || 0
  }

  return <AdminDashboard stats={stats} libraryActivity={libraryActivity} /> 
}

