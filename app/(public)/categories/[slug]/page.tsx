import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import type { Metadata } from 'next'
import { shuffleArray } from '@/lib/utils'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: cat } = await supabase
    .from('categories')
    .select('name, description')
    .eq('slug', slug)
    .single()

  if (!cat) return { title: 'Category not found — Gooner Hub' }

  return {
    title: `${cat.name} — Gooner Hub`,
    description: cat.description || `Browse ${cat.name} images on Gooner Hub.`,
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()
  const { data: userResp } = await supabase.auth.getUser()
  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Parallel: category + sidebar categories
  const [
    { data: category, error: catError },
    { data: allCategoriesData },
  ] = await Promise.all([
    supabase.from('categories').select('id, name, slug').eq('slug', slug).single(),
    supabase.from('categories').select('id, name, slug').order('name'),
  ])

  if (catError || !category) notFound()

  // Fetch ALL published images for this category
  const { data: images } = await supabase
    .from('images')
    .select('id, title, description, image_url, width, height, category:categories(id, name, slug)')
    .eq('category_id', category.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  // Pre-load favorites for the logged-in user
  let initialFavorites: string[] = []
  if (user) {
    const imageIds = (images || []).map((img: any) => img.id)
    if (imageIds.length > 0) {
      const { data: favData } = await supabase
        .from('favorites')
        .select('image_id')
        .eq('user_id', user.id)
        .in('image_id', imageIds)
      initialFavorites = (favData || []).map((f: any) => f.image_id)
    }
  }

  const formattedImages = (images || []).map((img: any) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? category.name,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width,
      height: img.height,
    }
  })

  const categoryHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
        <a
          href="/categories"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition"
        >
          ← All categories
        </a>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          {category.name}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {formattedImages.length}{' '}
          {formattedImages.length === 1 ? 'image' : 'images'}
        </p>
      </div>
    </header>
  )

  return (
    <ExploreApp
      // Shuffle after the category filter so the category's images are
      // randomized on every page load (Fisher–Yates, never persisted).
      initialImages={shuffleArray(formattedImages)}
      initialFavorites={initialFavorites}
      initialCategories={allCategoriesData || []}
      isLoggedIn={!!user}
      isAdmin={isAdmin}
      headerContent={categoryHeader}
    />
  )
}
