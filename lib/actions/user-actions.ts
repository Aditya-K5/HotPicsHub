'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/admin-guard'
import { isUserAdmin } from '@/lib/auth-admin'
import { revalidatePath } from 'next/cache'

export interface AdminUserAccount {
  id: string
  email: string
  name: string | null
  avatar_url: string | null
  bio: string | null
  role: 'admin' | 'user'
  created_at: string
  last_sign_in_at: string | null
  email_confirmed_at: string | null
  is_verified: boolean
  is_env_admin: boolean
  stats: {
    uploadsCount: number
    commentsCount: number
    favoritesCount: number
  }
}

/**
 * Fetches all registered user accounts with activity stats for the admin panel.
 */
export async function getAdminUserAccounts(): Promise<{
  users: AdminUserAccount[]
  total: number
  error?: string
}> {
  try {
    await requireAdmin()
    const supabaseAdmin = await createAdminClient()

    // 1. Fetch profiles
    const { data: profiles, error: profileErr } = await supabaseAdmin
      .from('profiles')
      .select('id, email, name, avatar_url, bio, role, created_at')
      .order('created_at', { ascending: false })

    if (profileErr) {
      console.error('[getAdminUserAccounts] Error fetching profiles:', profileErr)
    }

    // 2. Fetch auth.users via admin API to get last sign-in and confirmation metadata
    let authUsersMap = new Map<string, any>()
    try {
      const { data: authData, error: authErr } = await supabaseAdmin.auth.admin.listUsers({
        page: 1,
        perPage: 1000,
      })

      if (!authErr && authData?.users) {
        for (const u of authData.users) {
          authUsersMap.set(u.id, u)
        }
      }
    } catch (err) {
      console.warn('[getAdminUserAccounts] Could not list auth users:', err)
    }

    // 3. Fetch image uploads counts per creator
    const uploadsCountMap = new Map<string, number>()
    try {
      const { data: images } = await supabaseAdmin
        .from('images')
        .select('creator_id')

      if (images) {
        for (const img of images) {
          if (img.creator_id) {
            uploadsCountMap.set(img.creator_id, (uploadsCountMap.get(img.creator_id) || 0) + 1)
          }
        }
      }
    } catch (err) {
      console.warn('[getAdminUserAccounts] Could not fetch images count:', err)
    }

    // 4. Fetch comments counts per user
    const commentsCountMap = new Map<string, number>()
    try {
      const { data: comments } = await supabaseAdmin
        .from('comments')
        .select('user_id')

      if (comments) {
        for (const c of comments) {
          if (c.user_id) {
            commentsCountMap.set(c.user_id, (commentsCountMap.get(c.user_id) || 0) + 1)
          }
        }
      }
    } catch (err) {
      console.warn('[getAdminUserAccounts] Could not fetch comments count:', err)
    }

    // 5. Fetch favorites counts per user
    const favoritesCountMap = new Map<string, number>()
    try {
      const { data: favorites } = await supabaseAdmin
        .from('favorites')
        .select('user_id')

      if (favorites) {
        for (const f of favorites) {
          if (f.user_id) {
            favoritesCountMap.set(f.user_id, (favoritesCountMap.get(f.user_id) || 0) + 1)
          }
        }
      }
    } catch (err) {
      console.warn('[getAdminUserAccounts] Could not fetch favorites count:', err)
    }

    // 6. Merge profiles and auth users to ensure no registered account is missed
    const accountMap = new Map<string, AdminUserAccount>()

    // First process profiles
    for (const p of profiles || []) {
      const authUser = authUsersMap.get(p.id)
      const isEnvAdmin = isUserAdmin({ id: p.id })
      const effectiveRole: 'admin' | 'user' = isEnvAdmin || p.role === 'admin' ? 'admin' : 'user'

      const emailConfirmedAt = authUser?.email_confirmed_at || null
      const lastSignInAt = authUser?.last_sign_in_at || null
      const isVerified = Boolean(emailConfirmedAt || authUser?.user_metadata?.email_verified)

      // Fallback display name from metadata if profile name is unset
      const displayName =
        p.name ||
        authUser?.user_metadata?.display_name ||
        authUser?.user_metadata?.full_name ||
        null

      accountMap.set(p.id, {
        id: p.id,
        email: p.email || authUser?.email || '',
        name: displayName,
        avatar_url: p.avatar_url || authUser?.user_metadata?.avatar_url || null,
        bio: p.bio || null,
        role: effectiveRole,
        created_at: p.created_at || authUser?.created_at || new Date().toISOString(),
        last_sign_in_at: lastSignInAt,
        email_confirmed_at: emailConfirmedAt,
        is_verified: isVerified,
        is_env_admin: isEnvAdmin,
        stats: {
          uploadsCount: uploadsCountMap.get(p.id) || 0,
          commentsCount: commentsCountMap.get(p.id) || 0,
          favoritesCount: favoritesCountMap.get(p.id) || 0,
        },
      })
    }

    // Second: check if any auth.users were missing from the profiles table
    for (const [authId, authUser] of authUsersMap.entries()) {
      if (!accountMap.has(authId)) {
        const isEnvAdmin = isUserAdmin({ id: authId })
        const effectiveRole: 'admin' | 'user' = isEnvAdmin ? 'admin' : 'user'
        const emailConfirmedAt = authUser.email_confirmed_at || null
        const isVerified = Boolean(emailConfirmedAt || authUser.user_metadata?.email_verified)

        accountMap.set(authId, {
          id: authId,
          email: authUser.email || '',
          name: authUser.user_metadata?.display_name || authUser.user_metadata?.full_name || null,
          avatar_url: authUser.user_metadata?.avatar_url || null,
          bio: null,
          role: effectiveRole,
          created_at: authUser.created_at || new Date().toISOString(),
          last_sign_in_at: authUser.last_sign_in_at || null,
          email_confirmed_at: emailConfirmedAt,
          is_verified: isVerified,
          is_env_admin: isEnvAdmin,
          stats: {
            uploadsCount: uploadsCountMap.get(authId) || 0,
            commentsCount: commentsCountMap.get(authId) || 0,
            favoritesCount: favoritesCountMap.get(authId) || 0,
          },
        })
      }
    }

    // Convert map to array and sort by created_at descending (newest accounts first)
    const userList = Array.from(accountMap.values()).sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )

    return { users: userList, total: userList.length }
  } catch (err: any) {
    console.error('[getAdminUserAccounts] Error:', err)
    return { users: [], total: 0, error: err.message || 'Failed to load user accounts' }
  }
}

