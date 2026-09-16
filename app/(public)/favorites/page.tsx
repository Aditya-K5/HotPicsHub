import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { shuffleArray } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Favorites — Gooner Hub',
  description: 'Your favorite images.',
}

export default async function FavoritesPage() {
  const supabase = await createClient()

  const [
    { data: userResp },
    { data: categoriesResp },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('categories').select('*').order('name')
  ])

  const user = userResp?.user
  if (!user) {
    redirect('/login')
  }

  // We only fetch favorite images for the user
  const { data: favoriteData } = await supabase.from('favorites').select('image_id').eq('user_id', user.id)
  const favorites = favoriteData?.map(f => f.image_id) || []

  let imagesResp: any[] = []
  if (favorites.length > 0) {
    const { data } = await supabase.from('images')
      .select('*, category:categories(name)')
      .in('id', favorites)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
    imagesResp = data || []
  }

  // Format images for the frontend
  const formattedImages = imagesResp.map(img => {
    return {
      id: img.id,
      title: img.title,
      description: img.description || '',
      category: img.category?.name || 'Uncategorized',
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    }
  })

  const isAdmin = isUserAdmin(user)

  return <ExploreApp 
    // Shuffle after the favorites filter so the user's favorited images are
    // randomized on every page load (Fisher–Yates, never persisted). The
    // gallery UX here is identical to the other galleries, so a random order
    // is fine.
    initialImages={shuffleArray(formattedImages)} 
    initialFavorites={favorites}
    initialShowFavorites={true}
    isLoggedIn={!!user}
    initialCategories={categoriesResp || []}
    isAdmin={isAdmin}
  />
}
