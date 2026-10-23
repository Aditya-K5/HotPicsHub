import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
import { ExploreApp } from '@/components/explore-app'
import { UserUploadForm } from '@/components/user-upload-modal'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { Upload, LogIn, UserPlus, Sparkles, ShieldCheck } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import type { Metadata } from 'next'



export const metadata: Metadata = {
  title: 'Upload Free Adult Photos & Celebrity Pictures',
  description: 'Share high-resolution adult photos, pornstar pictures, and celebrity galleries on HotPicsHub. Fast and free upload.',
  robots: { index: false, follow: true },
}

export default async function UploadPage() {
  const supabase = await createClient()

  const [{ data: userResp }, categories, { data: tags }] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    supabase.from('tags').select('id, name, slug').order('name'),
  ])

  const user = userResp?.user
  const isAdmin = isUserAdmin(user)

  return (
    <ExploreApp
      initialCategories={categories}
      isLoggedIn={!!user}
      isAdmin={isAdmin}
    >
      <div className="mx-auto w-full max-w-4xl p-4 md:p-8 flex flex-col gap-6">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Upload' },
          ]}
        />

        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="size-3.5" />
            <span>Community Uploads</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Upload HD Adult Photos
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Share your favorite adult model photos and sexy celebrity pictures with the HotPicsHub community.
          </p>
        </div>

        {user ? (
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
            <UserUploadForm categories={categories} initialTags={tags || []} isStandalone />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 sm:p-12 text-center shadow-sm">
            <div className="size-16 rounded-2xl bg-primary/10 text-primary grid place-items-center mb-4 border border-primary/20">
              <Upload className="size-8" />
            </div>
            <h2 className="text-xl font-bold tracking-tight mb-2">
              Sign In to Upload
            </h2>
            <p className="text-xs text-muted-foreground max-w-md mb-6 leading-relaxed">
              Create a free account or log in to upload photos, track your views and favorites, and manage your image portfolio.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-xs">
              <Link
                href="/login?redirectTo=/upload"
                className={buttonVariants({ variant: 'default', className: 'flex-1 h-10 rounded-xl font-semibold' })}
              >
                <LogIn className="size-4 mr-1.5" /> Log In
              </Link>
              <Link
                href="/register?redirectTo=/upload"
                className={buttonVariants({ variant: 'outline', className: 'flex-1 h-10 rounded-xl font-semibold' })}
              >
                <UserPlus className="size-4 mr-1.5" /> Register
              </Link>
            </div>

          </div>
        )}
      </div>
    </ExploreApp>
  )
}
