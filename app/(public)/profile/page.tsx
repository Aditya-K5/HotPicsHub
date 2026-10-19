import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { ExploreApp } from '@/components/explore-app'
import { ProfileView } from '@/components/profile-view'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { getUserProfile, getUserUploads } from '@/lib/actions/profile-actions'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Profile & Uploads | HotPicsHub',
  description: 'Manage your profile and track your uploaded adult photos on HotPicsHub.',
  robots: { index: false, follow: false },
}

export default async function ProfilePage() {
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

  // Fetch current user's profile data and uploads
  const [{ data: profile, error: profileErr }, { images: uploads }] = await Promise.all([
    getUserProfile(user.id),
    getUserUploads(user.id, 1, 60),
  ])

  if (!profile || profileErr) {
    redirect('/login?redirectTo=/profile')
  }

  return (
    <ExploreApp
      initialCategories={categories}
      isLoggedIn={true}
      isAdmin={isAdmin}
    >
      <div className="mx-auto w-full max-w-6xl p-4 md:p-8 flex flex-col gap-6">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'My Profile' },
          ]}
        />

        <ProfileView profile={profile} initialUploads={uploads} />
      </div>
    </ExploreApp>
  )
}
