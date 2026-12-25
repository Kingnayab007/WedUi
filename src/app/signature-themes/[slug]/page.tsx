import { notFound } from 'next/navigation';
import { getEffectiveSignatureTheme } from '@/lib/signature-themes/store';
import { SignatureExperience } from '@/components/signature/SignatureExperience';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = await getEffectiveSignatureTheme(slug);
  if (!result) return { title: 'Theme Not Found' };
  return {
    title: `${result.theme.name} — ${result.theme.traditionLabel} Wedding Invitation`,
    description: result.theme.subtitle,
  };
}

export default async function SignatureThemeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getEffectiveSignatureTheme(slug);
  if (!result) notFound();
  return <SignatureExperience theme={result.theme} />;
}
