import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import type { Metadata } from 'next'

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

  // Fetch the category by slug
  const { data: category, error: catError } = await supabase
    .from('categories')
    .select('id, name, slug')
    .eq('slug', slug)
    .single()

  if (catError || !category) notFound()

  // Fetch images for this category
  const { data: images } = await supabase
    .from('images')
    .select(`
      id, title, description, image_url, cloudinary_public_id, width, height,
      category:categories(id, name, slug)
    `)
    .eq('category_id', category.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(100)

  const allCategories = await supabase
    .from('categories')
    .select('id, name, slug')
    .order('name')

  const formattedImages = (images || []).map((img: any) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? category.name,
      category_slug: cat?.slug ?? slug,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      cloudinary_public_id: img.cloudinary_public_id,
    }
  })

  return (
    <ExploreApp 
      initialCategories={allCategories.data || []} 
      isLoggedIn={!!user} 
      isAdmin={isAdmin}
    >
      <header className="border-b border-border/60 bg-background px-4 py-6 md:px-8">
        <div className="mx-auto max-w-[1500px]">
          <a href="/categories" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition">
            ← All categories
          </a>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{category.name}</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {formattedImages.length} {formattedImages.length === 1 ? 'image' : 'images'}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        {formattedImages.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border py-16 text-center">
            <p className="font-medium">No images in this category yet</p>
          </div>
        ) : (
          <div className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
            {formattedImages.map(image => (
              <article
                key={image.id}
                className="group mb-3 break-inside-avoid overflow-hidden rounded-[16px] border border-border/60 transition-colors hover:border-foreground/15 md:mb-5"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </article>
            ))}
          </div>
        )}
      </main>
    </ExploreApp>
  )
}
