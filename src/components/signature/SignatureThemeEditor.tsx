'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  CopyPlus,
  DoorOpen,
  ExternalLink,
  ImagePlus,
  Loader2,
  MailOpen,
  MapPin,
  Monitor,
  Palette,
  Plus,
  RotateCcw,
  Save,
  Smartphone,
  Sparkles,
  Theater,
  Trash2,
  Users,
} from 'lucide-react';
import type {
  OpeningType,
  ScratchEffect,
  SignatureTheme,
} from '@/lib/signature-themes/registry';
import { FONT_PAIRINGS, FONT_PAIRING_MAP } from '@/lib/templates/fonts';
import { getContrastRatio, pickBestInk, autoFixContrast, hexToRgba } from '@/lib/themes/contrast';
import { DynamicFontLoader } from '@/components/templates/DynamicFontLoader';
import { TemplateMotifSvg } from '@/components/templates/TemplateMotifSvg';

type EditorTab = 'couple' | 'style' | 'families' | 'rituals' | 'events' | 'venue';

interface SignatureThemeEditorProps {
  initialTheme: SignatureTheme;
  initiallyCustomized: boolean;
}

const MOTIF_CHOICES: SignatureTheme['motif'][] = [
  'mandala',
  'arch-jali',
  'floral',
  'botanical',
  'art-deco',
  'stars',
  'minimal-frame',
];

