import { notFound } from 'next/navigation';
import { getTemplateById } from '@/lib/templates/catalog';
import { TemplateFullPreview } from '@/components/templates/TemplateFullPreview';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const template = getTemplateById(id);
  if (!template) return { title: 'Template Not Found' };
  return {
    title: `${template.name} — Template Preview`,
    description: `${template.tagline} • ${template.fontPairing.label}`,
  };
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const template = getTemplateById(id);
  if (!template) notFound();
  return <TemplateFullPreview template={template} />;
}
