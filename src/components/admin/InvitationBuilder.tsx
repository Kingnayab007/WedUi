'use client';

import { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Calendar,
  Check,
  CheckCircle2,
  ExternalLink,
  Eye,
  Globe2,
  GripVertical,
  Loader2,
  MessageCircle,
  Monitor,
  Palette,
  Plus,
  Save,
  Smartphone,
  Trash2,
} from 'lucide-react';
import {
  INVITATION_CATEGORIES,
  INVITATION_STATUSES,
  LOCALE_CODES,
  REGIONS,
  invitationFormSchema,
  type ContrastPresetId,
  type Invitation,
  type InvitationFormValues,
  type LocaleCode,
  type MasterThemeId,
  type MotifStyle,
  type Region,
  type Tradition,
} from '@/types/invitation';
import { REGION_LABELS } from '@/lib/catalog/traditions';
import { TIER_LIST, type Tier } from '@/lib/catalog/tiers';
import {
  CONTRAST_PRESET_LIST,
  MASTER_THEME_LIST,
  MASTER_THEMES,
  MOTIF_OPTIONS,
  TRADITION_LIST,
  TRADITION_PROFILES,
} from '@/lib/themes/registry';
import { CATEGORY_LABELS, DICTIONARIES, STATUS_LABELS, resolveHeroContent } from '@/lib/i18n';
import { InvitationView } from '@/components/invitation/InvitationView';
import { ContrastChecker } from './ContrastChecker';
import { WhatsAppPreview } from './WhatsAppPreview';
import { checkSlugAction, saveInvitationAction } from '@/app/admin/actions';

type BuilderTab = 'basics' | 'theme' | 'events' | 'whatsapp';

interface InvitationBuilderProps {
  mode: 'create' | 'edit';
  initialInvitation?: Invitation;
  initialFormValues?: InvitationFormValues;
  appliedTemplateName?: string;
}

const TIMEZONES = [
  'Asia/Kolkata',
  'Asia/Dubai',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
  'Asia/Singapore',
  'Australia/Sydney',
  'UTC',
];

function toDatetimeLocalValue(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function fromDatetimeLocalValue(val: string): string {
  if (!val) return '';
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return val;
  return d.toISOString();
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64);
}

