import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCollectionBySlug } from '@/lib/data/collection-queries'
import { ExploreApp } from '@/components/explore-app'
import { CollectionDetail } from '@/components/collections/collection-detail'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { Lock } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { data } = await getCollectionBySlug(slug)
  if (!data || data.visibility === 'private') {
    return {
      title: 'Community Post | HotPicsHub',
      robots: { index: false, follow: false },
    }
  }
  return {
    title: `${data.title} — Community | HotPicsHub`,
    description: data.description || `View post and discussion for ${data.title} on HotPicsHub.`,
    robots: data.visibility === 'unlisted' ? { index: false, follow: false } : undefined,
  }
}

export default async function CommunityPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  const [{ data: userResp }, categories] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
  ])

  const user = userResp?.user ?? null
  const isLoggedIn = Boolean(user)
  const isAdmin = user ? isUserAdmin(user) : false

  const { data, forbidden } = await getCollectionBySlug(slug, user?.id)

  if (forbidden) {
    return (
      <ExploreApp
        initialCategories={categories}
        isLoggedIn={isLoggedIn}
        isAdmin={isAdmin}
        showFooter={false}
      >
        <div className="mx-auto flex w-full max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
          <Lock className="size-12 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold">Private Post</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This post is private and can only be viewed by its author.
          </p>
          <Link
            href="/community"
            className="mt-6 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
          >
            Back to Community
          </Link>
        </div>
      </ExploreApp>
    )
  }

  if (!data) {
    notFound()
  }

  return (
    <ExploreApp
      initialCategories={categories}
      isLoggedIn={isLoggedIn}
      isAdmin={isAdmin}
      showFooter={false}
    >
      <div className="mx-auto w-full max-w-5xl p-4 md:p-8 flex flex-col gap-6">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Community', href: '/community' },
            { name: data.title },
          ]}
        />

        <CollectionDetail
          initialData={data}
          isLoggedIn={isLoggedIn}
          currentUserId={user?.id ?? null}
          backHref="/community"
          backLabel="Community"
        />
      </div>
    </ExploreApp>
  )
}
