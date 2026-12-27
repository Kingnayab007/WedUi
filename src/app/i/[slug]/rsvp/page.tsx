import { notFound } from 'next/navigation';
import { getClientSite } from '@/lib/clients/store';
import { PHULKARI_DATA } from '@/lib/phulkari/data';
import { mergePhulkariData, type PhulkariData } from '@/lib/phulkari/store';
import { PhulkariRsvpPage } from '@/components/phulkari/PhulkariRsvpPage';

export const dynamic = 'force-dynamic';

export default async function ClientRsvp({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const site = await getClientSite((await params).slug);
  if (site?.design !== 'phulkari') notFound();
  const data = mergePhulkariData(PHULKARI_DATA, site.data as Partial<PhulkariData>);
  return (
    <PhulkariRsvpPage
      data={data}
      homeHref={`/i/${site.slug}`}
      invitationSlug={site.slug}
    />
  );
}
