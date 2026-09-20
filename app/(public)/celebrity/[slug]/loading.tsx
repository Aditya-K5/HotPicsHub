import { AppShellSkeleton, ModelHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function CelebrityDetailLoading() {
  return (
    <AppShellSkeleton>
      <ModelHeaderSkeleton />
      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        <ImageGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
