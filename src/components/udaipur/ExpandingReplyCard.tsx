'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { UDAIPUR_DATA } from '@/lib/udaipur/data';
import type { UdaipurData } from '@/lib/udaipur/store';
import { RevealBlock } from '@/components/templates/ScrollChoreography';

export function ExpandingReplyCard({
  data = UDAIPUR_DATA,
  invitationSlug = 'udaipur-palace',
}: {
  data?: UdaipurData;
  invitationSlug?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [dietary, setDietary] = useState('Vegetarian');
  const [events, setEvents] = useState<string[]>(data.events.map((e) => e.id));
  const [needs, setNeeds] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const toggleEvent = (id: string) => {
    setEvents((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    setSubmitting(true);
    try {
      const eventNames = data.events
        .filter((ev) => events.includes(ev.id))
        .map((ev) => ev.title)
        .join(', ');
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invitation_slug: invitationSlug,
          name: name.trim(),
          guests,
          attending,
          theme: 'Udaipur Palace',
          website,
          message: [
            contact ? `Contact: ${contact}` : null,
            attending === 'yes' ? `Events: ${eventNames}` : null,
            attending === 'yes' ? `Dietary: ${dietary}` : null,
            needs ? `Needs: ${needs}` : null,
            message || null,
          ]
            .filter(Boolean)
            .join(' | '),
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setError(d?.error || 'Could not save RSVP.');
        return;
      }
      setDone(true);
    } catch {
      setError('Network error — please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="px-4 py-20 sm:px-6 sm:py-28"
      style={{
        background: 'linear-gradient(180deg, #F3E7E4 0%, #ECE5EE 100%)',
      }}
    >
      <RevealBlock className="mx-auto max-w-2xl">
        <div className="relative rounded-2xl border-2 border-[#C9AD76] bg-[#FCF8F1] p-7 text-center shadow-[0_24px_64px_rgba(82,64,58,0.14)] sm:p-12">
          {/* Inner hairline gold border */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-xl border border-[#C9AD76]/55"
          />

          <div className="relative z-10">
            <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#7D5B59]">
              The last card in the envelope
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C9AD76]">
              {data.rsvpDeadline}
            </p>

            <h2
              className="mt-3 text-6xl text-[#4D3636] sm:text-7xl"
              style={{ fontFamily: '"Pinyon Script", cursive' }}
            >
              R.s.v.p.
            </h2>

            {!done && (
              <>
                <p
                  className="mx-auto mt-2 max-w-sm text-base italic text-[#6B4E4E]"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  We have saved you a seat by the lotus fountain. Kindly let us know if you can join us.
                </p>

                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#7D5B59] px-7 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FCF8F1] shadow-sm transition hover:bg-[#6B4E4E] cursor-pointer"
                >
                  {expanded ? 'Hide Reply Card' : 'Open Reply Card'}
                </button>
              </>
            )}

            {done ? (
              <div className="mt-6 rounded-xl border border-[#C9AD76]/60 bg-[#F5EFE4] p-7">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#46614A]" />
                <p
                  className="mt-3 text-3xl italic text-[#4D3636]"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  With heartfelt thanks, {name}
                </p>
                <p className="mt-1.5 text-xs text-[#524A47]">
                  Your reply card has been received and saved to our guest list.
                </p>
              </div>
            ) : (
              <div className="ud-reply-body text-left" data-open={expanded ? 'true' : 'false'}>
                <div className="ud-reply-inner">
                  <form
                    onSubmit={handleSubmit}
                    className="mt-9 space-y-6 border-t border-[#C9AD76]/50 pt-8"
                  >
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
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#7D5B59]">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="ud-underline-input"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#7D5B59]">
                          Email or Phone
                        </label>
                        <input
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="ud-underline-input"
                        />
                      </div>
                    </div>

                    {/* Attending Radio */}
                    <div>
                      <span className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#7D5B59]">
                        Will You Attend?
                      </span>
                      <div className="mt-3 flex flex-wrap gap-6 text-sm text-[#3D2E2C]">
                        <label className="inline-flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={attending === 'yes'}
                            onChange={() => setAttending('yes')}
                            className="accent-[#6B4E4E]"
                          />
                          Joyfully accepts
                        </label>
                        <label className="inline-flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={attending === 'no'}
                            onChange={() => setAttending('no')}
                            className="accent-[#6B4E4E]"
                          />
                          Regretfully declines
                        </label>
                      </div>
                    </div>

                    {attending === 'yes' && (
                      <>
                        <div className="grid gap-6 sm:grid-cols-2">
                          <div>
                            <label className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#7D5B59]">
                              Number of Guests
                            </label>
                            <select
                              value={guests}
                              onChange={(e) => setGuests(Number(e.target.value))}
                              className="ud-underline-input bg-transparent"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                <option key={n} value={n}>
                                  {n} {n === 1 ? 'Guest' : 'Guests'}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#7D5B59]">
                              Dietary Preference
                            </label>
                            <select
                              value={dietary}
                              onChange={(e) => setDietary(e.target.value)}
                              className="ud-underline-input bg-transparent"
                            >
                              <option value="Vegetarian">Vegetarian</option>
                              <option value="Jain">Jain</option>
                              <option value="Vegan">Vegan</option>
                              <option value="Gluten-Free">Gluten-Free</option>
                              <option value="No Restrictions">No Restrictions</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <span className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#7D5B59]">
                            Which Celebrations Will You Join?
                          </span>
                          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#3D2E2C]">
                            {data.events.map((ev) => (
                              <label key={ev.id} className="inline-flex items-center gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={events.includes(ev.id)}
                                  onChange={() => toggleEvent(ev.id)}
                                  className="accent-[#6B4E4E]"
                                />
                                {ev.title}
                              </label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#7D5B59]">
                            Accessibility Needs
                          </label>
                          <input
                            type="text"
                            value={needs}
                            onChange={(e) => setNeeds(e.target.value)}
                            placeholder="Optional assistance or seating notes"
                            className="ud-underline-input"
                          />
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#7D5B59]">
                        A Message or Blessing
                      </label>
                      <textarea
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={`Write a warm note for ${data.coupleDisplay}…`}
                        className="ud-underline-input resize-none"
                      />
                    </div>

                    {error && <p className="text-xs font-semibold text-red-700">{error}</p>}

                    <div className="pt-2 text-center">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#6B4E4E] px-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FCF8F1] shadow-md transition hover:bg-[#573E3E] disabled:opacity-60 cursor-pointer"
                      >
                        {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                        <span>Send Our Love &amp; RSVP</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}
