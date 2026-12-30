import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { DESIGNS_V2_SPECS, hydrateDesignV2 } from '@/lib/catalog/designs-v2';
import {
  REGION_LABELS,
  TRADITION_LABELS,
  TRADITIONS,
  normalizeTradition,
} from '@/lib/catalog/traditions';
import { TIER_FEATURES, TIERS, type Tier } from '@/lib/catalog/tiers';
import { SiteHeader } from '@/components/ui/SiteHeader';
import { ColorBlockedSection } from '@/components/atelier/AtelierVisuals';
import '@/components/atelier/atelier.css';

export const metadata = {
  title: 'New Heritage Designs — Phase 4 Collection',
  description:
    'Data-driven wedding designs: Kashi Ghat, Sarovar Dawn, Noor Mahal, Stained Glass, White Chapel, Chuppah Grove, Bodhi Courtyard, and Jain Toran.',
};

type Query = { religion?: string; tier?: string };

export default async function DesignsGalleryPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const q = await searchParams;
  const religion = normalizeTradition(q.religion);
  const tier = (TIERS as readonly string[]).includes(q.tier ?? '') ? (q.tier as Tier) : null;

  const shown = DESIGNS_V2_SPECS.filter((d) => {
    if (religion && d.tradition !== religion) return false;
    if (tier && d.tier !== tier) return false;
    return true;
  }).map(hydrateDesignV2);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#231815]">
      <SiteHeader />

      {/* Phase 3 Color-Blocked Maroon Header */}
      <ColorBlockedSection tone="maroon" className="at-cinematic-light py-14 sm:py-20">
        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DC9B]/45 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2DC9B]">
            <Sparkles className="h-3.5 w-3.5" />
            8 Data-Driven Designs • Color-Blocked &amp; 3D Suite
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Heritage Design Collection
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/90 sm:text-base">
            Every design is pure structured data — palette, fonts, motif, opening transition, and tier — rendered through one reusable 3D depth engine with WCAG-verified contrast and respectful non-deity Sikh &amp; Muslim iconography.
          </p>
        </div>
      </ColorBlockedSection>

      {/* Filter Bar (Religion + Tier) */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="space-y-3 rounded-2xl border border-[#DFD2BD] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A6518]">
              Tier
            </span>
            <Link
              href={{ query: { ...q, tier: undefined } }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                !tier ? 'bg-[#0E1E3A] text-[#F2DC9B]' : 'border border-[#DDD4C6] text-[#4D5C70] hover:bg-[#F4EFE7]'
              }`}
            >
              All Tiers
            </Link>
            {TIERS.map((t) => (
              <Link
                key={t}
                href={{ query: { ...q, tier: t } }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                  tier === t ? 'bg-[#0E1E3A] text-[#F2DC9B]' : 'border border-[#DDD4C6] text-[#4D5C70] hover:bg-[#F4EFE7]'
                }`}
              >
                {t}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A6518]">
              Religion
            </span>
            <Link
              href={{ query: { ...q, religion: undefined } }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                !religion ? 'bg-[#2A4365] text-[#FAF8F4]' : 'border border-[#DDD4C6] text-[#4D5C70] hover:bg-[#F4EFE7]'
              }`}
            >
              All Religions
            </Link>
            {TRADITIONS.filter((r) => r !== 'interfaith').map((r) => (
              <Link
                key={r}
                href={{ query: { ...q, religion: r } }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  religion === r ? 'bg-[#2A4365] text-[#FAF8F4]' : 'border border-[#DDD4C6] text-[#4D5C70] hover:bg-[#F4EFE7]'
                }`}
              >
                {TRADITION_LABELS[r]}
              </Link>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        {shown.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#D6CCBC] bg-white p-12 text-center text-sm text-[#4D5C70]">
            No designs match this filter. Try another religion or tier.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map(({ spec, themeAdapter }) => (
              <Link
                key={spec.slug}
                href={`/designs/${spec.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD2BD] bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className="at-card-light relative flex aspect-[16/10] flex-col items-center justify-center overflow-hidden p-5 text-center"
                  style={{
                    backgroundColor: themeAdapter.palette.bgPage,
                    color: themeAdapter.palette.textPrimary,
                  }}
                >
                  {spec.image && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={spec.image}
                        alt={`${spec.name} preview`}
                        loading="lazy"
                        className="at-img-transition absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/20"
                      />
                    </>
                  )}
                  <span
                    className="relative z-10 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-xs"
                    style={{
                      backgroundColor: themeAdapter.palette.accentPrimary,
                      color: themeAdapter.palette.textOnAccent,
                    }}
                  >
                    {TIER_FEATURES[spec.tier].label}
                  </span>
                  <h2
                    className={`relative z-10 mt-2.5 text-2xl font-semibold ${
                      spec.image ? 'text-[#FAF8F4] drop-shadow-md' : ''
                    }`}
                    style={{ fontFamily: themeAdapter.fontPairing.displayCss }}
                  >
                    {spec.name}
                  </h2>
                  <p
                    className={`relative z-10 mt-0.5 text-[11px] ${
                      spec.image ? 'text-[#F2DC9B]' : 'opacity-80'
                    }`}
                  >
                    {spec.openingLabel}
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <p className="text-xs leading-relaxed text-[#4D5C70]">{spec.subtitle}</p>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-semibold">
                    <span className="inline-flex items-center gap-1 text-[#2A4365]">
                      {spec.noDeityImagery && <ShieldCheck className="h-3.5 w-3.5" />}
                      {TRADITION_LABELS[spec.tradition]}
                      {spec.region ? ` · ${REGION_LABELS[spec.region]}` : ''}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#0E1E3A] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
