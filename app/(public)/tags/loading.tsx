import { AppShellSkeleton, Skeleton } from '@/components/image-skeleton'

export default function TagsLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
        {/* Breadcrumb skeleton */}
        <div className="mb-4 flex items-center gap-2">
          <Skeleton className="h-4 w-12" />
          <span className="text-muted-foreground/40">/</span>
          <Skeleton className="h-4 w-16" />
        </div>

        {/* Page header skeleton */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border/60 pb-6">
          <div className="space-y-2">
            <Skeleton className="h-9 w-72 sm:w-96 rounded-lg" />
            <Skeleton className="h-4 w-80 sm:w-[480px] rounded" />
          </div>
          <Skeleton className="h-5 w-16 rounded" />
        </div>

        {/* Popular Tags skeleton */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Skeleton className="size-5 rounded-full" />
            <Skeleton className="h-6 w-44 rounded" />
          </div>
          <div className="flex flex-wrap gap-2.5">
            {Array.from({ length: 20 }).map((_, i) => (
              <Skeleton
                key={i}
                className="h-8 rounded-full"
                style={{ width: `${60 + (i % 6) * 16}px` }}
              />
            ))}
          </div>
        </section>

        {/* All Tags Directory skeleton */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Skeleton className="size-5 rounded-full" />
            <Skeleton className="h-6 w-48 rounded" />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {Array.from({ length: 36 }).map((_, i) => (
              <Skeleton key={i} className="h-10 rounded-xl" />
            ))}
          </div>
        </section>
      </main>
    </AppShellSkeleton>
  )
}
