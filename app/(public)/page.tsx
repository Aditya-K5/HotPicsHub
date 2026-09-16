import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { shuffleArray } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const supabase = await createClient()

  // Search tags are internal admin metadata — they are deliberately NOT
  // selected here so tag data is never sent to the browser. The public
  // search box matches against them server-side via /api/images.
  const [
    { data: userResp },
    { data: imagesResp },
    { data: categoriesResp },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('images').select('*, category:categories(name)').eq('is_published', true).order('created_at', { ascending: false }),
    supabase.from('categories').select('*').order('name')
  ])

  let favorites: string[] = []
  if (userResp?.user) {
    const { data } = await supabase.from('favorites').select('image_id').eq('user_id', userResp.user.id)
    if (data) favorites = data.map(f => f.image_id)
  }

  // Format images for the frontend
  const formattedImages = (imagesResp || []).map(img => {
    return {
      id: img.id,
      title: img.title,
      description: img.description || '',
      category: img.category?.name || 'Uncategorized',
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    }
  })

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Shuffle once per page load so the gallery order is randomized on every
  // refresh (Fisher–Yates, ephemeral — never persisted). This runs after the
  // query/filter above, so the full published set is what gets randomized.
  const shuffledImages = shuffleArray(formattedImages)

  return <ExploreApp 
    initialImages={shuffledImages} 
    initialFavorites={favorites}
    isLoggedIn={!!user}
    initialCategories={categoriesResp || []}
  />
}
