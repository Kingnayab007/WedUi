import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import {
  COMMUNITIES,
  DESIGNS,
  TIER_LIST,
  TIERS,
} from '@/lib/catalog/tiers';
import { REGION_LABELS, normalizeTradition } from '@/lib/catalog/traditions';
import { SiteHeader } from '@/components/ui/SiteHeader';

type Query = { tier?: string; community?: string };

export const metadata = {
  title: 'Collections by Tier & Tradition',
  description:
    'Filter digital wedding invitations by tier (Essential, Signature, Royal, Bespoke) and religion (Hindu, Muslim, Sikh, Christian, Jewish, Buddhist, Jain, Interfaith).',
};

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

  const row = (label: string, key: keyof Query, values: readonly string[]) => (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-24 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C6828]">
        {label}
      </span>
      <nav aria-label={label} className="flex flex-wrap gap-2">
        {['', ...values].map((v) => {
          const active = (q[key] ?? '') === v;
          return (
            <Link
              key={v || 'all'}
              href={{ query: { ...q, [key]: v || undefined } }}
              aria-current={active ? 'true' : undefined}
              className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
                active
                  ? 'bg-[#5C111E] text-[#F8E29E] shadow-xs'
                  : 'border border-[#DDD4C6] bg-white text-[#5C534A] hover:bg-[#F4EFE7]'
              }`}
            >
              {v || `All ${label}`}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="aura-atelier-bg min-h-screen text-[#1F1A17]">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC68A] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#5C111E] shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-[#8C6828]" />
          Curated by Tier &amp; Community
        </span>

        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Choose Your Invitation
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5C534A] sm:text-base">
          Browse Essential, Signature, Royal, and Bespoke wedding experiences tailored by religion and regional heritage.
        </p>

        {/* Tier Feature Comparison */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TIER_LIST.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border border-[#E5DED2] bg-white p-4 shadow-xs"
            >
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  t.id === 'bespoke'
                    ? 'bg-[#0F4C45] text-[#FBF6EC]'
                    : t.id === 'royal'
                    ? 'bg-[#7B112D] text-[#F8E29E]'
                    : t.id === 'signature'
                    ? 'border border-[#DFC07A] bg-[#FBF2DC] text-[#6E4912]'
                    : 'bg-[#F4EFE7] text-[#5C534A]'
                }`}
              >
                {t.label}
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#5C534A]">{t.tagline}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-3 rounded-2xl border border-[#E5DED2] bg-white p-5 shadow-xs">
          {row('tier', 'tier', TIERS)}
          {row('community', 'community', COMMUNITIES)}
        </div>

        {shown.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#D6CCBC] bg-white p-12 text-center">
            <p className="text-sm font-medium text-[#5C534A]">
              No design matches this filter yet. Try another tier or tradition.
            </p>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((d) => (
              <li key={d.id}>
                <Link
                  href={d.href}
                  className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-[#E5DED2] bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#C69436] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          d.tier === 'bespoke'
                            ? 'bg-[#0F4C45] text-[#FBF6EC]'
                            : d.tier === 'royal'
                            ? 'bg-[#7B112D] text-[#F8E29E]'
                            : d.tier === 'signature'
                            ? 'border border-[#DFC07A] bg-[#FBF2DC] text-[#6E4912]'
                            : 'bg-[#F4EFE7] text-[#5C534A]'
                        }`}
                      >
                        {d.tier}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#8C6828] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-semibold text-[#1F1A17]">
                      {d.name}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {d.communities.map((c) => (
                      <span
                        key={c}
                        className="rounded-md bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-semibold capitalize text-[#5C534A] border border-[#EFE9DE]"
                      >
                        {c}
                      </span>
                    ))}
                    {d.region && (
                      <span className="rounded-md bg-[#FBF2DC] px-2 py-0.5 text-[10px] font-semibold text-[#6E4912] border border-[#DFC07A]/60">
                        {REGION_LABELS[d.region]}
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
