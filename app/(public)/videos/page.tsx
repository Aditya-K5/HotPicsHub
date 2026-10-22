import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCategoryList } from '@/lib/data/public-gallery'
import { ExploreApp } from '@/components/explore-app'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { MatrixComingSoon } from '@/components/matrix-coming-soon'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'HotPicsHub HD Videos — Matrix Protocol Coming Soon',
  description:
    'HotPicsHub HD Videos is launching soon! High-definition, 4K streaming scenes and curated adult videos will be available shortly.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/videos',
  },
  openGraph: {
    title: 'HotPicsHub HD Videos — Matrix Protocol Coming Soon',
    description:
      'High-definition streaming scenes and adult video galleries are coming soon to HotPicsHub. Stay tuned!',
    type: 'website',
    url: 'https://www.hotpicshub.online/videos',
  },
}

export default async function VideosPage() {
  const supabase = await createClient()
  const [{ data: userResp }, categories] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  return (
    <ExploreApp
      initialCategories={categories || []}
      isLoggedIn={!!user}
      isAdmin={isAdmin}
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8 md:py-10">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Videos (Matrix Protocol)' }]} />
        <div className="mt-6">
          <MatrixComingSoon />
        </div>
      </div>
    </ExploreApp>
  )
}
