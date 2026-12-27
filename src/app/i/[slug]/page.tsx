import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getClientSite } from '@/lib/clients/store';
import { defaultData } from '@/lib/clients/defaults';
import { mergeUdaipurData, type UdaipurData } from '@/lib/udaipur/store';
import { mergePhulkariData, type PhulkariData } from '@/lib/phulkari/store';
import {
  mergeSignatureTheme,
  type SignatureThemeOverride,
} from '@/lib/signature-themes/store';
import type { SignatureTheme } from '@/lib/signature-themes/registry';
import { UdaipurExperience } from '@/components/udaipur/UdaipurExperience';
import { PhulkariHeroNav } from '@/components/phulkari/PhulkariHeroNav';
import { FamiliesAndEnvelope } from '@/components/phulkari/FamiliesAndEnvelope';
import { FestivitiesAndWineBand } from '@/components/phulkari/FestivitiesAndWineBand';
import { StoryTrunkCityFaq } from '@/components/phulkari/StoryTrunkCityFaq';
import { SignatureExperience } from '@/components/signature/SignatureExperience';
import { ScrollProgressBar } from '@/components/templates/ScrollChoreography';
import '@/components/udaipur/udaipur.css';
import '@/components/phulkari/phulkari.css';
import '@/components/signature/signature.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const site = await getClientSite((await params).slug);
  const base = site && defaultData(site.design);
  if (!site || !base) return { title: 'Invitation Not Found' };

  if (site.design === 'udaipur') {
    const data = mergeUdaipurData(base as UdaipurData, site.data as Partial<UdaipurData>);
    return { title: `${data.coupleDisplay} · ${data.dateDisplay}` };
  }
  if (site.design === 'phulkari') {
    const data = mergePhulkariData(base as PhulkariData, site.data as Partial<PhulkariData>);
    return { title: `${data.coupleDisplay} · ${data.weddingDateDisplay}` };
  }
  const theme = mergeSignatureTheme(
    base as SignatureTheme,
    site.data as SignatureThemeOverride
  );
  return { title: `${theme.couple.display} · ${theme.name}` };
}

export default async function ClientInvitation({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const site = await getClientSite((await params).slug);
  const base = site && defaultData(site.design);
  if (!site || !base) notFound();

  if (site.design === 'udaipur') {
    const data = mergeUdaipurData(base as UdaipurData, site.data as Partial<UdaipurData>);
    return <UdaipurExperience data={data} showEdit={false} invitationSlug={site.slug} />;
  }

  if (site.design === 'phulkari') {
    const data = mergePhulkariData(base as PhulkariData, site.data as Partial<PhulkariData>);
    const rsvpHref = `/i/${site.slug}/rsvp`;
    return (
      <div
        className="min-h-screen w-full overflow-x-clip bg-[#FBF2DF] text-[#3D1A1F]"
        style={{
          fontFamily: 'var(--font-jakarta), system-ui, sans-serif',
          ['--font-display' as string]: 'var(--font-cormorant), Georgia, serif',
        }}
      >
        <ScrollProgressBar color="#D98C21" />
        <PhulkariHeroNav data={data} rsvpHref={rsvpHref} showEdit={false} />
        <main>
          <FamiliesAndEnvelope data={data} />
          <FestivitiesAndWineBand data={data} />
          <StoryTrunkCityFaq data={data} rsvpHref={rsvpHref} />
        </main>
      </div>
    );
  }

  const theme = mergeSignatureTheme(
    base as SignatureTheme,
    site.data as SignatureThemeOverride
  );
  return <SignatureExperience theme={theme} invitationSlug={site.slug} />;
}
