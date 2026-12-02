import { createClient } from '@/lib/supabase/server'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { getPublicCollections, getUserCollections } from '@/lib/data/collection-queries'
import { ExploreApp } from '@/components/explore-app'
import { CollectionsExplorer } from '@/components/collections/collections-explorer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Community Space — Shared Collections of Links & Photos | HotPicsHub',
  description:
    'Explore the HotPicsHub community space to discover, store, and share curated collections of links and photos.',
}

export default async function CollectionsPage() {
  const supabase = await createClient()
  const [{ data: userResp }, categories, { collections: publicCollections }] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getPublicCollections({ limit: 60 }),
  ])

  const user = userResp?.user ?? null
  const isLoggedIn = Boolean(user)
  const isAdmin = user ? isUserAdmin(user) : false

  const { collections: myCollections } = user
    ? await getUserCollections(user.id, true)
    : { collections: [] }

  return (
    <ExploreApp
      initialCategories={categories}
      isLoggedIn={isLoggedIn}
      isAdmin={isAdmin}
      showFooter={false}
    >
      <div className="mx-auto w-full max-w-6xl p-4 md:p-8 flex flex-col gap-6">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Community Space' },
          ]}
        />

        <CollectionsExplorer
          initialPublicCollections={publicCollections}
          initialMyCollections={myCollections}
          isLoggedIn={isLoggedIn}
        />
      </div>
    </ExploreApp>
  )
}
