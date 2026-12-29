import Link from 'next/link';
import { ArrowUpRight, Check, Sparkles, X } from 'lucide-react';
import { COMMUNITIES, DESIGNS, TIERS, type Design } from '@/lib/catalog/tiers';
import { REGION_LABELS, normalizeTradition } from '@/lib/catalog/traditions';
import {
  FEATURE_LABELS,
  LISTINGS,
  featuresForDesign,
  notifyLink,
  orderLink,
} from '@/lib/catalog/shop';
import { SIGNATURE_THEMES } from '@/lib/signature-themes/registry';
import { DESIGNS_V2_SPECS, hydrateDesignV2 } from '@/lib/catalog/designs-v2';
import { SiteHeader } from '@/components/ui/SiteHeader';

type Query = { tier?: string; community?: string; sort?: string };

const SORTS = ['price-low', 'price-high'] as const;
const SORT_LABELS: Record<string, string> = {
  'price-low': 'Low → High',
  'price-high': 'High → Low',
};

export const metadata = {
  title: 'Wedding Website Storefront',
  description:
    'Browse AuraInvite wedding invitation websites by tier and tradition, compare included features, preview demos, and order on WhatsApp.',
};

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
  bg: '#FBF6EC',
  surface: '#FFFFFF',
  accent: '#8C6828',
  ink: '#1F1A17',
  monogram: '108',
  subtitle: 'Curated classic layouts',
};
SWATCH_BY_ID.royal = {
  bg: '#4A0D1C',
  surface: '#6A162A',
  accent: '#E8C568',
  ink: '#FBF6EC',
  monogram: 'R · P',
  subtitle: 'Palace video opening',
};

const tierBadgeClass = (tier: string) =>
  tier === 'bespoke'
    ? 'bg-[#0F4C45] text-[#FBF6EC]'
    : tier === 'royal'
    ? 'bg-[#7B112D] text-[#F8E29E]'
    : tier === 'signature'
    ? 'border border-[#D98C21]/70 bg-[#FBF2DC] text-[#6E4912]'
    : 'border border-[#DDD4C6] bg-white/95 text-[#5C534A]';

function formatCommunities(d: Design): string {
  if (d.communities.length > 3) return 'All traditions';
  return d.communities.map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(', ');
}

