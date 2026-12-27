'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Heart,
  Loader2,
  MapPin,
  Minus,
  Navigation,
  Pencil,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';
import type { SignatureEvent, SignatureTheme } from '@/lib/signature-themes/registry';
import { DynamicFontLoader } from '@/components/templates/DynamicFontLoader';
import { TemplateMotifSvg } from '@/components/templates/TemplateMotifSvg';
import {
  ParallaxLayer,
  RevealBlock,
  ScrollProgressBar,
} from '@/components/templates/ScrollChoreography';
import { PhotoGallerySection } from '@/components/templates/PhotoGallerySection';
import { MusicController, type MusicControllerHandle } from '@/components/royal/MusicController';
import './signature.css';
import '@/components/templates/theme-scenes.css';
import { SignatureOpening } from './SignatureOpening';
import { SignatureScratchReveal } from './SignatureScratchReveal';
import { RitualGuideSection } from './RitualGuideSection';

interface SignatureExperienceProps {
  theme: SignatureTheme;
  invitationSlug?: string;
}

function toGcalStamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function buildGcalUrl(ev: SignatureEvent, couple: string, venueName: string, address: string) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${ev.name} — ${couple}`,
    dates: `${toGcalStamp(ev.startIso)}/${toGcalStamp(ev.endIso)}`,
    ctz: 'Asia/Kolkata',
    details: `${ev.tagline}\nDress Code: ${ev.dressCode}`,
    location: `${ev.venue}, ${venueName}, ${address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function LiveCountdown({
  targetIso,
  palette,
  displayFontCss,
}: {
  targetIso: string;
  palette: SignatureTheme['palette'];
  displayFontCss: string;
}) {
  const [tick, setTick] = useState<{ d: string; h: string; m: string; s: string } | null>(null);

  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
      setTick({
        d: String(Math.floor(diff / 86400000)).padStart(2, '0'),
        h: String(Math.floor((diff / 3600000) % 24)).padStart(2, '0'),
        m: String(Math.floor((diff / 60000) % 60)).padStart(2, '0'),
        s: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  const boxes = [
    { label: 'Days', val: tick?.d ?? '--' },
    { label: 'Hours', val: tick?.h ?? '--' },
    { label: 'Minutes', val: tick?.m ?? '--' },
    { label: 'Seconds', val: tick?.s ?? '--' },
  ];

  return (
    <div className="mx-auto mt-8 grid max-w-xl grid-cols-4 gap-2.5 sm:gap-4">
      {boxes.map((b) => (
        <div
          key={b.label}
          className="rounded-2xl border px-2 py-4 text-center shadow-md sm:py-6"
          style={{
            backgroundColor: palette.accentPrimary,
            borderColor: palette.borderSubtle,
            color: palette.textOnAccent,
          }}
        >
          <span
            className="block text-3xl font-bold tabular-nums sm:text-5xl"
            style={{ fontFamily: displayFontCss }}
          >
            {b.val}
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] opacity-85">
            {b.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SignatureExperience({
  theme,
  invitationSlug,
}: SignatureExperienceProps) {
  const musicRef = useRef<MusicControllerHandle>(null);
  const [entered, setEntered] = useState(false);

  // RSVP state
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(2);
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rsvpDone, setRsvpDone] = useState(false);

  const { palette, fontPairing, couple, blessing, families, events, venue } = theme;

  const submitRsvp = async (e: React.FormEvent) => {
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
          invitation_slug: invitationSlug || theme.slug,
          name: name.trim(),
          guests,
          attending,
          message: message.trim(),
          theme: theme.name,
          website,
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setError(d?.error || 'Could not submit RSVP.');
        return;
      }
      setRsvpDone(true);
    } catch {
      setError('Network error — please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip"
      style={{
        backgroundColor: palette.bgPage,
        color: palette.textPrimary,
        fontFamily: fontPairing.bodyCss,
      }}
    >
      <DynamicFontLoader pairings={[fontPairing]} />
      <SignatureOpening
        theme={theme}
        onEnterTap={() => musicRef.current?.start()}
        onComplete={() => setEntered(true)}
      />
      <MusicController ref={musicRef} musicUrl="/media/instrumental.mp3" visible={entered} />

      {entered && (
        <>
          <ScrollProgressBar color={palette.accentPrimary} />

          {/* Floating Back & Theme Pill */}
          <header
            className="sticky top-0 z-30 border-b backdrop-blur-md"
            style={{
              backgroundColor: `${palette.bgPage}DC`,
              borderColor: palette.borderSubtle,
            }}
          >
            <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
              <Link
                href="/signature-themes"
                className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-85 hover:opacity-100"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Themes</span>
              </Link>
              <span
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: palette.accentPrimary }}
              >
                {theme.name} • {theme.traditionLabel}
              </span>
              <div className="flex items-center gap-2">
                <Link
                  href={`/signature-themes/${theme.slug}/edit`}
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-bold transition hover:opacity-85"
                  style={{
                    borderColor: palette.borderSubtle,
                    backgroundColor: palette.bgElevated,
                    color: palette.textPrimary,
                  }}
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </Link>
                <a
                  href="#rsvp"
                  className="rounded-full px-3.5 py-1.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: palette.accentPrimary,
                    color: palette.textOnAccent,
                  }}
                >
                  RSVP
                </a>
              </div>
            </div>
          </header>
        </>
      )}

      <main className={`transition-opacity duration-700 ${entered ? 'opacity-100' : 'opacity-0'}`}>
        {/* 1. HERO */}
        <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-24">
          <TemplateMotifSvg
            motif={theme.motif}
            color={palette.accentPrimary}
            opacity={theme.isDark ? 0.14 : 0.09}
            uid={`sig-${theme.slug}`}
          />

          <ParallaxLayer speed={0.07}>
            <div
              className="relative z-10 mx-auto max-w-2xl rounded-t-[999px] rounded-b-3xl border-2 px-6 py-16 text-center shadow-xl sm:px-14 sm:py-24"
              style={{
                backgroundColor: palette.bgSurface,
                borderColor: palette.accentPrimary,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-t-[999px] rounded-b-2xl border sm:inset-5"
                style={{ borderColor: palette.borderSubtle }}
              />

              <p
                className="text-sm font-semibold tracking-wider"
                style={{ color: palette.accentPrimary }}
              >
                {blessing.script}
              </p>
              <p className="mt-1 text-[11px]" style={{ color: palette.textSecondary }}>
                {blessing.translation}
              </p>

              <div
                className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full border-2 text-xs font-bold"
                style={{
                  borderColor: palette.accentPrimary,
                  backgroundColor: palette.bgElevated,
                  color: palette.accentPrimary,
                  fontFamily: fontPairing.displayCss,
                }}
              >
                {couple.monogram}
              </div>

              <h1
                className={`mt-6 leading-[1.06] ${
                  fontPairing.category === 'script'
                    ? 'text-5xl font-normal sm:text-7xl'
                    : 'text-4xl font-semibold tracking-tight sm:text-6xl'
                }`}
                style={{ fontFamily: fontPairing.displayCss }}
              >
                {couple.display}
              </h1>

              <div
                className="my-5 flex items-center justify-center gap-3"
                style={{ color: palette.accentPrimary }}
              >
                <span className="h-px w-14 bg-current opacity-50" />
                <span className="h-2 w-2 rotate-45 bg-current" />
                <span className="h-px w-14 bg-current opacity-50" />
              </div>

              <p
                className="mx-auto max-w-md text-sm leading-relaxed sm:text-base"
                style={{ color: palette.textSecondary }}
              >
                {couple.tagline}
              </p>

              <p
                className="mt-6 inline-block rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-[0.2em]"
                style={{
                  backgroundColor: palette.bgElevated,
                  borderColor: palette.borderSubtle,
                  color: palette.textPrimary,
                }}
              >
                {couple.city}
              </p>
            </div>
          </ParallaxLayer>
        </section>

        {/* 2. DUAL-FAMILY HOSTING CREDITS */}
        <section className="mx-auto max-w-4xl px-5 py-10 sm:px-6 sm:py-14">
          <RevealBlock className="text-center">
            <Users className="mx-auto h-6 w-6" style={{ color: palette.accentPrimary }} />
            <h2
              className="mt-2 text-3xl font-semibold sm:text-4xl"
              style={{ fontFamily: fontPairing.displayCss }}
            >
              With the Blessings of Both Families
            </h2>
          </RevealBlock>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {[
              { h: families.brideHeading, p: families.brideParents, n: families.brideNote },
              { h: families.groomHeading, p: families.groomParents, n: families.groomNote },
            ].map((fam, idx) => (
              <RevealBlock key={idx} direction={idx === 0 ? 'left' : 'right'} delayMs={100}>
                <div
                  className="h-full rounded-2xl border p-6 text-center shadow-sm"
                  style={{
                    backgroundColor: palette.bgSurface,
                    borderColor: palette.borderSubtle,
                  }}
                >
                  <p
                    className="text-[11px] font-bold uppercase tracking-[0.24em]"
                    style={{ color: palette.accentPrimary }}
                  >
                    {fam.h}
                  </p>
                  <p
                    className="mt-2 text-xl font-semibold sm:text-2xl"
                    style={{ fontFamily: fontPairing.displayCss }}
                  >
                    {fam.p}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: palette.textSecondary }}>
                    {fam.n}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* 3. SCRATCH-TO-REVEAL DATE WITH FIREWORKS / PEARLS */}
        <section className="mx-auto max-w-2xl px-5 py-12 text-center sm:px-6 sm:py-16">
          <RevealBlock>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.28em]"
              style={{ color: palette.accentPrimary }}
            >
              Save the Date
            </p>
            <h2
              className="mt-2 text-3xl font-semibold sm:text-5xl"
              style={{ fontFamily: fontPairing.displayCss }}
            >
              Reveal Our Wedding Day
            </h2>
            <div className="mt-7">
              <SignatureScratchReveal
                dayOfWeek={couple.dayOfWeek}
                dateDisplay={couple.dateDisplay}
                muhurthamLabel={couple.muhurthamLabel}
                city={couple.city}
                effect={theme.scratchEffect}
                palette={palette}
                displayFontCss={fontPairing.displayCss}
              />
            </div>
          </RevealBlock>
        </section>

        {/* 4. LIVE COUNTDOWN */}
        <section className="mx-auto max-w-3xl px-5 py-10 text-center sm:px-6 sm:py-14">
          <RevealBlock>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.28em]"
              style={{ color: palette.accentPrimary }}
            >
              Counting Down
            </p>
            <h2
              className="mt-2 text-3xl font-semibold sm:text-5xl"
              style={{ fontFamily: fontPairing.displayCss }}
            >
              Until Forever Begins
            </h2>
            <LiveCountdown
              targetIso={couple.weddingDateIso}
              palette={palette}
              displayFontCss={fontPairing.displayCss}
            />
          </RevealBlock>
        </section>

        {/* 5. INTERACTIVE RITUAL GUIDE & ETIQUETTE */}
        <RitualGuideSection
          ritualGuide={theme.ritualGuide}
          etiquette={theme.etiquette}
          palette={palette}
          displayFontCss={fontPairing.displayCss}
        />

        {/* 6. EVENTS / ITINERARY */}
        <section className="mx-auto max-w-4xl px-5 py-12 sm:px-6 sm:py-16">
          <RevealBlock className="text-center">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.28em]"
              style={{ color: palette.accentPrimary }}
            >
              The Celebrations
            </p>
            <h2
              className="mt-2 text-3xl font-semibold sm:text-5xl"
              style={{ fontFamily: fontPairing.displayCss }}
            >
              Event Schedule
            </h2>
          </RevealBlock>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {events.map((ev, idx) => (
              <RevealBlock
                key={ev.name}
                delayMs={idx * 80}
                className={events.length === 3 && idx === 2 ? 'sm:col-span-2' : ''}
              >
                <article
                  className="flex h-full flex-col justify-between rounded-2xl border p-6 shadow-sm"
                  style={{
                    backgroundColor: palette.bgSurface,
                    borderColor: palette.borderSubtle,
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p
                          className="text-[10px] font-bold uppercase tracking-[0.22em]"
                          style={{ color: palette.accentPrimary }}
                        >
                          {ev.venue}
                        </p>
                        <h3
                          className="mt-1 text-2xl font-semibold sm:text-3xl"
                          style={{ fontFamily: fontPairing.displayCss }}
                        >
                          {ev.name}
                        </h3>
                      </div>
                      <a
                        href={buildGcalUrl(ev, couple.display, venue.name, venue.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border"
                        style={{
                          borderColor: palette.borderSubtle,
                          color: palette.accentPrimary,
                        }}
                        title="Add to Google Calendar"
                      >
                        <CalendarPlus className="h-4 w-4" />
                      </a>
                    </div>

                    <p className="mt-2 text-xs sm:text-sm" style={{ color: palette.textSecondary }}>
                      {ev.tagline}
                    </p>

                    <div className="mt-4 space-y-2 text-xs sm:text-sm font-semibold">
                      <p className="flex items-center gap-2">
                        <Clock className="h-4 w-4 shrink-0" style={{ color: palette.accentPrimary }} />
                        <span>{ev.date} • {ev.time}</span>
                      </p>
                      <p
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium"
                        style={{ backgroundColor: palette.bgElevated }}
                      >
                        <Sparkles className="h-3.5 w-3.5" style={{ color: palette.accentPrimary }} />
                        Dress Code: {ev.dressCode}
                      </p>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* 7. PHOTO GALLERY */}
        <PhotoGallerySection
          eyebrow="Captured Memories"
          title="Our Gallery"
          subtitle="Upload your own photos or switch between Arched, Masonry, and Polaroid frames."
          starterPhotos={theme.galleryCaptions.map((g, idx) => ({
            id: `${theme.slug}-g-${idx}`,
            url: g.url,
            caption: g.caption,
          }))}
          palette={palette}
          displayFontCss={fontPairing.displayCss}
        />

        {/* 8. VENUE */}
        <section className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
          <RevealBlock>
            <div
              className="rounded-3xl border-2 p-8 text-center shadow-lg sm:p-12"
              style={{
                backgroundColor: palette.bgSurface,
                borderColor: palette.accentPrimary,
              }}
            >
              <MapPin className="mx-auto h-8 w-8" style={{ color: palette.accentPrimary }} />
              <p
                className="mt-4 text-[11px] font-bold uppercase tracking-[0.26em]"
                style={{ color: palette.accentPrimary }}
              >
                The Venue
              </p>
              <h2
                className="mt-2 text-3xl font-semibold sm:text-4xl"
                style={{ fontFamily: fontPairing.displayCss }}
              >
                {venue.name}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm" style={{ color: palette.textSecondary }}>
                {venue.address}
              </p>
              <p
                className="mx-auto mt-4 max-w-md rounded-xl px-4 py-2 text-xs"
                style={{ backgroundColor: palette.bgElevated, color: palette.textSecondary }}
              >
                {venue.note}
              </p>
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-sm font-semibold shadow-md transition hover:opacity-90"
                style={{
                  backgroundColor: palette.accentPrimary,
                  color: palette.textOnAccent,
                }}
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </RevealBlock>
        </section>

        {/* 9. RSVP FORM (Persisted + Tagged to Theme → Viewable in /admin/rsvps CSV Export!) */}
        <section id="rsvp" className="mx-auto max-w-2xl px-5 pb-20 pt-10 sm:px-6 sm:pb-24">
          <RevealBlock>
            <div
              className="rounded-3xl border p-6 shadow-lg sm:p-10"
              style={{
                backgroundColor: palette.bgSurface,
                borderColor: palette.borderSubtle,
              }}
            >
              <div className="text-center">
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.28em]"
                  style={{ color: palette.accentPrimary }}
                >
                  Kindly Respond
                </p>
                <h2
                  className="mt-2 text-4xl font-semibold"
                  style={{ fontFamily: fontPairing.displayCss }}
                >
                  RSVP
                </h2>
                <p className="mt-2 text-xs sm:text-sm" style={{ color: palette.textSecondary }}>
                  Responses sync directly to the Admin RSVP Dashboard with CSV export.
                </p>
              </div>

              {rsvpDone ? (
                <div
                  className="mt-7 rounded-2xl p-8 text-center"
                  style={{
                    backgroundColor: palette.accentPrimary,
                    color: palette.textOnAccent,
                  }}
                >
                  <CheckCircle2 className="mx-auto h-10 w-10" />
                  <h3
                    className="mt-3 text-3xl font-semibold"
                    style={{ fontFamily: fontPairing.displayCss }}
                  >
                    Thank You, {name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm opacity-90">
                    {attending === 'yes'
                      ? `We cannot wait to welcome ${guests} ${guests === 1 ? 'guest' : 'guests'}!`
                      : 'Thank you for sending your warm wishes.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRsvpDone(false);
                      setName('');
                      setMessage('');
                    }}
                    className="mt-5 rounded-full border border-current/40 px-5 py-2 text-xs font-semibold cursor-pointer"
                  >
                    Submit Another Response
                  </button>
                </div>
              ) : (
                <form onSubmit={submitRsvp} className="mt-7 space-y-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="h-12 w-full rounded-xl border px-4 text-sm outline-none"
                    style={{
                      backgroundColor: palette.bgElevated,
                      borderColor: palette.borderSubtle,
                      color: palette.textPrimary,
                    }}
                  />

                  <div className="grid grid-cols-2 gap-3">
                    {(['yes', 'no'] as const).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setAttending(choice)}
                        className="min-h-[46px] rounded-xl border-2 text-sm font-semibold transition cursor-pointer"
                        style={
                          attending === choice
                            ? {
                                backgroundColor: palette.accentPrimary,
                                borderColor: palette.accentPrimary,
                                color: palette.textOnAccent,
                              }
                            : {
                                backgroundColor: 'transparent',
                                borderColor: palette.borderSubtle,
                                color: palette.textPrimary,
                              }
                        }
                      >
                        {choice === 'yes' ? 'Joyfully Accepts' : 'Regretfully Declines'}
                      </button>
                    ))}
                  </div>

                  {attending === 'yes' && (
                    <div
                      className="flex items-center justify-between rounded-xl border px-3 py-2"
                      style={{
                        backgroundColor: palette.bgElevated,
                        borderColor: palette.borderSubtle,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer"
                        style={{ borderColor: palette.borderSubtle }}
                        aria-label="Decrease guests"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="text-sm font-bold tabular-nums">
                        {guests} {guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(12, g + 1))}
                        className="flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer"
                        style={{ borderColor: palette.borderSubtle }}
                        aria-label="Increase guests"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Optional wish or blessing…"
                    className="w-full rounded-xl border p-3.5 text-sm outline-none"
                    style={{
                      backgroundColor: palette.bgElevated,
                      borderColor: palette.borderSubtle,
                      color: palette.textPrimary,
                    }}
                  />

                  {error && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 border border-red-200">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full text-sm font-bold uppercase tracking-[0.18em] transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
                    style={{
                      backgroundColor: palette.accentPrimary,
                      color: palette.textOnAccent,
                    }}
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Heart className="h-4 w-4 fill-current" />
                    )}
                    {submitting ? 'Sending…' : 'Send RSVP'}
                  </button>
                </form>
              )}
            </div>
          </RevealBlock>
        </section>
      </main>

      <footer
        className="border-t px-4 py-10 text-center text-xs"
        style={{
          borderColor: palette.borderSubtle,
          backgroundColor: palette.bgSurface,
          color: palette.textSecondary,
        }}
      >
        <p
          className="text-2xl font-semibold"
          style={{ fontFamily: fontPairing.displayCss, color: palette.textPrimary }}
        >
          {couple.display}
        </p>
        <p className="mt-1">{couple.dateDisplay} • {couple.city}</p>
      </footer>
    </div>
  );
}
