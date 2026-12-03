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
  title: 'Community — Posts, Text, RedGIFs & Photos | HotPicsHub',
  description:
    'Reddit-style community feed to share text posts, RedGIFs, links, and photos on HotPicsHub.',
}

export default async function CommunityPage() {
  const supabase = await createClient()
  const [{ data: userResp }, categories, { collections: publicPosts, totalCount }] =
    await Promise.all([
      supabase.auth.getUser(),
      getCategoryList(),
      getPublicCollections({ scope: 'community', limit: 24, offset: 0 }),
    ])

  const user = userResp?.user ?? null
  const isLoggedIn = Boolean(user)
  const isAdmin = user ? isUserAdmin(user) : false

  const [
    { collections: myPosts },
    { collections: followingPosts },
    likedIds,
  ] = user
    ? await Promise.all([
        getUserCollections(user.id, true, 'community'),
        getFollowingCollections(user.id, 40, 'community'),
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
            { name: 'Community' },
          ]}
        />

        <CollectionsExplorer
          initialPublicCollections={publicPosts}
          totalPublicCount={totalCount}
          initialMyCollections={myPosts}
          initialFollowingCollections={followingPosts}
          initialLikedIds={likedIds}
          isLoggedIn={isLoggedIn}
          currentUserId={user?.id ?? null}
        />
      </div>
    </ExploreApp>
  )
}
