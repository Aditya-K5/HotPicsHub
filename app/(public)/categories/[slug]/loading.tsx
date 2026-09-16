import { AppShellSkeleton, Skeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CategoryDetailLoading() {
  return (
    <AppShellSkeleton>
      <header className="border-b border-border/60 bg-background px-4 py-6 md:px-8">
        <div className="mx-auto max-w-[1500px]">
          <Skeleton className="mb-4 h-4 w-28" />
          <Skeleton className="mt-2 h-10 w-56 md:h-11 md:w-72" />
          <Skeleton className="mt-2 h-4 w-20" />
        </div>
      </header>
      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
