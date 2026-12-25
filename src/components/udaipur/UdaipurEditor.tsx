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
  Loader2,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { UdaipurData } from '@/lib/udaipur/store';

type Tab = 'couple' | 'events' | 'story' | 'venue' | 'faq';

interface UdaipurEditorProps {
  initialData: UdaipurData;
  initiallyCustomized: boolean;
}

export function UdaipurEditor({ initialData, initiallyCustomized }: UdaipurEditorProps) {
  const [tab, setTab] = useState<Tab>('couple');
  const [draft, setDraft] = useState<UdaipurData>(initialData);
  const [customized, setCustomized] = useState(initiallyCustomized);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch('/api/udaipur-palace', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      if (!res.ok) {
        setMsg({ type: 'err', text: 'Failed to save changes.' });
        return;
      }
      setCustomized(true);
      setMsg({ type: 'ok', text: 'Saved! Live at /udaipur-palace.' });
    } catch {
      setMsg({ type: 'err', text: 'Network error while saving.' });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset Udaipur Palace back to default Meher & Kabir data?')) return;
    setSaving(true);
    await fetch('/api/udaipur-palace', { method: 'DELETE' });
    const res = await fetch('/api/udaipur-palace');
    const json = await res.json();
    if (json?.data) setDraft(json.data);
    setCustomized(false);
    setSaving(false);
    setMsg({ type: 'ok', text: 'Reset to default template.' });
  };

  const tabs: { id: Tab; label: string; icon: typeof Sparkles }[] = [
    { id: 'couple', label: 'Couple & Seal', icon: Sparkles },
    { id: 'events', label: `Events (${draft.events.length})`, icon: Calendar },
    { id: 'story', label: 'Story', icon: Heart },
    { id: 'venue', label: 'Venue', icon: MapPin },
    { id: 'faq', label: 'FAQ & Hosts', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-[#F5EFE4] text-[#3D2E2C]">
      <header className="sticky top-0 z-40 border-b border-[#D8C7A8] bg-[#FCF8F1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/admin/invitations/new?template=udaipur-palace"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D8C7A8] bg-white px-3 text-xs font-semibold text-[#6B4E4E] hover:bg-[#F5EFE4] md:inline-flex"
              title="Clone into a new client invitation in Admin Studio"
            >
              <CopyPlus className="h-3.5 w-3.5" /> Clone to Studio
            </Link>
            <Link
              href="/udaipur-palace"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D8C7A8] bg-white text-[#6B4E4E] hover:bg-[#F5EFE4]"
              title="Back to Udaipur Palace"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="min-w-0">
              <h1 className="truncate font-display text-xl font-semibold">
                Edit Udaipur Palace Template
              </h1>
              <p className="truncate text-[11px] text-[#7D5B59]">
                {draft.coupleDisplay} • Wax-Seal Envelope + Blooming Lotus
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {customized && (
              <button
                type="button"
                onClick={handleReset}
                className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D8C7A8] bg-white px-3 text-xs font-semibold text-[#6B4E4E] hover:bg-[#F5EFE4] sm:inline-flex cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            )}
            <Link
              href="/admin/invitations/new?template=udaipur-palace"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D8C7A8] bg-white px-3 text-xs font-semibold text-[#6B4E4E] hover:bg-[#F5EFE4] md:inline-flex"
              title="Clone into a new client invitation in Admin Studio"
            >
              <CopyPlus className="h-3.5 w-3.5" /> Clone to Studio
            </Link>
            <Link
              href="/udaipur-palace"
              target="_blank"
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D8C7A8] bg-white px-3 text-xs font-semibold text-[#3D2E2C] hover:bg-[#F5EFE4] sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Open Live
            </Link>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#6B4E4E] px-5 text-xs font-semibold text-[#FCF8F1] hover:bg-[#573E3E] disabled:opacity-60 cursor-pointer"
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
        <div className="flex overflow-x-auto border-b border-[#D8C7A8]">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-3 text-xs font-semibold cursor-pointer ${
                  tab === t.id
                    ? 'border-[#6B4E4E] text-[#6B4E4E]'
                    : 'border-transparent text-[#7D5B59] hover:text-[#3D2E2C]'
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
            <div className="grid gap-4 rounded-2xl border border-[#D8C7A8] bg-[#FCF8F1] p-6 sm:grid-cols-2">
              <Field label="Bride Name" value={draft.bride} onChange={(v) => setDraft({ ...draft, bride: v, coupleDisplay: `${v} & ${draft.groom}` })} />
              <Field label="Groom Name" value={draft.groom} onChange={(v) => setDraft({ ...draft, groom: v, coupleDisplay: `${draft.bride} & ${v}` })} />
              <Field label="Envelope Wax Seal Monogram" value={draft.monogram} onChange={(v) => setDraft({ ...draft, monogram: v })} />
              <Field label="Eyebrow Blessing" value={draft.eyebrow} onChange={(v) => setDraft({ ...draft, eyebrow: v })} />
              <Field label="Invitation Line" value={draft.invitationLine} onChange={(v) => setDraft({ ...draft, invitationLine: v })} />
              <Field label="Pleasure Line" value={draft.pleasureLine} onChange={(v) => setDraft({ ...draft, pleasureLine: v })} />
              <Field label="Wedding Date (Display)" value={draft.dateDisplay} onChange={(v) => setDraft({ ...draft, dateDisplay: v, dateAndCity: `${v} · ${draft.city}` })} />
              <Field label="City" value={draft.city} onChange={(v) => setDraft({ ...draft, city: v, dateAndCity: `${draft.dateDisplay} · ${v}` })} />
              <Field label="Countdown Start ISO" value={draft.countdownStartIso} onChange={(v) => setDraft({ ...draft, countdownStartIso: v })} />
              <Field label="Countdown Target ISO" value={draft.weddingDateIso} onChange={(v) => setDraft({ ...draft, weddingDateIso: v })} />
              <Field label="RSVP Deadline Label" value={draft.rsvpDeadline} onChange={(v) => setDraft({ ...draft, rsvpDeadline: v })} />
              <Field label="Hero Background Image URL" value={draft.images.hero} onChange={(v) => setDraft({ ...draft, images: { ...draft.images, hero: v } })} />
              <div className="sm:col-span-2">
                <Field label="Twilight Bookend Image URL" value={draft.images.bookend} onChange={(v) => setDraft({ ...draft, images: { ...draft.images, bookend: v } })} />
              </div>
            </div>
          )}

          {tab === 'events' && (
            <div className="space-y-4">
              {draft.events.map((ev, i) => (
                <div key={ev.id + i} className="rounded-2xl border border-[#D8C7A8] bg-[#FCF8F1] p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#7D5B59]">{ev.title}</span>
                    <div className="flex items-center gap-1.5">
                      {ev.swatches.map((hex, si) => (
                        <input
                          key={si}
                          type="color"
                          value={hex}
                          onChange={(e) => {
                            const next = [...draft.events];
                            const nextSwatches = [...ev.swatches] as [string, string, string];
                            nextSwatches[si] = e.target.value.toUpperCase();
                            next[i] = { ...ev, swatches: nextSwatches };
                            setDraft({ ...draft, events: next });
                          }}
                          className="h-6 w-6 cursor-pointer rounded-full border border-black/15"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Title" value={ev.title} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, title: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="Eyebrow" value={ev.eyebrow} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, eyebrow: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="When" value={ev.when} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, when: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="Where" value={ev.where} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, where: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="Wear / Dress Code" value={ev.wear} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, wear: v }; setDraft({ ...draft, events: n }); }} />
                    <Field label="Poetic Blurb" value={ev.blurb} onChange={(v) => { const n = [...draft.events]; n[i] = { ...ev, blurb: v }; setDraft({ ...draft, events: n }); }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'story' && (
            <div className="space-y-3">
              {draft.stories.map((s, i) => (
                <div key={i} className="grid gap-3 rounded-2xl border border-[#D8C7A8] bg-[#FCF8F1] p-5 sm:grid-cols-3">
                  <Field label="Year" value={s.year} onChange={(v) => { const n = [...draft.stories]; n[i] = { ...s, year: v }; setDraft({ ...draft, stories: n }); }} />
                  <Field label="Title" value={s.title} onChange={(v) => { const n = [...draft.stories]; n[i] = { ...s, title: v }; setDraft({ ...draft, stories: n }); }} />
                  <Field label="Caption" value={s.caption} onChange={(v) => { const n = [...draft.stories]; n[i] = { ...s, caption: v }; setDraft({ ...draft, stories: n }); }} />
                </div>
              ))}
            </div>
          )}

          {tab === 'venue' && (
            <div className="space-y-4">
              <div className="space-y-4 rounded-2xl border border-[#D8C7A8] bg-[#FCF8F1] p-6">
                <Field label="Venue Name" value={draft.venue.name} onChange={(v) => setDraft({ ...draft, venue: { ...draft.venue, name: v } })} />
                <Field label="Full Address" value={draft.venue.address} onChange={(v) => setDraft({ ...draft, venue: { ...draft.venue, address: v } })} />
                <Field label="Google Maps URL" value={draft.venue.mapsUrl} onChange={(v) => setDraft({ ...draft, venue: { ...draft.venue, mapsUrl: v } })} />
              </div>
              <div className="space-y-3 rounded-2xl border border-[#D8C7A8] bg-[#FCF8F1] p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7D5B59]">
                    Travel &amp; Stay Accordions
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        venue: {
                          ...draft.venue,
                          accordions: [...draft.venue.accordions, { title: 'New note', body: '' }],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#6B4E4E] px-3 py-1 text-[11px] font-semibold text-white cursor-pointer"
                  >
                    <Plus className="h-3 w-3" /> Add Note
                  </button>
                </div>
                {draft.venue.accordions.map((acc, i) => (
                  <div key={i} className="space-y-2 rounded-xl border border-[#E2D6C1] bg-white p-4">
                    <div className="flex items-center gap-2">
                      <input
                        value={acc.title}
                        onChange={(e) => {
                          const next = [...draft.venue.accordions];
                          next[i] = { ...acc, title: e.target.value };
                          setDraft({ ...draft, venue: { ...draft.venue, accordions: next } });
                        }}
                        className="h-9 flex-1 rounded-lg border border-[#D8C7A8] px-3 text-sm font-semibold outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            venue: {
                              ...draft.venue,
                              accordions: draft.venue.accordions.filter((_, idx) => idx !== i),
                            },
                          })
                        }
                        className="rounded-lg p-2 text-[#8F3B3B] hover:bg-red-50 cursor-pointer"
                        aria-label="Remove accordion note"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={acc.body}
                      onChange={(e) => {
                        const next = [...draft.venue.accordions];
                        next[i] = { ...acc, body: e.target.value };
                        setDraft({ ...draft, venue: { ...draft.venue, accordions: next } });
                      }}
                      className="w-full rounded-lg border border-[#D8C7A8] p-2.5 text-xs outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'faq' && (
            <div className="space-y-6">
              {/* Guest Notes */}
              <div className="rounded-2xl border border-[#D8C7A8] bg-[#FCF8F1] p-5 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7D5B59]">
                  Guest Notes (Parking / Stay / Transport / Dining)
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {draft.guestNotes.map((note, i) => (
                    <div key={i} className="space-y-2 rounded-xl border border-[#E2D6C1] bg-white p-3">
                      <Field
                        label="Label"
                        value={note.label}
                        onChange={(v) => {
                          const n = [...draft.guestNotes];
                          n[i] = { ...note, label: v };
                          setDraft({ ...draft, guestNotes: n });
                        }}
                      />
                      <Field
                        label="Detail"
                        value={note.detail}
                        onChange={(v) => {
                          const n = [...draft.guestNotes];
                          n[i] = { ...note, detail: v };
                          setDraft({ ...draft, guestNotes: n });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Hospitality Contacts */}
              <div className="rounded-2xl border border-[#D8C7A8] bg-[#FCF8F1] p-5 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7D5B59]">
                  Family Hospitality Contacts
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {draft.contacts.map((c, i) => (
                    <div key={i} className="space-y-2 rounded-xl border border-[#E2D6C1] bg-white p-3">
                      <Field
                        label="Role"
                        value={c.role}
                        onChange={(v) => {
                          const n = [...draft.contacts];
                          n[i] = { ...c, role: v };
                          setDraft({ ...draft, contacts: n });
                        }}
                      />
                      <Field
                        label="Name"
                        value={c.name}
                        onChange={(v) => {
                          const n = [...draft.contacts];
                          n[i] = { ...c, name: v };
                          setDraft({ ...draft, contacts: n });
                        }}
                      />
                      <Field
                        label="Phone"
                        value={c.phone}
                        onChange={(v) => {
                          const n = [...draft.contacts];
                          n[i] = { ...c, phone: v };
                          setDraft({ ...draft, contacts: n });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7D5B59]">
                    Frequently Asked Questions
                  </h2>
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, faqs: [...draft.faqs, { q: 'New Question?', a: 'Answer here.' }] })}
                    className="inline-flex items-center gap-1 rounded-full bg-[#6B4E4E] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add FAQ
                  </button>
                </div>
                {draft.faqs.map((faq, i) => (
                  <div key={i} className="rounded-2xl border border-[#D8C7A8] bg-[#FCF8F1] p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        value={faq.q}
                        onChange={(e) => { const n = [...draft.faqs]; n[i] = { ...faq, q: e.target.value }; setDraft({ ...draft, faqs: n }); }}
                        className="h-10 flex-1 rounded-xl border border-[#D8C7A8] bg-white px-3 text-sm font-semibold outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setDraft({ ...draft, faqs: draft.faqs.filter((_, idx) => idx !== i) })}
                        className="rounded-lg p-2 text-[#8F3B3B] hover:bg-red-50 cursor-pointer"
                        aria-label="Remove FAQ"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => { const n = [...draft.faqs]; n[i] = { ...faq, a: e.target.value }; setDraft({ ...draft, faqs: n }); }}
                      className="w-full rounded-xl border border-[#D8C7A8] bg-white p-3 text-xs outline-none"
                    />
                  </div>
                ))}
              </div>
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
      <label className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#7D5B59]">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-xl border border-[#D8C7A8] bg-white px-3 text-sm outline-none focus:border-[#6B4E4E]"
      />
    </div>
  );
}
