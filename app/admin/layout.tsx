import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const designatedId = process.env.ADMIN_USER_ID
  if (!user || !designatedId || user.id !== designatedId) {
    redirect('/')
  }
  return children
}
