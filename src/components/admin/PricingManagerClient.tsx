'use client';

import { useState } from 'react';
import { Check, Loader2, RotateCcw, Save, Tag } from 'lucide-react';
import type { Design } from '@/lib/catalog/tiers';
import type { Listing } from '@/lib/catalog/shop';

interface PricingManagerClientProps {
  designs: Design[];
  initialListings: Record<string, Listing>;
}

interface RowDraft {
  price: string;
  badge: '' | 'Popular' | 'New';
  comingSoon: boolean;
  image: string;
}

function toDraft(l?: Listing): RowDraft {
  return {
    price: l?.price !== undefined ? String(l.price) : '',
    badge: l?.badge ?? '',
    comingSoon: Boolean(l?.comingSoon),
    image: l?.image ?? '',
  };
}

export function PricingManagerClient({
  designs,
  initialListings,
}: PricingManagerClientProps) {
  const [rows, setRows] = useState<Record<string, RowDraft>>(() => {
    const map: Record<string, RowDraft> = {};
    for (const d of designs) map[d.id] = toDraft(initialListings[d.id]);
    return map;
  });
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filterTier, setFilterTier] = useState<string>('all');

  const updateRow = (id: string, patch: Partial<RowDraft>) => {
    setRows((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
  };

  const handleSave = async (id: string) => {
    setSavingId(id);
    setSavedId(null);
    setError(null);
    const draft = rows[id];
    const priceTrim = draft.price.trim();
    const numericPrice =
      priceTrim === '' ? null : Number(priceTrim.replace(/[,₹\s]/g, ''));

    if (numericPrice !== null && (!Number.isFinite(numericPrice) || numericPrice < 0)) {
      setError(`Invalid price for ${id}. Enter a whole number in INR or leave blank.`);
      setSavingId(null);
      return;
    }

    try {
      const res = await fetch('/api/pricing', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          price: numericPrice === null ? null : Math.round(numericPrice),
          badge: draft.badge || null,
          comingSoon: draft.comingSoon,
          image: draft.image.trim() || null,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json?.error || `Failed to save pricing (${res.status})`);
        return;
      }
      setSavedId(id);
      setTimeout(() => setSavedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      setError('Network error while saving pricing.');
    } finally {
      setSavingId(null);
    }
  };

  const handleReset = async (id: string) => {
    setSavingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/pricing?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        setError('Could not reset listing.');
        return;
      }
      const listRes = await fetch('/api/pricing');
      const data = await listRes.json().catch(() => ({}));
      updateRow(id, toDraft(data?.listings?.[id]));
    } finally {
      setSavingId(null);
    }
  };

  const shown =
    filterTier === 'all' ? designs : designs.filter((d) => d.tier === filterTier);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A6518]">
            <Tag className="h-3.5 w-3.5" />
            Storefront Pricing &amp; Badges
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
            Manage Design Pricing
          </h1>
          <p className="mt-1 text-sm text-[#4D5C70]">
            Set INR prices, badges (<strong>Popular</strong> / <strong>New</strong>), <strong>Coming soon</strong>, and preview images. Blank prices display as <em>Price on request</em>.
          </p>
        </div>

        <select
          value={filterTier}
          onChange={(e) => setFilterTier(e.target.value)}
          aria-label="Filter pricing by tier"
          className="h-10 rounded-xl border border-[#DDD4C6] bg-white px-3 text-xs font-semibold outline-none focus:border-[#0E1E3A]"
        >
          <option value="all">All Tiers ({designs.length})</option>
          <option value="essential">Essential</option>
          <option value="signature">Signature</option>
          <option value="royal">Royal</option>
          <option value="bespoke">Bespoke</option>
        </select>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800">
          {error}
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#E5DED2] bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E5DED2] bg-[#FAF8F5] text-[11px] font-bold uppercase tracking-wider text-[#4D5C70]">
              <tr>
                <th className="px-4 py-3">Design</th>
                <th className="px-4 py-3">Price (₹ INR)</th>
                <th className="px-4 py-3">Badge</th>
                <th className="px-4 py-3">Coming Soon</th>
                <th className="px-4 py-3">Preview Image URL</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE9DE]">
              {shown.map((d) => {
                const draft = rows[d.id] ?? toDraft();
                const isSaving = savingId === d.id;
                const isSaved = savedId === d.id;
                return (
                  <tr key={d.id} className="hover:bg-[#FAF8F5]/70">
                    <td className="px-4 py-3">
                      <p className="font-display text-lg font-semibold leading-tight text-[#152238]">
                        {d.name}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A6518]">
                        {d.tier} · {d.id}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        step={1}
                        placeholder="On request"
                        value={draft.price}
                        onChange={(e) => updateRow(d.id, { price: e.target.value })}
                        className="h-9 w-32 rounded-lg border border-[#DDD4C6] bg-[#FAF8F5] px-2.5 text-xs font-semibold tabular-nums outline-none focus:border-[#0E1E3A]"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={draft.badge}
                        onChange={(e) =>
                          updateRow(d.id, {
                            badge: e.target.value as RowDraft['badge'],
                          })
                        }
                        className="h-9 rounded-lg border border-[#DDD4C6] bg-[#FAF8F5] px-2.5 text-xs font-semibold outline-none focus:border-[#0E1E3A]"
                      >
                        <option value="">None</option>
                        <option value="Popular">Popular</option>
                        <option value="New">New</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft.comingSoon}
                          onChange={(e) =>
                            updateRow(d.id, { comingSoon: e.target.checked })
                          }
                          className="accent-[#0E1E3A]"
                        />
                        Soon
                      </label>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        placeholder="/images/..."
                        value={draft.image}
                        onChange={(e) => updateRow(d.id, { image: e.target.value })}
                        className="h-9 w-48 rounded-lg border border-[#DDD4C6] bg-[#FAF8F5] px-2.5 text-xs outline-none focus:border-[#0E1E3A]"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => handleSave(d.id)}
                          className="inline-flex h-9 items-center gap-1 rounded-full bg-[#0E1E3A] px-3.5 text-xs font-semibold text-[#F2DC9B] transition hover:bg-[#091428] disabled:opacity-60 cursor-pointer"
                        >
                          {isSaving ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : isSaved ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Save className="h-3.5 w-3.5" />
                          )}
                          <span>{isSaved ? 'Saved' : 'Save'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => handleReset(d.id)}
                          title="Reset to default"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD4C6] bg-white text-[#4D5C70] hover:bg-[#F4EFE7] cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
