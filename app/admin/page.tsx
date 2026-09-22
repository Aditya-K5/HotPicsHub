import { AdminDashboard } from '@/components/explore-app'
import { createAdminClient } from '@/lib/supabase/server'
import { Upload, Layers, Images, User, Sparkles, Video } from 'lucide-react'
import { IndexNowAdminCard } from '@/components/seo/indexnow-admin-card'
import { PornstarRankSyncCard } from '@/components/admin-pornstar-rank-sync-card'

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

  return (
    <AdminDashboard stats={stats} libraryActivity={libraryActivity}>
      <div className="mt-8 space-y-6">
        <PornstarRankSyncCard />
        <IndexNowAdminCard />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <a href="/admin/upload" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Upload className="size-5" />
            </div>
            <div>
              <p className="font-medium">Upload</p>
              <p className="text-xs text-muted-foreground">Add new image</p>
            </div>
          </a>
          
          <a href="/admin/bulk-upload" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-blue-500">
              <Layers className="size-5" />
            </div>
            <div>
              <p className="font-medium">Bulk Upload</p>
              <p className="text-xs text-muted-foreground">Multiple images</p>
            </div>
          </a>

          <a href="/admin/images" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-500">
              <Images className="size-5" />
            </div>
            <div>
              <p className="font-medium">Library</p>
              <p className="text-xs text-muted-foreground">Manage images</p>
            </div>
          </a>

          <a href="/admin/models" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-purple-500/10 text-purple-500">
              <User className="size-5" />
            </div>
            <div>
              <p className="font-medium">Pornstars</p>
              <p className="text-xs text-muted-foreground">Manage pornstars</p>
            </div>
          </a>

          <a href="/admin/celebrities" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-amber-500/10 text-amber-500">
              <Sparkles className="size-5" />
            </div>
            <div>
              <p className="font-medium">Celebrities</p>
              <p className="text-xs text-muted-foreground">Manage celebrities</p>
            </div>
          </a>

          <a href="/admin/creators" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-md">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-pink-500/10 text-pink-500">
              <Video className="size-5" />
            </div>
            <div>
              <p className="font-medium">Creators</p>
              <p className="text-xs text-muted-foreground">Manage creators</p>
            </div>
          </a>
        </div>
      </div>
    </AdminDashboard>
  )
}
