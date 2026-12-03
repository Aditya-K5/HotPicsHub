import { createClient } from '@/lib/supabase/server'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import {
  getPublicCollections,
  getUserCollections,
  getFollowingCollections,
  getUserLikedCollectionIds,
} from '@/lib/data/collection-queries'
import { ExploreApp } from '@/components/explore-app'
import { CollectionsExplorer } from '@/components/collections/collections-explorer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Community Space — Posts, Links, Photos & RedGIFs | HotPicsHub',
  description:
    'Reddit-style community feed to share text posts, RedGIFs, links, and photo collections on HotPicsHub.',
}

export default async function CollectionsPage() {
  const supabase = await createClient()
  const [{ data: userResp }, categories, { collections: publicCollections, totalCount }] =
    await Promise.all([
      supabase.auth.getUser(),
      getCategoryList(),
      getPublicCollections({ limit: 24, offset: 0 }),
    ])

  const user = userResp?.user ?? null
  const isLoggedIn = Boolean(user)
  const isAdmin = user ? isUserAdmin(user) : false

  const [
    { collections: myCollections },
    { collections: followingCollections },
    likedIds,
  ] = user
    ? await Promise.all([
        getUserCollections(user.id, true),
        getFollowingCollections(user.id, 40),
        getUserLikedCollectionIds(user.id),
      ])
    : [{ collections: [] }, { collections: [] }, []]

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
            { name: 'Community Space' },
          ]}
        />

        <CollectionsExplorer
          initialPublicCollections={publicCollections}
          totalPublicCount={totalCount}
          initialMyCollections={myCollections}
          initialFollowingCollections={followingCollections}
          initialLikedIds={likedIds}
          isLoggedIn={isLoggedIn}
          currentUserId={user?.id ?? null}
        />
      </div>
    </ExploreApp>
  )
}