export function SignatureThemeEditor({
  initialTheme,
  initiallyCustomized,
}: SignatureThemeEditorProps) {
  const [tab, setTab] = useState<EditorTab>('couple');
  const [viewport, setViewport] = useState<'mobile' | 'desktop'>('mobile');
  const [mobilePane, setMobilePane] = useState<'editor' | 'preview'>('editor');

  const [draft, setDraft] = useState<SignatureTheme>(initialTheme);
  const [fontId, setFontId] = useState<string>(initialTheme.fontPairing.id);
  const [customized, setCustomized] = useState(initiallyCustomized);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  const activeFont = useMemo(
    () => FONT_PAIRING_MAP.get(fontId) ?? draft.fontPairing,
    [fontId, draft.fontPairing]
  );

  // Live recomputed ink/contrast preview
  const livePalette = useMemo(() => {
    const bgSurface = draft.palette.bgSurface;
    const accentPrimary = draft.palette.accentPrimary;
    const textPrimary = pickBestInk(bgSurface, '#1B1512', '#FAF6EE');
    const textSecondary = autoFixContrast(
      draft.isDark ? '#DCD0BC' : '#57483F',
      bgSurface,
      4.5
    );
    const textOnAccent = pickBestInk(accentPrimary, '#1A130F', '#FFFFFF');
    return {
      ...draft.palette,
      textPrimary,
      textSecondary,
      textOnAccent,
      bgElevated: draft.isDark ? hexToRgba(textPrimary, 0.08) : hexToRgba(accentPrimary, 0.08),
      borderSubtle: hexToRgba(accentPrimary, draft.isDark ? 0.34 : 0.28),
    };
  }, [draft.palette, draft.isDark]);

  const bodyRatio = getContrastRatio(livePalette.textPrimary, livePalette.bgSurface);
  const ctaRatio = getContrastRatio(livePalette.textOnAccent, livePalette.accentPrimary);

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      const payload = {
        name: draft.name,
        subtitle: draft.subtitle,
        openingType: draft.openingType,
        openingLabel: draft.openingLabel,
        openingCta: draft.openingCta,
        scratchEffect: draft.scratchEffect,
        fontPairingId: fontId,
        isDark: draft.isDark,
        motif: draft.motif,
        palette: livePalette,
        blessing: draft.blessing,
        couple: draft.couple,
        families: draft.families,
        ritualGuide: draft.ritualGuide,
        etiquette: draft.etiquette,
        events: draft.events,
        venue: draft.venue,
        galleryCaptions: draft.galleryCaptions,
      };
      const res = await fetch(`/api/signature-themes/${encodeURIComponent(draft.slug)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: 'error', text: data?.error || 'Could not save changes.' });
        return;
      }
      setCustomized(true);
      setStatusMsg({
        type: 'ok',
        text: `Saved! Your changes are now live at /signature-themes/${draft.slug}`,
      });
    } catch {
      setStatusMsg({ type: 'error', text: 'Network error while saving.' });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm(`Reset "${draft.name}" back to its default design and sample text?`)) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      await fetch(`/api/signature-themes/${encodeURIComponent(draft.slug)}`, {
        method: 'DELETE',
      });
      const res = await fetch(`/api/signature-themes/${encodeURIComponent(draft.slug)}`);
      const data = await res.json();
      if (data?.theme) {
        setDraft(data.theme);
        setFontId(data.theme.fontPairing.id);
      }
      setCustomized(false);
      setStatusMsg({ type: 'ok', text: 'Reset to factory defaults.' });
    } finally {
      setSaving(false);
    }
  };

  const setOpeningType = (type: OpeningType) => {
    const labelMap: Record<OpeningType, { label: string; cta: string }> = {
      doors: { label: 'Carved Temple Doors', cta: 'Tap Seal to Open Doors' },
      curtains: { label: 'Velvet Drape Curtains', cta: 'Part the Velvet Curtains' },
      envelope: { label: 'Wax-Sealed Envelope', cta: 'Break Wax Seal to Open' },
    };
    setDraft((d) => ({
      ...d,
      openingType: type,
      openingLabel: labelMap[type].label,
      openingCta: labelMap[type].cta,
    }));
  };

  const handleAddGalleryFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setDraft((d) => ({
            ...d,
            galleryCaptions: [
              { url: reader.result as string, caption: file.name.replace(/\.[^.]+$/, '') },
              ...d.galleryCaptions,
            ],
          }));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const tabs: { id: EditorTab; label: string; icon: typeof Sparkles }[] = [
    { id: 'couple', label: 'Couple & Opening', icon: Sparkles },
    { id: 'style', label: 'Style & Fonts', icon: Palette },
    { id: 'families', label: 'Families', icon: Users },
    { id: 'rituals', label: 'Rituals', icon: BookOpen },
    { id: 'events', label: `Events (${draft.events.length})`, icon: Calendar },
    { id: 'venue', label: 'Venue & Photos', icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1F1A17]">
      <DynamicFontLoader pairings={[activeFont]} />

      {/* Sticky Top Action Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5DED2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1600px] flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/signature-themes"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DED2] text-[#5C534A] hover:bg-[#F4EFE7]"
              title="Back to Signature Themes"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate font-display text-xl font-bold leading-tight">
                  Edit {draft.name}
                </h1>
                {customized && (
                  <span className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800 sm:inline">
                    Customized
                  </span>
                )}
              </div>
              <p className="truncate text-[11px] text-[#5C534A]">
                /signature-themes/{draft.slug} • {draft.traditionLabel}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile Edit / Preview toggle */}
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
                className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  mobilePane === 'preview' ? 'bg-white shadow-xs text-[#1F1A17]' : 'text-[#5C534A]'
                }`}
              >
                Preview
              </button>
            </div>

            {customized && (
              <button
                type="button"
                disabled={saving}
                onClick={handleReset}
                className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E5DED2] bg-white px-3 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7] sm:inline-flex cursor-pointer"
                title="Reset theme to defaults"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}

            <Link
              href={`/admin/invitations/new?template=signature:${encodeURIComponent(draft.slug)}`}
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E5DED2] bg-white px-3 text-xs font-semibold text-[#1F1A17] hover:bg-[#F4EFE7] md:inline-flex"
              title="Clone this theme into a new client invitation in Studio"
            >
              <CopyPlus className="h-3.5 w-3.5 text-[#8C6828]" />
              Clone to Studio
            </Link>

            <Link
              href={`/signature-themes/${draft.slug}`}
              target="_blank"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E5DED2] bg-white px-3 text-xs font-semibold text-[#1F1A17] hover:bg-[#F4EFE7] sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Live
            </Link>

            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#5C111E] px-5 text-xs font-semibold text-[#F8E29E] shadow-xs transition hover:bg-[#460B16] disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              <span>{saving ? 'Saving…' : 'Save Changes'}</span>
            </button>
          </div>
        </div>

        {statusMsg && (
          <div
            className={`mx-auto max-w-[1600px] border-t px-4 py-2 text-xs font-medium sm:px-6 ${
              statusMsg.type === 'ok'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {statusMsg.text}
          </div>
        )}
      </header>

      {/* Split Workspace */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
        {/* LEFT PANE: Editor Tabs */}
        <div
          className={`border-r border-[#E5DED2] bg-[#FAF8F5] lg:col-span-7 ${
            mobilePane === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="flex overflow-x-auto border-b border-[#E5DED2] bg-white px-3 sm:px-5">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3.5 py-3 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'border-[#5C111E] text-[#5C111E]'
                      : 'border-transparent text-[#5C534A] hover:text-[#1F1A17]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-5 p-4 sm:p-6">
            {/* TAB 1: COUPLE & OPENING */}
            {tab === 'couple' && (
              <>
                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <h2 className="text-sm font-bold text-[#1F1A17]">Opening Ritual &amp; Scratch Burst</h2>

                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        ['doors', 'Temple Doors', DoorOpen],
                        ['curtains', 'Velvet Curtains', Theater],
                        ['envelope', 'Wax Envelope', MailOpen],
                      ] as const
                    ).map(([type, label, Icon]) => {
                      const active = draft.openingType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOpeningType(type)}
                          className={`flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                            active
                              ? 'border-[#5C111E] bg-[#5C111E] text-[#F8E29E]'
                              : 'border-[#E5DED2] bg-[#FAF8F5] text-[#5C534A] hover:border-[#C69436]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Opening Button Text
                      </label>
                      <input
                        value={draft.openingCta}
                        onChange={(e) => setDraft({ ...draft, openingCta: e.target.value })}
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Scratch Reveal Effect
                      </label>
                      <select
                        value={draft.scratchEffect}
                        onChange={(e) =>
                          setDraft({ ...draft, scratchEffect: e.target.value as ScratchEffect })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      >
                        <option value="fireworks">Fireworks Burst</option>
                        <option value="pearls">Rising Pearls</option>
                        <option value="gold-dust">Gold Dust Sparkles</option>
                      </select>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-4">
                  <h2 className="text-sm font-bold text-[#1F1A17]">Couple &amp; Date Details</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Display Couple Title
                      </label>
                      <input
                        value={draft.couple.display}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            couple: { ...draft.couple, display: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm font-semibold outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Wax Seal Monogram
                      </label>
                      <input
                        value={draft.couple.monogram}
                        maxLength={5}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            couple: { ...draft.couple, monogram: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm font-mono uppercase outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Invitation Tagline
                      </label>
                      <input
                        value={draft.couple.tagline}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            couple: { ...draft.couple, tagline: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Wedding Date (Display)
                      </label>
                      <input
                        value={draft.couple.dateDisplay}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            couple: { ...draft.couple, dateDisplay: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Day of Week
                      </label>
                      <input
                        value={draft.couple.dayOfWeek}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            couple: { ...draft.couple, dayOfWeek: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Muhurtham / Time Label
                      </label>
                      <input
                        value={draft.couple.muhurthamLabel}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            couple: { ...draft.couple, muhurthamLabel: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        City
                      </label>
                      <input
                        value={draft.couple.city}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            couple: { ...draft.couple, city: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Sacred Blessing (Script)
                      </label>
                      <input
                        value={draft.blessing.script}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            blessing: { ...draft.blessing, script: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        Blessing Translation
                      </label>
                      <input
                        value={draft.blessing.translation}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            blessing: { ...draft.blessing, translation: e.target.value },
                          })
                        }
                        className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                      />
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* TAB 2: STYLE & FONTS */}
            {tab === 'style' && (
              <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                      Font Pairing (28 Options)
                    </label>
                    <select
                      value={fontId}
                      onChange={(e) => setFontId(e.target.value)}
                      className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                    >
                      {FONT_PAIRINGS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label} ({p.vibe})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                      Background Motif Pattern
                    </label>
                    <select
                      value={draft.motif}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          motif: e.target.value as SignatureTheme['motif'],
                        })
                      }
                      className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm capitalize outline-none"
                    >
                      {MOTIF_CHOICES.map((m) => (
                        <option key={m} value={m}>
                          {m.replace('-', ' ')}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1F1A17] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.isDark}
                    onChange={(e) => setDraft({ ...draft, isDark: e.target.checked })}
                    className="h-4 w-4 accent-[#5C111E]"
                  />
                  Dark Theme Mode (automatically adjusts readable text inks)
                </label>

                <div className="grid gap-3 sm:grid-cols-3">
                  {(
                    [
                      ['bgPage', 'Outer Page BG'],
                      ['bgSurface', 'Card Surface BG'],
                      ['accentPrimary', 'Accent / CTA'],
                      ['doorPrimary', 'Door / Curtain / Env'],
                      ['doorAccent', 'Door Gold Trim'],
                      ['sealColor', 'Wax Seal Color'],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                        {label}
                      </label>
                      <div className="flex items-center gap-2 rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-2.5 py-1.5">
                        <input
                          type="color"
                          value={draft.palette[key]}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              palette: { ...draft.palette, [key]: e.target.value.toUpperCase() },
                            })
                          }
                          className="h-7 w-7 cursor-pointer border-0 bg-transparent p-0"
                        />
                        <input
                          type="text"
                          value={draft.palette[key]}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              palette: { ...draft.palette, [key]: e.target.value },
                            })
                          }
                          className="w-full bg-transparent font-mono text-xs uppercase outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Body Text Contrast: {bodyRatio.toFixed(1)} : 1</span>
                  <span>•</span>
                  <span>Button Contrast: {ctaRatio.toFixed(1)} : 1</span>
                </div>
              </section>
            )}

            {/* TAB 3: FAMILIES */}
            {tab === 'families' && (
              <div className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ['bride', 'brideHeading', 'brideParents', 'brideNote', "Bride's Family"],
                    ['groom', 'groomHeading', 'groomParents', 'groomNote', "Groom's Family"],
                  ] as const
                ).map(([key, hk, pk, nk, title]) => (
                  <section key={key} className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-3">
                    <h2 className="text-sm font-bold text-[#1F1A17]">{title}</h2>
                    <input
                      value={draft.families[hk]}
                      onChange={(e) =>
                        setDraft({ ...draft, families: { ...draft.families, [hk]: e.target.value } })
                      }
                      placeholder="Heading"
                      className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                    />
                    <input
                      value={draft.families[pk]}
                      onChange={(e) =>
                        setDraft({ ...draft, families: { ...draft.families, [pk]: e.target.value } })
                      }
                      placeholder="Parents names"
                      className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm font-semibold outline-none"
                    />
                    <textarea
                      rows={2}
                      value={draft.families[nk]}
                      onChange={(e) =>
                        setDraft({ ...draft, families: { ...draft.families, [nk]: e.target.value } })
                      }
                      placeholder="Blessing note"
                      className="w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] p-3 text-sm outline-none"
                    />
                  </section>
                ))}
              </div>
            )}

            {/* TAB 4: RITUALS & ETIQUETTE */}
            {tab === 'rituals' && (
              <div className="space-y-4">
                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-[#1F1A17]">Sacred Ritual Steps</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          ritualGuide: {
                            ...draft.ritualGuide,
                            steps: [
                              ...draft.ritualGuide.steps,
                              {
                                number: String(draft.ritualGuide.steps.length + 1).padStart(2, '0'),
                                title: 'New Ritual',
                                subtitle: 'Tradition',
                                description: 'Describe this sacred moment.',
                              },
                            ],
                          },
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-[#1F1A17] px-3 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                    >
                      <Plus className="h-3 w-3" /> Add Step
                    </button>
                  </div>

                  <input
                    value={draft.ritualGuide.title}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        ritualGuide: { ...draft.ritualGuide, title: e.target.value },
                      })
                    }
                    className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm font-semibold outline-none"
                  />

                  <div className="space-y-2.5">
                    {draft.ritualGuide.steps.map((step, i) => (
                      <div key={i} className="rounded-xl border border-[#EFE9DE] bg-[#FAF8F5] p-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <input
                            value={step.number}
                            onChange={(e) => {
                              const next = [...draft.ritualGuide.steps];
                              next[i] = { ...step, number: e.target.value };
                              setDraft({ ...draft, ritualGuide: { ...draft.ritualGuide, steps: next } });
                            }}
                            className="h-9 w-12 rounded-lg border border-[#DDD4C6] bg-white text-center text-xs font-bold outline-none"
                          />
                          <input
                            value={step.title}
                            onChange={(e) => {
                              const next = [...draft.ritualGuide.steps];
                              next[i] = { ...step, title: e.target.value };
                              setDraft({ ...draft, ritualGuide: { ...draft.ritualGuide, steps: next } });
                            }}
                            className="h-9 flex-1 rounded-lg border border-[#DDD4C6] bg-white px-2.5 text-xs font-semibold outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = draft.ritualGuide.steps.filter((_, idx) => idx !== i);
                              setDraft({ ...draft, ritualGuide: { ...draft.ritualGuide, steps: next } });
                            }}
                            className="rounded-lg p-1.5 text-[#8F3B3B] hover:bg-red-50 cursor-pointer"
                            aria-label="Remove ritual step"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={step.description}
                          onChange={(e) => {
                            const next = [...draft.ritualGuide.steps];
                            next[i] = { ...step, description: e.target.value };
                            setDraft({ ...draft, ritualGuide: { ...draft.ritualGuide, steps: next } });
                          }}
                          className="w-full rounded-lg border border-[#DDD4C6] bg-white p-2 text-xs outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* TAB 5: EVENTS */}
            {tab === 'events' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[#1F1A17]">Event Itinerary</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        events: [
                          ...draft.events,
                          {
                            name: 'New Ceremony',
                            tagline: 'Celebration details',
                            date: draft.couple.dateDisplay,
                            time: '6:00 PM – 9:00 PM',
                            venue: 'Main Courtyard',
                            dressCode: 'Festive Traditional',
                            startIso: draft.couple.weddingDateIso,
                            endIso: draft.couple.weddingDateIso,
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#1F1A17] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Event
                  </button>
                </div>

                {draft.events.map((ev, i) => (
                  <div key={i} className="rounded-2xl border border-[#E5DED2] bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#8C6828]">Event #{i + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            events: draft.events.filter((_, idx) => idx !== i),
                          })
                        }
                        className="rounded-lg p-1.5 text-[#8F3B3B] hover:bg-red-50 cursor-pointer"
                        aria-label="Delete event"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <input
                        value={ev.name}
                        onChange={(e) => {
                          const next = [...draft.events];
                          next[i] = { ...ev, name: e.target.value };
                          setDraft({ ...draft, events: next });
                        }}
                        placeholder="Event name"
                        className="h-9 rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs font-semibold outline-none"
                      />
                      <input
                        value={ev.venue}
                        onChange={(e) => {
                          const next = [...draft.events];
                          next[i] = { ...ev, venue: e.target.value };
                          setDraft({ ...draft, events: next });
                        }}
                        placeholder="Hall / Lawn name"
                        className="h-9 rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs outline-none"
                      />
                      <input
                        value={ev.date}
                        onChange={(e) => {
                          const next = [...draft.events];
                          next[i] = { ...ev, date: e.target.value };
                          setDraft({ ...draft, events: next });
                        }}
                        placeholder="Date"
                        className="h-9 rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs outline-none"
                      />
                      <input
                        value={ev.time}
                        onChange={(e) => {
                          const next = [...draft.events];
                          next[i] = { ...ev, time: e.target.value };
                          setDraft({ ...draft, events: next });
                        }}
                        placeholder="Time"
                        className="h-9 rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs outline-none"
                      />
                      <input
                        value={ev.dressCode}
                        onChange={(e) => {
                          const next = [...draft.events];
                          next[i] = { ...ev, dressCode: e.target.value };
                          setDraft({ ...draft, events: next });
                        }}
                        placeholder="Dress code"
                        className="h-9 rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs outline-none sm:col-span-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 6: VENUE & PHOTOS */}
            {tab === 'venue' && (
              <div className="space-y-4">
                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-3">
                  <h2 className="text-sm font-bold text-[#1F1A17]">Venue Details</h2>
                  <input
                    value={draft.venue.name}
                    onChange={(e) =>
                      setDraft({ ...draft, venue: { ...draft.venue, name: e.target.value } })
                    }
                    placeholder="Venue Name"
                    className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm font-semibold outline-none"
                  />
                  <input
                    value={draft.venue.address}
                    onChange={(e) =>
                      setDraft({ ...draft, venue: { ...draft.venue, address: e.target.value } })
                    }
                    placeholder="Full Address"
                    className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                  />
                  <input
                    value={draft.venue.mapsUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, venue: { ...draft.venue, mapsUrl: e.target.value } })
                    }
                    placeholder="Google Maps URL"
                    className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                  />
                  <input
                    value={draft.venue.note}
                    onChange={(e) =>
                      setDraft({ ...draft, venue: { ...draft.venue, note: e.target.value } })
                    }
                    placeholder="Arrival / Valet note"
                    className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none"
                  />
                </section>

                <section className="rounded-2xl border border-[#E5DED2] bg-white p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-[#1F1A17]">
                      Gallery Photos ({draft.galleryCaptions.length})
                    </h2>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1F1A17] px-3.5 py-1.5 text-xs font-semibold text-white">
                      <ImagePlus className="h-3.5 w-3.5" />
                      Upload Photo
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={handleAddGalleryFile}
                      />
                    </label>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={newPhotoUrl}
                      onChange={(e) => setNewPhotoUrl(e.target.value)}
                      placeholder="Or paste an https:// photo URL…"
                      className="h-9 flex-1 rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newPhotoUrl.trim().startsWith('http')) return;
                        setDraft((d) => ({
                          ...d,
                          galleryCaptions: [
                            { url: newPhotoUrl.trim(), caption: 'Wedding Moment' },
                            ...d.galleryCaptions,
                          ],
                        }));
                        setNewPhotoUrl('');
                      }}
                      className="h-9 rounded-xl bg-[#8C6828] px-4 text-xs font-semibold text-white cursor-pointer"
                    >
                      Add
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {draft.galleryCaptions.map((g, idx) => (
                      <div key={idx} className="group relative overflow-hidden rounded-xl border border-[#E5DED2]">
                        <img src={g.url} alt={g.caption} className="h-24 w-full object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              galleryCaptions: draft.galleryCaptions.filter((_, i) => i !== idx),
                            })
                          }
                          className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1 text-white opacity-0 transition group-hover:opacity-100 cursor-pointer"
                          aria-label="Remove photo"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANE: Real-Time Split Preview */}
        <div
          className={`flex flex-col bg-[#EDE8DF] lg:col-span-5 ${
            mobilePane === 'editor' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#DCD4C6] bg-[#F4EFE7] px-4 py-2.5">
            <div className="flex items-center gap-1 rounded-lg border border-[#DCD4C6] bg-white p-0.5">
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  viewport === 'mobile' ? 'bg-[#1F1A17] text-white' : 'text-[#5C534A]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" /> 390px
              </button>
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  viewport === 'desktop' ? 'bg-[#1F1A17] text-white' : 'text-[#5C534A]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" /> Desktop
              </button>
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C534A]">
              Live Preview
            </span>
          </div>

          <div className="flex flex-1 items-start justify-center overflow-auto p-4 sm:p-6">
            <div
              className={`overflow-y-auto overflow-x-hidden rounded-[1.75rem] border-[6px] border-[#1F1A17] shadow-2xl transition-all duration-300 ${
                viewport === 'mobile' ? 'h-[760px] w-[390px] max-w-full' : 'h-[760px] w-full'
              }`}
              style={{
                backgroundColor: livePalette.bgPage,
                color: livePalette.textPrimary,
                fontFamily: activeFont.bodyCss,
              }}
            >
              {/* Preview Opening Badge */}
              <div
                className="flex items-center justify-between px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]"
                style={{
                  backgroundColor: livePalette.doorPrimary,
                  color: '#FFF4D6',
                }}
              >
                <span>Opening: {draft.openingType}</span>
                <span>Scratch: {draft.scratchEffect}</span>
              </div>

              {/* Preview Hero */}
              <div className="relative overflow-hidden px-5 py-12 text-center">
                <TemplateMotifSvg
                  motif={draft.motif}
                  color={livePalette.accentPrimary}
                  opacity={draft.isDark ? 0.15 : 0.10}
                  uid={`ed-${draft.slug}`}
                />
                <div
                  className="relative z-10 rounded-t-[999px] rounded-b-2xl border-2 px-5 py-12"
                  style={{
                    backgroundColor: livePalette.bgSurface,
                    borderColor: livePalette.accentPrimary,
                  }}
                >
                  <p className="text-xs font-semibold" style={{ color: livePalette.accentPrimary }}>
                    {draft.blessing.script}
                  </p>
                  <div
                    className="mx-auto mt-4 flex h-11 w-11 items-center justify-center rounded-full border-2 text-xs font-bold"
                    style={{
                      borderColor: livePalette.accentPrimary,
                      backgroundColor: livePalette.bgElevated,
                      color: livePalette.accentPrimary,
                    }}
                  >
                    {draft.couple.monogram}
                  </div>
                  <h2
                    className={`mt-4 leading-tight ${
                      activeFont.category === 'script'
                        ? 'text-4xl font-normal'
                        : 'text-3xl font-semibold'
                    }`}
                    style={{ fontFamily: activeFont.displayCss }}
                  >
                    {draft.couple.display}
                  </h2>
                  <p className="mt-2 text-xs" style={{ color: livePalette.textSecondary }}>
                    {draft.couple.tagline}
                  </p>
                  <span
                    className="mt-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: livePalette.accentPrimary,
                      color: livePalette.textOnAccent,
                    }}
                  >
                    {draft.couple.dateDisplay}
                  </span>
                </div>
              </div>

              {/* Preview Families */}
              <div className="px-5 pb-6 space-y-2.5 text-center">
                <div
                  className="rounded-xl border p-3.5"
                  style={{ backgroundColor: livePalette.bgSurface, borderColor: livePalette.borderSubtle }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: livePalette.accentPrimary }}>
                    {draft.families.brideHeading}
                  </p>
                  <p className="mt-1 text-sm font-semibold">{draft.families.brideParents}</p>
                </div>
                <div
                  className="rounded-xl border p-3.5"
                  style={{ backgroundColor: livePalette.bgSurface, borderColor: livePalette.borderSubtle }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: livePalette.accentPrimary }}>
                    {draft.families.groomHeading}
                  </p>
                  <p className="mt-1 text-sm font-semibold">{draft.families.groomParents}</p>
                </div>
              </div>

              {/* Preview Events */}
              <div className="px-5 pb-8 space-y-2.5">
                {draft.events.map((ev, i) => (
                  <div
                    key={i}
                    className="rounded-xl border p-4"
                    style={{ backgroundColor: livePalette.bgSurface, borderColor: livePalette.borderSubtle }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: livePalette.accentPrimary }}>
                      {ev.venue}
                    </p>
                    <p className="text-lg font-semibold" style={{ fontFamily: activeFont.displayCss }}>
                      {ev.name}
                    </p>
                    <p className="mt-0.5 text-[11px]" style={{ color: livePalette.textSecondary }}>
                      {ev.date} • {ev.time}
                    </p>
                  </div>
                ))}
              </div>

              {/* Preview Venue */}
              <div className="px-5 pb-10 text-center">
                <div
                  className="rounded-xl border p-4"
                  style={{ backgroundColor: livePalette.bgSurface, borderColor: livePalette.accentPrimary }}
                >
                  <p className="text-sm font-bold">{draft.venue.name}</p>
                  <p className="mt-1 text-[11px]" style={{ color: livePalette.textSecondary }}>
                    {draft.venue.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
