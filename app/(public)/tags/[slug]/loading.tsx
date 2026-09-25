import { AppShellSkeleton, Skeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function TagDetailLoading() {
  return (
    <AppShellSkeleton>
      <header className="border-b border-border/60 bg-background px-4 py-4 md:px-8">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-12" />
            <span className="text-muted-foreground/40">/</span>
            <Skeleton className="h-4 w-14" />
            <span className="text-muted-foreground/40">/</span>
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Skeleton className="size-6 rounded-full" />
            <Skeleton className="h-8 w-48 md:w-64" />
          </div>
          <Skeleton className="mt-2 h-4 w-72 md:w-96" />
        </div>
      </header>
      <main className="mx-auto max-w-[1500px] px-4 pb-10 pt-4 md:px-8">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