export function InvitationBuilder({
  mode,
  initialInvitation,
  initialFormValues,
  appliedTemplateName,
}: InvitationBuilderProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<BuilderTab>('basics');
  const [editingLocale, setEditingLocale] = useState<LocaleCode>(
    initialInvitation?.default_locale ?? 'en'
  );
  const [previewLocale, setPreviewLocale] = useState<LocaleCode>(
    initialInvitation?.default_locale ?? 'en'
  );
  const [previewViewport, setPreviewViewport] = useState<'mobile' | 'desktop'>('mobile');
  const [mobilePane, setMobilePane] = useState<'editor' | 'preview'>('editor');
  const [saveMessage, setSaveMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(
    null
  );
  const [slugStatus, setSlugStatus] = useState<'idle' | 'checking' | 'available' | 'taken'>('idle');
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  const defaultValues: InvitationFormValues = initialFormValues
    ? initialFormValues
    : initialInvitation
    ? {
        id: initialInvitation.id,
        slug: initialInvitation.slug,
        category: initialInvitation.category,
        status: initialInvitation.status,
        master_theme: initialInvitation.master_theme,
        hero_image_url: initialInvitation.hero_image_url ?? '',
        motif_style: initialInvitation.motif_style,
        tradition: initialInvitation.tradition ?? undefined,
        region: initialInvitation.region ?? undefined,
        tier: initialInvitation.tier ?? 'signature',
        custom_domain: initialInvitation.custom_domain ?? '',
        custom_tokens: initialInvitation.custom_tokens ?? undefined,
        default_locale: initialInvitation.default_locale,
        supported_locales: initialInvitation.supported_locales,
        localized_content: {
          en: initialInvitation.localized_content.en ?? { title: '', date_summary: '' },
          hi: initialInvitation.localized_content.hi ?? { title: '', date_summary: '' },
          bn: initialInvitation.localized_content.bn ?? { title: '', date_summary: '' },
        },
        og_config: initialInvitation.og_config ?? {
          custom_tagline: '',
          show_date_badge: true,
          show_motif: true,
        },
        events: initialInvitation.events.map((e, idx) => ({
          id: e.id,
          sort_order: idx,
          event_type: e.event_type,
          start_at: e.start_at,
          end_at: e.end_at ?? '',
          timezone: e.timezone || 'Asia/Kolkata',
          venue_address: e.venue_address ?? '',
          maps_url: e.maps_url ?? '',
          latitude: e.latitude ?? null,
          longitude: e.longitude ?? null,
          contrast_preset: e.contrast_preset,
          card_image_url: e.card_image_url ?? '',
          custom_palette: e.custom_palette ?? undefined,
          localized_details: {
            en: e.localized_details.en ?? { title: '', venue_name: '' },
            hi: e.localized_details.hi ?? { title: '', venue_name: '' },
            bn: e.localized_details.bn ?? { title: '', venue_name: '' },
          },
        })),
      }
    : {
        slug: 'new-celebration-2026',
        category: 'wedding',
        status: 'draft',
        master_theme: 'minimalist-luxury',
        hero_image_url: '',
        motif_style: 'minimal-frame',
        custom_tokens: undefined,
        default_locale: 'en',
        supported_locales: ['en', 'hi'],
        localized_content: {
          en: {
            eyebrow: 'Together with their families',
            title: 'Priya & Rohan',
            subtitle: 'Invite you to celebrate their special day',
            host_line: 'Hosted by the Verma & Das Families',
            welcome_note: 'We look forward to celebrating with you.',
            date_summary: 'December 20, 2026 • Kolkata',
          },
          hi: {
            eyebrow: 'परिवार सहित सादर आमंत्रण',
            title: 'प्रिया एवं रोहन',
            subtitle: 'के शुभ उत्सव में पधारने का स्नेहभरा निमंत्रण',
            host_line: 'वर्मा एवं दास परिवार',
            welcome_note: 'आपके आगमन की प्रतीक्षा रहेगी।',
            date_summary: '20 दिसंबर 2026 • कोलकाता',
          },
          bn: { eyebrow: '', title: '', subtitle: '', host_line: '', welcome_note: '', date_summary: '' },
        },
        og_config: { custom_tagline: 'You Are Invited', show_date_badge: true, show_motif: true },
        events: [
          {
            sort_order: 0,
            event_type: 'haldi',
            start_at: '2026-12-20T04:30:00.000Z',
            end_at: '2026-12-20T07:30:00.000Z',
            timezone: 'Asia/Kolkata',
            venue_address: 'Alipore, Kolkata',
            maps_url: 'https://maps.google.com/?q=Kolkata',
            contrast_preset: 'haldi-marigold',
            localized_details: {
              en: {
                title: 'Haldi Ceremony',
                subtitle: 'Morning of turmeric & marigolds',
                venue_name: 'Garden Courtyard',
                dress_code: 'Yellow & Ivory',
                notes: '',
              },
              hi: {
                title: 'हल्दी समारोह',
                subtitle: 'गेंदे के फूलों की सुनहरी सुबह',
                venue_name: 'गार्डन कोर्टयार्ड',
                dress_code: 'पीला एवं सफेद',
                notes: '',
              },
              bn: { title: '', subtitle: '', venue_name: '', dress_code: '', notes: '' },
            },
          },
        ],
      };

  const form = useForm<InvitationFormValues>({
    resolver: zodResolver(invitationFormSchema),
    defaultValues,
    mode: 'onChange',
  });

  const { fields, append, remove, move } = useFieldArray({
    control: form.control,
    name: 'events',
  });

  const watched = form.watch();

  // Construct live preview Invitation object from form state
  const previewInvitation: Invitation = useMemo(
    () => ({
      id: watched.id || 'preview',
      slug: watched.slug || 'preview',
      category: watched.category,
      status: watched.status,
      master_theme: watched.master_theme,
      hero_image_url: watched.hero_image_url || null,
      motif_style: watched.motif_style,
      tradition: watched.tradition || null,
      region: watched.region || null,
      tier: watched.tier ?? 'signature',
      custom_domain: watched.custom_domain || null,
      custom_tokens: watched.custom_tokens ?? null,
      default_locale: watched.default_locale,
      supported_locales: watched.supported_locales,
      localized_content: watched.localized_content as Invitation['localized_content'],
      og_config: watched.og_config ?? {},
      preview_token: initialInvitation?.preview_token || 'preview',
      created_at: initialInvitation?.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
      events: (watched.events || []).map((e, idx) => ({
        id: e.id || `preview-ev-${idx}`,
        invitation_id: watched.id || 'preview',
        sort_order: idx,
        event_type: e.event_type || 'event',
        start_at: e.start_at || new Date().toISOString(),
        end_at: e.end_at || null,
        timezone: e.timezone || 'Asia/Kolkata',
        venue_address: e.venue_address || null,
        maps_url: e.maps_url || null,
        latitude: e.latitude ?? null,
        longitude: e.longitude ?? null,
        contrast_preset: e.contrast_preset || 'inherit',
        card_image_url: e.card_image_url || null,
        custom_palette: e.custom_palette ?? null,
        localized_details: e.localized_details as Invitation['events'][number]['localized_details'],
      })),
    }),
    [watched, initialInvitation]
  );

  const activeThemeTokens = MASTER_THEMES[watched.master_theme].tokens;
  const effectiveSurface = watched.custom_tokens?.bg_surface || activeThemeTokens.bgSurface;
  const effectivePrimaryInk = watched.custom_tokens?.text_primary || activeThemeTokens.textPrimary;
  const effectiveSecondaryInk =
    watched.custom_tokens?.text_secondary || activeThemeTokens.textSecondary;
  const effectiveAccent = watched.custom_tokens?.accent_primary || activeThemeTokens.accentPrimary;
  const effectiveOnAccent =
    watched.custom_tokens?.text_on_accent || activeThemeTokens.textOnAccent;

  const previewHero = resolveHeroContent(
    previewInvitation.localized_content,
    previewLocale,
    watched.default_locale
  );

  const toggleLocale = (code: LocaleCode) => {
    const current = watched.supported_locales || ['en'];
    const exists = current.includes(code);
    if (exists) {
      if (current.length === 1) return; // keep at least one
      const next = current.filter((c) => c !== code);
      form.setValue('supported_locales', next, { shouldDirty: true });
      if (watched.default_locale === code) {
        form.setValue('default_locale', next[0], { shouldDirty: true });
      }
      if (editingLocale === code) setEditingLocale(next[0]);
      if (previewLocale === code) setPreviewLocale(next[0]);
    } else {
      form.setValue('supported_locales', [...current, code], { shouldDirty: true });
    }
  };

  const handleCheckSlug = async () => {
    const s = form.getValues('slug');
    if (!s || s.length < 3) return;
    setSlugStatus('checking');
    const res = await checkSlugAction(s, watched.id);
    setSlugStatus(res.available ? 'available' : 'taken');
  };

  const onSubmit = (values: InvitationFormValues, overrideStatus?: Invitation['status']) => {
    setSaveMessage(null);
    const payload: InvitationFormValues = {
      ...values,
      status: overrideStatus ?? values.status,
      events: values.events.map((e, i) => ({ ...e, sort_order: i })),
    };

    startTransition(async () => {
      const res = await saveInvitationAction(payload);
      if (!res.ok) {
        setSaveMessage({ type: 'error', text: res.error || 'Could not save invitation.' });
        return;
      }
      setSaveMessage({
        type: 'ok',
        text:
          overrideStatus === 'published'
            ? `Published live at /${res.slug}`
            : `Saved changes for /${res.slug}`,
      });
      if (overrideStatus) {
        form.setValue('status', overrideStatus);
      }
      if (mode === 'create' && res.id) {
        router.replace(`/admin/invitations/${res.id}/edit`);
      } else {
        router.refresh();
      }
    });
  };

  const addNewEvent = () => {
    append({
      sort_order: fields.length,
      event_type: 'ceremony',
      start_at: '2026-12-20T12:30:00.000Z',
      end_at: '2026-12-20T16:00:00.000Z',
      timezone: 'Asia/Kolkata',
      venue_address: '',
      maps_url: '',
      contrast_preset: 'inherit',
      localized_details: {
        en: { title: 'New Event', subtitle: '', venue_name: 'Main Venue', dress_code: '', notes: '' },
        hi: { title: '', subtitle: '', venue_name: '', dress_code: '', notes: '' },
        bn: { title: '', subtitle: '', venue_name: '', dress_code: '', notes: '' },
      },
    });
  };

  const tabs: { id: BuilderTab; label: string; icon: typeof Globe2 }[] = [
    { id: 'basics', label: 'Basics & Languages', icon: Globe2 },
    { id: 'theme', label: 'Theme & Contrast', icon: Palette },
    { id: 'events', label: `Events (${fields.length})`, icon: Calendar },
    { id: 'whatsapp', label: 'WhatsApp Preview', icon: MessageCircle },
  ];

  const liveHref =
    watched.status === 'published' || watched.status === 'archived'
      ? `/${watched.slug}`
      : `/${watched.slug}?preview=${initialInvitation?.preview_token || ''}`;

  return (
    <div className="flex min-h-[calc(100vh-3.75rem)] flex-col">
      {/* Sticky Builder Action Bar */}
      <div className="sticky top-[3.75rem] z-30 border-b border-[#E5DED2] bg-white px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DED2] text-[#5C534A] hover:bg-[#F4EFE7]"
              title="Back to directory"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-semibold leading-tight">
                {previewHero.title || 'New Invitation'}
              </p>
              <p className="truncate font-mono text-[11px] text-[#5C534A]">
                /{watched.slug} • {STATUS_LABELS[watched.status]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mobile Editor/Preview Switch */}
            <div className="flex rounded-lg border border-[#E5DED2] bg-[#FAF8F5] p-0.5 lg:hidden">
              <button
                type="button"
                onClick={() => setMobilePane('editor')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  mobilePane === 'editor' ? 'bg-white shadow-xs text-[#1F1A17]' : 'text-[#5C534A]'
                }`}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setMobilePane('preview')}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  mobilePane === 'preview' ? 'bg-white shadow-xs text-[#1F1A17]' : 'text-[#5C534A]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                Preview
              </button>
            </div>

            {mode === 'edit' && (
              <Link
                href={liveHref}
                target="_blank"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5DED2] bg-white px-3 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7] hover:text-[#1F1A17]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Open Live</span>
              </Link>
            )}

            <button
              type="button"
              disabled={isPending}
              onClick={form.handleSubmit((vals) => onSubmit(vals))}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#1F1A17] bg-white px-4 text-xs font-semibold text-[#1F1A17] hover:bg-[#F4EFE7] disabled:opacity-60 cursor-pointer"
            >
              {isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>Save</span>
            </button>

            <button
              type="button"
              disabled={isPending}
              onClick={form.handleSubmit((vals) => onSubmit(vals, 'published'))}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#8C6828] px-4 text-xs font-semibold text-white hover:brightness-95 disabled:opacity-60 cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Publish</span>
            </button>
          </div>
        </div>

        {saveMessage && (
          <div
            className={`mx-auto mt-2 max-w-[1600px] rounded-lg px-3 py-1.5 text-xs font-medium ${
              saveMessage.type === 'ok'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {saveMessage.text}
          </div>
        )}
      </div>

      {/* Split-Screen Workspace */}
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 lg:grid-cols-12">
        {/* LEFT PANE (60% / 7 cols on Desktop) — Editor */}
        <div
          className={`border-r border-[#E5DED2] bg-[#FAF8F5] lg:col-span-7 ${
            mobilePane === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-[#E5DED2] bg-white px-3 sm:px-5">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-3 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'border-[#8C6828] text-[#8C6828]'
                      : 'border-transparent text-[#5C534A] hover:text-[#1F1A17]'
                  }`}
                >
                  <tab.icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-6 p-4 sm:p-6">
            {/* TAB 1: BASICS & LANGUAGES */}
            {activeTab === 'basics' && (
              <>
                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <h2 className="text-sm font-bold text-[#1F1A17]">URL Slug, Category &amp; Status</h2>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Custom Slug
                      </label>
                      <div className="flex gap-2">
                        <div className="flex flex-1 items-center overflow-hidden rounded-xl border border-[#DDD4C6] bg-[#FAF8F5]">
                          <span className="border-r border-[#DDD4C6] px-3 text-xs font-mono text-[#8C7F70]">
                            /
                          </span>
                          <input
                            {...form.register('slug')}
                            onBlur={(e) => {
                              form.setValue('slug', slugify(e.target.value), { shouldValidate: true });
                              handleCheckSlug();
                            }}
                            className="h-10 w-full bg-transparent px-3 font-mono text-sm outline-none"
                            placeholder="aarav-and-meera"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleCheckSlug}
                          className="h-10 rounded-xl border border-[#DDD4C6] bg-white px-3 text-xs font-semibold hover:bg-[#F4EFE7] cursor-pointer"
                        >
                          {slugStatus === 'checking' ? '…' : 'Check'}
                        </button>
                      </div>
                      {form.formState.errors.slug && (
                        <p className="mt-1 text-xs text-red-600">{form.formState.errors.slug.message}</p>
                      )}
                      {slugStatus === 'available' && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-emerald-700">
                          <Check className="h-3 w-3" /> Slug is available
                        </p>
                      )}
                      {slugStatus === 'taken' && (
                        <p className="mt-1 text-xs text-red-600">This slug is already in use.</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">Category</label>
                      <select
                        {...form.register('category')}
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      >
                        {INVITATION_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {CATEGORY_LABELS[c]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">Status</label>
                      <select
                        {...form.register('status')}
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      >
                        {INVITATION_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </section>

                {/* Enabled Languages */}
                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-[#1F1A17]">Languages &amp; Default Locale</h2>
                    <div className="flex flex-wrap gap-2">
                      {LOCALE_CODES.map((code) => {
                        const enabled = watched.supported_locales.includes(code);
                        return (
                          <button
                            key={code}
                            type="button"
                            onClick={() => toggleLocale(code)}
                            className={`rounded-full border px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                              enabled
                                ? 'border-[#8C6828] bg-[#8C6828] text-white'
                                : 'border-[#DDD4C6] bg-[#FAF8F5] text-[#5C534A]'
                            }`}
                          >
                            {DICTIONARIES[code].localeName} ({code.toUpperCase()})
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Translation Tabs */}
                  <div className="flex gap-1 border-b border-[#E5DED2]">
                    {watched.supported_locales.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setEditingLocale(code);
                          setPreviewLocale(code);
                        }}
                        className={`rounded-t-lg px-4 py-2 text-xs font-semibold cursor-pointer ${
                          editingLocale === code
                            ? 'bg-[#F4EFE7] text-[#1F1A17] border border-b-0 border-[#E5DED2]'
                            : 'text-[#5C534A] hover:text-[#1F1A17]'
                        }`}
                      >
                        {DICTIONARIES[code].localeName}
                        {watched.default_locale === code ? ' ★' : ''}
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Eyebrow / Top Line ({editingLocale.toUpperCase()})
                      </label>
                      <input
                        {...form.register(`localized_content.${editingLocale}.eyebrow`)}
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                        placeholder="Together with their families"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Date &amp; City Summary ({editingLocale.toUpperCase()})
                      </label>
                      <input
                        {...form.register(`localized_content.${editingLocale}.date_summary`)}
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                        placeholder="December 12–14, 2026 • Kolkata"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Display Title ({editingLocale.toUpperCase()})
                      </label>
                      <input
                        {...form.register(`localized_content.${editingLocale}.title`)}
                        className="h-11 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-base font-semibold outline-none focus:border-[#8C6828]"
                        placeholder="Aarav & Meera"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Subtitle ({editingLocale.toUpperCase()})
                      </label>
                      <input
                        {...form.register(`localized_content.${editingLocale}.subtitle`)}
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                        placeholder="Cordially invite you to celebrate their wedding"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Host Line ({editingLocale.toUpperCase()})
                      </label>
                      <input
                        {...form.register(`localized_content.${editingLocale}.host_line`)}
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                        placeholder="Hosted by the Sharma & Sen Families"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Welcome Note ({editingLocale.toUpperCase()})
                      </label>
                      <textarea
                        rows={3}
                        {...form.register(`localized_content.${editingLocale}.welcome_note`)}
                        className="w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] p-3 text-sm outline-none focus:border-[#8C6828]"
                        placeholder="A short warm message displayed in the footer…"
                      />
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* TAB 2: THEME & CONTRAST */}
            {activeTab === 'theme' && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D8C7A8] bg-[#FFFDF8] px-4 py-3">
                  <div>
                    <p className="text-xs font-bold text-[#1F1A17]">
                      {appliedTemplateName
                        ? `Template active: ${appliedTemplateName}`
                        : 'Want more fonts & designs?'}
                    </p>
                    <p className="text-[11px] text-[#5C534A]">
                      Choose from 108 curated templates with 28 Google Font pairings &amp; 12 layouts.
                    </p>
                  </div>
                  <Link
                    href="/templates"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#5C111E] px-4 text-xs font-semibold text-[#F8E29E] hover:bg-[#460B16]"
                  >
                    Browse 108 Templates
                  </Link>
                </div>

                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <h2 className="text-sm font-bold text-[#1F1A17]">Master Theme</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {MASTER_THEME_LIST.map((theme) => {
                      const selected = watched.master_theme === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() =>
                            form.setValue('master_theme', theme.id as MasterThemeId, {
                              shouldDirty: true,
                            })
                          }
                          className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                            selected ? 'border-[#8C6828] ring-2 ring-[#8C6828]/20' : 'border-transparent hover:border-[#C9BBA5]'
                          }`}
                          style={{
                            backgroundColor: theme.tokens.bgSurface,
                            color: theme.tokens.textPrimary,
                            boxShadow: 'inset 0 0 0 1px ' + theme.tokens.borderSubtle,
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-xl font-semibold">{theme.name}</span>
                            <span
                              className="h-5 w-5 rounded-full border border-black/10"
                              style={{ backgroundColor: theme.tokens.accentPrimary }}
                            />
                          </div>
                          <p
                            className="mt-1 text-xs"
                            style={{ color: theme.tokens.textSecondary }}
                          >
                            {theme.occasions}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <div>
                    <h2 className="text-sm font-bold text-[#1F1A17]">Wedding Tradition</h2>
                    <p className="mt-0.5 text-xs text-[#8A8073]">
                      Pick a tradition to auto-apply its sacred motif, master theme &amp;
                      ceremony palette — the animated couple &amp; card transitions follow suit.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {TRADITION_LIST.map((tr) => {
                      const selected = watched.tradition === tr.id;
                      return (
                        <button
                          key={tr.id}
                          type="button"
                          onClick={() => {
                            form.setValue('tradition', tr.id as Tradition, { shouldDirty: true });
                            // Auto-apply the tradition's recommended motif + theme.
                            form.setValue('motif_style', tr.motif, { shouldDirty: true });
                            form.setValue('master_theme', tr.masterTheme, { shouldDirty: true });
                          }}
                          className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                            selected
                              ? 'border-[#8C6828] ring-2 ring-[#8C6828]/20'
                              : 'border-transparent bg-[#FAF8F5] hover:border-[#C9BBA5]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                              style={{
                                backgroundColor: MASTER_THEMES[tr.masterTheme].tokens.accentPrimary,
                              }}
                            />
                            <span className="font-display text-base font-semibold text-[#1F1A17]">
                              {tr.label}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#5C534A]">{tr.tagline}</p>
                        </button>
                      );
                    })}
                  </div>
                  <div className="border-t border-[#EFE9DE] pt-4">
                    <label
                      htmlFor="invitation-region"
                      className="block text-xs font-semibold text-[#1F1A17]"
                    >
                      Regional Heritage (optional, separate from religion)
                    </label>
                    <p className="mt-0.5 text-[11px] text-[#8A8073]">
                      Pair any religion with regional styling such as South Indian, Bengali, Marathi, Punjabi, or Goan.
                    </p>
                    <select
                      id="invitation-region"
                      value={watched.region ?? ''}
                      onChange={(e) =>
                        form.setValue(
                          'region',
                          (e.target.value || undefined) as Region | undefined,
                          { shouldDirty: true }
                        )
                      }
                      className="mt-2 h-10 w-full max-w-xs rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                    >
                      <option value="">Not specified</option>
                      {REGIONS.map((reg) => (
                        <option key={reg} value={reg}>
                          {REGION_LABELS[reg]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="border-t border-[#EFE9DE] pt-4">
                    <p className="text-xs font-semibold text-[#1F1A17]">
                      Plan Tier (enforced server-side)
                    </p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      {TIER_LIST.map((t) => {
                        const selected = (watched.tier ?? 'signature') === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() =>
                              form.setValue('tier', t.id as Tier, { shouldDirty: true })
                            }
                            className={`rounded-xl border-2 p-3 text-left transition cursor-pointer ${
                              selected
                                ? 'border-[#7B112D] bg-[#FBF6EC]'
                                : 'border-transparent bg-[#FAF8F5] hover:border-[#C9BBA5]'
                            }`}
                          >
                            <span className="text-xs font-bold uppercase tracking-wider text-[#7B112D]">
                              {t.label}
                            </span>
                            <p className="mt-1 text-[11px] leading-snug text-[#5C534A]">
                              {t.tagline}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                    {(watched.tier ?? 'signature') === 'bespoke' && (
                      <div className="mt-3">
                        <label
                          htmlFor="custom-domain"
                          className="block text-xs font-semibold text-[#1F1A17]"
                        >
                          Custom Domain (Bespoke)
                        </label>
                        <input
                          id="custom-domain"
                          type="text"
                          placeholder="e.g. riyaandarjun.com"
                          value={watched.custom_domain ?? ''}
                          onChange={(e) =>
                            form.setValue('custom_domain', e.target.value, { shouldDirty: true })
                          }
                          className="mt-1.5 h-10 w-full max-w-sm rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#7B112D]"
                        />
                      </div>
                    )}
                  </div>
                </section>

                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <h2 className="text-sm font-bold text-[#1F1A17]">Motif Overlay &amp; Hero Image</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Decorative SVG Motif
                      </label>
                      <select
                        value={watched.motif_style}
                        onChange={(e) =>
                          form.setValue('motif_style', e.target.value as MotifStyle, {
                            shouldDirty: true,
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      >
                        {MOTIF_OPTIONS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Hero Image URL (optional)
                      </label>
                      <input
                        {...form.register('hero_image_url')}
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                        placeholder="https://images.unsplash.com/..."
                      />
                    </div>
                  </div>
                </section>

                {/* Optional Custom Color Overrides + WCAG Contrast Guardrail */}
                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-bold text-[#1F1A17]">
                        Custom Color Overrides &amp; WCAG Guardrail
                      </h2>
                      <p className="text-xs text-[#5C534A]">
                        Leave blank to use verified theme defaults. Low-contrast combinations are flagged live.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => form.setValue('custom_tokens', undefined, { shouldDirty: true })}
                      className="text-xs font-semibold text-[#8C6828] hover:underline cursor-pointer"
                    >
                      Reset to Theme Defaults
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {(
                      [
                        ['bg_surface', 'Surface BG', activeThemeTokens.bgSurface],
                        ['text_primary', 'Primary Ink', activeThemeTokens.textPrimary],
                        ['text_secondary', 'Secondary Ink', activeThemeTokens.textSecondary],
                        ['accent_primary', 'Accent / CTA BG', activeThemeTokens.accentPrimary],
                        ['text_on_accent', 'CTA Text Ink', activeThemeTokens.textOnAccent],
                        ['bg_page', 'Outer Page BG', activeThemeTokens.bgPage],
                      ] as const
                    ).map(([key, label, fallback]) => (
                      <div key={key}>
                        <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                          {label}
                        </label>
                        <div className="flex items-center gap-2 rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-2.5 py-1.5">
                          <input
                            type="color"
                            value={watched.custom_tokens?.[key] || fallback}
                            onChange={(e) =>
                              form.setValue(`custom_tokens.${key}`, e.target.value.toUpperCase(), {
                                shouldDirty: true,
                              })
                            }
                            className="h-7 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                          />
                          <input
                            type="text"
                            value={watched.custom_tokens?.[key] || ''}
                            placeholder={fallback}
                            onChange={(e) =>
                              form.setValue(`custom_tokens.${key}`, e.target.value, {
                                shouldDirty: true,
                              })
                            }
                            className="w-full bg-transparent font-mono text-xs uppercase outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 pt-2">
                    <ContrastChecker
                      label="Primary Text on Surface"
                      foregroundHex={effectivePrimaryInk}
                      backgroundHex={effectiveSurface}
                      onAutoFix={(hex) =>
                        form.setValue('custom_tokens.text_primary', hex, { shouldDirty: true })
                      }
                    />
                    <ContrastChecker
                      label="Secondary Text on Surface"
                      foregroundHex={effectiveSecondaryInk}
                      backgroundHex={effectiveSurface}
                      onAutoFix={(hex) =>
                        form.setValue('custom_tokens.text_secondary', hex, { shouldDirty: true })
                      }
                    />
                    <ContrastChecker
                      label="Button Text on Accent"
                      foregroundHex={effectiveOnAccent}
                      backgroundHex={effectiveAccent}
                      onAutoFix={(hex) =>
                        form.setValue('custom_tokens.text_on_accent', hex, { shouldDirty: true })
                      }
                    />
                  </div>
                </section>
              </>
            )}

            {/* TAB 3: EVENT SCHEDULE */}
            {activeTab === 'events' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-[#1F1A17]">Multi-Event Schedule</h2>
                    <p className="text-xs text-[#5C534A]">
                      Drag handles or use arrows to reorder. Editing language:{' '}
                      <strong>{DICTIONARIES[editingLocale].localeName}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addNewEvent}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#1F1A17] px-4 text-xs font-semibold text-white hover:bg-[#3A312B] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Event
                  </button>
                </div>

                {/* Locale Switcher Pill inside Event tab */}
                <div className="flex flex-wrap gap-1.5">
                  {watched.supported_locales.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setEditingLocale(code);
                        setPreviewLocale(code);
                      }}
                      className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                        editingLocale === code
                          ? 'bg-[#8C6828] text-white'
                          : 'border border-[#DDD4C6] bg-white text-[#5C534A]'
                      }`}
                    >
                      {DICTIONARIES[code].localeName}
                    </button>
                  ))}
                </div>

                {fields.map((field, index) => {
                  const presetId = watched.events?.[index]?.contrast_preset || 'inherit';
                  const presetObj = CONTRAST_PRESET_LIST.find((p) => p.id === presetId);

                  return (
                    <div
                      key={field.id}
                      draggable
                      onDragStart={() => setDragIndex(index)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragIndex !== null && dragIndex !== index) {
                          move(dragIndex, index);
                        }
                        setDragIndex(null);
                      }}
                      className={`rounded-2xl border bg-white p-4 sm:p-5 space-y-4 transition ${
                        dragIndex === index
                          ? 'border-[#8C6828] opacity-60'
                          : 'border-[#E5DED2]'
                      }`}
                    >
                      {/* Event Card Header Controls */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE9DE] pb-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="cursor-grab text-[#8C7F70] hover:text-[#1F1A17]"
                            title="Drag to reorder"
                          >
                            <GripVertical className="h-4 w-4" />
                          </span>
                          <span className="rounded-full bg-[#F4EFE7] px-2.5 py-0.5 text-[11px] font-bold text-[#5C534A]">
                            #{index + 1}
                          </span>
                          <span className="text-sm font-bold text-[#1F1A17]">
                            {watched.events?.[index]?.localized_details?.en?.title ||
                              watched.events?.[index]?.event_type ||
                              'Event'}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => move(index, index - 1)}
                            className="rounded-lg border border-[#E5DED2] p-1.5 text-[#5C534A] hover:bg-[#F4EFE7] disabled:opacity-35 cursor-pointer"
                            title="Move up"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={index === fields.length - 1}
                            onClick={() => move(index, index + 1)}
                            className="rounded-lg border border-[#E5DED2] p-1.5 text-[#5C534A] hover:bg-[#F4EFE7] disabled:opacity-35 cursor-pointer"
                            title="Move down"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="rounded-lg border border-[#E5DED2] p-1.5 text-[#8F3B3B] hover:bg-red-50 cursor-pointer"
                            title="Remove event"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Event Core Fields */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Event Title ({editingLocale.toUpperCase()})
                          </label>
                          <input
                            {...form.register(
                              `events.${index}.localized_details.${editingLocale}.title`
                            )}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                            placeholder="Haldi Ceremony"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Event Type Key
                          </label>
                          <input
                            {...form.register(`events.${index}.event_type`)}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                            placeholder="haldi / mehendi / reception / keynote"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Subtitle ({editingLocale.toUpperCase()})
                          </label>
                          <input
                            {...form.register(
                              `events.${index}.localized_details.${editingLocale}.subtitle`
                            )}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                            placeholder="Short tagline for this ceremony"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Start Date &amp; Time
                          </label>
                          <input
                            type="datetime-local"
                            value={toDatetimeLocalValue(watched.events?.[index]?.start_at)}
                            onChange={(e) =>
                              form.setValue(
                                `events.${index}.start_at`,
                                fromDatetimeLocalValue(e.target.value),
                                { shouldDirty: true }
                              )
                            }
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#8C6828]"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            End Date &amp; Time
                          </label>
                          <input
                            type="datetime-local"
                            value={toDatetimeLocalValue(watched.events?.[index]?.end_at)}
                            onChange={(e) =>
                              form.setValue(
                                `events.${index}.end_at`,
                                fromDatetimeLocalValue(e.target.value),
                                { shouldDirty: true }
                              )
                            }
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#8C6828]"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Timezone (IANA)
                          </label>
                          <select
                            {...form.register(`events.${index}.timezone`)}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs outline-none"
                          >
                            {TIMEZONES.map((tz) => (
                              <option key={tz} value={tz}>
                                {tz}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Venue Name ({editingLocale.toUpperCase()})
                          </label>
                          <input
                            {...form.register(
                              `events.${index}.localized_details.${editingLocale}.venue_name`
                            )}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                            placeholder="Poolside Courtyard, Taj Bengal"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Full Address
                          </label>
                          <input
                            {...form.register(`events.${index}.venue_address`)}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                            placeholder="34B, Belvedere Road, Alipore, Kolkata"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Google Maps URL
                          </label>
                          <input
                            {...form.register(`events.${index}.maps_url`)}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                            placeholder="https://maps.google.com/?q=..."
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Dress Code ({editingLocale.toUpperCase()})
                          </label>
                          <input
                            {...form.register(
                              `events.${index}.localized_details.${editingLocale}.dress_code`
                            )}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                            placeholder="Shades of Yellow & Ivory"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                            Notes ({editingLocale.toUpperCase()})
                          </label>
                          <input
                            {...form.register(
                              `events.${index}.localized_details.${editingLocale}.notes`
                            )}
                            className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                            placeholder="Valet parking at Gate 2"
                          />
                        </div>
                      </div>

                      {/* Per-Event Contrast Preset Swatches */}
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <label className="text-xs font-semibold text-[#5C534A]">
                            Per-Event Surface Contrast Preset
                          </label>
                          <span className="text-[11px] font-semibold text-[#8C6828]">
                            {presetObj?.name}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {CONTRAST_PRESET_LIST.map((preset) => {
                            const selected = presetId === preset.id;
                            const bg = preset.tokens?.bgSurface ?? activeThemeTokens.bgSurface;
                            const fg = preset.tokens?.textPrimary ?? activeThemeTokens.textPrimary;
                            const accent =
                              preset.tokens?.accentPrimary ?? activeThemeTokens.accentPrimary;

                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() =>
                                  form.setValue(
                                    `events.${index}.contrast_preset`,
                                    preset.id as ContrastPresetId,
                                    { shouldDirty: true }
                                  )
                                }
                                className={`inline-flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                                  selected
                                    ? 'border-[#8C6828] ring-2 ring-[#8C6828]/25'
                                    : 'border-[#E5DED2] hover:border-[#B6A58B]'
                                }`}
                                style={{ backgroundColor: bg, color: fg }}
                                title={preset.bestFor}
                              >
                                <span
                                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                                  style={{ backgroundColor: accent }}
                                />
                                <span>{preset.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 4: WHATSAPP PREVIEW */}
            {activeTab === 'whatsapp' && (
              <div className="space-y-5">
                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <h2 className="text-sm font-bold text-[#1F1A17]">
                    Open Graph / WhatsApp Card Settings
                  </h2>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                      Card Eyebrow Tagline
                    </label>
                    <input
                      {...form.register('og_config.custom_tagline')}
                      className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
                      placeholder="e.g., Wedding Celebration • Kolkata"
                    />
                  </div>
                </section>

                <WhatsAppPreview
                  slug={watched.slug}
                  title={previewHero.title}
                  subtitle={previewHero.subtitle || ''}
                  dateSummary={previewHero.date_summary || ''}
                  tagline={watched.og_config?.custom_tagline || previewHero.eyebrow}
                  masterTheme={watched.master_theme}
                  activeLocale={previewLocale}
                />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANE (40% / 5 cols on Desktop) — Live Viewport Preview */}
        <div
          className={`flex flex-col bg-[#EDE8DF] lg:col-span-5 ${
            mobilePane === 'editor' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Preview Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCD4C6] bg-[#F4EFE7] px-4 py-2.5">
            <div className="flex items-center gap-1 rounded-lg border border-[#DCD4C6] bg-white p-0.5">
              <button
                type="button"
                onClick={() => setPreviewViewport('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  previewViewport === 'mobile'
                    ? 'bg-[#1F1A17] text-white'
                    : 'text-[#5C534A] hover:text-[#1F1A17]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>390px</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewViewport('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  previewViewport === 'desktop'
                    ? 'bg-[#1F1A17] text-white'
                    : 'text-[#5C534A] hover:text-[#1F1A17]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
            </div>

            <div className="flex items-center gap-1">
              {watched.supported_locales.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setPreviewLocale(code)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    previewLocale === code
                      ? 'bg-[#8C6828] text-white'
                      : 'border border-[#DCD4C6] bg-white text-[#5C534A]'
                  }`}
                >
                  {DICTIONARIES[code].shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Live Framed Preview */}
          <div className="flex flex-1 items-start justify-center overflow-auto p-4 sm:p-6">
            <div
              className={`overflow-y-auto overflow-x-hidden rounded-[1.75rem] border-[6px] border-[#1F1A17] bg-white shadow-2xl transition-all duration-300 ${
                previewViewport === 'mobile'
                  ? 'w-[390px] max-w-full h-[760px]'
                  : 'w-full h-[760px]'
              }`}
            >
              <InvitationView
                invitation={previewInvitation}
                initialLocale={previewLocale}
                forcedLocale={previewLocale}
                previewMode
                previewViewport={previewViewport}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
