'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  INVITATION_TEMPLATES,
  LAYOUT_LABELS,
  LAYOUT_LIST,
  TEMPLATE_COLLECTIONS,
} from '@/lib/templates/catalog';
import {
  FONT_CATEGORY_LABELS,
  FONT_PAIRINGS,
  type FontCategory,
} from '@/lib/templates/fonts';
import type { TemplateCollectionId, TemplateLayoutId } from '@/lib/templates/types';
import { DynamicFontLoader } from './DynamicFontLoader';
import { TemplatePreviewCard } from './TemplatePreviewCard';

export function TemplatesGalleryClient() {
  const [search, setSearch] = useState('');
  const [collection, setCollection] = useState<'all' | TemplateCollectionId>('all');
  const [fontCategory, setFontCategory] = useState<'all' | FontCategory>('all');
  const [layout, setLayout] = useState<'all' | TemplateLayoutId>('all');
  const [tone, setTone] = useState<'all' | 'light' | 'dark'>('all');
  const [visibleCount, setVisibleCount] = useState(36);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INVITATION_TEMPLATES.filter((t) => {
      if (collection !== 'all' && t.collection !== collection) return false;
      if (fontCategory !== 'all' && t.fontCategory !== fontCategory) return false;
      if (layout !== 'all' && t.layout !== layout) return false;
      if (tone === 'light' && t.isDark) return false;
      if (tone === 'dark' && !t.isDark) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.fontPairing.displayFamily.toLowerCase().includes(q) ||
        t.fontPairing.bodyFamily.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        t.sample.title.toLowerCase().includes(q)
      );
    });
  }, [search, collection, fontCategory, layout, tone]);

  const activeFiltersCount = [
    collection !== 'all',
    fontCategory !== 'all',
    layout !== 'all',
    tone !== 'all',
    search.trim().length > 0,
  ].filter(Boolean).length;

  const resetFilters = () => {
    setSearch('');
    setCollection('all');
    setFontCategory('all');
    setLayout('all');
    setTone('all');
  };

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = displayed.length < filtered.length;

  return (
    <div>
      {/* Load all 28 curated Google Font pairings cleanly once */}
      <DynamicFontLoader pairings={FONT_PAIRINGS} />

      {/* Filter Toolbar */}
      <div className="sticky top-16 z-30 -mx-4 border-y border-[#E5DED2] bg-[#FAF8F5]/95 px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-3">
          {/* Search + Dropdowns Row */}
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7F70]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search 108 templates by name, font (Playfair, Great Vibes…), color, or occasion…"
                className="h-11 w-full rounded-xl border border-[#DDD4C6] bg-white pl-10 pr-4 text-sm outline-none focus:border-[#8C6828] focus:ring-2 focus:ring-[#8C6828]/15"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={layout}
                onChange={(e) => setLayout(e.target.value as 'all' | TemplateLayoutId)}
                className="h-11 rounded-xl border border-[#DDD4C6] bg-white px-3 text-xs font-semibold text-[#1F1A17] outline-none focus:border-[#8C6828]"
                aria-label="Filter by layout design"
              >
                <option value="all">All Layouts (12)</option>
                {LAYOUT_LIST.map((l) => (
                  <option key={l} value={l}>
                    {LAYOUT_LABELS[l]}
                  </option>
                ))}
              </select>

              <div className="flex h-11 items-center rounded-xl border border-[#DDD4C6] bg-white p-1">
                {(['all', 'light', 'dark'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTone(mode)}
                    className={`h-full rounded-lg px-3 text-xs font-semibold capitalize transition cursor-pointer ${
                      tone === mode
                        ? 'bg-[#1F1A17] text-white'
                        : 'text-[#5C534A] hover:text-[#1F1A17]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex h-11 items-center gap-1 rounded-xl border border-[#DDD4C6] bg-white px-3 text-xs font-semibold text-[#8C6828] hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear ({activeFiltersCount})
                </button>
              )}
            </div>
          </div>

          {/* Collection Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setCollection('all')}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                collection === 'all'
                  ? 'bg-[#5C111E] text-[#F8E29E]'
                  : 'border border-[#DDD4C6] bg-white text-[#5C534A] hover:bg-[#F4EFE7]'
              }`}
            >
              All ({INVITATION_TEMPLATES.length})
            </button>
            {TEMPLATE_COLLECTIONS.map((col) => {
              const count = INVITATION_TEMPLATES.filter((t) => t.collection === col.id).length;
              const active = collection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setCollection(col.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#5C111E] text-[#F8E29E]'
                      : 'border border-[#DDD4C6] bg-white text-[#5C534A] hover:bg-[#F4EFE7]'
                  }`}
                >
                  {col.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Font Style Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <span className="inline-flex shrink-0 items-center gap-1 pr-1 text-[11px] font-semibold uppercase tracking-wider text-[#8C6828]">
                <SlidersHorizontal className="h-3 w-3" />
                Font:
              </span>
              <button
                type="button"
                onClick={() => setFontCategory('all')}
                className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  fontCategory === 'all'
                    ? 'bg-[#8C6828] text-white'
                    : 'bg-[#EFE9DE] text-[#5C534A] hover:bg-[#E4DAC9]'
                }`}
              >
                All Fonts
              </button>
              {(Object.keys(FONT_CATEGORY_LABELS) as FontCategory[]).map((fc) => (
                <button
                  key={fc}
                  type="button"
                  onClick={() => setFontCategory(fc)}
                  className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    fontCategory === fc
                      ? 'bg-[#8C6828] text-white'
                      : 'bg-[#EFE9DE] text-[#5C534A] hover:bg-[#E4DAC9]'
                  }`}
                >
                  {FONT_CATEGORY_LABELS[fc]}
                </button>
              ))}
            </div>

            <p className="text-xs font-medium text-[#5C534A]">
              Showing <strong>{displayed.length}</strong> of <strong>{filtered.length}</strong> templates
            </p>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-[#D6CCBC] bg-white p-14 text-center">
          <p className="text-base font-semibold text-[#1F1A17]">No templates match your filters</p>
          <p className="mt-1 text-sm text-[#5C534A]">Try clearing a filter or searching another font/colour.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-[#1F1A17] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#3A312B] cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayed.map((tpl) => (
              <TemplatePreviewCard key={tpl.id} template={tpl} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + 36)}
                className="min-h-[46px] rounded-full border border-[#DDD4C6] bg-white px-7 text-sm font-semibold text-[#1F1A17] shadow-xs transition hover:bg-[#F4EFE7] cursor-pointer"
              >
                Load More ({filtered.length - displayed.length} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="min-h-[46px] rounded-full bg-[#1F1A17] px-7 text-sm font-semibold text-white transition hover:bg-[#3A312B] cursor-pointer"
              >
                Show All {filtered.length}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