export default async function Collections({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const q = await searchParams;
  const community = normalizeTradition(q.community);
  const activeTier = q.tier && (TIERS as readonly string[]).includes(q.tier) ? q.tier : undefined;
  const sort = q.sort && (SORTS as readonly string[]).includes(q.sort) ? q.sort : undefined;
  const hasFilters = Boolean(activeTier || community || sort);

  const shown = DESIGNS.filter(
    (d) =>
      (!activeTier || d.tier === activeTier) &&
      (!community || d.communities.includes(community))
  );

  const price = (id: string) => LISTINGS[id]?.price;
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
        ? 'bg-[#7B112D] text-[#FBF6EC] shadow-xs'
        : 'border border-[#E2D9C9] bg-[#FAF8F5] text-[#5C534A] hover:border-[#C69436] hover:bg-white hover:text-[#1F1A17]'
    }`;

  return (
    <div className="aura-atelier-bg min-h-screen text-[#1F1A17]">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        {/* Compact Storefront Header */}
        <header className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E5DED2] pb-5">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#8C6828]">
              <Sparkles className="h-3 w-3 text-[#D98C21]" />
              AuraInvite Storefront
            </span>
            <h1 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-[#1F1A17] sm:text-4xl">
              Wedding Invitation Websites
            </h1>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#5C534A] sm:text-sm">
              Compare verified features, preview live demos, and order on WhatsApp. Unpriced designs show price on request.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-[#DFC68A] bg-white px-3 py-1 text-xs font-bold text-[#5C111E] shadow-xs tabular-nums">
              {sorted.length} {sorted.length === 1 ? 'design' : 'designs'}
            </span>
            {hasFilters && (
              <Link
                href="/collections"
                className="inline-flex items-center gap-1 rounded-full border border-[#DDD4C6] bg-white px-3 py-1 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7] hover:text-[#1F1A17]"
              >
                <X className="h-3 w-3" />
                Clear
              </Link>
            )}
          </div>
        </header>

        {/* Compact Filter Toolbar */}
        <section
          aria-label="Filter and sort designs"
          className="mt-4 space-y-2.5 rounded-2xl border border-[#E5DED2] bg-white/95 p-3 shadow-xs backdrop-blur-xs sm:p-3.5"
        >
          {/* Row 1: Tier + Sort */}
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0">
              <span className="w-16 shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6828]">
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

            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0">
              <span className="w-16 shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6828] lg:w-auto">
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

          {/* Row 2: Religion */}
          <div className="flex items-center gap-2 overflow-x-auto border-t border-[#F1ECE2] pt-2.5">
            <span className="w-16 shrink-0 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6828]">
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
        </section>

        {/* Compact 4-Column Storefront Grid */}
        {sorted.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#D6CCBC] bg-white p-10 text-center">
            <p className="text-sm font-medium text-[#5C534A]">
              No design matches this filter yet. Try another tier or religion.
            </p>
            <Link
              href="/collections"
              className="mt-4 inline-flex items-center rounded-full bg-[#7B112D] px-5 py-2 text-xs font-semibold text-[#FBF6EC] hover:bg-[#5C111E]"
            >
              Reset filters
            </Link>
          </div>
        ) : (
          <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sorted.map((d) => {
              const item = LISTINGS[d.id] ?? {};
              const features = featuresForDesign(d).map((f) => FEATURE_LABELS[f]);
              const visibleFeatures = features.slice(0, 3);
              const extraFeatures = features.slice(3);
              const order = orderLink(d.name);
              const cta = item.comingSoon ? notifyLink(d.name) : order;
              const swatch = SWATCH_BY_ID[d.id] ?? {
                bg: '#7B112D',
                surface: '#5C111E',
                accent: '#E8C568',
                ink: '#FBF6EC',
                monogram: d.name.charAt(0),
              };
              const regionLabel = d.region ? REGION_LABELS[d.region] : null;

              return (
                <li
                  key={d.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DED2] bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#C69436] hover:shadow-md"
                >
                  {/* Compact 16:10 Card Preview */}
                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden"
                    style={{ backgroundColor: swatch.bg }}
                  >
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={`${d.name} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-3">
                        <div
                          className="flex h-full w-full flex-col items-center justify-center rounded-t-[999px] rounded-b-lg border px-4 text-center shadow-xs transition duration-300 group-hover:scale-[1.02]"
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
                          <span className="mt-1 font-display text-xl font-semibold leading-tight line-clamp-1">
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

                    {/* Top-left Tier Badge */}
                    <span
                      className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-xs ${tierBadgeClass(
                        d.tier
                      )}`}
                    >
                      {d.tier}
                    </span>

                    {/* Top-right Optional Merchandising Badge */}
                    {(item.comingSoon || item.badge) && (
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-[#FBF6EC]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#1F1A17] shadow-xs">
                        {item.comingSoon ? 'Coming soon' : item.badge}
                      </span>
                    )}
                  </div>

                  {/* Compact Body */}
                  <div className="flex flex-1 flex-col gap-2 p-3.5">
                    <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C6828]">
                      {formatCommunities(d)}
                      {regionLabel ? ` · ${regionLabel}` : ''}
                    </p>

                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="truncate font-display text-xl font-semibold leading-tight text-[#1F1A17]">
                        {d.name}
                      </h2>
                      <p className="shrink-0 text-xs font-bold tabular-nums text-[#7B112D]">
                        {item.price !== undefined
                          ? `₹${item.price.toLocaleString('en-IN')}`
                          : 'On request'}
                      </p>
                    </div>

                    {/* Compact Verified Features Chips + Expandable Full List */}
                    {features.length > 0 && (
                      <div className="pt-0.5">
                        <div className="flex flex-wrap gap-1">
                          {visibleFeatures.map((label) => (
                            <span
                              key={label}
                              className="inline-flex items-center gap-1 rounded-md border border-[#EDE6D8] bg-[#FAF8F5] px-1.5 py-0.5 text-[10px] font-medium text-[#5C534A]"
                            >
                              <Check className="h-2.5 w-2.5 shrink-0 text-[#0F4C45]" />
                              {label}
                            </span>
                          ))}
                        </div>
                        {extraFeatures.length > 0 && (
                          <details className="group/feat mt-1.5">
                            <summary className="cursor-pointer list-none text-[10px] font-semibold text-[#8C6828] hover:text-[#5C111E]">
                              <span className="group-open/feat:hidden">
                                +{extraFeatures.length} more verified features
                              </span>
                              <span className="hidden group-open/feat:inline">
                                Hide extra features
                              </span>
                            </summary>
                            <ul className="mt-1.5 grid grid-cols-1 gap-1 border-t border-[#F1ECE2] pt-1.5 text-[10px] text-[#5C534A]">
                              {extraFeatures.map((label) => (
                                <li key={label} className="flex items-center gap-1">
                                  <Check className="h-2.5 w-2.5 shrink-0 text-[#0F4C45]" />
                                  <span>{label}</span>
                                </li>
                              ))}
                            </ul>
                          </details>
                        )}
                      </div>
                    )}

                    {/* Compact Action Row */}
                    <div className="mt-auto flex gap-2 pt-2">
                      {!item.comingSoon && (
                        <Link
                          href={d.href}
                          className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-full border border-[#7B112D]/70 px-3 text-xs font-semibold text-[#7B112D] transition hover:bg-[#FBF2DC]"
                        >
                          <span>View demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      {cta && (
                        <a
                          href={cta}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] flex-1 items-center justify-center rounded-full bg-[#7B112D] px-3 text-xs font-semibold text-[#FBF6EC] transition hover:bg-[#5C111E]"
                        >
                          {item.comingSoon ? 'Notify me' : 'Order'}
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
