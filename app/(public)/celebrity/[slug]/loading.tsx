import { AppShellSkeleton, ModelHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CelebrityDetailLoading() {
  return (
    <AppShellSkeleton>
      <ModelHeaderSkeleton />
      <main className="mx-auto max-w-[1500px] px-3.5 pb-10 pt-1.5 sm:px-6 md:pt-2 md:px-8 md:pb-12">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
