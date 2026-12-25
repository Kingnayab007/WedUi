import type { Metadata } from 'next';
import { getEffectivePhulkariData } from '@/lib/phulkari/store';
import '@/components/phulkari/phulkari.css';
import { PhulkariHeroNav } from '@/components/phulkari/PhulkariHeroNav';
import { FamiliesAndEnvelope } from '@/components/phulkari/FamiliesAndEnvelope';
import { FestivitiesAndWineBand } from '@/components/phulkari/FestivitiesAndWineBand';
import { StoryTrunkCityFaq } from '@/components/phulkari/StoryTrunkCityFaq';
import { ScrollProgressBar } from '@/components/templates/ScrollChoreography';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getEffectivePhulkariData();
  return {
    title: `${data.coupleDisplay} · ${data.weddingDateDisplay} · ${data.city}`,
    description: `An editorial Punjabi Sikh wedding invitation at ${data.venueFull} — featuring watercolor illustrations, interactive wax-seal envelope countdown, Phulkari threads & split-screen RSVP.`,
  };
}

export default async function PhulkariHaveliPage() {
  const { data } = await getEffectivePhulkariData();
  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-[#FBF2DF] text-[#3D1A1F]"
      style={{
        fontFamily: 'var(--font-jakarta), system-ui, sans-serif',
        ['--font-display' as string]: 'var(--font-cormorant), Georgia, serif',
      }}
    >
      <ScrollProgressBar color="#D98C21" />
      <PhulkariHeroNav data={data} />
      <main>
        <FamiliesAndEnvelope data={data} />
        <FestivitiesAndWineBand data={data} />
        <StoryTrunkCityFaq data={data} />
      </main>
    </div>
  );
}
