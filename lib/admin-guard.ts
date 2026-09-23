import 'server-only'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import type { User } from '@supabase/supabase-js'

/**
 * Validates admin status in server actions. Throws Error('Unauthorized') if not admin.
 * Returns the admin User.
 */
export async function requireAdmin(): Promise<User> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || !isUserAdmin(user)) {
    throw new Error('Unauthorized')
  }
  return user
}

/**
 * Validates admin status in API routes. Returns null if not admin.
 */
export async function getAdminUser(): Promise<User | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || !isUserAdmin(user)) {
    return null
  }
  return user
}

/**
 * Validates admin status and returns the user ID string. Throws Error('Unauthorized') if not admin.
 * Compatible with server action checkAdmin callers.
 */
export async function checkAdmin(): Promise<string> {
  const user = await requireAdmin()
  return user.id
}
