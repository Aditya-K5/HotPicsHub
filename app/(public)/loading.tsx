import { AppShellSkeleton, PageHeaderSkeleton, ImageGridSkeleton } from '@/components/image-skeleton'

export default function HomeLoading() {
  return (
    <AppShellSkeleton>
      <main className="px-4 pb-16 pt-4 md:px-6 md:pt-6">
        <ImageGridSkeleton count={16} />
      </main>
    </AppShellSkeleton>
  )
}
