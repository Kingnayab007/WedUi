'use client';

import { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import {
  Check,
  Copy,
  CopyPlus,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import type { Invitation, InvitationStatus } from '@/types/invitation';
import { CATEGORY_LABELS, STATUS_LABELS, resolveHeroContent } from '@/lib/i18n';
import { MASTER_THEMES } from '@/lib/themes/registry';
import {
  deleteInvitationAction,
  duplicateInvitationAction,
  updateStatusAction,
} from '@/app/admin/actions';

interface InvitationsDirectoryProps {
  initialInvitations: Invitation[];
}

export function InvitationsDirectory({ initialInvitations }: InvitationsDirectoryProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialInvitations.filter((inv) => {
      if (categoryFilter !== 'all' && inv.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && inv.status !== statusFilter) return false;
      if (!q) return true;
      const hero = resolveHeroContent(inv.localized_content, inv.default_locale, inv.default_locale);
      return (
        hero.title.toLowerCase().includes(q) ||
        inv.slug.toLowerCase().includes(q) ||
        inv.master_theme.toLowerCase().includes(q)
      );
    });
  }, [initialInvitations, search, categoryFilter, statusFilter]);

  const copyLink = async (inv: Invitation) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const suffix = inv.status === 'draft' ? `?preview=${inv.preview_token}` : '';
    const url = `${origin}/${inv.slug}${suffix}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(inv.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleStatusChange = (id: string, next: InvitationStatus) => {
    startTransition(async () => {
      await updateStatusAction(id, next);
    });
  };

  const handleDuplicate = (id: string) => {
    startTransition(async () => {
      await duplicateInvitationAction(id);
    });
  };

  const handleDelete = (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    startTransition(async () => {
      await deleteInvitationAction(id);
    });
  };

  const stats = useMemo(() => {
    return {
      total: initialInvitations.length,
      published: initialInvitations.filter((i) => i.status === 'published').length,
      draft: initialInvitations.filter((i) => i.status === 'draft').length,
      archived: initialInvitations.filter((i) => i.status === 'archived').length,
    };
  }, [initialInvitations]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">Client Invitations</h1>
          <p className="mt-1 text-sm text-[#5C534A]">
            Manage multi-event schedules, themes, contrast presets &amp; localized links.
          </p>
        </div>

        <Link
          href="/admin/invitations/new"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8C6828] px-5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95"
        >
          <Plus className="h-4 w-4" />
          <span>Create Invitation</span>
        </Link>
      </div>

      {/* Summary Metrics */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total', value: stats.total },
          { label: 'Published', value: stats.published },
          { label: 'Drafts', value: stats.draft },
          { label: 'Archived', value: stats.archived },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-[#E5DED2] bg-white px-4 py-3"
          >
            <p className="text-xs font-medium text-[#5C534A]">{s.label}</p>
            <p className="mt-0.5 text-2xl font-bold text-[#1F1A17]">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Search & Filter Bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#E5DED2] bg-white p-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7F70]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, slug, or theme…"
            className="h-10 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F5] pl-9 pr-3 text-sm outline-none focus:border-[#8C6828]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="h-10 rounded-xl border border-[#E5DED2] bg-[#FAF8F5] px-3 text-xs font-semibold outline-none focus:border-[#8C6828]"
        >
          <option value="all">All Categories</option>
          {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-xl border border-[#E5DED2] bg-[#FAF8F5] px-3 text-xs font-semibold outline-none focus:border-[#8C6828]"
        >
          <option value="all">All Statuses</option>
          {Object.entries(STATUS_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>

      {/* Cards / Directory */}
      <div className={`mt-6 space-y-3 ${isPending ? 'opacity-70 pointer-events-none' : ''}`}>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D6CCBC] bg-white p-12 text-center">
            <p className="text-sm font-medium text-[#5C534A]">No invitations match your filters.</p>
            <Link
              href="/admin/invitations/new"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C6828] hover:underline"
            >
              <Plus className="h-4 w-4" />
              Create your first invitation
            </Link>
          </div>
        ) : (
          filtered.map((inv) => {
            const hero = resolveHeroContent(
              inv.localized_content,
              inv.default_locale,
              inv.default_locale
            );
            const theme = MASTER_THEMES[inv.master_theme];
            const previewHref =
              inv.status === 'draft'
                ? `/${inv.slug}?preview=${inv.preview_token}`
                : `/${inv.slug}`;

            return (
              <div
                key={inv.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5DED2] bg-white p-4 sm:p-5 lg:flex-row lg:items-center transition hover:border-[#C9BBA5]"
              >
                {/* Left Info */}
                <div className="flex min-w-0 items-start gap-4">
                  {/* Theme Swatch */}
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-xs"
                    style={{
                      backgroundColor: theme.tokens.bgSurface,
                      borderColor: theme.tokens.accentPrimary,
                      color: theme.tokens.accentPrimary,
                    }}
                    title={theme.name}
                  >
                    <span className="font-display text-lg font-bold">
                      {hero.title.slice(0, 1).toUpperCase()}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate font-display text-xl font-semibold text-[#1F1A17]">
                        {hero.title}
                      </h2>
                      <span className="rounded-full bg-[#F4EFE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#5C534A]">
                        {CATEGORY_LABELS[inv.category]}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C534A]">
                      <button
                        type="button"
                        onClick={() => copyLink(inv)}
                        className="inline-flex items-center gap-1 font-mono text-[#8C6828] hover:underline cursor-pointer"
                        title="Copy share link"
                      >
                        <span>/{inv.slug}</span>
                        {copiedId === inv.id ? (
                          <Check className="h-3 w-3 text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                      <span>•</span>
                      <span>{inv.events.length} events</span>
                      <span>•</span>
                      <span>{inv.supported_locales.map((l) => l.toUpperCase()).join(' / ')}</span>
                      <span>•</span>
                      <span>{theme.name}</span>
                    </div>
                  </div>
                </div>

                {/* Right Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={inv.status}
                    onChange={(e) =>
                      handleStatusChange(inv.id, e.target.value as InvitationStatus)
                    }
                    className={`h-9 rounded-full border px-3 text-xs font-bold outline-none cursor-pointer ${
                      inv.status === 'published'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : inv.status === 'archived'
                        ? 'border-stone-300 bg-stone-100 text-stone-700'
                        : 'border-amber-200 bg-amber-50 text-amber-800'
                    }`}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>

                  <Link
                    href={`/admin/invitations/${inv.id}/edit`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5DED2] bg-[#FAF8F5] px-3 text-xs font-semibold text-[#1F1A17] hover:bg-[#EFE9DE]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </Link>

                  <Link
                    href={previewHref}
                    target="_blank"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5DED2] bg-white px-3 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7] hover:text-[#1F1A17]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Preview</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDuplicate(inv.id)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DED2] bg-white text-[#5C534A] hover:bg-[#F4EFE7] hover:text-[#1F1A17] cursor-pointer"
                    title="Duplicate invitation"
                  >
                    <CopyPlus className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(inv.id, hero.title)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DED2] bg-white text-[#8F3B3B] hover:bg-red-50 hover:border-red-200 cursor-pointer"
                    title="Delete invitation"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
