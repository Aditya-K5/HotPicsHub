import path from 'node:path'
import { getAdminUser } from '@/lib/admin-guard'
import { getInstagramBootstrapData } from '@/lib/services/instagram-sync'
import { AdminInstagramSyncPage } from '@/components/admin-instagram-sync-page'

export const dynamic = 'force-dynamic'

export default async function AdminInstagramPage() {
  const extensionPath = path.join(process.cwd(), 'extensions', 'instagram-importer')

  try {
    const user = await getAdminUser()
    const initialData = user
      ? await getInstagramBootstrapData({ id: user.id, email: user.email ?? null })
      : null

    return <AdminInstagramSyncPage initialData={initialData} extensionPath={extensionPath} />
  } catch (err) {
    console.error('[AdminInstagramPage] Failed to load bootstrap data:', err)
    return <AdminInstagramSyncPage initialData={null} extensionPath={extensionPath} />
  }
}
