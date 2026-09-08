import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { isUserAdmin } from '@/lib/auth-admin'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) {
    redirect('/')
  }
  return children
}
