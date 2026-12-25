import Link from 'next/link';
import { ArrowLeft, LayoutDashboard, Sparkles } from 'lucide-react';
import { TEMPLATE_COUNT, TEMPLATE_COLLECTIONS } from '@/lib/templates/catalog';
import { FONT_PAIRINGS } from '@/lib/templates/fonts';
import { TemplatesGalleryClient } from '@/components/templates/TemplatesGalleryClient';

export const metadata = {
  title: `${TEMPLATE_COUNT}+ Invitation Templates Gallery`,
  description:
    'Browse 108 WCAG-verified digital invitation templates across 9 design collections, 28 Google Font pairings, and 12 unique layout styles.',
};

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1A17]">
      <header className="sticky top-0 z-40 border-b border-[#E5DED2] bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C534A] hover:text-[#1F1A17]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back Home</span>
          </Link>

          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#8C6828]" />
            <span className="font-display text-lg font-bold tracking-tight">
              Template Gallery
            </span>
          </div>

          <Link
            href="/admin"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1F1A17] px-4 text-xs font-semibold text-white hover:bg-[#3A312B]"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Admin Studio</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-8 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DED2] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C6828]">
            {TEMPLATE_COUNT} Designs • {FONT_PAIRINGS.length} Font Pairings • {TEMPLATE_COLLECTIONS.length} Collections
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Curated Invitation Templates
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C534A] sm:text-base">
            Every template pairs authentic serif, calligraphy script, royal heritage, editorial, or modern sans fonts with one of 12 architectural layouts and mathematically verified WCAG contrast ratios. Click any design to preview it live or launch it in the Admin Builder.
          </p>
        </div>

        <TemplatesGalleryClient />
      </main>
    </div>
  );
}