/**
 * Updates a user account's role (admin / user) from the admin panel.
 */
export async function updateUserRoleAction(
  targetUserId: string,
  newRole: 'admin' | 'user'
): Promise<{ success: boolean; error?: string }> {
  try {
    const caller = await requireAdmin()

    if (!targetUserId) {
      return { success: false, error: 'User ID is required' }
    }

    if (newRole !== 'admin' && newRole !== 'user') {
      return { success: false, error: 'Invalid role' }
    }

    // Guard: Prevent caller from demoting their own admin account
    if (caller.id === targetUserId && newRole !== 'admin') {
      return { success: false, error: 'You cannot remove your own admin status.' }
    }

    // Guard: Prevent demoting environment-locked admins
    if (isUserAdmin({ id: targetUserId }) && newRole !== 'admin') {
      return {
        success: false,
        error: 'This user is designated as an admin in server environment variables (ADMIN_USER_ID) and cannot be demoted.',
      }
    }

    const supabaseAdmin = await createAdminClient()

    const { error } = await supabaseAdmin
      .from('profiles')
      .update({ role: newRole })
      .eq('id', targetUserId)

    if (error) {
      return { success: false, error: error.message }
    }

    revalidatePath('/admin/users')
    revalidatePath('/admin')
    revalidatePath(`/user/${targetUserId}`)

    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to update role' }
  }
}

/**
 * Deletes a user account and their associated auth record.
 */
export async function deleteUserAccountAction(
  targetUserId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const caller = await requireAdmin()

    if (!targetUserId) {
      return { success: false, error: 'User ID is required' }
    }

    // Guard: Prevent deleting self
    if (caller.id === targetUserId) {
      return { success: false, error: 'You cannot delete your own account from the admin panel.' }
    }

    // Guard: Prevent deleting environment admin
    if (isUserAdmin({ id: targetUserId })) {
      return {
        success: false,
        error: 'Cannot delete an administrator specified in server environment variables.',
      }
    }

    const supabaseAdmin = await createAdminClient()

    // 1. Delete user from auth (cascades profiles in Postgres if foreign key configured with on delete cascade)
    const { error: authErr } = await supabaseAdmin.auth.admin.deleteUser(targetUserId)

    if (authErr) {
      console.warn('[deleteUserAccountAction] Auth delete error:', authErr)
    }

    // 2. Explicitly remove from profiles just in case
    await supabaseAdmin.from('profiles').delete().eq('id', targetUserId)

    revalidatePath('/admin/users')
    revalidatePath('/admin')

    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to delete user' }
  }
}
