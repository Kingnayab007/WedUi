'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Phone,
  Plus,
} from 'lucide-react';
import { UDAIPUR_DATA } from '@/lib/udaipur/data';
import type { UdaipurData } from '@/lib/udaipur/store';
import { DynamicFontLoader } from '@/components/templates/DynamicFontLoader';
import {
  ParallaxLayer,
  RevealBlock,
  ScrollProgressBar,
} from '@/components/templates/ScrollChoreography';
import './udaipur.css';
import { EnvelopeCeremonyGate } from './EnvelopeCeremonyGate';
import { BiFoldCelebrations } from './BiFoldCelebrations';
import { BloomingLotusCountdown } from './BloomingLotusCountdown';
import { ExpandingReplyCard } from './ExpandingReplyCard';

const PETALS = [
  { left: '6%', dur: '17s', delay: '0s', dx: '26px', fill: '#E8C3C2' },
  { left: '19%', dur: '21s', delay: '3s', dx: '-24px', fill: '#F0D5C6' },
  { left: '34%', dur: '19s', delay: '6s', dx: '32px', fill: '#DFD2E3' },
  { left: '53%', dur: '23s', delay: '1.8s', dx: '-28px', fill: '#E8C3C2' },
  { left: '69%', dur: '16.5s', delay: '4.5s', dx: '22px', fill: '#F0D5C6' },
  { left: '84%', dur: '20s', delay: '2.2s', dx: '-30px', fill: '#DFD2E3' },
];

const UDAIPUR_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Pinyon+Script&family=Manrope:wght@400;500;600&display=swap';

