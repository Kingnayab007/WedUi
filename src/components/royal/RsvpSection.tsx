'use client';

import { useState } from 'react';
import { CheckCircle2, Heart, Loader2, Minus, Plus } from 'lucide-react';
import { RoyalDivider } from './FloralOrnaments';
import { ScrollReveal } from './ScrollReveal';

export function RsvpSection({
  invitationSlug = 'royal-wedding',
}: {
  invitationSlug?: string;
} = {}) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(2);
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    name: string;
    attending: 'yes' | 'no';
    guests: number;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invitation_slug: invitationSlug,
          name: name.trim(),
          guests,
          attending,
          message: message.trim(),
          theme: 'Royal Palace',
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Could not save your RSVP. Please try again.');
        return;
      }
      setSubmitted({ name: name.trim(), attending, guests });
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="mx-auto max-w-2xl px-4 pb-20 pt-10 sm:px-6 sm:pb-28">
      <ScrollReveal>
        <div className="rounded-[1.75rem] border border-[#D4A13B]/65 bg-[#FFFDF8] p-6 shadow-[0_20px_54px_rgba(92,17,30,0.12)] sm:p-10">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8C6828]">
              Kindly Respond
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#5C111E] sm:text-5xl">
              RSVP
            </h2>
            <RoyalDivider className="my-4" />
            <p className="mx-auto max-w-md text-sm text-[#5B3A31]">
              Please let us know if you will be joining us so we can prepare a royal welcome for you.
            </p>
          </div>

          {submitted ? (
            <div className="mt-8 rounded-2xl border border-[#C69436] bg-[#5C111E] px-6 py-10 text-center text-[#FFF6DE]">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#F4DA92]" />
              <h3 className="mt-4 font-display text-3xl font-semibold text-[#F8E29E]">
                Thank You, {submitted.name}
              </h3>
              <p className="mt-2 text-sm text-[#F4E2B6]">
                {submitted.attending === 'yes'
                  ? `We are overjoyed to welcome you (${submitted.guests} ${
                      submitted.guests === 1 ? 'guest' : 'guests'
                    }) to our celebrations!`
                  : 'We will miss your presence dearly and thank you for sending your warm wishes.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setName('');
                  setMessage('');
                  setGuests(2);
                  setAttending('yes');
                }}
                className="mt-6 rounded-full border border-[#E9C86E]/60 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[#F8E29E] hover:bg-white/10 cursor-pointer"
              >
                Update / Add Another RSVP
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-[#5C111E]"
                >
                  Full Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="h-12 w-full rounded-xl border border-[#D9BE80] bg-[#FBF6EC] px-4 text-sm text-[#2D1418] placeholder:text-[#8E7155] outline-none focus:border-[#5C111E] focus:ring-2 focus:ring-[#C69436]/25"
                />
              </div>

              {/* Attending Yes / No */}
              <div>
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-[#5C111E]">
                  Will You Attend?
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    className={`min-h-[48px] rounded-xl border-2 px-4 text-sm font-semibold transition cursor-pointer ${
                      attending === 'yes'
                        ? 'border-[#5C111E] bg-[#5C111E] text-[#FFF4D6] shadow-md'
                        : 'border-[#E0CBA0] bg-white text-[#5B3A31] hover:bg-[#FBF2DC]'
                    }`}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    className={`min-h-[48px] rounded-xl border-2 px-4 text-sm font-semibold transition cursor-pointer ${
                      attending === 'no'
                        ? 'border-[#5C111E] bg-[#5C111E] text-[#FFF4D6] shadow-md'
                        : 'border-[#E0CBA0] bg-white text-[#5B3A31] hover:bg-[#FBF2DC]'
                    }`}
                  >
                    Regretfully Declines
                  </button>
                </div>
              </div>

              {/* Number of Guests */}
              {attending === 'yes' && (
                <div>
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-[#5C111E]">
                    Number of Guests
                  </span>
                  <div className="flex items-center justify-between rounded-xl border border-[#D9BE80] bg-[#FBF6EC] px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C69436] bg-white text-[#5C111E] hover:bg-[#FBF2DC] cursor-pointer"
                      aria-label="Decrease guests"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-display text-2xl font-bold tabular-nums text-[#5C111E]">
                      {guests} {guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(12, g + 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C69436] bg-white text-[#5C111E] hover:bg-[#FBF2DC] cursor-pointer"
                      aria-label="Increase guests"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Optional Wish / Note */}
              <div>
                <label
                  htmlFor="rsvp-msg"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-[#5C111E]"
                >
                  Blessings or Note <span className="font-normal opacity-65">(Optional)</span>
                </label>
                <textarea
                  id="rsvp-msg"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a warm wish for the couple…"
                  className="w-full rounded-xl border border-[#D9BE80] bg-[#FBF6EC] p-3.5 text-sm text-[#2D1418] placeholder:text-[#8E7155] outline-none focus:border-[#5C111E] focus:ring-2 focus:ring-[#C69436]/25"
                />
              </div>

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#D8AC4E] bg-gradient-to-r from-[#5C111E] via-[#701625] to-[#5C111E] px-6 text-sm font-bold uppercase tracking-[0.18em] text-[#F9E3A2] shadow-lg transition hover:brightness-110 active:scale-99 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Heart className="h-4 w-4 fill-[#F4DA92] text-[#F4DA92]" />
                )}
                <span>{submitting ? 'Sending RSVP…' : 'Send RSVP'}</span>
              </button>
            </form>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
