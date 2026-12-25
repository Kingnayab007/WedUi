import Link from 'next/link';
import { Eye, Pencil, Sparkles } from 'lucide-react';
import { TEMPLATE_COUNT, TEMPLATE_COLLECTIONS } from '@/lib/templates/catalog';
import { FONT_PAIRINGS } from '@/lib/templates/fonts';
import { SiteHeader } from '@/components/ui/SiteHeader';
import { TemplatesGalleryClient } from '@/components/templates/TemplatesGalleryClient';

export const metadata = {
  title: `${TEMPLATE_COUNT}+ Invitation Templates Gallery`,
  description:
    'Browse 108 WCAG-verified digital invitation templates plus flagship watercolor animated templates (Udaipur Palace & Phulkari Haveli).',
};

const FLAGSHIP_TEMPLATES = [
  {
    id: 'udaipur-palace',
    title: 'Udaipur Palace — Watercolor & Wax Seal',
    subtitle:
      'Wax-seal silk-ribbon envelope gate (with Skip), multi-plane floral arch hero, ambient petals, fanned bi-fold celebration modals, dual-ring blooming lotus countdown, underline expanding RSVP & twilight bookend footer.',
    image: '/images/udaipur/hero-palace-arch.jpg',
    liveHref: '/udaipur-palace',
    editHref: '/udaipur-palace/edit',
    useTemplateHref: '/admin/invitations/new?template=udaipur-palace',
    accent: '#6B4E4E',
    badge: 'Pinyon Script • Cormorant • Manrope',
  },
  {
    id: 'phulkari-haveli',
    title: 'Phulkari Haveli — Punjabi Sikh Heirloom',
    subtitle:
      'Full-bleed watercolor haveli hero, floating pill nav, double-arch family cards, interactive phulkari wax-seal countdown envelope, deep-wine swatch & ritual arches, Polaroid story scrapbook, City Guide & split-screen RSVP.',
    image: '/images/phulkari/hero-haveli.jpg',
    liveHref: '/phulkari-haveli',
    editHref: '/phulkari-haveli/edit',
    useTemplateHref: '/admin/invitations/new?template=phulkari-haveli',
    accent: '#7B112D',
    badge: 'Cormorant Garamond • Phulkari Pattern',
  },
];

export default function TemplatesPage() {
  return (
    <div className="aura-atelier-bg min-h-screen text-[#1F1A17]">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC68A] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5C111E] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#8C6828]" />
              2 Flagship Watercolor • {TEMPLATE_COUNT} Designs • {FONT_PAIRINGS.length} Font Pairings
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Curated Invitation Atelier
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
              Start with one of our two flagship animated watercolor websites — or browse {TEMPLATE_COUNT} WCAG-verified templates across {TEMPLATE_COLLECTIONS.length} collections and 12 layouts.
            </p>
          </div>
        </div>

        {/* Flagship Animated Watercolor Experiences */}
        <section className="mb-12 grid gap-6 md:grid-cols-2">
          {FLAGSHIP_TEMPLATES.map((tpl) => (
            <article
              key={tpl.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#DFC68A] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Link href={tpl.liveHref} className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={tpl.image}
                  alt={tpl.title}
                  className="h-full w-full scale-[1.04] object-cover transition duration-500 group-hover:scale-[1.08]"
                />
                <span
                  className="absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-sm"
                  style={{ backgroundColor: tpl.accent }}
                >
                  Flagship Experience
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6828]">
                    {tpl.badge}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[#1F1A17] sm:text-3xl">
                    {tpl.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C534A] sm:text-sm">
                    {tpl.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href={tpl.liveHref}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold uppercase tracking-[0.14em] text-white"
                    style={{ backgroundColor: tpl.accent }}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </Link>
                  <Link
                    href={tpl.editHref}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C69436] bg-[#FFFDF8] px-4 text-xs font-bold text-[#5C111E] hover:bg-[#FBF2DC]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Template
                  </Link>
                  <Link
                    href={tpl.useTemplateHref}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#1F1A17] px-4 text-xs font-semibold text-white hover:bg-[#3A312B]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#E5C158]" />
                    Use in Studio
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        <TemplatesGalleryClient />
      </main>
    </div>
  );
}