export function UdaipurExperience({
  data = UDAIPUR_DATA,
  showEdit = true,
  invitationSlug = 'udaipur-palace',
}: {
  data?: UdaipurData;
  showEdit?: boolean;
  invitationSlug?: string;
}) {
  const [entered, setEntered] = useState(false);
  const [openVenueIdx, setOpenVenueIdx] = useState<number | null>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div
      className="ud-parchment relative min-h-screen w-full overflow-x-clip text-[#3D2E2C]"
      style={{ fontFamily: '"Manrope", system-ui, sans-serif' }}
    >
      <DynamicFontLoader href={UDAIPUR_FONTS_URL} />

      {/* 1. Theatrical Wax-Seal Envelope Opening Gate */}
      <EnvelopeCeremonyGate data={data} showEdit={showEdit} onComplete={() => setEntered(true)} />

      {/* Hairline Gold Scroll Progress Bar */}
      <ScrollProgressBar color="#C9AD76" />

      {/* Persistent Ambient Watercolor Petals */}
      {entered && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        >
          {PETALS.map((p, i) => (
            <svg
              key={i}
              width="15"
              height="15"
              viewBox="0 0 20 20"
              fill={p.fill}
              className="ud-petal absolute top-0"
              style={
                {
                  left: p.left,
                  '--dur': p.dur,
                  '--delay': p.delay,
                  '--dx': p.dx,
                } as React.CSSProperties
              }
            >
              <path d="M10 2 C15 5 17 11 10 18 C3 11 5 5 10 2 Z" />
            </svg>
          ))}
        </div>
      )}

      {/* Minimal Floating Pill Navigation */}
      {entered && (
        <nav
          aria-label="Wedding navigation"
          className="fixed left-1/2 top-4 z-40 -translate-x-1/2 rounded-full border border-[#C9AD76]/60 bg-[#FCF8F1]/82 px-3 py-1.5 backdrop-blur-md shadow-xs sm:px-5"
        >
          <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6B4E4E] sm:gap-6">
            <a href="#story" className="hover:text-[#3D2E2C]">Story</a>
            <a href="#celebrations" className="hover:text-[#3D2E2C]">Celebrations</a>
            <a href="#venue" className="hidden sm:inline hover:text-[#3D2E2C]">Venue</a>
            <a href="#details" className="hidden sm:inline hover:text-[#3D2E2C]">Details</a>
            {showEdit && (
              <a href="/udaipur-palace/edit" className="hover:text-[#3D2E2C]">Edit</a>
            )}
            <a
              href="#rsvp"
              className="rounded-full bg-[#6B4E4E] px-3.5 py-1 text-[#FCF8F1] hover:bg-[#573E3E]"
            >
              RSVP
            </a>
          </div>
        </nav>
      )}

      <main className={`transition-opacity duration-700 ${entered ? 'opacity-100' : 'opacity-0'}`}>
        {/* 2. MULTI-PLANE PARALLAX HERO */}
        <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#F5EFE4] px-4 py-20 text-center">
          <img
            src={data.images.hero}
            alt="White marble Udaipur palace framed by floral scalloped jharokha arch and lotus fountain pool"
            className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(252,248,241,0.52) 0%, rgba(245,239,228,0.18) 58%, rgba(82,64,58,0.22) 100%)',
            }}
          />

          <ParallaxLayer speed={0.07} className="relative z-10 flex flex-col items-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#6B4E4E]">
              {data.eyebrow}
            </p>
            <h1
              className="mt-4 flex flex-col items-center leading-[0.88] text-[#4D3636]"
              style={{
                fontFamily: '"Pinyon Script", cursive',
                textShadow: '0 4px 24px rgba(255,252,245,0.85)',
              }}
            >
              <span className="text-7xl sm:text-8xl lg:text-[7.5rem]">{data.bride}</span>
              <span
                className="my-1 text-3xl italic text-[#7D5B59]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                &amp;
              </span>
              <span className="text-7xl sm:text-8xl lg:text-[7.5rem]">{data.groom}</span>
            </h1>

            <p
              className="mt-5 text-lg italic text-[#524A47] sm:text-xl"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              {data.pleasureLine}
            </p>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#6B4E4E]">
              {data.dateAndCity}
            </p>
          </ParallaxLayer>

          <a
            href="#story"
            className="absolute bottom-8 z-10 flex flex-col items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#6B4E4E]"
          >
            <span>Scroll</span>
            <ChevronDown className="ud-drop h-4 w-4" />
          </a>
        </section>

        {/* 3. OUR STORY — 4 Tilted Polaroid Milestones */}
        <section id="story" className="px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <RevealBlock className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9AD76]">
                Chapter One
              </p>
              <h2
                className="mt-2 text-5xl text-[#6B4E4E] sm:text-6xl"
                style={{ fontFamily: '"Pinyon Script", cursive' }}
              >
                Our Story
              </h2>
            </RevealBlock>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.stories.map((s, idx) => (
                <RevealBlock key={s.year} delayMs={idx * 75}>
                  <div
                    className={`rounded-sm border border-[#E2D6C1] bg-[#FCF8F1] p-3 pb-7 text-center shadow-[0_14px_34px_rgba(82,64,58,0.1)] transition hover:rotate-0 hover:-translate-y-1 ${s.tilt}`}
                  >
                    <div
                      className="flex aspect-square flex-col items-center justify-center rounded-xs p-5"
                      style={{ backgroundColor: s.tint }}
                    >
                      <span
                        className="text-4xl font-medium italic text-[#6B4E4E]"
                        style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                      >
                        {s.year}
                      </span>
                      <div className="my-2.5 h-px w-8 bg-[#C9AD76]" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7D5B59]">
                        {s.title}
                      </span>
                    </div>
                    <p
                      className="mt-3 text-sm italic text-[#524A47]"
                      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                    >
                      {s.caption}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 4. BI-FOLD CELEBRATIONS (Fanned Deck + Modal Dialog) */}
        <BiFoldCelebrations data={data} />

        {/* 5. DUAL-RING BLOOMING LOTUS COUNTDOWN */}
        <BloomingLotusCountdown data={data} />

        {/* 6. THE VENUE + Accordions */}
        <section id="venue" className="ud-parchment px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-4xl">
            <RevealBlock className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9AD76]">
                Lake Pichola
              </p>
              <h2
                className="mt-2 text-5xl text-[#6B4E4E] sm:text-6xl"
                style={{ fontFamily: '"Pinyon Script", cursive' }}
              >
                The Venue
              </h2>
            </RevealBlock>

            <RevealBlock delayMs={100} className="mt-10">
              <div className="rounded-2xl border border-[#C9AD76]/75 bg-[#FCF8F1] p-8 text-center shadow-md sm:p-12">
                <h3
                  className="text-3xl font-medium italic text-[#3D2E2C] sm:text-4xl"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  {data.venue.name}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#524A47]">
                  {data.venue.address}
                </p>

                <a
                  href={data.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#6B4E4E] px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B4E4E] transition hover:bg-[#6B4E4E] hover:text-[#FCF8F1]"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <div className="mt-8 divide-y divide-[#C9AD76]/45 border-y border-[#C9AD76]/45 text-left">
                  {data.venue.accordions.map((acc, i) => {
                    const open = openVenueIdx === i;
                    return (
                      <div key={acc.title}>
                        <button
                          type="button"
                          onClick={() => setOpenVenueIdx(open ? null : i)}
                          className="flex w-full items-center justify-between py-4 text-sm font-medium text-[#3D2E2C] cursor-pointer"
                        >
                          <span
                            className="text-xl italic"
                            style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                          >
                            {acc.title}
                          </span>
                          <Plus
                            className={`h-4 w-4 text-[#7D5B59] transition-transform ${
                              open ? 'rotate-45' : ''
                            }`}
                          />
                        </button>
                        {open && (
                          <p className="pb-4 text-xs leading-relaxed text-[#524A47] sm:text-sm">
                            {acc.body}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* 7. WHAT TO WEAR — 4 Swatch Cards with 3 Pastel Dots */}
        <section
          className="px-4 py-20 sm:px-6 sm:py-24"
          style={{ background: 'linear-gradient(180deg, #F3E7E4 0%, #F5EFE4 100%)' }}
        >
          <div className="mx-auto max-w-6xl">
            <RevealBlock className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7D5B59]">
                Wardrobe Palette
              </p>
              <h2
                className="mt-2 text-5xl text-[#6B4E4E] sm:text-6xl"
                style={{ fontFamily: '"Pinyon Script", cursive' }}
              >
                What to Wear
              </h2>
            </RevealBlock>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.events.map((ev, i) => (
                <RevealBlock key={ev.id} delayMs={i * 70}>
                  <div className="h-full rounded-2xl border border-[#C9AD76]/55 bg-[#FCF8F1] p-6 text-center shadow-xs">
                    <h3
                      className="text-2xl italic text-[#3D2E2C]"
                      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                    >
                      {ev.title}
                    </h3>
                    <div className="my-4 flex justify-center gap-2.5">
                      {ev.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-8 w-8 rounded-full border border-black/10 shadow-xs"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <p className="text-xs leading-relaxed text-[#524A47]">{ev.wear}</p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 8. GUEST NOTES & 9. FAQ + CONTACTS */}
        <section id="details" className="ud-parchment px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.guestNotes.map((g, i) => (
                <RevealBlock key={g.label} delayMs={i * 60}>
                  <div className="h-full rounded-xl border border-[#C9AD76]/55 bg-[#FCF8F1] p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9AD76]">
                      {g.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#524A47]">{g.detail}</p>
                  </div>
                </RevealBlock>
              ))}
            </div>

            <div className="mt-20 grid gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <p
                  className="text-4xl text-[#6B4E4E]"
                  style={{ fontFamily: '"Pinyon Script", cursive' }}
                >
                  Questions, answered
                </p>
                <div className="mt-5 divide-y divide-[#C9AD76]/45 border-y border-[#C9AD76]/45">
                  {data.faqs.map((faq, i) => {
                    const open = openFaqIdx === i;
                    return (
                      <div key={faq.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(open ? null : i)}
                          className="flex w-full items-center justify-between gap-3 py-4 text-left text-sm font-medium text-[#3D2E2C] cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          <Plus
                            className={`h-4 w-4 shrink-0 text-[#7D5B59] transition-transform ${
                              open ? 'rotate-45' : ''
                            }`}
                          />
                        </button>
                        {open && (
                          <p className="pb-4 text-xs leading-relaxed text-[#524A47]">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 md:col-span-5 md:pt-12">
                {data.contacts.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-2xl border border-[#C9AD76]/60 bg-[#FCF8F1] p-5"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9AD76]">
                      {c.role}
                    </p>
                    <p
                      className="mt-1 text-2xl italic text-[#3D2E2C]"
                      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                    >
                      {c.name}
                    </p>
                    <a
                      href={`tel:${c.phone.replace(/\s+/g, '')}`}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B4E4E] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {c.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. INLINE EXPANDING REPLY CARD RSVP */}
        <ExpandingReplyCard data={data} invitationSlug={invitationSlug} />

        {/* 11. BOOKEND GARDEN ARCH FOOTER */}
        <footer className="relative flex min-h-[78svh] flex-col justify-between overflow-hidden bg-[#2C2430] px-4 pt-20 text-center text-[#FCF8F1]">
          <img
            src={data.images.bookend}
            alt="Twilight bookend of bride and groom admiring the illuminated Udaipur palace with floating diyas"
            className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(28,20,30,0.48) 0%, rgba(28,20,30,0.22) 52%, rgba(28,20,30,0.68) 100%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <p
              className="text-4xl text-[#FFF8EB] sm:text-5xl"
              style={{
                fontFamily: '"Pinyon Script", cursive',
                textShadow: '0 4px 20px rgba(0,0,0,0.45)',
              }}
            >
              We can&apos;t wait to celebrate with you.
            </p>
            <p
              className="mt-3 text-3xl italic text-[#F3E2BE] sm:text-4xl"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              {data.coupleDisplay}
            </p>
          </div>

          <div className="relative z-10 mt-auto border-t border-white/25 py-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#FCF8F1]/85">
            Made with love · {data.dateDisplay} · {data.city}
          </div>
        </footer>
      </main>
    </div>
  );
}
