/**
 * Server-side admin authorization.
 *
 * Only trusts environment configuration — never hardcode user IDs or
 * emails in source. ADMIN_USER_ID may hold a single ID or a
 * comma-separated list of IDs. To grant admin access to a user, either:
 *   1. add their auth user ID to ADMIN_USER_ID in .env.local, or
 *   2. set their profiles.role to 'admin' in the database (and check
 *      that role in the calling context if needed).
 */
export function isUserAdmin(user?: { id?: string } | null): boolean {
  const userId = user?.id
  if (!userId) return false

  const adminIds = (process.env.ADMIN_USER_ID || '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)

  return adminIds.includes(userId)
}
