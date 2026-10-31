import { createClient } from '@/lib/supabase/server'
import { NextResponse, type NextRequest } from 'next/server'
import { sanitizeRedirectUrl } from '@/lib/auth-redirect'

/**
 * Supabase Auth Callback Route
 *
 * Exchanges the auth code from email confirmation links, magic links,
 * and password reset emails for a valid session and cookies.
 */
export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const rawNext = requestUrl.searchParams.get('next') ?? '/'

  // Prevent open redirect vulnerabilities: next must be a validated relative path
  const next = sanitizeRedirectUrl(rawNext)

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      // Successfully authenticated — redirect to the intended destination
      const destination = new URL(next, requestUrl.origin)
      destination.searchParams.set('verified', 'true')
      return NextResponse.redirect(destination)
    }
  }

  // If code exchange failed or the code has expired/been used already
  const loginUrl = new URL('/login', requestUrl.origin)
  loginUrl.searchParams.set(
    'error',
    'The confirmation link was invalid or has expired. Please sign in or request a new link.'
  )
  return NextResponse.redirect(loginUrl)
}
