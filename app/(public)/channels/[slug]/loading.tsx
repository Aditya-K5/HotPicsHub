import { AppShellSkeleton, PageHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function ChannelDetailLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 sm:py-3.5 md:px-8 md:py-4">
        <PageHeaderSkeleton />
        <ImageGridSkeleton count={16} />
      </main>
    </AppShellSkeleton>
  )
}
