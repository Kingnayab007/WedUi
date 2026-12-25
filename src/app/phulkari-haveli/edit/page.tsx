import { getEffectivePhulkariData } from '@/lib/phulkari/store';
import { PhulkariEditor } from '@/components/phulkari/PhulkariEditor';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Phulkari Haveli Template',
};

export default async function EditPhulkariHaveliPage() {
  const { data, isCustomized } = await getEffectivePhulkariData();
  return <PhulkariEditor initialData={data} initiallyCustomized={isCustomized} />;
}
