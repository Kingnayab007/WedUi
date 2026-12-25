import type { Metadata } from 'next';
import { getEffectiveUdaipurData } from '@/lib/udaipur/store';
import { UdaipurExperience } from '@/components/udaipur/UdaipurExperience';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getEffectiveUdaipurData();
  return {
    title: `${data.coupleDisplay} · ${data.dateDisplay} · ${data.city}`,
    description:
      'A theatrical parchment & marble palace wedding experience featuring a wax-seal envelope gate, fanned bi-fold celebration modals, blooming lotus countdown & expanding RSVP reply card.',
  };
}

export default async function UdaipurPalacePage() {
  const { data } = await getEffectiveUdaipurData();
  return <UdaipurExperience data={data} />;
}
