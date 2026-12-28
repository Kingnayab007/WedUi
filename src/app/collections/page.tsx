import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { COMMUNITIES, DESIGNS, TIERS } from '@/lib/catalog/tiers';
import { REGION_LABELS, normalizeTradition } from '@/lib/catalog/traditions';
import {
  FEATURE_LABELS,
  LISTINGS,
  featuresForDesign,
  notifyLink,
  orderLink,
} from '@/lib/catalog/shop';
import { SiteHeader } from '@/components/ui/SiteHeader';

type Query = { tier?: string; community?: string; sort?: string };

const SORTS = ['price-low', 'price-high'] as const;
const SORT_LABELS: Record<string, string> = {
  'price-low': 'Price: low to high',
  'price-high': 'Price: high to low',
};

export const metadata = {
  title: 'Wedding Website Storefront',
  description:
    'Browse AuraInvite wedding invitation websites by tier and tradition, compare included features, preview demos, and order on WhatsApp.',
};

const tierBadgeClass = (tier: string) =>
  tier === 'bespoke'
    ? 'bg-[#0F4C45] text-[#FBF6EC]'
    : tier === 'royal'
    ? 'bg-[#7B112D] text-[#F8E29E]'
    : tier === 'signature'
    ? 'border border-[#D98C21] bg-[#FBF2DC] text-[#6E4912]'
    : 'bg-[#F4EFE7] text-[#5C534A]';

export default async function Collections({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const q = await searchParams;
  const community = normalizeTradition(q.community);
  const shown = DESIGNS.filter(
    (d) =>
      (!q.tier || d.tier === q.tier) &&
      (!community || d.communities.includes(community))
  );

  const price = (id: string) => LISTINGS[id]?.price;
  const sort =
    q.sort && (SORTS as readonly string[]).includes(q.sort) ? q.sort : undefined;
  const direction = sort === 'price-high' ? -1 : 1;
  // Unpriced designs always go last, in either sort direction.
  const sorted = sort
    ? [...shown].sort((a, b) => {
        const x = price(a.id), y = price(b.id);
        return x !== undefined && y !== undefined
          ? (x - y) * direction
          : x !== undefined
          ? -1
          : y !== undefined
          ? 1
          : 0;
      })
    : shown;

  const row = (
    label: string,
    key: keyof Query,
    values: readonly string[],
    optionLabels?: Record<string, string>
  ) => (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C6828]">
        {optionLabels ? 'sort' : label}
      </span>
      <nav
        aria-label={optionLabels ? 'Sort by price' : label}
        className="flex flex-wrap gap-2"
      >
        {['', ...values].map((v) => {
          const active = (q[key] ?? '') === v;
          return (
            <Link
              key={v || 'all'}
              href={{ query: { ...q, [key]: v || undefined } }}
              aria-current={active ? 'true' : undefined}
              className={`inline-flex min-h-[36px] items-center rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                optionLabels ? '' : 'capitalize'
              } ${
                active
                  ? 'bg-[#7B112D] text-[#FBF6EC] shadow-xs'
                  : 'border border-[#DDD4C6] bg-white text-[#5C534A] hover:bg-[#F4EFE7]'
              }`}
            >
              {v
                ? optionLabels?.[v] ?? v
                : optionLabels
                ? 'Default order'
                : `All ${label}`}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="aura-atelier-bg min-h-screen text-[#1F1A17]">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <header className="overflow-hidden rounded-3xl border border-[#E5DED2] bg-[#FBF6EC] shadow-xs">
          <div className="h-2 w-full bg-[#7B112D]" />
          <div className="p-5 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC68A] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7B112D]">
              <Sparkles className="h-3.5 w-3.5 text-[#D98C21]" />
              AuraInvite Storefront
            </span>
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#1F1A17] sm:text-5xl">
              Wedding invitation websites
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C534A] sm:text-base">
              Choose a design, preview the live demo, and order on WhatsApp. Prices appear only where set; otherwise each design is price on request.
            </p>
          </div>
        </header>

        <section
          aria-label="Filter and sort designs"
          className="mt-6 space-y-4 rounded-2xl border border-[#E5DED2] bg-white p-4 shadow-xs sm:p-5"
        >
          {row('tier', 'tier', TIERS)}
          {row('religion', 'community', COMMUNITIES)}
          {row('sort', 'sort', SORTS, SORT_LABELS)}
          <p className="border-t border-[#EFE9DE] pt-3 text-xs font-semibold text-[#5C534A]">
            {sorted.length} {sorted.length === 1 ? 'design' : 'designs'}
          </p>
        </section>

        {sorted.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#D6CCBC] bg-white p-12 text-center">
            <p className="text-sm font-medium text-[#5C534A]">
              No design matches this filter yet. Try another tier or tradition.
            </p>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((d) => {
              const item = LISTINGS[d.id] ?? {};
              const features = featuresForDesign(d).map((f) => FEATURE_LABELS[f]);
              const order = orderLink(d.name);
              const cta = item.comingSoon ? notifyLink(d.name) : order;
              const religion =
                d.communities.length > 3
                  ? 'All traditions'
                  : d.communities
                      .map((c) => c.charAt(0).toUpperCase() + c.slice(1))
                      .join(', ');

              return (
                <li
                  key={d.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DED2] bg-white shadow-xs"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#7B112D] to-[#0F4C45]">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={`${d.name} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-8 bottom-6 top-10 rounded-t-full border border-[#D98C21]/50"
                        />
                        <span
                          aria-hidden="true"
                          className="font-display text-6xl text-[#D98C21]/70"
                        >
                          {d.name.charAt(0)}
                        </span>
                        <span className="font-display text-2xl leading-tight text-[#FBF6EC]">
                          {d.name}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F8E29E]/90">
                          Preview placeholder
                        </span>
                      </div>
                    )}
                    {(item.comingSoon || item.badge) && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#FBF6EC] px-3 py-1 text-xs font-bold text-[#1F1A17] shadow-xs">
                        {item.comingSoon ? 'Coming soon' : item.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${tierBadgeClass(
                          d.tier
                        )}`}
                      >
                        {d.tier}
                      </span>
                      <span className="text-[11px] font-semibold text-[#8C6828]">
                        {religion}
                        {d.region ? ` · ${REGION_LABELS[d.region]}` : ''}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-semibold leading-snug text-[#1F1A17]">
                      {d.name}
                    </h2>
                    <p className="text-lg font-semibold text-[#7B112D]">
                      {item.price !== undefined
                        ? `₹${item.price.toLocaleString('en-IN')}`
                        : 'Price on request'}
                    </p>

                    {features.length > 0 && (
                      <div className="border-t border-[#EFE9DE] pt-3">
                        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C6828]">
                          Included features
                        </p>
                        <ul className="mt-2 space-y-1 text-xs text-[#5C534A]">
                          {features.map((label) => (
                            <li key={label} className="flex items-start gap-1.5">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F4C45]" />
                              <span>{label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
                      {!item.comingSoon && (
                        <Link
                          href={d.href}
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[#7B112D] px-3 text-sm font-semibold text-[#7B112D] transition hover:bg-[#FBF2DC]"
                        >
                          View demo
                        </Link>
                      )}
                      {cta && (
                        <a
                          href={cta}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[#7B112D] px-3 text-sm font-semibold text-[#FBF6EC] transition hover:bg-[#5C111E]"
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
