'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CopyPlus, DoorOpen, MailOpen, Pencil, Sparkles, Theater } from 'lucide-react';
import {
  SIGNATURE_THEMES,
  TRADITION_FILTERS,
  type SignatureTheme,
} from '@/lib/signature-themes/registry';
import {
  REGION_LABELS,
  type Region,
  type Tradition,
} from '@/lib/catalog/traditions';
import '@/components/atelier/atelier.css';
import { DynamicFontLoader } from '@/components/templates/DynamicFontLoader';
import { TemplateMotifSvg } from '@/components/templates/TemplateMotifSvg';

interface SignatureCatalogClientProps {
  themes?: SignatureTheme[];
}

export function SignatureCatalogClient({ themes = SIGNATURE_THEMES }: SignatureCatalogClientProps) {
  const [filter, setFilter] = useState<'all' | Tradition>('all');
  const [regionFilter, setRegionFilter] = useState<'all' | Region>('all');
  const availableRegions = Array.from(
    new Set(themes.map((t) => t.region).filter((r): r is Region => Boolean(r)))
  );
  const shown = themes.filter((t) => {
    if (filter !== 'all' && t.tradition !== filter) return false;
    if (regionFilter !== 'all' && t.region !== regionFilter) return false;
    return true;
  });

  const openingIcon = (type: string) => {
    if (type === 'doors') return <DoorOpen className="h-3.5 w-3.5" />;
    if (type === 'curtains') return <Theater className="h-3.5 w-3.5" />;
    return <MailOpen className="h-3.5 w-3.5" />;
  };

  return (
    <div>
      <DynamicFontLoader pairings={themes.map((t) => t.fontPairing)} />

      {/* Religion Filter Pills */}
      <div className="mb-3 flex flex-wrap gap-2">
        {TRADITION_FILTERS.map((f) => {
          const active = filter === f.id;
          const count =
            f.id === 'all'
              ? themes.length
              : themes.filter((t) => t.tradition === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-[#5C111E] text-[#F8E29E]'
                  : 'border border-[#DDD4C6] bg-white text-[#5C534A] hover:bg-[#F4EFE7]'
              }`}
            >
              {f.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Region Filter Pills (kept separate from religion) */}
      {availableRegions.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6828]">
            Region:
          </span>
          <button
            type="button"
            onClick={() => setRegionFilter('all')}
            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
              regionFilter === 'all'
                ? 'bg-[#8C6828] text-white'
                : 'border border-[#DDD4C6] bg-white text-[#5C534A] hover:bg-[#F4EFE7]'
            }`}
          >
            All Regions
          </button>
          {availableRegions.map((reg) => {
            const active = regionFilter === reg;
            return (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-[#8C6828] text-white'
                    : 'border border-[#DDD4C6] bg-white text-[#5C534A] hover:bg-[#F4EFE7]'
                }`}
              >
                {REGION_LABELS[reg]}
              </button>
            );
          })}
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((theme) => (
          <div
            key={theme.slug}
            className="at-card-depth at-scroll-rise group flex flex-col overflow-hidden rounded-3xl border border-[#E5DED2] bg-white"
          >
            {/* Visual Preview Header */}
            <Link
              href={`/signature-themes/${theme.slug}`}
              className="at-card-light relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden p-6 text-center"
              style={{ backgroundColor: theme.palette.bgPage, color: theme.palette.textPrimary }}
            >
              <div className="at-img-transition absolute inset-0">
                <TemplateMotifSvg
                  motif={theme.motif}
                  color={theme.palette.accentPrimary}
                  opacity={theme.isDark ? 0.2 : 0.13}
                  uid={`cat-${theme.slug}`}
                />
              </div>

              <div
                className="relative z-10 flex h-full w-full flex-col items-center justify-center rounded-t-[999px] rounded-b-xl border-2 px-4 py-5 transition-transform duration-300 group-hover:scale-[1.02]"
                style={{
                  backgroundColor: theme.palette.bgSurface,
                  borderColor: theme.palette.accentPrimary,
                }}
              >
                <span
                  className="text-[10px] font-bold tracking-wider"
                  style={{ color: theme.palette.accentPrimary }}
                >
                  {theme.blessing.script}
                </span>
                <p
                  className={`mt-2 leading-tight ${
                    theme.fontPairing.category === 'script'
                      ? 'text-4xl font-normal'
                      : 'text-3xl font-semibold'
                  }`}
                  style={{ fontFamily: theme.fontPairing.displayCss }}
                >
                  {theme.couple.display}
                </p>
                <span
                  className="mt-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]"
                  style={{
                    backgroundColor: theme.palette.bgElevated,
                    color: theme.palette.textPrimary,
                  }}
                >
                  {theme.traditionLabel}
                </span>
              </div>
            </Link>

            {/* Metadata Body */}
            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                    {theme.name}
                  </h2>
                  <span className="shrink-0 rounded-full border border-[#DFC07A] bg-[#FBF2DC] px-2.5 py-0.5 text-[10px] font-bold text-[#6E4912]">
                    {theme.tierLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#5C534A]">{theme.subtitle}</p>

                <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-semibold">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#F4EFE7] px-2 py-1 text-[#5C111E]">
                    {openingIcon(theme.openingType)}
                    {theme.openingLabel}
                  </span>
                  <span className="rounded-md bg-[#F4EFE7] px-2 py-1 capitalize text-[#5C534A]">
                    {theme.scratchEffect.replace('-', ' ')} reveal
                  </span>
                  <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-emerald-800">
                    {theme.contrastRatio.toFixed(1)}:1
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-[1fr_auto_auto] gap-2">
                <Link
                  href={`/signature-themes/${theme.slug}`}
                  className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#5C111E] px-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F8E29E] transition hover:bg-[#460B16]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </Link>
                <Link
                  href={`/signature-themes/${theme.slug}/edit`}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#C69436] bg-[#FFFDF8] px-3.5 text-xs font-bold text-[#5C111E] transition hover:bg-[#FBF2DC]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </Link>
                <Link
                  href={`/admin/invitations/new?template=signature:${encodeURIComponent(theme.slug)}`}
                  className="inline-flex min-h-[42px] w-[42px] items-center justify-center rounded-full border border-[#DDD4C6] bg-white text-[#1F1A17] transition hover:bg-[#EFE9DE]"
                  title="Clone into a new client invitation in Studio"
                  aria-label={`Clone ${theme.name} into Studio`}
                >
                  <CopyPlus className="h-3.5 w-3.5 text-[#8C6828]" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
