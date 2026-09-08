import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'

export const dynamic = 'force-dynamic'

export default async function Page() {
  const supabase = await createClient()
  
  const [
    { data: userResp },
    { data: imagesResp },
    { data: categoriesResp },
    { data: tagsResp },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('images').select('*, category:categories(name), image_tags(tags(name))').eq('is_published', true).order('created_at', { ascending: false }),
    supabase.from('categories').select('*').order('name'),
    supabase.from('tags').select('*').order('name')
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
      tags: img.image_tags?.map((it: any) => it.tags?.name).filter(Boolean) || [],
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    }
  })

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  return <ExploreApp 
    initialImages={formattedImages} 
    initialCategories={categoriesResp || []} 
    initialTags={tagsResp || []}
    initialFavorites={favorites}
    isLoggedIn={!!user}
    isAdmin={isAdmin}
  />
}
