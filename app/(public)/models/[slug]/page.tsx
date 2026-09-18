import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import type { Metadata } from 'next'
import { CldImage } from '@/components/ui/cld-image'


export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

function parseDescription(description: string) {
  if (!description) return { stats: {}, text: '' }
  const lines = description.split('\n')
  const stats: Record<string, string> = {}
  const textLines: string[] = []

  const statKeys = ['Height', 'Weight', 'Ass', 'Breast']

  for (const line of lines) {
    let matched = false
    for (const key of statKeys) {
      if (line.trim().startsWith(key + ':')) {
        const val = line.substring(line.indexOf(':') + 1).trim()
        if (val) stats[key] = val
        matched = true
        break
      }
    }
    if (!matched) {
      textLines.push(line)
    }
  }

  return { stats, text: textLines.join('\n').trim() }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: model } = await supabase
    .from('models')
    .select('name, description')
    .eq('slug', slug)
    .single()

  if (!model) return { title: 'Model not found — Gooner Hub' }

  const { stats, text } = parseDescription(model.description || '')
  let seoDescription = text || `View all images of ${model.name} on Gooner Hub.`
  
  if (Object.keys(stats).length > 0) {
    const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(', ')
    seoDescription = `${model.name} stats - ${statsStr}. ${seoDescription}`
  }

  return {
    title: `${model.name} — Gooner Hub`,
    description: seoDescription.slice(0, 160),
  }
}

export default async function ModelPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()
  const { data: userResp } = await supabase.auth.getUser()
  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Parallel fetches
  const [
    { data: categories },
    { data: model, error: modelError },
  ] = await Promise.all([
    supabase.from('categories').select('id, name, slug').order('name'),
    supabase
      .from('models')
      .select('id, name, slug, thumbnail_url, description')
      .eq('slug', slug)
      .single(),
  ])

  if (modelError || !model) notFound()

  const { stats, text } = parseDescription(model.description || '')

  // Load ALL published images for this model (ExploreApp handles the full viewer)
  const { data: images } = await supabase
    .from('images')
    .select(
      `id, title, description, image_url, width, height, favorites_count,
       category:categories(id, name, slug), model:models(id, name, slug)`
    )
    .eq('model_id', model.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  // Pre-load the user's existing favorites for this model's images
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
      category: cat?.name ?? 'Uncategorized',
      category_slug: cat?.slug ?? undefined,
      model_name: model?.name ?? undefined,
      model_slug: model?.slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
      width: img.width,
      height: img.height,
      favorites_count: img.favorites_count ?? 0,
    }
  })

  const modelHeader = (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
        <a
          href="/models"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition"
        >
          ← All models
        </a>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Thumbnail */}
            <div
              className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
              style={{ width: 80, height: 80 }}
            >
              {model.thumbnail_url ? (
                <CldImage
                  src={model.thumbnail_url}
                  alt={model.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                {model.name}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {formattedImages.length}{' '}
                {formattedImages.length === 1 ? 'image' : 'images'}
              </p>
              {text && (
                <p className="mt-1 max-w-prose text-sm text-muted-foreground whitespace-pre-line">
                  {text}
                </p>
              )}
            </div>
          </div>

          {/* Stats block */}
          {Object.keys(stats).length > 0 && (
            <div className="flex flex-col gap-1.5 text-sm shrink-0 sm:ml-auto bg-muted/30 p-4 rounded-xl border border-border/40 min-w-[200px]">
              {Object.entries(stats).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between gap-6">
                  <span className="text-muted-foreground">{key}</span>
                  <span className="font-semibold text-foreground text-right">{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )

  return (
    <ExploreApp
      initialImages={formattedImages}
      initialFavorites={initialFavorites}
      initialCategories={categories || []}
      isLoggedIn={!!user}
      isAdmin={isAdmin}
      headerContent={modelHeader}
    />
  )
}
