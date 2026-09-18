import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'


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
    supabase.from('images').select('*, category:categories(name, slug), model:models(name, slug)').eq('is_published', true).order('created_at', { ascending: false }),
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
      category_slug: img.category?.slug || undefined,
      model_name: img.model?.name || undefined,
      model_slug: img.model?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  return <ExploreApp 
    initialImages={formattedImages} 
    initialFavorites={favorites}
    isLoggedIn={!!user}
    initialCategories={categoriesResp || []}
    personalizedFeed
  />
}
