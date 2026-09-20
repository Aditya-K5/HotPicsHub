import { AppShellSkeleton, PageHeaderSkeleton, ModelGridSkeleton } from '@/components/image-skeleton'

export default function CelebrityLoading() {
  return (
    <AppShellSkeleton>
      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-8 md:py-8">
        <PageHeaderSkeleton />
        <ModelGridSkeleton count={12} />
      </main>
    </AppShellSkeleton>
  )
}
