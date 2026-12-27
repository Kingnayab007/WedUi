'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Download,
  RefreshCw,
  Search,
  Trash2,
  UserCheck,
  Users,
  UserX,
} from 'lucide-react';
import type { RsvpRecord } from '@/lib/rsvps/store';

function csvCell(value: string | number | undefined): string {
  const s = String(value ?? '').replace(/"/g, '""');
  return `"${s}"`;
}

export function RsvpDashboardClient() {
  const [records, setRecords] = useState<RsvpRecord[]>([]);
  const [slugs, setSlugs] = useState<string[]>([]);
  const [slugFilter, setSlugFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'yes' | 'no'>('all');

  const fetchRsvps = useCallback(async (activeSlug: string) => {
    setLoading(true);
    setError(null);
    try {
      const qs = activeSlug !== 'all' ? `?slug=${encodeURIComponent(activeSlug)}` : '';
      const res = await fetch(`/api/rsvp${qs}`, { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || `Failed to load RSVPs (${res.status})`);
        setRecords([]);
        return;
      }
      setRecords(Array.isArray(data?.records) ? data.records : []);
      if (Array.isArray(data?.slugs)) {
        setSlugs(data.slugs);
      }
    } catch {
      setError('Network error while loading RSVPs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRsvps(slugFilter);
  }, [fetchRsvps, slugFilter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      if (statusFilter !== 'all' && r.attending !== statusFilter) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.invitation_slug.toLowerCase().includes(q) ||
        (r.theme ?? '').toLowerCase().includes(q) ||
        (r.message ?? '').toLowerCase().includes(q)
      );
    });
  }, [records, search, statusFilter]);

  const totalGuests = records
    .filter((r) => r.attending === 'yes')
    .reduce((sum, r) => sum + r.guests, 0);
  const yesCount = records.filter((r) => r.attending === 'yes').length;
  const noCount = records.filter((r) => r.attending === 'no').length;

  const handleDelete = async (id: string) => {
    if (!window.confirm('Remove this RSVP record?')) return;
    const res = await fetch(`/api/rsvp?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (!res.ok) {
      setError('Could not delete RSVP record.');
      return;
    }
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const handleExportCsv = () => {
    const header = [
      'Invitation Slug',
      'Name',
      'Attending',
      'Guests',
      'Theme',
      'Message',
      'Submitted At',
    ];
    const rows = filtered.map((r) =>
      [
        csvCell(r.invitation_slug),
        csvCell(r.name),
        csvCell(r.attending === 'yes' ? 'Yes' : 'No'),
        csvCell(r.guests),
        csvCell(r.theme ?? 'Royal Palace'),
        csvCell(r.message ?? ''),
        csvCell(r.submitted_at),
      ].join(',')
    );
    const csv = [header.join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const slugPart = slugFilter !== 'all' ? `${slugFilter}-` : '';
    a.download = `aurainvite-rsvps-${slugPart}${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">RSVP Dashboard</h1>
          <p className="mt-1 text-sm text-[#5C534A]">
            Track guest responses per couple &amp; export directly to CSV.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchRsvps(slugFilter)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DDD4C6] bg-white px-3.5 text-xs font-semibold text-[#1F1A17] hover:bg-[#F4EFE7] cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={handleExportCsv}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#5C111E] px-5 text-xs font-semibold text-[#F8E29E] hover:bg-[#460B16] disabled:opacity-50 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800">
          {error}
        </div>
      )}

      {/* KPIs */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total Responses', value: records.length, icon: Users },
          { label: 'Attending Parties', value: yesCount, icon: UserCheck },
          { label: 'Total Guests Coming', value: totalGuests, icon: Users },
          { label: 'Declined', value: noCount, icon: UserX },
        ].map((k) => (
          <div
            key={k.label}
            className="rounded-2xl border border-[#E5DED2] bg-white p-4 shadow-xs"
          >
            <div className="flex items-center justify-between text-[#8C6828]">
              <span className="text-xs font-medium text-[#5C534A]">{k.label}</span>
              <k.icon className="h-4 w-4" />
            </div>
            <p className="mt-1.5 text-2xl font-bold text-[#1F1A17]">{k.value}</p>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#E5DED2] bg-white p-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7F70]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by guest name, invitation slug, theme, or note…"
            className="h-10 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F5] pl-9 pr-3 text-sm outline-none focus:border-[#8C6828]"
          />
        </div>
        <select
          value={slugFilter}
          onChange={(e) => setSlugFilter(e.target.value)}
          aria-label="Filter by invitation"
          className="h-10 rounded-xl border border-[#E5DED2] bg-[#FAF8F5] px-3 text-xs font-semibold outline-none"
        >
          <option value="all">All Invitations ({slugs.length})</option>
          {slugs.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'yes' | 'no')}
          aria-label="Filter by attendance status"
          className="h-10 rounded-xl border border-[#E5DED2] bg-[#FAF8F5] px-3 text-xs font-semibold outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="yes">Attending (Yes)</option>
          <option value="no">Declined (No)</option>
        </select>
      </div>

      {/* Table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#E5DED2] bg-white">
        {loading ? (
          <div className="p-12 text-center text-sm text-[#5C534A]">Loading RSVPs…</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#5C534A]">
            No RSVPs recorded yet for this filter. Share a client link to start collecting responses!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5DED2] bg-[#FAF8F5] text-xs font-semibold uppercase tracking-wider text-[#5C534A]">
                <tr>
                  <th className="px-4 py-3">Invitation</th>
                  <th className="px-4 py-3">Guest Name</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Guests</th>
                  <th className="px-4 py-3">Theme</th>
                  <th className="px-4 py-3">Blessings / Note</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9DE]">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-[#FAF8F5]/70">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#5C111E]">
                      {r.invitation_slug}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#1F1A17]">{r.name}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          r.attending === 'yes'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-stone-100 text-stone-700 border border-stone-200'
                        }`}
                      >
                        {r.attending === 'yes' ? 'Attending' : 'Declined'}
                      </span>
                    </td>
                    <td className="px-4 py-3 tabular-nums font-medium">{r.guests}</td>
                    <td className="px-4 py-3 text-xs text-[#5C534A]">{r.theme ?? 'Royal Palace'}</td>
                    <td className="px-4 py-3 text-xs text-[#5C534A] max-w-xs truncate">
                      {r.message || '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(r.id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DED2] text-[#8F3B3B] hover:bg-red-50 cursor-pointer"
                        title="Delete RSVP"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
