'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { isUserAdmin } from '@/lib/auth-admin'

/**
 * Validates and sanitizes internal redirect URLs to prevent open redirect vulnerabilities.
 */
export async function sanitizeRedirect(url?: string | null): Promise<string> {
  if (!url) return '/'
  const trimmed = url.trim()
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) {
    return '/'
  }
  return trimmed
}

/**
 * Derives the canonical site origin for auth callbacks.
 */
async function getSiteOrigin(): Promise<string> {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  }
  try {
    const headerList = await headers()
    const host = headerList.get('host')
    const proto = headerList.get('x-forwarded-proto') || 'https'
    if (host) {
      return `${proto}://${host}`
    }
  } catch {}
  return 'http://localhost:3000'
}

export type AuthActionResult = {
  success?: boolean
  error?: string
  code?: string
  email?: string
  needsEmailConfirmation?: boolean
  autoSignedIn?: boolean
  redirectTo?: string
}

export async function login(
  formDataOrObj: FormData | { email: string; password: string; redirectTo?: string }
): Promise<AuthActionResult> {
  let email = ''
  let password = ''
  let rawRedirect: string | undefined

  if (formDataOrObj instanceof FormData) {
    email = (formDataOrObj.get('email') as string) || ''
    password = (formDataOrObj.get('password') as string) || ''
    rawRedirect = (formDataOrObj.get('redirectTo') as string) || undefined
  } else {
    email = formDataOrObj.email || ''
    password = formDataOrObj.password || ''
    rawRedirect = formDataOrObj.redirectTo
  }

  email = email.trim().toLowerCase()

  if (!email || !password) {
    return { error: 'Please enter both email and password.' }
  }

  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    const msg = error.message.toLowerCase()
    if (msg.includes('invalid login credentials')) {
      return {
        error: 'Incorrect email or password. Please verify your details or reset your password.',
        code: 'invalid_credentials',
      }
    }
    if (msg.includes('email not confirmed')) {
      return {
        error: 'Your email address has not been confirmed yet.',
        code: 'email_not_confirmed',
        email,
      }
    }
    return { error: error.message }
  }

  revalidatePath('/', 'layout')

  const targetPath = await sanitizeRedirect(rawRedirect)

  if (isUserAdmin(data?.user) && targetPath === '/') {
    return { success: true, redirectTo: '/admin' }
  }

  return { success: true, redirectTo: targetPath }
}

export async function signup(
  formDataOrObj: FormData | {
    email: string
    password: string
    displayName?: string
    redirectTo?: string
  }
): Promise<AuthActionResult> {
  let email = ''
  let password = ''
  let displayName = ''
  let rawRedirect: string | undefined

  if (formDataOrObj instanceof FormData) {
    email = (formDataOrObj.get('email') as string) || ''
    password = (formDataOrObj.get('password') as string) || ''
    displayName = (formDataOrObj.get('display_name') as string) || ''
    rawRedirect = (formDataOrObj.get('redirectTo') as string) || undefined
  } else {
    email = formDataOrObj.email || ''
    password = formDataOrObj.password || ''
    displayName = formDataOrObj.displayName || ''
    rawRedirect = formDataOrObj.redirectTo
  }

  email = email.trim().toLowerCase()
  displayName = displayName.trim()

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  if (password.length < 6) {
    return {
      error: 'Password must be at least 6 characters long.',
      code: 'weak_password',
    }
  }

  const origin = await getSiteOrigin()
  const safeRedirect = await sanitizeRedirect(rawRedirect)
  const callbackUrl = `${origin}/auth/callback?next=${encodeURIComponent(safeRedirect)}`

  const supabase = await createClient()

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: displayName || undefined,
      },
      emailRedirectTo: callbackUrl,
    },
  })

  if (error) {
    const msg = error.message.toLowerCase()
    if (msg.includes('user already registered') || msg.includes('already exists')) {
      return {
        error: 'An account with this email already exists.',
        code: 'user_already_exists',
        email,
      }
    }
    if (msg.includes('password should be at least')) {
      return {
        error: 'Password must be at least 6 characters long.',
        code: 'weak_password',
      }
    }
    return { error: error.message }
  }

  // Supabase email enumeration protection:
  // If user already exists, Supabase returns a user with empty identities array without throwing an error.
  if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return {
      error: 'An account with this email already exists.',
      code: 'user_already_exists',
      email,
    }
  }

  revalidatePath('/', 'layout')

  // Case A: User has an active session immediately (auto-confirm is enabled)
  if (data?.session) {
    return {
      success: true,
      autoSignedIn: true,
      redirectTo: safeRedirect,
    }
  }

  // Case B: Supabase requires email confirmation before logging in
  return {
    success: true,
    needsEmailConfirmation: true,
    email,
    redirectTo: safeRedirect,
  }
}

export async function resendConfirmationEmail(
  email: string,
  redirectTo?: string
): Promise<AuthActionResult> {
  const cleanEmail = email.trim().toLowerCase()
  if (!cleanEmail) {
    return { error: 'Email address is required.' }
  }

  const origin = await getSiteOrigin()
  const safeRedirect = await sanitizeRedirect(redirectTo)
  const callbackUrl = `${origin}/auth/callback?next=${encodeURIComponent(safeRedirect)}`

  const supabase = await createClient()

  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: cleanEmail,
    options: {
      emailRedirectTo: callbackUrl,
    },
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true, email: cleanEmail }
}

export async function sendMagicLink(
  formDataOrObj: FormData | { email: string; redirectTo?: string }
): Promise<AuthActionResult> {
  let email = ''
  let rawRedirect: string | undefined

  if (formDataOrObj instanceof FormData) {
    email = (formDataOrObj.get('email') as string) || ''
    rawRedirect = (formDataOrObj.get('redirectTo') as string) || undefined
  } else {
    email = formDataOrObj.email || ''
    rawRedirect = formDataOrObj.redirectTo
  }

  email = email.trim().toLowerCase()
  if (!email) {
    return { error: 'Please enter your email address.' }
  }

  const origin = await getSiteOrigin()
  const safeRedirect = await sanitizeRedirect(rawRedirect)
  const callbackUrl = `${origin}/auth/callback?next=${encodeURIComponent(safeRedirect)}`

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: callbackUrl,
      shouldCreateUser: true,
    },
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true, email }
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/')
}

export async function resetPassword(
  formDataOrObj: FormData | { email: string; redirectTo?: string }
): Promise<AuthActionResult> {
  let email = ''
  let rawRedirect: string | undefined

  if (formDataOrObj instanceof FormData) {
    email = (formDataOrObj.get('email') as string) || ''
    rawRedirect = (formDataOrObj.get('redirectTo') as string) || undefined
  } else {
    email = formDataOrObj.email || ''
    rawRedirect = formDataOrObj.redirectTo
  }

  email = email.trim().toLowerCase()
  if (!email) {
    return { error: 'Email is required.' }
  }

  const origin = await getSiteOrigin()
  const safeRedirect = await sanitizeRedirect(rawRedirect || '/')
  const callbackUrl = `${origin}/auth/callback?next=${encodeURIComponent(safeRedirect)}`

  const supabase = await createClient()

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: callbackUrl,
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true, email }
}

export async function updateDisplayName(formData: FormData): Promise<AuthActionResult> {
  const displayName = (formData.get('display_name') as string)?.trim()

  if (!displayName) {
    return { error: 'Display name is required.' }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Not authenticated.' }
  }

  const { error } = await supabase.auth.updateUser({
    data: {
      display_name: displayName,
    },
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true }
}
