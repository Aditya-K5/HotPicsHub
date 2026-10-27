import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { redirect } from 'next/navigation'
import { UserManagement } from '@/components/user-management'
import { getAdminUserAccounts } from '@/lib/actions/user-actions'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'User Accounts | HotPicsHub Admin',
  robots: { index: false, follow: false },
}

export default async function AdminUsersPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || !isUserAdmin(user)) {
    redirect('/')
  }

  const { users } = await getAdminUserAccounts()

  return <UserManagement initialUsers={users} currentAdminId={user.id} />
}
