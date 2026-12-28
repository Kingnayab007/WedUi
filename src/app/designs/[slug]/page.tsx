import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DESIGNS_V2_SPECS, getDesignV2BySlug } from '@/lib/catalog/designs-v2';
import { DesignExperience } from '@/components/atelier/DesignExperience';

export function generateStaticParams() {
  return DESIGNS_V2_SPECS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const design = getDesignV2BySlug(slug);
  if (!design) return { title: 'Design Not Found' };
  return {
    title: `${design.spec.name} — ${design.spec.couple.display}`,
    description: design.spec.subtitle,
  };
}

export default async function DesignPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const design = getDesignV2BySlug(slug);
  if (!design) notFound();
  return <DesignExperience spec={design.spec} theme={design.themeAdapter} />;
}
