import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { isUserAdmin } from '@/lib/auth-admin'
import { OfflineProvider } from '@/components/providers/offline-provider'
import { OfflineBanner } from '@/components/offline-banner'
import { OfflineSyncIndicator } from '@/components/offline-sync-indicator'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) {
    redirect('/')
  }

  return (
    <OfflineProvider>
      <OfflineBanner />
      {children}
      <OfflineSyncIndicator />
    </OfflineProvider>
  )
}
