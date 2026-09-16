import { AppShellSkeleton, PageHeaderSkeleton, CategoryGridSkeleton, Skeleton } from '@/components/image-skeleton'

export default function CategoriesLoading() {
  return (
    <AppShellSkeleton>
      <div className="mx-auto w-full max-w-7xl p-4 md:p-8 flex flex-col gap-12">
        {/* Top Categories */}
        <section>
          <div className="mb-6 flex items-center gap-3">
            <Skeleton className="h-8 w-44 md:h-9" />
            <Skeleton className="size-6 rounded-full" />
          </div>
          <CategoryGridSkeleton count={4} />
        </section>

        {/* All Categories */}
        <section>
          <div className="mb-6">
            <Skeleton className="h-8 w-40 md:h-9" />
          </div>
          <CategoryGridSkeleton count={8} />
        </section>
      </div>
    </AppShellSkeleton>
  )
}
