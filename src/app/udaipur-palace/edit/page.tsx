import { getEffectiveUdaipurData } from '@/lib/udaipur/store';
import { UdaipurEditor } from '@/components/udaipur/UdaipurEditor';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Udaipur Palace Template',
};

export default async function EditUdaipurPalacePage() {
  const { data, isCustomized } = await getEffectiveUdaipurData();
  return <UdaipurEditor initialData={data} initiallyCustomized={isCustomized} />;
}
