import { notFound } from 'next/navigation';
import { getEffectiveSignatureTheme } from '@/lib/signature-themes/store';
import { SignatureThemeEditor } from '@/components/signature/SignatureThemeEditor';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = await getEffectiveSignatureTheme(slug);
  if (!result) return { title: 'Theme Not Found' };
  return {
    title: `Edit ${result.theme.name} — Signature Theme Editor`,
  };
}

export default async function EditSignatureThemePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getEffectiveSignatureTheme(slug);
  if (!result) notFound();

  return (
    <SignatureThemeEditor
      initialTheme={result.theme}
      initiallyCustomized={result.isCustomized}
    />
  );
}
