import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getInvitationBySlug } from '@/lib/data/repository';
import { resolveActiveLocale, resolveHeroContent } from '@/lib/i18n';
import { InvitationView } from '@/components/invitation/InvitationView';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string; preview?: string }>;
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { lang, preview } = await searchParams;
  const invitation = await getInvitationBySlug(slug, { previewToken: preview });

  if (!invitation) {
    return { title: 'Invitation Not Found' };
  }

  const activeLocale = resolveActiveLocale(
    lang,
    invitation.supported_locales,
    invitation.default_locale
  );
  const hero = resolveHeroContent(
    invitation.localized_content,
    activeLocale,
    invitation.default_locale
  );

  const description = [hero.subtitle, hero.date_summary].filter(Boolean).join(' • ');
  const versionStamp = encodeURIComponent(invitation.updated_at);
  const ogImageUrl = `/api/og/${slug}?v=${versionStamp}&lang=${activeLocale}`;

  return {
    title: hero.title,
    description: description || 'Open to view event schedule, venue directions & calendar links.',
    openGraph: {
      title: hero.title,
      description: description || 'Open to view event schedule, venue directions & calendar links.',
      type: 'website',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: hero.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: hero.title,
      description: description || 'Open to view event schedule, venue directions & calendar links.',
      images: [ogImageUrl],
    },
  };
}

export default async function PublicInvitationPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { lang, preview } = await searchParams;

  const invitation = await getInvitationBySlug(slug, { previewToken: preview });
  if (!invitation) {
    notFound();
  }

  const activeLocale = resolveActiveLocale(
    lang,
    invitation.supported_locales,
    invitation.default_locale
  );

  const isDraftPreview = invitation.status === 'draft';

  return (
    <InvitationView
      invitation={invitation}
      initialLocale={activeLocale}
      isDraftPreview={isDraftPreview}
    />
  );
}
