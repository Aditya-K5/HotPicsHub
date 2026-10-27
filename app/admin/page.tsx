import { AdminDashboard } from '@/components/explore-app'
import { createAdminClient } from '@/lib/supabase/server'
import {
  Upload,
  Layers,
  Images,
  Grid3x3,
  Tags,
  User,
  Sparkles,
  Video,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import { IndexNowAdminCard } from '@/components/seo/indexnow-admin-card'
import { PornstarRankSyncCard } from '@/components/admin-pornstar-rank-sync-card'

export default async function AdminPage() {
  const supabase = await createAdminClient()

  // Calculate 30-day window upfront
  const now = new Date()
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(now.getDate() - 29)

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

  // Calculate Library Activity (Last 30 Days)
  const dailyCounts = Array(30).fill(0)

  ;(recentImages || []).forEach((img) => {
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
  const libraryActivity = dailyCounts.map((count) => Math.round((count / maxCount) * 100))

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
    <AdminDashboard stats={stats} libraryActivity={libraryActivity}>
      <div className="mt-8 space-y-6">
        <PornstarRankSyncCard />
        <IndexNowAdminCard />

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Quick Navigation
          </h2>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/admin/upload"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:scale-105">
                <Upload className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">Upload Image</p>
                <p className="text-xs text-muted-foreground truncate">Add single image</p>
              </div>
            </Link>

            <Link
              href="/admin/bulk-upload"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-500/10 text-blue-500 transition group-hover:scale-105">
                <Layers className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">Bulk Upload</p>
                <p className="text-xs text-muted-foreground truncate">Queue & auto-import</p>
              </div>
            </Link>

            <Link
              href="/admin/images"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-500 transition group-hover:scale-105">
                <Images className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">Image Library</p>
                <p className="text-xs text-muted-foreground truncate">Moderate & edit</p>
              </div>
            </Link>

            <Link
              href="/admin/users"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-500 transition group-hover:scale-105">
                <Users className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">User Accounts</p>
                <p className="text-xs text-muted-foreground truncate">View created members</p>
              </div>
            </Link>

            <Link
              href="/admin/categories"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-500/10 text-cyan-500 transition group-hover:scale-105">
                <Grid3x3 className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">Categories</p>
                <p className="text-xs text-muted-foreground truncate">Genres & thumbnails</p>
              </div>
            </Link>

            <Link
              href="/admin/tags"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-500 transition group-hover:scale-105">
                <Tags className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">Search Tags</p>
                <p className="text-xs text-muted-foreground truncate">Internal taxonomy</p>
              </div>
            </Link>

            <Link
              href="/admin/pornstars"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-purple-500/10 text-purple-500 transition group-hover:scale-105">
                <User className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">Pornstars</p>
                <p className="text-xs text-muted-foreground truncate">Rankings & bios</p>
              </div>
            </Link>

            <Link
              href="/admin/celebrities"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-500/10 text-amber-500 transition group-hover:scale-105">
                <Sparkles className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">Celebrities</p>
                <p className="text-xs text-muted-foreground truncate">Stars & profiles</p>
              </div>
            </Link>

            <Link
              href="/admin/creators"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20 hover:bg-muted/50 hover:shadow-sm"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-pink-500/10 text-pink-500 transition group-hover:scale-105">
                <Video className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-foreground">Creators</p>
                <p className="text-xs text-muted-foreground truncate">Content creators</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </AdminDashboard>
  )
}
