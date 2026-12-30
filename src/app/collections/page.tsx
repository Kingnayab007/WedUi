import Link from 'next/link';
import {
  ArrowUpRight,
  CalendarHeart,
  Check,
  Compass,
  MessageSquareHeart,
  Music2,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  COMMUNITIES,
  DESIGNS,
  TIER_LIST,
  TIERS,
  type Design,
} from '@/lib/catalog/tiers';
import { REGION_LABELS, normalizeTradition } from '@/lib/catalog/traditions';
import {
  FEATURE_LABELS,
  featuresForDesign,
} from '@/lib/catalog/shop';
import { getEffectiveListings } from '@/lib/catalog/pricing-store';
import { SIGNATURE_THEMES } from '@/lib/signature-themes/registry';
import { DESIGNS_V2_SPECS, hydrateDesignV2 } from '@/lib/catalog/designs-v2';
import { SiteHeader } from '@/components/ui/SiteHeader';
import { AddToCartButton } from '@/components/shop/AddToCartButton';
import {
  ParallaxLayer,
  ScrollProgressBar,
} from '@/components/templates/ScrollChoreography';
import '@/components/atelier/atelier.css';

export const dynamic = 'force-dynamic';

type Query = { tier?: string; community?: string; sort?: string };

const SORTS = ['price-low', 'price-high'] as const;
const SORT_LABELS: Record<string, string> = {
  'price-low': 'Low → High',
  'price-high': 'High → Low',
};

export const metadata = {
  title: 'Wedding Website Storefront',
  description:
    'Browse AuraInvite wedding invitation websites by tier and tradition, compare included features, add designs to your cart, and order on WhatsApp.',
};

const TRENDING_OPTIONS = [
  { icon: Sparkles, title: '3D Wax-Seal Openings', detail: 'Tactile foil seals, doors & velvet drapes', href: '/udaipur-palace' },
  { icon: CalendarHeart, title: 'Per-Event RSVP', detail: 'Haldi, Mehendi, Nikah & Reception tracking', href: '/phulkari-haveli/rsvp' },
  { icon: Music2, title: 'Curated Audio Player', detail: 'Tap-to-play instrumental with mute toggle', href: '/royal-wedding' },
  { icon: MessageSquareHeart, title: 'Blessings & Guest Notes', detail: 'Heartfelt wishes saved per couple link', href: '/signature-themes' },
  { icon: Compass, title: 'NRI Travel & Stay Hub', detail: 'Hotel blocks, shuttles, attire & city guide', href: '/phulkari-haveli' },
  { icon: Share2, title: 'Smart WhatsApp Cards', detail: 'Tailored Open Graph previews when shared', href: '/designs' },
];

interface CardSwatch {
  bg: string;
  surface: string;
  accent: string;
  ink: string;
  monogram: string;
  subtitle?: string;
}

const SWATCH_BY_ID: Record<string, CardSwatch> = {};
for (const t of SIGNATURE_THEMES) {
  SWATCH_BY_ID[`signature:${t.slug}`] = {
    bg: t.palette.bgPage,
    surface: t.palette.bgSurface,
    accent: t.palette.accentPrimary,
    ink: t.palette.textPrimary,
    monogram: t.couple.monogram,
    subtitle: t.openingLabel,
  };
}
for (const raw of DESIGNS_V2_SPECS) {
  const { spec, themeAdapter } = hydrateDesignV2(raw);
  SWATCH_BY_ID[`design:${spec.slug}`] = {
    bg: themeAdapter.palette.bgPage,
    surface: themeAdapter.palette.bgSurface,
    accent: themeAdapter.palette.accentPrimary,
    ink: themeAdapter.palette.textPrimary,
    monogram: spec.couple.monogram,
    subtitle: spec.openingLabel,
  };
}
SWATCH_BY_ID.templates = {
  bg: '#FAF8F4',
  surface: '#FFFFFF',
  accent: '#8A6518',
  ink: '#152238',
  monogram: '108',
  subtitle: 'Curated classic layouts',
};
SWATCH_BY_ID.royal = {
  bg: '#0E1E3A',
  surface: '#1B3252',
  accent: '#D4A64B',
  ink: '#FAF8F4',
  monogram: 'R · P',
  subtitle: 'Palace video opening',
};

