import { createClient } from '@/lib/supabase/server'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import {
  getPublicCollections,
  getUserCollections,
} from '@/lib/data/collection-queries'
import { ExploreApp } from '@/components/explore-app'
import { CollectionsLibrary } from '@/components/collections/collections-library'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Collections — Store & Share Links and Photos | HotPicsHub',
  description:
    'Create, organize, and share collections of your favorite links and photos on HotPicsHub.',
}

export default async function CollectionsPage() {
  const supabase = await createClient()
  const [{ data: userResp }, categories, { collections: publicCollections, totalCount }] =
    await Promise.all([
      supabase.auth.getUser(),
      getCategoryList(),
      getPublicCollections({ scope: 'collections', limit: 24, offset: 0 }),
    ])

  const user = userResp?.user ?? null
  const isLoggedIn = Boolean(user)
  const isAdmin = user ? isUserAdmin(user) : false

  const { collections: myCollections } = user
    ? await getUserCollections(user.id, true, 'collections')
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
            { name: 'Collections' },
          ]}
        />

        <CollectionsLibrary
          initialPublicCollections={publicCollections}
          totalPublicCount={totalCount}
          initialMyCollections={myCollections}
          isLoggedIn={isLoggedIn}
          currentUserId={user?.id ?? null}
        />
      </div>
    </ExploreApp>
  )
}
