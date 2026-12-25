import Link from 'next/link';
import { ClipboardList, Crown } from 'lucide-react';
import { SiteHeader } from '@/components/ui/SiteHeader';
import { listEffectiveSignatureThemes } from '@/lib/signature-themes/store';
import { SignatureCatalogClient } from '@/components/signature/SignatureCatalogClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Signature Cultural Wedding Experiences',
  description:
    'Interactive cultural wedding websites with carved temple doors, velvet curtains, wax-sealed envelopes, fireworks scratch reveals, and ritual guides.',
};

export default async function SignatureThemesPage() {
  const themes = await listEffectiveSignatureThemes();
  return (
    <div className="aura-atelier-bg min-h-screen text-[#1F1A17]">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC07A] bg-[#FBF2DC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5C111E] shadow-xs">
              <Crown className="h-3.5 w-3.5 text-[#8C6828]" />
              3 Opening Rituals • Ritual Guides • Fireworks &amp; Pearl Reveals
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Signature Cultural Experiences
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
              Choose from <strong>Carved Temple Doors</strong>,{' '}
              <strong>Velvet Theatre Curtains</strong>, or{' '}
              <strong>3D Wax-Sealed Envelopes</strong> — each paired with authentic blessings, interactive ritual explainers (Four Laavan, Sapta Padi, Nikah, Subho Drishti, Mangalashtak), guest etiquette, dual-family credits, scratch-to-reveal dates, and live RSVP tracking.
            </p>
          </div>

          <Link
            href="/admin/rsvps"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#CFC4B2] bg-white px-5 text-xs font-semibold text-[#1F1A17] shadow-xs hover:bg-[#F4EFE7]"
          >
            <ClipboardList className="h-4 w-4 text-[#8C6828]" />
            <span>View RSVP Dashboard</span>
          </Link>
        </div>

        <SignatureCatalogClient themes={themes} />
      </main>
    </div>
  );
}
