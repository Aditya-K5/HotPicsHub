import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ModelGallery } from '@/components/model-gallery'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: model } = await supabase
    .from('models')
    .select('name, description')
    .eq('slug', slug)
    .single()

  if (!model) return { title: 'Model not found — Gooner Hub' }

  return {
    title: `${model.name} — Gooner Hub`,
    description: model.description || `View all images of ${model.name} on Gooner Hub.`,
  }
}

export default async function ModelPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch model
  const { data: model, error: modelError } = await supabase
    .from('models')
    .select('id, name, slug, thumbnail_url, description')
    .eq('slug', slug)
    .single()

  if (modelError || !model) notFound()

  // Fetch first page of images (24)
  const { data: images, count } = await supabase
    .from('images')
    .select(
      `id, title, description, image_url, cloudinary_public_id, width, height,
       category:categories(id, name, slug)`,
      { count: 'exact' }
    )
    .eq('model_id', model.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .range(0, 23)

  const initialImages = (images || []).map((img: any) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    return {
      id: img.id,
      title: img.title ?? '',
      category: cat?.name ?? 'Uncategorized',
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      description: img.description ?? '',
    }
  })

  const totalImages = count ?? 0
  const hasMore = totalImages > 24

  return (
    <div className="min-h-screen bg-canvas text-foreground">
      {/* Model header */}
      <header className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
          <a href="/models" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition">
            ← All models
          </a>

          <div className="mt-4 flex items-center gap-5">
            {/* Thumbnail */}
            <div
              className="shrink-0 overflow-hidden rounded-xl border border-border bg-muted"
              style={{ width: 80, height: 80 }}
            >
              {model.thumbnail_url ? (
                <img
                  src={model.thumbnail_url}
                  alt={model.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-2xl text-muted-foreground/40">👤</span>
                </div>
              )}
            </div>

            <div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{model.name}</h1>
              {model.description && (
                <p className="mt-1 max-w-prose text-sm text-muted-foreground">{model.description}</p>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        <ModelGallery
          modelSlug={model.slug}
          initialImages={initialImages}
          totalImages={totalImages}
          hasMore={hasMore}
        />
      </main>
    </div>
  )
}
