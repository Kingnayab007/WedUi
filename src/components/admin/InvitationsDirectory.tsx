'use client';

import { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import {
  Check,
  ChevronDown,
  Copy,
  CopyPlus,
  Crown,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Sparkles,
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

export interface EditableTemplateSummary {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image?: string;
  accent: string;
  surface?: string;
  liveHref: string;
  editHref: string;
  cloneHref: string;
  customized: boolean;
}

interface InvitationsDirectoryProps {
  initialInvitations: Invitation[];
  flagshipTemplates?: EditableTemplateSummary[];
  signatureTemplates?: EditableTemplateSummary[];
}

export function InvitationsDirectory({
  initialInvitations,
  flagshipTemplates = [],
  signatureTemplates = [],
}: InvitationsDirectoryProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAllSignatures, setShowAllSignatures] = useState(false);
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

      {/* Editable Flagship Watercolor & Signature Invitation Templates */}
      {(flagshipTemplates.length > 0 || signatureTemplates.length > 0) && (
        <section className="mt-8 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                Editable Invitation Templates
              </h2>
              <p className="mt-0.5 text-xs text-[#5C534A]">
                Directly edit Udaipur Palace, Phulkari Haveli &amp; Signature cultural themes — or clone any template into a new client invitation.
              </p>
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6828] hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Browse 108 Templates
            </Link>
          </div>

          {flagshipTemplates.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              {flagshipTemplates.map((tpl) => (
                <article
                  key={tpl.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#DFC68A] bg-white shadow-xs sm:flex-row"
                >
                  {tpl.image && (
                    <Link
                      href={tpl.liveHref}
                      className="relative h-40 w-full shrink-0 overflow-hidden sm:h-auto sm:w-44"
                    >
                      <img
                        src={tpl.image}
                        alt={tpl.title}
                        className="h-full w-full scale-[1.04] object-cover transition duration-300 hover:scale-[1.08]"
                      />
                    </Link>
                  )}
                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                          style={{ backgroundColor: tpl.accent }}
                        >
                          {tpl.tag}
                        </span>
                        {tpl.customized && (
                          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            Customized
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#1F1A17]">
                        {tpl.title}
                      </h3>
                      <p className="text-xs text-[#5C534A]">{tpl.subtitle}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={tpl.editHref}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-4 text-xs font-bold text-white shadow-xs transition hover:opacity-90"
                        style={{ backgroundColor: tpl.accent }}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit Template</span>
                      </Link>
                      <Link
                        href={tpl.cloneHref}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#D8C7A8] bg-[#FAF8F5] px-3.5 text-xs font-semibold text-[#1F1A17] hover:bg-[#EFE9DE]"
                        title="Create a new client invitation pre-filled with this template"
                      >
                        <CopyPlus className="h-3.5 w-3.5 text-[#8C6828]" />
                        <span>Clone</span>
                      </Link>
                      <Link
                        href={tpl.liveHref}
                        target="_blank"
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E5DED2] bg-white px-3 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {signatureTemplates.length > 0 && (
            <div className="rounded-2xl border border-[#E5DED2] bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-[#8C6828]" />
                  <h3 className="text-sm font-bold text-[#1F1A17]">
                    Signature Cultural Themes ({signatureTemplates.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllSignatures((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E5DED2] bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#5C534A] hover:bg-[#EFE9DE] cursor-pointer"
                >
                  <span>{showAllSignatures ? 'Show Less' : 'Show All 10'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showAllSignatures ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(showAllSignatures
                  ? signatureTemplates
                  : signatureTemplates.slice(0, 3)
                ).map((sig) => (
                  <div
                    key={sig.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5DED2] bg-[#FAF8F5] p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-0.5 h-8 w-8 shrink-0 rounded-lg border"
                        style={{
                          backgroundColor: sig.surface || '#FFFDF8',
                          borderColor: sig.accent,
                        }}
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="truncate text-sm font-bold text-[#1F1A17]">
                            {sig.title}
                          </p>
                          {sig.customized && (
                            <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800">
                              Edited
                            </span>
                          )}
                        </div>
                        <p className="truncate text-[11px] text-[#5C534A]">{sig.subtitle}</p>
                        <p className="mt-0.5 text-[10px] font-medium text-[#8C6828]">
                          {sig.tag}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <Link
                        href={sig.editHref}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-full bg-[#5C111E] px-3 text-[11px] font-semibold text-[#F8E29E] hover:bg-[#460B16]"
                      >
                        <Pencil className="h-3 w-3" />
                        Edit
                      </Link>
                      <Link
                        href={sig.cloneHref}
                        className="inline-flex h-8 items-center justify-center gap-1 rounded-full border border-[#D8C7A8] bg-white px-2.5 text-[11px] font-semibold text-[#1F1A17] hover:bg-[#EFE9DE]"
                        title="Clone into a new client invitation"
                      >
                        <CopyPlus className="h-3 w-3 text-[#8C6828]" />
                        Clone
                      </Link>
                      <Link
                        href={sig.liveHref}
                        target="_blank"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5DED2] bg-white text-[#5C534A] hover:bg-[#F4EFE7]"
                        title="Preview live"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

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