const tierBadgeClass = (tier: string) =>
  tier === 'bespoke'
    ? 'bg-[#1B3252] text-[#FAF8F4]'
    : tier === 'royal'
    ? 'bg-[#0E1E3A] text-[#F2DC9B]'
    : tier === 'signature'
    ? 'border border-[#D4A64B]/75 bg-[#FBF2DC] text-[#5C3D0E]'
    : 'border border-[#DDD4C6] bg-white/95 text-[#4D5C70]';

function formatCommunities(d: Design): string {
  if (d.communities.length > 3) return 'All traditions';
  return d.communities.map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(', ');
}

export default async function Collections({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const [q, listings] = await Promise.all([searchParams, getEffectiveListings()]);
  const community = normalizeTradition(q.community);
  const activeTier = q.tier && (TIERS as readonly string[]).includes(q.tier) ? q.tier : undefined;
  const sort = q.sort && (SORTS as readonly string[]).includes(q.sort) ? q.sort : undefined;
  const hasFilters = Boolean(activeTier || community || sort);

  const shown = DESIGNS.filter(
    (d) =>
      (!activeTier || d.tier === activeTier) &&
      (!community || d.communities.includes(community))
  );

  const price = (id: string) => listings[id]?.price;
  const direction = sort === 'price-high' ? -1 : 1;
  // Unpriced designs always go last, in either sort direction.
  const sorted = sort
    ? [...shown].sort((a, b) => {
        const x = price(a.id);
        const y = price(b.id);
        return x !== undefined && y !== undefined
          ? (x - y) * direction
          : x !== undefined
          ? -1
          : y !== undefined
          ? 1
          : 0;
      })
    : shown;

  const pillClass = (active: boolean) =>
    `inline-flex shrink-0 min-h-[32px] items-center rounded-full px-3 text-[11px] font-semibold capitalize transition ${
      active
        ? 'bg-[#0E1E3A] text-[#F2DC9B] shadow-xs'
        : 'border border-[#E2D9C9] bg-[#FAF8F4] text-[#4D5C70] hover:border-[#D4A64B] hover:bg-white hover:text-[#152238]'
    }`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF8F4] text-[#152238]">
      <SiteHeader />
      <ScrollProgressBar color="#D4A64B" />

      <main>
        {/* 1. ROYAL OBSIDIAN WINE HERO (#0E1E3A) + 3-PLANE DEPTH + CINEMATIC LIGHTING */}
        <section className="at-block-maroon at-cinematic-light relative w-full pb-14 pt-8 sm:pb-16 sm:pt-10">
          <ParallaxLayer
            speed={0.04}
            className="at-jali-bg pointer-events-none absolute inset-0 z-0 opacity-80"
          >
            <span className="sr-only">Decorative heritage lattice</span>
          </ParallaxLayer>

          <ParallaxLayer
            speed={0.09}
            className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-end pr-6 opacity-35 sm:pr-16"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 360 320"
              className="h-[290px] w-[320px] drop-shadow-[0_18px_30px_rgba(0,0,0,0.5)]"
              fill="none"
            >
              <path
                d="M36 310 L36 146 Q36 42 180 18 Q324 42 324 146 L324 310"
                stroke="#F2DC9B"
                strokeWidth="2"
              />
              <path
                d="M68 310 L68 158 Q68 72 180 48 Q292 72 292 158 L292 310"
                stroke="#D4A64B"
                strokeWidth="1.2"
                strokeDasharray="5 5"
              />
            </svg>
          </ParallaxLayer>

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2DC9B]/45 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#F2DC9B]">
                <Sparkles className="h-3 w-3 text-[#F2DC9B]" />
                Royal Digital Storefront
              </span>
              <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-[#FAF8F4] sm:text-5xl">
                Wedding Invitation Websites
              </h1>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#FAF8F4]/85 sm:text-sm">
                Compare verified features, preview live demos, and add your favorite designs to your cart to order on WhatsApp.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#F2DC9B]/40 bg-black/25 px-3 py-1 text-xs font-bold tabular-nums text-[#F2DC9B]">
                  {sorted.length} {sorted.length === 1 ? 'design' : 'designs'}
                </span>
                <Link
                  href="/admin/pricing"
                  className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#FAF8F4] transition hover:bg-white/20"
                >
                  Admin Pricing
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
                {hasFilters && (
                  <Link
                    href="/collections"
                    className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] px-3 py-1 text-xs font-semibold text-[#0E1E3A] transition hover:bg-white"
                  >
                    <X className="h-3 w-3" />
                    Clear
                  </Link>
                )}
              </div>
            </div>

            <ParallaxLayer speed={-0.03} className="hidden shrink-0 lg:block">
              <div className="at-suite-stage relative h-[156px] w-[260px]">
                <div
                  aria-hidden="true"
                  className="at-rim-shadow absolute right-14 top-3 h-[132px] w-[106px] -rotate-6 overflow-hidden rounded-xl border border-[#F2DC9B]/55 bg-[#1B3252]"
                >
                  <img
                    src="/images/phulkari/hero-haveli.jpg"
                    alt=""
                    className="h-full w-full object-cover opacity-90"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="at-rim-shadow absolute right-2 top-0 h-[142px] w-[114px] rotate-3 overflow-hidden rounded-xl border-2 border-[#F2DC9B]/80 bg-[#FAF8F4]"
                >
                  <img
                    src="/images/udaipur/hero-palace-arch.jpg"
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </ParallaxLayer>
          </div>
        </section>

        {/* 2. PORCELAIN IVORY STOREFRONT BAND + OVERLAPPING FILTER BAR */}
        <section className="at-block-ivory relative w-full pb-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              aria-label="Filter and sort designs"
              className="at-rim-shadow relative z-20 -mt-7 space-y-2.5 rounded-2xl border border-[#DFD2BD] bg-white/95 p-3 backdrop-blur-md sm:p-3.5"
            >
              <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0">
                  <span className="w-16 shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A6518]">
                    Tier
                  </span>
                  <nav aria-label="Tier" className="flex items-center gap-1.5">
                    {['', ...TIERS].map((v) => {
                      const active = (activeTier ?? '') === v;
                      return (
                        <Link
                          key={v || 'all'}
                          href={{ query: { ...q, tier: v || undefined } }}
                          aria-current={active ? 'true' : undefined}
                          className={pillClass(active)}
                        >
                          {v || 'All'}
                        </Link>
                      );
                    })}
                  </nav>
                </div>

                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0">
                  <span className="w-16 shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A6518] lg:w-auto">
                    Sort
                  </span>
                  <nav aria-label="Sort by price" className="flex items-center gap-1.5">
                    {['', ...SORTS].map((v) => {
                      const active = (sort ?? '') === v;
                      return (
                        <Link
                          key={v || 'default'}
                          href={{ query: { ...q, sort: v || undefined } }}
                          aria-current={active ? 'true' : undefined}
                          className={`${pillClass(active)} normal-case`}
                        >
                          {v ? SORT_LABELS[v] : 'Default'}
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              </div>

              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-t border-[#F1ECE2] pt-2.5">
                <span className="w-16 shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A6518]">
                  Religion
                </span>
                <nav aria-label="Religion" className="flex items-center gap-1.5">
                  {['', ...COMMUNITIES].map((v) => {
                    const active = (community ?? '') === v;
                    return (
                      <Link
                        key={v || 'all'}
                        href={{ query: { ...q, community: v || undefined } }}
                        aria-current={active ? 'true' : undefined}
                        className={pillClass(active)}
                      >
                        {v || 'All'}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </div>

            {sorted.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-[#D6CCBC] bg-white p-10 text-center">
                <p className="text-sm font-medium text-[#4D5C70]">
                  No design matches this filter yet. Try another tier or religion.
                </p>
                <Link
                  href="/collections"
                  className="mt-4 inline-flex items-center rounded-full bg-[#0E1E3A] px-5 py-2 text-xs font-semibold text-[#F2DC9B]"
                >
                  Reset filters
                </Link>
              </div>
            ) : (
              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sorted.map((d) => {
                  const item = listings[d.id] ?? {};
                  const features = featuresForDesign(d).map((f) => FEATURE_LABELS[f]);
                  const visibleFeatures = features.slice(0, 3);
                  const extraFeatures = features.slice(3);
                  const swatch = SWATCH_BY_ID[d.id] ?? {
                    bg: '#0E1E3A',
                    surface: '#1B3252',
                    accent: '#D4A64B',
                    ink: '#FAF8F4',
                    monogram: d.name.charAt(0),
                  };
                  const regionLabel = d.region ? REGION_LABELS[d.region] : null;

                  return (
                    <li
                      key={d.id}
                      className="at-card-depth at-scroll-rise group flex flex-col overflow-hidden rounded-2xl border border-[#DFD2BD] bg-white"
                    >
                      <div
                        className="at-card-light relative aspect-[16/10] w-full overflow-hidden"
                        style={{ backgroundColor: swatch.bg }}
                      >
                        {item.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.image}
                            alt={`${d.name} preview`}
                            loading="lazy"
                            className="at-img-transition h-full w-full object-cover"
                          />
                        ) : (
                          <div className="relative z-10 flex h-full w-full items-center justify-center p-3">
                            <div
                              className="flex h-full w-full flex-col items-center justify-center rounded-t-[999px] rounded-b-lg border px-4 text-center shadow-[0_8px_20px_rgba(0,0,0,0.16)] transition duration-300 group-hover:scale-[1.02]"
                              style={{
                                backgroundColor: swatch.surface,
                                borderColor: swatch.accent,
                                color: swatch.ink,
                              }}
                            >
                              <span
                                className="text-[10px] font-bold uppercase tracking-[0.22em]"
                                style={{ color: swatch.accent }}
                              >
                                {swatch.monogram}
                              </span>
                              <span className="mt-1 line-clamp-1 font-display text-xl font-semibold leading-tight">
                                {d.name}
                              </span>
                              {swatch.subtitle && (
                                <span className="mt-0.5 line-clamp-1 text-[10px] opacity-75">
                                  {swatch.subtitle}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        <span
                          className={`absolute left-2.5 top-2.5 z-10 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-xs ${tierBadgeClass(
                            d.tier
                          )}`}
                        >
                          {d.tier}
                        </span>

                        {(item.comingSoon || item.badge) && (
                          <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-[#FAF8F4]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#152238] shadow-xs">
                            {item.comingSoon ? 'Coming soon' : item.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col gap-2 p-3.5">
                        <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A6518]">
                          {formatCommunities(d)}
                          {regionLabel ? ` · ${regionLabel}` : ''}
                        </p>

                        <div className="flex items-baseline justify-between gap-2">
                          <h2 className="truncate font-display text-xl font-semibold leading-tight text-[#152238]">
                            {d.name}
                          </h2>
                          <span className="shrink-0 rounded-md border border-[#EDE6D8] bg-[#FAF8F4] px-2 py-0.5 text-xs font-bold tabular-nums text-[#0E1E3A]">
                            {item.price !== undefined
                              ? `₹${item.price.toLocaleString('en-IN')}`
                              : 'On request'}
                          </span>
                        </div>

                        {features.length > 0 && (
                          <div className="pt-0.5">
                            <div className="flex flex-wrap gap-1">
                              {visibleFeatures.map((label) => (
                                <span
                                  key={label}
                                  className="inline-flex items-center gap-1 rounded-md border border-[#EDE6D8] bg-[#FAF8F4] px-1.5 py-0.5 text-[10px] font-medium text-[#4D5C70]"
                                >
                                  <Check className="h-2.5 w-2.5 shrink-0 text-[#1B3252]" />
                                  {label}
                                </span>
                              ))}
                            </div>
                            {extraFeatures.length > 0 && (
                              <details className="group/feat mt-1.5">
                                <summary className="cursor-pointer list-none text-[10px] font-semibold text-[#8A6518] hover:text-[#0E1E3A]">
                                  <span className="group-open/feat:hidden">
                                    +{extraFeatures.length} more verified features
                                  </span>
                                  <span className="hidden group-open/feat:inline">
                                    Hide extra features
                                  </span>
                                </summary>
                                <ul className="mt-1.5 grid grid-cols-1 gap-1 border-t border-[#F1ECE2] pt-1.5 text-[10px] text-[#4D5C70]">
                                  {extraFeatures.map((label) => (
                                    <li key={label} className="flex items-center gap-1">
                                      <Check className="h-2.5 w-2.5 shrink-0 text-[#1B3252]" />
                                      <span>{label}</span>
                                    </li>
                                  ))}
                                </ul>
                              </details>
                            )}
                          </div>
                        )}

                        <div className="mt-auto flex gap-2 pt-2">
                          {!item.comingSoon && (
                            <Link
                              href={d.href}
                              className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-full border border-[#0E1E3A]/50 px-2.5 text-xs font-semibold text-[#0E1E3A] transition hover:bg-[#FBF2DC]"
                            >
                              <span>Demo</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          )}
                          <AddToCartButton
                            id={d.id}
                            name={d.name}
                            tier={d.tier}
                            price={item.price}
                            image={item.image}
                            href={d.href}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* 3. JEWEL EMERALD BAND (#1B3252): TRENDING LUXURY FEATURES */}
        <section className="at-block-emerald at-cinematic-light relative w-full py-12 sm:py-14">
          <ParallaxLayer
            speed={0.04}
            className="at-jali-bg pointer-events-none absolute inset-0 z-0 opacity-60"
          >
            <span className="sr-only">Decorative emerald lattice</span>
          </ParallaxLayer>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F2DC9B]">
                  Inspired by Leading Luxury Suites
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#FAF8F4] sm:text-3xl">
                  Interactive Experience Options
                </h2>
              </div>
              <Link
                href="/designs"
                className="inline-flex items-center gap-1 rounded-full border border-[#F2DC9B]/50 px-4 py-1.5 text-xs font-semibold text-[#F2DC9B] transition hover:bg-white/10"
              >
                Explore 8 New Designs
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TRENDING_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                return (
                  <Link
                    key={opt.title}
                    href={opt.href}
                    className="at-card-depth at-scroll-rise flex items-start gap-3 rounded-2xl border border-[#F2DC9B]/30 bg-white/8 p-4 backdrop-blur-xs transition hover:bg-white/14"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D4A64B]/20 text-[#F2DC9B]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#FAF8F4]">{opt.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#FAF8F4]/75">
                        {opt.detail}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. BURNISHED CHAMPAGNE GOLD TIER STRIP (#D4A64B) */}
        <section className="at-block-marigold w-full py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {TIER_LIST.map((t) => (
                <Link
                  key={t.id}
                  href={{ query: { tier: t.id } }}
                  className="at-card-depth at-scroll-rise flex flex-col justify-between rounded-2xl border border-[#1E1103]/15 bg-[#FAF8F4]/94 p-4 text-[#1E1103]"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#0E1E3A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F2DC9B]">
                      {t.label}
                    </span>
                    <p className="mt-2 text-xs leading-relaxed text-[#3B2108]">
                      {t.tagline}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#0E1E3A]">
                    Filter {t.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
