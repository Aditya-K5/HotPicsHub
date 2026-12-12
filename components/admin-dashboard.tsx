'use client'

import { Grid3x3, Images, Layers, Star, Tags, Upload, User, Users, Video } from 'lucide-react'
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'
import { AdminUploadChart, type UploadActivityDay } from '@/components/admin-upload-chart'

export type AdminDashboardStats = {
  published: number
  takenDown?: number
  categories?: number
  models?: number
  celebrities?: number
  creators?: number
  tags?: number
  users?: number
}

const uploadButtonClass =
  'inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition select-none hover:bg-primary/80 shadow-sm'

export function AdminDashboard({
  stats = { published: 0 },
  libraryActivity = Array(30).fill(0),
  activityData,
  children,
}: {
  stats?: AdminDashboardStats
  libraryActivity?: number[]
  activityData?: UploadActivityDay[]
  children?: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AdminMobileNav />

      <div className="flex min-h-screen w-full">
        <AdminSidebar />

        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <div className="max-w-7xl w-full mx-auto">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">
                  Studio Dashboard
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Platform health, live library counts, and automated ingestion pipelines.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a href="/admin/upload" className={uploadButtonClass}>
                  <Upload className="size-4" />
                  Upload image
                </a>
                <a
                  href="/admin/bulk-upload"
                  className="inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border bg-card px-3.5 text-sm font-medium transition hover:bg-muted"
                >
                  <Layers className="size-4 text-blue-400" />
                  Bulk upload
                </a>
              </div>
            </div>

            {/* Executive Stats Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
              <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Live Photos</span>
                  <Images className="size-4 text-emerald-400" />
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {stats.published.toLocaleString()}
                </p>
                {stats.takenDown !== undefined && stats.takenDown > 0 ? (
                  <p className="mt-1 text-[11px] text-rose-400 font-medium">
                    +{stats.takenDown} taken down
                  </p>
                ) : (
                  <p className="mt-1 text-[11px] text-muted-foreground">In public gallery</p>
                )}
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Accounts</span>
                  <Users className="size-4 text-violet-400" />
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {(stats.users ?? 0).toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">Registered users</p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Pornstars</span>
                  <User className="size-4 text-purple-400" />
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {(stats.models ?? 0).toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">Indexed models</p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Celebrities</span>
                  <Star className="size-4 text-amber-400" />
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {(stats.celebrities ?? 0).toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">Star profiles</p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Creators</span>
                  <Video className="size-4 text-pink-400" />
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {(stats.creators ?? 0).toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">Content creators</p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Categories</span>
                  <Grid3x3 className="size-4 text-blue-400" />
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {(stats.categories ?? 0).toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">Curated genres</p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-xs font-medium">Search Tags</span>
                  <Tags className="size-4 text-indigo-400" />
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {(stats.tags ?? 0).toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">Internal keywords</p>
              </div>
            </div>

            {/* Interactive Library Activity & Upload Chart */}
            <div className="mt-8">
              <AdminUploadChart data={activityData} legacyActivity={libraryActivity} />
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
