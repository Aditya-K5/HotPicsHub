import { createClient } from '@/lib/supabase/server'
import { ExploreApp } from '@/components/explore-app'
import { isUserAdmin } from '@/lib/auth-admin'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Categories — Gooner Hub',
  description: 'Browse all categories in the Gooner Hub image gallery.',
}

export const dynamic = 'force-dynamic'

export default async function CategoriesPage() {
  const supabase = await createClient()
  const { data: userResp } = await supabase.auth.getUser()
  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  // Fetch all categories
  const { data: categories } = await supabase
    .from('categories')
    .select('id, name, slug, description')
    .order('name')

  // Fetch image counts per category
  const catIds = (categories || []).map(c => c.id)
  let countMap: Record<string, number> = {}

  if (catIds.length > 0) {
    const { data: counts } = await supabase
      .from('images')
      .select('category_id')
      .in('category_id', catIds)
      .eq('is_published', true)

    for (const row of counts || []) {
      if (row.category_id) {
        countMap[row.category_id] = (countMap[row.category_id] || 0) + 1
      }
    }
  }

  const enriched = (categories || []).map(c => ({
    ...c,
    image_count: countMap[c.id] || 0,
  }))

  return (
    <ExploreApp 
      initialCategories={categories || []} 
      isLoggedIn={!!user} 
      isAdmin={isAdmin}
    >
      <header className="border-b border-border/60 bg-background px-4 py-6 md:px-8">
        <div className="mx-auto max-w-[1500px]">
          <a href="/" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition">
            ← Back
          </a>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Categories</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {enriched.length} {enriched.length === 1 ? 'category' : 'categories'}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-8 md:px-8">
        {enriched.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border py-16 text-center">
            <p className="font-medium">No categories yet</p>
            <p className="text-sm text-muted-foreground">Categories will appear here once they're created.</p>
          </div>
        ) : (
          <div
            className="grid gap-3 md:gap-4"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}
          >
            {enriched.map(cat => {
              const slug = cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-')
              return (
                <a
                  key={cat.id}
                  href={`/categories/${slug}`}
                  className="group flex flex-col gap-2 rounded-xl border border-border/60 bg-card p-4 transition hover:border-foreground/15 hover:shadow-md"
                >
                  <p className="font-semibold text-foreground group-hover:text-foreground">
                    {cat.name}
                  </p>
                  {cat.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{cat.description}</p>
                  )}
                  <p className="mt-auto text-xs text-muted-foreground pt-2">
                    {cat.image_count} {cat.image_count === 1 ? 'image' : 'images'}
                  </p>
                </a>
              )
            })}
          </div>
        )}
      </main>
    </ExploreApp>
  )
}
