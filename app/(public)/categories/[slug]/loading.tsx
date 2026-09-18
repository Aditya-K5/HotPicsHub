import { AppShellSkeleton, Skeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CategoryDetailLoading() {
  return (
    <AppShellSkeleton>
      <header className="border-b border-border/60 bg-background px-4 py-3 md:px-8">
        <div className="mx-auto max-w-[1500px]">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-1.5 h-7 w-40 md:w-56" />
        </div>
      </header>
      <main className="mx-auto max-w-[1500px] px-4 pb-10 pt-3 md:px-8">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
