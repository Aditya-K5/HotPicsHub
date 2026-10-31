import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { isUserAdmin } from '@/lib/auth-admin'

export async function proxy(request: NextRequest) {
  const host = request.headers.get('host') || ''

  // 1. Permanent 301 redirect for old Vercel deployment domain or non-canonical Vercel domains
  // Transfer all crawl signals, canonical ranking, and link equity to the official domain.
  if (
    host.includes('gooner-hub.vercel.app') ||
    (host.endsWith('.vercel.app') && !host.includes('localhost'))
  ) {
    const targetUrl = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      'https://www.hotpicshub.online'
    )
    return NextResponse.redirect(targetUrl, { status: 301 })
  }

  // 2. Enforce canonical www domain for apex requests
  if (host === 'hotpicshub.online') {
    const targetUrl = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      'https://www.hotpicshub.online'
    )
    return NextResponse.redirect(targetUrl, { status: 301 })
  }

  let supabaseResponse = NextResponse.next({
    request,
  })

  // 3. Set global search engine image preview and snippet directives
  supabaseResponse.headers.set(
    'X-Robots-Tag',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  )

  const isAdminPageRoute = request.nextUrl.pathname.startsWith('/admin')
  const isAdminApiRoute = request.nextUrl.pathname.startsWith('/api/admin')
  const isAdminRoute = isAdminPageRoute || isAdminApiRoute
  const hasAuthCookies = request.cookies.getAll().some(
    (c) => c.name.startsWith('sb-') && c.name.includes('-auth-token')
  )

  let user = null

  // 4. Supabase Client for authentication & route protection (only when auth context is needed)
  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    (isAdminRoute || hasAuthCookies)
  ) {
    try {
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        {
          cookies: {
            getAll() {
              return request.cookies.getAll()
            },
            setAll(cookiesToSet) {
              cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
              supabaseResponse = NextResponse.next({
                request,
              })
              supabaseResponse.headers.set(
                'X-Robots-Tag',
                'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
              )
              cookiesToSet.forEach(({ name, value, options }) =>
                supabaseResponse.cookies.set(name, value, options)
              )
            },
          },
        }
      )

      const { data } = await supabase.auth.getUser()
      user = data?.user ?? null
    } catch (err) {
      console.warn('[proxy] auth.getUser failed gracefully:', err)
      user = null
    }
  }

  // Protect /api/admin endpoints with JSON 401 error
  if (isAdminApiRoute) {
    if (!user || !isUserAdmin(user)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  // Protect /admin UI pages with login redirects
  if (isAdminPageRoute) {
    if (!user) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('redirectTo', request.nextUrl.pathname + request.nextUrl.search)
      return NextResponse.redirect(url)
    }

    if (!isUserAdmin(user)) {
      const url = request.nextUrl.clone()
      url.pathname = '/'
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - static media files (svg, png, jpg, jpeg, gif, webp)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
