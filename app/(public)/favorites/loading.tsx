import { AppShellSkeleton, ImageGridSkeleton, Skeleton } from '@/components/image-skeleton'

export default function FavoritesLoading() {
  return (
    <AppShellSkeleton>
      <main className="px-4 pb-16 pt-4 md:px-6 md:pt-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <Skeleton className="h-10 w-48 md:h-11" />
          <Skeleton className="h-4 w-24" />
        </div>
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
