'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  CopyPlus,
  ExternalLink,
  Heart,
  HelpCircle,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  Save,
  Sparkles,
  Users,
} from 'lucide-react';
import type { PhulkariData } from '@/lib/phulkari/store';

type Tab = 'couple' | 'families' | 'events' | 'stories' | 'media' | 'faq';

interface PhulkariEditorProps {
  initialData: PhulkariData;
  initiallyCustomized: boolean;
}

export function PhulkariEditor({ initialData, initiallyCustomized }: PhulkariEditorProps) {
  const [tab, setTab] = useState<Tab>('couple');
  const [draft, setDraft] = useState<PhulkariData>(initialData);
  const [customized, setCustomized] = useState(initiallyCustomized);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch('/api/phulkari-haveli', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      if (!res.ok) {
        setMsg({ type: 'err', text: 'Failed to save changes.' });
        return;
      }
      setCustomized(true);
      setMsg({ type: 'ok', text: 'Saved! Live at /phulkari-haveli.' });
    } catch {
      setMsg({ type: 'err', text: 'Network error while saving.' });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset Phulkari Haveli back to default Harleen & Jasraj data?')) return;
    setSaving(true);
    await fetch('/api/phulkari-haveli', { method: 'DELETE' });
    const res = await fetch('/api/phulkari-haveli');
    const json = await res.json();
    if (json?.data) setDraft(json.data);
    setCustomized(false);
    setSaving(false);
    setMsg({ type: 'ok', text: 'Reset to default template.' });
  };

  const tabs: { id: Tab; label: string; icon: typeof Sparkles }[] = [
    { id: 'couple', label: 'Couple & Dates', icon: Sparkles },
    { id: 'families', label: 'Families', icon: Users },
    { id: 'events', label: `Events (${draft.events.length})`, icon: Calendar },
    { id: 'stories', label: 'Stories', icon: Heart },
    { id: 'media', label: 'Images & Rituals', icon: ImageIcon },
    { id: 'faq', label: 'FAQs', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-[#FBF2DF] text-[#3D1A1F]">
      <header className="sticky top-0 z-40 border-b border-[#E2C17A] bg-[#FEF9ED]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/admin/invitations/new?template=phulkari-haveli"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2C17A] bg-white px-3 text-xs font-semibold text-[#7B112D] hover:bg-[#FBF2DF] md:inline-flex"
              title="Clone into a new client invitation in Admin Studio"
            >
              <CopyPlus className="h-3.5 w-3.5" /> Clone to Studio
            </Link>
            <Link
              href="/phulkari-haveli"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2C17A] bg-white text-[#7B112D] hover:bg-[#FBF2DF]"
              title="Back to Phulkari Haveli"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="min-w-0">
              <h1 className="truncate font-display text-xl font-semibold">
                Edit Phulkari Haveli Template
              </h1>
              <p className="truncate text-[11px] text-[#5C3B3E]">
                {draft.coupleDisplay} • Watercolor Haveli + Envelope Countdown
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {customized && (
              <button
                type="button"
                onClick={handleReset}
                className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2C17A] bg-white px-3 text-xs font-semibold text-[#5C3B3E] hover:bg-[#FBF2DF] sm:inline-flex cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            )}
            <Link
              href="/admin/invitations/new?template=phulkari-haveli"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2C17A] bg-white px-3 text-xs font-semibold text-[#7B112D] hover:bg-[#FBF2DF] md:inline-flex"
              title="Clone into a new client invitation in Admin Studio"
            >
              <CopyPlus className="h-3.5 w-3.5" /> Clone to Studio
            </Link>
            <Link
              href="/phulkari-haveli"
              target="_blank"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2C17A] bg-white px-3 text-xs font-semibold text-[#3D1A1F] hover:bg-[#FBF2DF] sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Open Live
            </Link>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#7B112D] px-5 text-xs font-semibold text-[#FFFDF7] hover:bg-[#881234] disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </div>
        {msg && (
          <div
            className={`border-t px-4 py-2 text-center text-xs font-semibold ${
              msg.type === 'ok'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {msg.text}
          </div>
        )}
      </header>

      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <div className="flex overflow-x-auto border-b border-[#E2C17A]">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-3 text-xs font-semibold cursor-pointer ${
                  tab === t.id
                    ? 'border-[#7B112D] text-[#7B112D]'
                    : 'border-transparent text-[#5C3B3E] hover:text-[#3D1A1F]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 space-y-5">
          {tab === 'couple' && (
            <div className="grid gap-4 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-6 sm:grid-cols-2">
              <Field label="Bride Name" value={draft.bride} onChange={(v) => setDraft({ ...draft, bride: v, coupleDisplay: `${v} & ${draft.groom}` })} />
              <Field label="Groom Name" value={draft.groom} onChange={(v) => setDraft({ ...draft, groom: v, coupleDisplay: `${draft.bride} & ${v}` })} />
              <Field label="Monogram" value={draft.monogram} onChange={(v) => setDraft({ ...draft, monogram: v })} />
              <Field label="Tagline" value={draft.tagline} onChange={(v) => setDraft({ ...draft, tagline: v })} />
              <Field label="Wedding Date (Display)" value={draft.weddingDateDisplay} onChange={(v) => setDraft({ ...draft, weddingDateDisplay: v })} />
              <Field label="Date Compact" value={draft.weddingDateCompact} onChange={(v) => setDraft({ ...draft, weddingDateCompact: v })} />
              <Field label="Wedding Day Label" value={draft.weddingDayLabel} onChange={(v) => setDraft({ ...draft, weddingDayLabel: v })} />
              <Field label="Countdown ISO Date" value={draft.weddingDateIso} onChange={(v) => setDraft({ ...draft, weddingDateIso: v })} />
              <Field label="RSVP By Line" value={draft.rsvpBy} onChange={(v) => setDraft({ ...draft, rsvpBy: v })} />
              <Field label="Venue Name" value={draft.venueName} onChange={(v) => setDraft({ ...draft, venueName: v })} />
              <Field label="Full Venue Address" value={draft.venueFull} onChange={(v) => setDraft({ ...draft, venueFull: v })} />
              <Field label="City" value={draft.city} onChange={(v) => setDraft({ ...draft, city: v })} />
            </div>
          )}

          {tab === 'families' && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-3 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-6">
                  <h2 className="text-sm font-bold text-[#7B112D]">Bride&apos;s Family</h2>
                  <Field label="Parents" value={draft.families.bride.parents} onChange={(v) => setDraft({ ...draft, families: { ...draft.families, bride: { ...draft.families.bride, parents: v } } })} />
                  <Field label="Grandparents Note" value={draft.families.bride.grandparents} onChange={(v) => setDraft({ ...draft, families: { ...draft.families, bride: { ...draft.families.bride, grandparents: v } } })} />
                  <Field label="Highlight Name" value={draft.families.bride.highlight} onChange={(v) => setDraft({ ...draft, families: { ...draft.families, bride: { ...draft.families.bride, highlight: v } } })} />
                </div>
                <div className="space-y-3 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-6">
                  <h2 className="text-sm font-bold text-[#7B112D]">Groom&apos;s Family</h2>
                  <Field label="Parents" value={draft.families.groom.parents} onChange={(v) => setDraft({ ...draft, families: { ...draft.families, groom: { ...draft.families.groom, parents: v } } })} />
                  <Field label="Grandparents Note" value={draft.families.groom.grandparents} onChange={(v) => setDraft({ ...draft, families: { ...draft.families, groom: { ...draft.families.groom, grandparents: v } } })} />
                  <Field label="Highlight Name" value={draft.families.groom.highlight} onChange={(v) => setDraft({ ...draft, families: { ...draft.families, groom: { ...draft.families.groom, highlight: v } } })} />
                </div>
              </div>
              <div className="rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-6">
                <Field label="Closing Family Blessing Line" value={draft.families.closingLine} onChange={(v) => setDraft({ ...draft, families: { ...draft.families, closingLine: v } })} />
              </div>
            </div>
          )}

          {tab === 'events' && (
            <div className="space-y-4">
              {draft.events.map((ev, i) => (
                <div key={ev.id} className="space-y-3 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Title" value={ev.title} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, title: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="Date" value={ev.date} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, date: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="Time" value={ev.time} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, time: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="Where" value={ev.where} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, where: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="Wear" value={ev.wear} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, wear: v }; setDraft({ ...draft, events: n }); }} />
                    <div className="flex items-end gap-2">
                      <div className="flex-1">
                        <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9781A]">
                          Swatch Color
                        </label>
                        <input
                          type="color"
                          value={ev.swatchColor}
                          onChange={(e) => { const n = [...draft.events]; n[i] = { ...ev, swatchColor: e.target.value.toUpperCase() }; setDraft({ ...draft, events: n }); }}
                          className="h-10 w-full cursor-pointer rounded-xl border border-[#E2C17A] bg-white p-1"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Google Maps URL" value={ev.mapsUrl} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, mapsUrl: v }; setDraft({ ...draft, events: n }); }} />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={ev.description}
                    onChange={(e) => { const n = [...draft.events]; n[i] = { ...ev, description: e.target.value }; setDraft({ ...draft, events: n }); }}
                    className="w-full rounded-xl border border-[#E2C17A] bg-white p-3 text-xs outline-none"
                    placeholder="Event description…"
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'stories' && (
            <div className="space-y-3">
              {draft.stories.map((st, i) => (
                <div key={st.num} className="space-y-2 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Title" value={st.title} onChange={(v) => { const n = [...draft.stories]; n[i] = { ...st, title: v }; setDraft({ ...draft, stories: n }); }} />
                    <Field label="Date / Location" value={st.date} onChange={(v) => { const n = [...draft.stories]; n[i] = { ...st, date: v }; setDraft({ ...draft, stories: n }); }} />
                  </div>
                  <textarea
                    rows={2}
                    value={st.narrative}
                    onChange={(e) => { const n = [...draft.stories]; n[i] = { ...st, narrative: e.target.value }; setDraft({ ...draft, stories: n }); }}
                    className="w-full rounded-xl border border-[#E2C17A] bg-white p-3 text-xs outline-none"
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'media' && (
            <div className="space-y-6">
              <div className="grid gap-4 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-6 sm:grid-cols-2">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7B112D] sm:col-span-2">
                  Watercolor Scene Images
                </h2>
                <Field label="Hero Haveli Image URL" value={draft.images.hero} onChange={(v) => setDraft({ ...draft, images: { ...draft.images, hero: v } })} />
                <Field label="Venue Spotlight Image URL" value={draft.images.venue} onChange={(v) => setDraft({ ...draft, images: { ...draft.images, venue: v } })} />
                <Field label="Mustard Fields RSVP Image URL" value={draft.images.mustardRsvp} onChange={(v) => setDraft({ ...draft, images: { ...draft.images, mustardRsvp: v } })} />
                <Field label="Twilight Courtyard Footer URL" value={draft.images.footerTwilight} onChange={(v) => setDraft({ ...draft, images: { ...draft.images, footerTwilight: v } })} />
              </div>

              <div className="space-y-3 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7B112D]">
                  Sacred Ritual Guide Cards
                </h2>
                {draft.rituals.map((r, i) => (
                  <div key={r.roman + i} className="space-y-2 rounded-xl border border-[#E2C17A]/70 bg-white p-4">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Field label="Roman" value={r.roman} onChange={(v) => { const n = [...draft.rituals]; n[i] = { ...r, roman: v }; setDraft({ ...draft, rituals: n }); }} />
                      <Field label="Title" value={r.title} onChange={(v) => { const n = [...draft.rituals]; n[i] = { ...r, title: v }; setDraft({ ...draft, rituals: n }); }} />
                      <Field label="Subtitle" value={r.subtitle} onChange={(v) => { const n = [...draft.rituals]; n[i] = { ...r, subtitle: v }; setDraft({ ...draft, rituals: n }); }} />
                    </div>
                    <textarea
                      rows={2}
                      value={r.description}
                      onChange={(e) => { const n = [...draft.rituals]; n[i] = { ...r, description: e.target.value }; setDraft({ ...draft, rituals: n }); }}
                      className="w-full rounded-lg border border-[#E2C17A] p-2.5 text-xs outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'faq' && (
            <div className="space-y-3">
              {draft.faqs.map((faq, i) => (
                <div key={i} className="space-y-2 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-5">
                  <Field label={`Question ${i + 1}`} value={faq.q} onChange={(v) => { const n = [...draft.faqs]; n[i] = { ...faq, q: v }; setDraft({ ...draft, faqs: n }); }} />
                  <textarea
                    rows={2}
                    value={faq.a}
                    onChange={(e) => { const n = [...draft.faqs]; n[i] = { ...faq, a: e.target.value }; setDraft({ ...draft, faqs: n }); }}
                    className="w-full rounded-xl border border-[#E2C17A] bg-white p-3 text-xs outline-none"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9781A]">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-xl border border-[#E2C17A] bg-white px-3 text-sm outline-none focus:border-[#7B112D]"
      />
    </div>
  );
}
