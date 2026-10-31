'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { isUserAdmin } from '@/lib/auth-admin'
import { sanitizeRedirectUrl } from '@/lib/auth-redirect'
import { checkRateLimit } from '@/lib/cache'
import { getClientIp, getTrustedSiteOrigin } from '@/lib/auth-security'

/**
 * Validates and sanitizes internal redirect URLs to prevent open redirect vulnerabilities.
 */
export async function sanitizeRedirect(url?: string | null): Promise<string> {
  return sanitizeRedirectUrl(url)
}

/**
 * Derives the canonical site origin for auth callbacks with Host Header validation.
 */
async function getSiteOrigin(): Promise<string> {
  const headerList = await headers().catch(() => null)
  return getTrustedSiteOrigin(headerList)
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
  const headerList = await headers().catch(() => null)
  const clientIp = headerList ? getClientIp(headerList) : 'unknown'

  // Rate limit by IP (10 requests per minute)
  const ipCheck = await checkRateLimit(`auth:login:ip:${clientIp}`, {
    limit: 10,
    windowSeconds: 60,
  })
  if (!ipCheck.success) {
    return {
      error: 'Too many login attempts. Please wait a minute before trying again.',
      code: 'rate_limited',
    }
  }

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

  // Rate limit by targeted email account (10 attempts per minute to prevent distributed brute force)
  const accountCheck = await checkRateLimit(`auth:login:acc:${email}`, {
    limit: 10,
    windowSeconds: 60,
  })
  if (!accountCheck.success) {
    return {
      error: 'Too many attempts for this account. Please wait a minute or reset your password.',
      code: 'rate_limited',
    }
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
  const headerList = await headers().catch(() => null)
  const clientIp = headerList ? getClientIp(headerList) : 'unknown'

  // Rate limit registrations by IP (5 attempts per minute)
  const ipCheck = await checkRateLimit(`auth:signup:ip:${clientIp}`, {
    limit: 5,
    windowSeconds: 60,
  })
  if (!ipCheck.success) {
    return {
      error: 'Too many registration attempts. Please wait a minute before trying again.',
      code: 'rate_limited',
    }
  }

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

  if (password.length < 8) {
    return {
      error: 'Password must be at least 8 characters long.',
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
        error: 'Password must be at least 8 characters long.',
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
  const headerList = await headers().catch(() => null)
  const clientIp = headerList ? getClientIp(headerList) : 'unknown'
  const cleanEmail = email.trim().toLowerCase()

  if (!cleanEmail) {
    return { error: 'Email address is required.' }
  }

  // Rate limit resend attempts (5 per 5 minutes by IP, 3 per 5 minutes by email)
  const ipCheck = await checkRateLimit(`auth:resend:ip:${clientIp}`, {
    limit: 5,
    windowSeconds: 300,
  })
  const emailCheck = await checkRateLimit(`auth:resend:email:${cleanEmail}`, {
    limit: 3,
    windowSeconds: 300,
  })

  if (!ipCheck.success || !emailCheck.success) {
    return {
      error: 'Too many verification email requests. Please check your inbox or wait a few minutes.',
      code: 'rate_limited',
    }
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
  const headerList = await headers().catch(() => null)
  const clientIp = headerList ? getClientIp(headerList) : 'unknown'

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

  // Rate limit magic link requests (5 per 5 minutes by IP, 3 per 5 minutes by email)
  const ipCheck = await checkRateLimit(`auth:magic:ip:${clientIp}`, {
    limit: 5,
    windowSeconds: 300,
  })
  const emailCheck = await checkRateLimit(`auth:magic:email:${email}`, {
    limit: 3,
    windowSeconds: 300,
  })

  if (!ipCheck.success || !emailCheck.success) {
    return {
      error: 'Too many magic link requests. Please wait a few minutes before trying again.',
      code: 'rate_limited',
    }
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
  const headerList = await headers().catch(() => null)
  const clientIp = headerList ? getClientIp(headerList) : 'unknown'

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

  // Rate limit password resets (5 per 5 minutes by IP, 3 per 5 minutes by email)
  const ipCheck = await checkRateLimit(`auth:reset:ip:${clientIp}`, {
    limit: 5,
    windowSeconds: 300,
  })
  const emailCheck = await checkRateLimit(`auth:reset:email:${email}`, {
    limit: 3,
    windowSeconds: 300,
  })

  if (!ipCheck.success || !emailCheck.success) {
    return {
      error: 'Too many password reset requests. Please wait a few minutes before trying again.',
      code: 'rate_limited',
    }
  }

  const origin = await getSiteOrigin()
  // Explicitly direct recovery links to the password update flow
  const recoveryNext = rawRedirect ? await sanitizeRedirect(rawRedirect) : '/login?mode=update_password'
  const callbackUrl = `${origin}/auth/callback?next=${encodeURIComponent(recoveryNext)}`

  const supabase = await createClient()

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: callbackUrl,
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true, email }
}

/**
 * Updates user password during an authenticated recovery session or from profile settings.
 */
export async function updatePassword(
  formDataOrObj: FormData | { password: string }
): Promise<AuthActionResult> {
  let password = ''
  if (formDataOrObj instanceof FormData) {
    password = (formDataOrObj.get('password') as string) || ''
  } else {
    password = formDataOrObj.password || ''
  }

  if (!password || password.length < 8) {
    return {
      error: 'Password must be at least 8 characters long.',
      code: 'weak_password',
    }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return {
      error: 'Your password reset session has expired or is invalid. Please request a new reset link.',
      code: 'session_expired',
    }
  }

  const { error } = await supabase.auth.updateUser({ password })
  if (error) {
    return { error: error.message }
  }

  revalidatePath('/', 'layout')
  return { success: true, redirectTo: '/' }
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
