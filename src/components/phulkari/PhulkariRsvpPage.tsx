'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { PHULKARI_DATA } from '@/lib/phulkari/data';
import type { PhulkariData } from '@/lib/phulkari/store';
import { SparkleStar } from './PhulkariMotifs';

export function PhulkariRsvpPage({
  data = PHULKARI_DATA,
  homeHref = '/phulkari-haveli',
  invitationSlug = 'phulkari-haveli',
}: {
  data?: PhulkariData;
  homeHref?: string;
  invitationSlug?: string;
}) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    data.events.map((e) => e.id)
  );
  const [dietary, setDietary] = useState('Vegetarian');
  const [accessibility, setAccessibility] = useState('');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    setSubmitting(true);
    try {
      const eventLabels = data.events
        .filter((ev) => selectedEvents.includes(ev.id))
        .map((ev) => ev.title)
        .join(', ');

      const composedMessage = [
        contact ? `Contact: ${contact}` : null,
        attending === 'yes' && eventLabels ? `Events: ${eventLabels}` : null,
        attending === 'yes' ? `Dietary: ${dietary}` : null,
        accessibility ? `Needs: ${accessibility}` : null,
        note ? `Note: ${note}` : null,
      ]
        .filter(Boolean)
        .join(' | ');

      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invitation_slug: invitationSlug,
          name: name.trim(),
          guests,
          attending,
          theme: 'Phulkari Haveli',
          website,
          message: composedMessage,
        }),
      });

      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setError(d?.error || 'Could not submit your RSVP.');
        return;
      }
      setDone(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="grid min-h-screen w-full grid-cols-1 bg-[#FBF2DF] text-[#3D1A1F] lg:grid-cols-12"
      style={{
        fontFamily: 'var(--font-jakarta), system-ui, sans-serif',
        ['--font-display' as string]: 'var(--font-cormorant), Georgia, serif',
      }}
    >
      {/* Left Sticky Twilight Haveli Courtyard Panel (~45%) */}
      <aside className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#1B0D1D] p-7 text-[#FFFDF7] sm:p-10 lg:sticky lg:top-0 lg:col-span-5 lg:h-screen">
        <img
          src={data.images.footerTwilight}
          alt="Twilight Punjabi haveli courtyard"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,8,20,0.45) 0%, rgba(22,8,20,0.58) 55%, rgba(22,8,20,0.82) 100%)',
          }}
        />

        <Link
          href={homeHref}
          className="relative z-10 inline-flex w-fit items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F7DC94] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to the Invitation</span>
        </Link>

        <div className="relative z-10 my-8 lg:my-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#F2D58C]">
            Save the Date · RSVP
          </p>
          <h1
            className="mt-2 font-display text-5xl italic leading-[1.02] text-[#FFFDF7] sm:text-6xl"
            style={{ textShadow: '0 6px 24px rgba(0,0,0,0.5)' }}
          >
            {data.coupleDisplay}
          </h1>
          <p className="mt-3 text-xs tracking-[0.18em] uppercase text-[#EEDBB8]">
            {data.weddingDateCompact} · {data.venueFull}
          </p>
        </div>

        <p className="relative z-10 text-xs text-[#EEDBB8]/85">
          {data.rsvpBy}
        </p>
      </aside>

      {/* Right Scrollable Warm Cream Form (~55%) */}
      <main className="flex items-center justify-center px-5 py-12 sm:px-10 lg:col-span-7 lg:py-16">
        <div className="w-full max-w-xl">
          {done ? (
            <div className="rounded-2xl border border-[#E2C17A] bg-[#FEF9ED] p-10 text-center shadow-lg">
              <SparkleStar className="mx-auto h-9 w-9 text-[#D98C21]" />
              <CheckCircle2 className="mx-auto mt-3 h-10 w-10 text-[#43965B]" />
              <h2 className="mt-4 font-display text-4xl font-semibold text-[#3D1A1F]">
                Thank You, {name}!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C3B3E]">
                {attending === 'yes'
                  ? `Your RSVP for ${guests} ${guests === 1 ? 'guest' : 'guests'} has been lovingly recorded. We can’t wait to welcome you at ${data.venueName}!`
                  : 'Thank you for letting us know. We will miss you dearly and carry your blessings with us.'}
              </p>
              <Link
                href={homeHref}
                className="mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#7B112D] px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#FFFDF7]"
              >
                Return to Invitation
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="sr-only"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
                  Kindly Confirm
                </p>
                <h2 className="mt-1 font-display text-4xl font-semibold text-[#3D1A1F]">
                  Your RSVP
                </h2>
                <p className="mt-1.5 text-sm text-[#5C3B3E]">
                  Let us know which celebrations you&apos;ll be joining so we can save you a seat at the table.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C3B3E]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Simran Kaur"
                    className="h-12 w-full rounded-xl border border-[#DFC99B] bg-[#FEF9ED] px-4 text-sm outline-none focus:border-[#7B112D]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C3B3E]">
                    Email or Phone
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="h-12 w-full rounded-xl border border-[#DFC99B] bg-[#FEF9ED] px-4 text-sm outline-none focus:border-[#7B112D]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C3B3E]">
                    Will You Attend?
                  </label>
                  <select
                    value={attending}
                    onChange={(e) => setAttending(e.target.value as 'yes' | 'no')}
                    className="h-12 w-full rounded-xl border border-[#DFC99B] bg-[#FEF9ED] px-4 text-sm font-medium outline-none focus:border-[#7B112D]"
                  >
                    <option value="yes">Joyfully Accepts</option>
                    <option value="no">Regretfully Declines</option>
                  </select>
                </div>

                {attending === 'yes' && (
                  <div>
                    <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C3B3E]">
                      Number of Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="h-12 w-full rounded-xl border border-[#DFC99B] bg-[#FEF9ED] px-4 text-sm font-medium outline-none focus:border-[#7B112D]"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {attending === 'yes' && (
                <>
                  {/* Multi-Event Pill Checkboxes */}
                  <div>
                    <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C3B3E]">
                      Which Celebrations Will You Join?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {data.events.map((ev) => {
                        const checked = selectedEvents.includes(ev.id);
                        return (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => toggleEvent(ev.id)}
                            aria-pressed={checked}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition cursor-pointer ${
                              checked
                                ? 'border-[#7B112D] bg-[#7B112D] text-[#FFFDF7]'
                                : 'border-[#DFC99B] bg-[#FEF9ED] text-[#5C3B3E] hover:border-[#7B112D]'
                            }`}
                          >
                            {checked && <SparkleStar className="h-2.5 w-2.5 text-[#F6C82F]" />}
                            <span>{ev.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C3B3E]">
                        Dietary Preference
                      </label>
                      <select
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        className="h-12 w-full rounded-xl border border-[#DFC99B] bg-[#FEF9ED] px-4 text-sm outline-none focus:border-[#7B112D]"
                      >
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Jain">Jain (No Onion/Garlic)</option>
                        <option value="Vegan">Vegan</option>
                        <option value="Gluten-Free">Gluten-Free</option>
                        <option value="No Restrictions">No Restrictions</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C3B3E]">
                        Accessibility Needs
                      </label>
                      <input
                        type="text"
                        value={accessibility}
                        onChange={(e) => setAccessibility(e.target.value)}
                        placeholder="Wheelchair, chair seating…"
                        className="h-12 w-full rounded-xl border border-[#DFC99B] bg-[#FEF9ED] px-4 text-sm outline-none focus:border-[#7B112D]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#5C3B3E]">
                  A Note for the Couple
                </label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share a warm blessing, song request for Jaggo, or travel note…"
                  className="w-full rounded-xl border border-[#DFC99B] bg-[#FEF9ED] p-4 text-sm outline-none focus:border-[#7B112D]"
                />
              </div>

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#7B112D] px-8 text-xs font-bold uppercase tracking-[0.2em] text-[#FFFDF7] shadow-lg transition hover:bg-[#881234] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <SparkleStar className="h-3.5 w-3.5 text-[#F6C82F]" />
                )}
                <span>{submitting ? 'Sending RSVP…' : 'Send my RSVP'}</span>
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
