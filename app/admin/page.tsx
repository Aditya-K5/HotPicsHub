import { AdminDashboard } from '@/components/admin-dashboard'
import { createAdminClient } from '@/lib/supabase/server'

import { IndexNowAdminCard } from '@/components/seo/indexnow-admin-card'
import { PornstarRankSyncCard } from '@/components/admin-pornstar-rank-sync-card'
import { IafdSyncCard } from '@/components/admin-iafd-sync-card'

import type { UploadActivityDay } from '@/components/admin-upload-chart'

export default async function AdminPage() {
  const supabase = await createAdminClient()

  // Calculate 30-day window upfront
  const now = new Date()
  const thirtyDaysAgo = new Date(now)
  thirtyDaysAgo.setDate(now.getDate() - 29)
  thirtyDaysAgo.setHours(0, 0, 0, 0)

  // Fetch counts and recent 30-day activity in parallel
  const [
    { count: publishedCount },
    { count: takenDownCount },
    { count: categoriesCount },
    { count: modelsCount },
    { count: celebritiesCount },
    { count: creatorsCount },
    { count: tagsCount },
    { count: usersCount },
    { data: recentImages },
  ] = await Promise.all([
    supabase.from('images').select('*', { count: 'exact', head: true }).eq('is_published', true),
    supabase.from('images').select('*', { count: 'exact', head: true }).eq('is_published', false),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('models').select('*', { count: 'exact', head: true }),
    supabase.from('celebrities').select('*', { count: 'exact', head: true }),
    supabase.from('creators').select('*', { count: 'exact', head: true }),
    supabase.from('tags').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('images').select('created_at').eq('is_published', true).gte('created_at', thirtyDaysAgo.toISOString()),
  ])

  // Pre-fill all 30 days in chronological order with exact dates
  const dayBuckets: Record<string, number> = {}
  const dateKeys: string[] = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(now.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    dayBuckets[key] = 0
    dateKeys.push(key)
  }

  ;(recentImages || []).forEach((img: any) => {
    if (img.created_at) {
      const key = new Date(img.created_at).toISOString().slice(0, 10)
      if (typeof dayBuckets[key] === 'number') {
        dayBuckets[key] += 1
      }
    }
  })

  const activityData: UploadActivityDay[] = dateKeys.map((dateStr) => {
    const d = new Date(dateStr + 'T12:00:00Z')
    const isToday = dateStr === now.toISOString().slice(0, 10)
    return {
      date: dateStr,
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      dayOfWeek: d.toLocaleDateString('en-US', { weekday: 'short' }),
      count: dayBuckets[dateStr] || 0,
      isToday,
    }
  })

  const maxCount = Math.max(...activityData.map((d) => d.count), 1)
  const libraryActivity = activityData.map((d) => Math.round((d.count / maxCount) * 100))

  const stats = {
    published: publishedCount || 0,
    takenDown: takenDownCount || 0,
    categories: categoriesCount || 0,
    models: modelsCount || 0,
    celebrities: celebritiesCount || 0,
    creators: creatorsCount || 0,
    tags: tagsCount || 0,
    users: usersCount || 0,
  }

  return (
    <AdminDashboard stats={stats} libraryActivity={libraryActivity} activityData={activityData}>
      <div className="mt-8 space-y-6">
        <IafdSyncCard />
        <PornstarRankSyncCard />
        <IndexNowAdminCard />
      </div>
    </AdminDashboard>
  )
}
