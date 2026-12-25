import type { Metadata } from 'next';
import { getEffectivePhulkariData } from '@/lib/phulkari/store';
import { PhulkariRsvpPage } from '@/components/phulkari/PhulkariRsvpPage';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getEffectivePhulkariData();
  return {
    title: `RSVP · ${data.coupleDisplay}`,
    description: `Confirm your attendance for ${data.coupleDisplay} at ${data.venueFull}.`,
  };
}

export default async function PhulkariRsvpRoute() {
  const { data } = await getEffectivePhulkariData();
  return <PhulkariRsvpPage data={data} />;
}
