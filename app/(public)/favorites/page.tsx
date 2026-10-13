import { ExploreApp } from '@/components/explore-app'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'


export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient()
  const { data: userResp } = await supabase.auth.getUser()
  const user = userResp?.user
  const userName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.user_metadata?.username ||
    user?.email?.split('@')[0] ||
    'Your'

  return {
    title: `${userName} Favorite Images - Free Hot Photos, Sexy Models, Full HD | HotPicsHub`,
    description: `${userName} favorite images on HotPicsHub.`,
    alternates: {
      canonical: '/favorites',
    },
    robots: {
      index: false,
      follow: false,
    },
  }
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
    redirect('/login?redirectTo=/favorites')
  }

  // We only fetch favorite images for the user
  const { data: favoriteData } = await supabase.from('favorites').select('image_id').eq('user_id', user.id)
  const favorites = favoriteData?.map(f => f.image_id) || []

  let imagesResp: any[] = []
  if (favorites.length > 0) {
    const { data } = await supabase.from('images')
      .select('*, category:categories(name, slug), model:models(name, slug), celebrity:celebrities(name, slug), creator:creators(name, slug)')
      .in('id', favorites)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
    imagesResp = data || []
  }

  // Format images for the frontend
  const formattedImages = imagesResp.map(img => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    const cel = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
    const cre = Array.isArray(img.creator) ? img.creator[0] : img.creator
    return {
      id: img.id,
      title: img.title,
      description: img.description || '',
      category: cat?.name || 'Uncategorized',
      category_slug: cat?.slug || undefined,
      model_name: mdl?.name || undefined,
      model_slug: mdl?.slug || undefined,
      celebrity_name: cel?.name || undefined,
      celebrity_slug: cel?.slug || undefined,
      creator_name: cre?.name || undefined,
      creator_slug: cre?.slug || undefined,
      src: img.image_url,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const isAdmin = isUserAdmin(user)

  return <ExploreApp 
    initialImages={formattedImages} 
    initialFavorites={favorites}
    initialShowFavorites={true}
    isLoggedIn={!!user}
    initialCategories={categoriesResp || []}
    isAdmin={isAdmin}
  />
}
