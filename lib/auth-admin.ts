export function isUserAdmin(user?: { id?: string; email?: string } | null): boolean {
  if (!user) return false
  const adminId = process.env.ADMIN_USER_ID
  return Boolean(
    (adminId && user.id === adminId) ||
    user.id === 'c5c76a1f-9fe7-4a03-a8c2-a850c4522454' ||
    (user.email && user.email.toLowerCase() === 'aditya007.g1@gmail.com')
  )
}
