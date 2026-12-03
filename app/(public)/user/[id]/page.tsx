import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { ExploreApp } from '@/components/explore-app'
import { ProfileView } from '@/components/profile-view'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { getUserProfile, getUserUploads } from '@/lib/actions/profile-actions'
import { getUserCollections } from '@/lib/data/collection-queries'
import { getUserFollowStats } from '@/lib/actions/collection-actions'
import type { Metadata } from 'next'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const { data: profile } = await getUserProfile(id)

  if (!profile) {
    return {
      title: 'User Not Found | HotPicsHub',
      robots: { index: false, follow: false },
    }
  }

  const name = profile.name || 'Community Contributor'
  return {
    title: `${name}'s Profile & Photos | HotPicsHub`,
    description: `View adult photos and gallery contributions by ${name} on HotPicsHub.`,
    robots: { index: true, follow: true },
  }
}

export default async function PublicProfilePage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: userResp }, categories] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
  ])

  const currentUser = userResp?.user
  const isAdmin = isUserAdmin(currentUser)

  // If viewing own user page, redirect to canonical /profile
  if (currentUser?.id === id) {
    redirect('/profile')
  }

  const [
    { data: profile, error: profileErr },
    { images: uploads },
    { collections: publicCollections },
    followStats,
  ] = await Promise.all([
    getUserProfile(id),
    getUserUploads(id, 1, 60),
    getUserCollections(id, false, 'collections'),
    getUserFollowStats(id, currentUser?.id),
  ])

  if (!profile || profileErr) {
    notFound()
  }

  const displayName = profile.name || 'Contributor'

  return (
    <ExploreApp
      initialCategories={categories}
      isLoggedIn={!!currentUser}
      isAdmin={isAdmin}
    >
      <div className="mx-auto w-full max-w-6xl p-4 md:p-8 flex flex-col gap-6">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: displayName },
          ]}
        />

        <ProfileView
          profile={profile}
          initialUploads={uploads}
          initialCollections={publicCollections}
          initialFollowerCount={followStats.followerCount}
          initialIsFollowing={followStats.isFollowing}
          isViewerLoggedIn={!!currentUser}
        />
      </div>
    </ExploreApp>
  )
}
