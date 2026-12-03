import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { ExploreApp } from '@/components/explore-app'
import { ProfileView } from '@/components/profile-view'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { getUserProfile, getUserUploads, getUserLikedImages, getUserSavedImages } from '@/lib/actions/profile-actions'
import { getUserCollections } from '@/lib/data/collection-queries'
import { getUserFollowStats } from '@/lib/actions/collection-actions'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Profile & Activity | HotPicsHub',
  description: 'Manage your profile, track your create, and review your liked and saved photos on HotPicsHub.',
  robots: { index: false, follow: false },
}

type ProfilePageProps = {
  searchParams?: Promise<{ tab?: string; sub?: string }>
}

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {}
  const tab =
    resolvedSearchParams.tab === 'activity' ||
    resolvedSearchParams.tab === 'settings' ||
    resolvedSearchParams.tab === 'collections'
      ? resolvedSearchParams.tab
      : 'uploads'
  const sub = resolvedSearchParams.sub === 'saved' ? 'saved' : 'liked'

  const supabase = await createClient()

  const [{ data: userResp }, categories] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
  ])

  const user = userResp?.user
  if (!user) {
    redirect('/login?redirectTo=/profile')
  }

  const isAdmin = isUserAdmin(user)

  // Fetch current user's profile data, uploads, liked photos, saved photos, collections, and follower count in parallel
  const [
    { data: profile, error: profileErr },
    { images: uploads },
    { images: likedImages },
    { images: savedImages },
    { collections: userCollections },
    followStats,
  ] = await Promise.all([
    getUserProfile(user.id),
    getUserUploads(user.id, 1, 60),
    getUserLikedImages(user.id, 1, 60),
    getUserSavedImages(user.id, 1, 60),
    getUserCollections(user.id, true, 'collections'),
    getUserFollowStats(user.id, user.id),
  ])

  if (!profile || profileErr) {
    redirect('/login?redirectTo=/profile')
  }

  return (
    <ExploreApp
      initialCategories={categories}
      isLoggedIn={true}
      isAdmin={isAdmin}
      showFooter={false}
    >
      <div className="mx-auto w-full max-w-6xl p-4 md:p-8 flex flex-col gap-6">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'My Profile' },
          ]}
        />

        <ProfileView
          profile={profile}
          initialUploads={uploads}
          initialLikedImages={likedImages}
          initialSavedImages={savedImages}
          initialCollections={userCollections}
          initialFollowerCount={followStats.followerCount}
          initialTab={tab}
          initialSubTab={sub}
          categories={categories || []}
        />
      </div>
    </ExploreApp>
  )
}
