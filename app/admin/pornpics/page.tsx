import { createAdminClient } from '@/lib/supabase/server';
import { AdminPornpicsImportPage } from '@/components/admin-pornpics-import-page';

export const dynamic = 'force-dynamic';

export default async function PornpicsSubAdminPage() {
  try {
    const supabase = await createAdminClient();
    const { data: categories } = await supabase
      .from('categories')
      .select('id, name, slug')
      .order('name');

    const { data: models } = await supabase
      .from('models')
      .select('id, name, slug')
      .order('name')
      .limit(100);

    return (
      <AdminPornpicsImportPage
        categories={categories || []}
        models={models || []}
      />
    );
  } catch (err) {
    console.error('[PornpicsSubAdminPage] Failed to fetch initial data:', err);
    return <AdminPornpicsImportPage categories={[]} models={[]} />;
  }
}

