'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  Coffee,
  Flag,
  Gift,
  Heart,
  Hotel,
  MapPin,
  Plane,
  Shirt,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { PHULKARI_DATA } from '@/lib/phulkari/data';
import type { PhulkariData } from '@/lib/phulkari/store';
import { RevealBlock } from '@/components/templates/ScrollChoreography';
import {
  PhulkariDiamond,
  PhulkariRule,
  SparkleStar,
  TextileSwatchArt,
  WaxSealBadge,
} from './PhulkariMotifs';

export function StoryTrunkCityFaq({
  data = PHULKARI_DATA,
  rsvpHref = '/phulkari-haveli/rsvp',
}: {
  data?: PhulkariData;
  rsvpHref?: string;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const cityIcon = (type: string) => {
    switch (type) {
      case 'temple':
        return <SparkleStar className="h-7 w-7" color="#C98A00" />;
      case 'border':
        return <Flag className="h-7 w-7 text-[#7B112D]" />;
      case 'bazaar':
        return <ShoppingBag className="h-7 w-7 text-[#43965B]" />;
      default:
        return <Utensils className="h-7 w-7 text-[#C43866]" />;
    }
  };

  const guideIcon = (type: string) => {
    switch (type) {
      case 'stay':
        return <Hotel className="h-6 w-6 text-[#8C6828]" />;
      case 'wear':
        return <Shirt className="h-6 w-6 text-[#C43866]" />;
      case 'table':
        return <Coffee className="h-6 w-6 text-[#C9781A]" />;
      default:
        return <Plane className="h-6 w-6 text-[#43965B]" />;
    }
  };

  const wordmarkChars = data.coupleDisplay.split('');

  return (
    <>
      {/* 6. OUR STORY — Repeating Pastel Phulkari Satin-Stitch Pattern + Tilted Polaroids */}
      <section id="story" className="ph-phulkari-pattern px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <RevealBlock className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
              How It Started
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-5xl">
              Our Story
            </h2>
            <PhulkariRule className="mt-4" />
          </RevealBlock>

          <div className="mt-16 space-y-16 sm:space-y-24">
            {data.stories.map((story, i) => {
              const reverse = i % 2 === 1;
              return (
                <div
                  key={story.num}
                  className="relative grid items-center gap-6 md:grid-cols-12 md:gap-0"
                >
                  {/* Polaroid Watercolor Frame */}
                  <RevealBlock
                    direction={reverse ? 'right' : 'left'}
                    className={`md:col-span-6 ${reverse ? 'md:order-2' : ''}`}
                  >
                    <div
                      className={`mx-auto max-w-sm rounded-sm border border-[#E6DAC0] bg-[#FFFCF5] p-3.5 pb-10 shadow-[0_18px_40px_rgba(61,26,31,0.14)] ${story.tiltImage}`}
                    >
                      <div
                        className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xs p-6 text-center"
                        style={{ backgroundColor: story.bgTint }}
                      >
                        <Heart
                          className="h-12 w-12"
                          style={{ color: story.accentHex, fill: `${story.accentHex}22` }}
                        />
                        <p
                          className="mt-3 font-display text-2xl italic"
                          style={{ color: story.accentHex }}
                        >
                          {story.date}
                        </p>
                      </div>
                      <p className="mt-4 text-center font-display text-lg italic text-[#5C3B3E]">
                        {story.caption}
                      </p>
                    </div>
                  </RevealBlock>

                  {/* Overlapping Blush Narrative Card pinned with Saffron Wax Seal */}
                  <RevealBlock
                    direction={reverse ? 'left' : 'right'}
                    delayMs={120}
                    className={`relative md:col-span-6 ${reverse ? 'md:order-1 md:-mr-8' : 'md:-ml-8'}`}
                  >
                    <div
                      className={`relative rounded-xl border border-[#E2C17A] bg-[#FEF9ED] p-7 shadow-[0_16px_38px_rgba(61,26,31,0.12)] sm:p-9 ${story.tiltCard}`}
                    >
                      <WaxSealBadge
                        size={46}
                        className="absolute -top-5 right-6"
                      />
                      <span className="font-display text-sm font-bold tracking-[0.22em] text-[#C9781A]">
                        {story.num}
                      </span>
                      <h3 className="mt-1 font-display text-3xl font-semibold text-[#3D1A1F]">
                        {story.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5C3B3E]">
                        {story.narrative}
                      </p>
                    </div>
                  </RevealBlock>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FROM NANI'S TRUNK — 3×2 Threads of Phulkari */}
      <section className="ph-paper-bg px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <RevealBlock className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
              From Nani&apos;s Trunk
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-5xl">
              Threads of Phulkari
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#5C3B3E]">
              Six heirloom weaves stitched with devotion, blessing every doorway, shawl, and courtyard of our celebration.
            </p>
          </RevealBlock>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.threads.map((th, i) => (
              <RevealBlock key={th.num} delayMs={i * 65}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E6DAC0] bg-[#FFFCF5] p-5 shadow-xs transition hover:-translate-y-1 hover:shadow-md">
                  <div>
                    <TextileSwatchArt type={th.patternType} accent={th.accentHex} />
                    <div className="mt-4 flex items-baseline justify-between">
                      <h3 className="font-display text-2xl font-medium italic text-[#3D1A1F]">
                        {th.title}
                      </h3>
                      <span className="text-xs font-bold tracking-[0.2em] text-[#C9781A]">
                        {th.num}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C3B3E]">
                      {th.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E2C17A] px-3 py-1 text-[10px] font-semibold text-[#7B112D]">
                    <SparkleStar className="h-2.5 w-2.5 text-[#D98C21]" />
                    {th.badge}
                  </span>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHILE YOU'RE IN AMRITSAR — Peach-Apricot City Guide (#FCE8CE) */}
      <section className="bg-[#FCE8CE] px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <RevealBlock className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
              While You&apos;re in Amritsar
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-5xl">
              A Little City Guide
            </h2>
            <PhulkariRule className="mt-4" />
          </RevealBlock>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.citySpots.map((spot, i) => (
              <RevealBlock key={spot.num} delayMs={i * 75}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2C17A]/70 bg-[#FEF9ED] p-6 text-center shadow-xs">
                  <div>
                    <div
                      className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${spot.accentHex}16` }}
                    >
                      {cityIcon(spot.icon)}
                    </div>
                    <p className="mt-4 text-[11px] font-bold tracking-[0.22em] text-[#C9781A]">
                      {spot.num}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#3D1A1F]">
                      {spot.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C3B3E]">
                      {spot.description}
                    </p>
                  </div>

                  <span className="mx-auto mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#D98C21]/60 bg-white px-3 py-1 text-[10px] font-semibold text-[#5C3B3E]">
                    <MapPin className="h-3 w-3 text-[#D98C21]" />
                    {spot.distancePill}
                  </span>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GUEST INFORMATION 2×2 — Overlapping Polaroids + Wax Seal */}
      <section id="guide" className="ph-paper-bg px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <RevealBlock className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
              Guest Information
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-5xl">
              Everything You Need to Know
            </h2>
            <PhulkariRule className="mt-4" />
          </RevealBlock>

          <div className="mt-14 grid gap-12 md:grid-cols-2">
            {data.guestGuide.map((item, i) => (
              <RevealBlock key={item.id} delayMs={i * 80} className="text-center">
                {/* Overlapping Tilted Polaroid Pair */}
                <div className="relative mx-auto flex h-44 max-w-xs items-center justify-center">
                  <div
                    className="w-36 -rotate-6 rounded-sm border border-[#E6DAC0] bg-[#FFFCF5] p-2 pb-6 shadow-md"
                  >
                    <div
                      className="flex aspect-square items-center justify-center rounded-xs"
                      style={{ backgroundColor: item.tint1 }}
                    >
                      {guideIcon(item.icon)}
                    </div>
                    <p className="mt-1.5 font-display text-[11px] italic text-[#5C3B3E]">
                      {item.caption1}
                    </p>
                  </div>
                  <div
                    className="-ml-6 mt-5 w-36 rotate-6 rounded-sm border border-[#E6DAC0] bg-[#FFFCF5] p-2 pb-6 shadow-lg"
                  >
                    <div
                      className="flex aspect-square items-center justify-center rounded-xs"
                      style={{ backgroundColor: item.tint2 }}
                    >
                      <PhulkariDiamond className="h-7 w-7" />
                    </div>
                    <p className="mt-1.5 font-display text-[11px] italic text-[#5C3B3E]">
                      {item.caption2}
                    </p>
                  </div>
                </div>

                <WaxSealBadge size={44} className="mx-auto mt-3" />

                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
                  {item.eyebrow}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#3D1A1F]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#5C3B3E]">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E2C17A] bg-[#FEF9ED] px-3.5 py-1 text-[11px] font-semibold text-[#7B112D]">
                  <SparkleStar className="h-2.5 w-2.5 text-[#D98C21]" />
                  {item.pill}
                </span>
              </RevealBlock>
            ))}
          </div>

          {/* 10. SHAGUN — Asymmetric Gift Note */}
          <div className="mx-auto mt-24 grid max-w-4xl items-center gap-10 rounded-3xl border border-[#E2C17A]/70 bg-[#FEF9ED] p-8 sm:grid-cols-12 sm:p-12">
            <RevealBlock direction="left" className="sm:col-span-5">
              <div className="mx-auto max-w-[240px] -rotate-2 rounded-sm border border-[#E6DAC0] bg-[#FFFCF5] p-3 pb-8 shadow-lg">
                <div className="flex aspect-square flex-col items-center justify-center rounded-xs bg-[#FBE8EE]">
                  <Gift className="h-12 w-12 text-[#7B112D]" />
                </div>
                <p className="mt-3 text-center font-display text-base italic text-[#5C3B3E]">
                  No boxed gifts, please
                </p>
              </div>
            </RevealBlock>
            <RevealBlock direction="right" className="sm:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
                Shagun
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-4xl">
                Your Presence Is the Gift
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C3B3E]">
                Having our favourite people travel to Amritsar to dance, laugh, and bless us means more than anything wrapped in paper. If you still wish to offer blessings, traditional shagun or a handwritten card is warmly cherished.
              </p>
              <p className="mt-4 font-display text-lg italic text-[#7B112D]">
                — With love, the Gill &amp; Sandhu Families
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 11. FULL-BLEED MUSTARD FIELDS RSVP CALLOUT */}
      <section className="relative flex min-h-[72svh] items-center justify-center overflow-hidden bg-[#C98A00] px-4 py-20 sm:px-6">
        <img
          src={data.images.mustardRsvp}
          alt="Golden hour watercolor of Punjab mustard fields at sunset"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(42,14,18,0.12), rgba(42,14,18,0.34))' }}
        />

        <RevealBlock direction="scale" className="relative z-10 w-full max-w-xl">
          <div className="-rotate-1 rounded-2xl border border-[#E2C17A] bg-[#FEF9ED]/96 px-7 py-12 text-center shadow-[0_28px_65px_rgba(42,14,18,0.28)] sm:px-12">
            <PhulkariDiamond className="mx-auto h-6 w-6" />
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.28em] text-[#C9781A]">
              RSVP
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-4xl">
              Please Confirm Your Attendance
            </h2>
            <p className="mt-2.5 text-sm text-[#5C3B3E]">{data.rsvpBy}</p>

            {/* Combined Date + Deep Wine CTA Pill */}
            <div className="mx-auto mt-7 flex max-w-md flex-col items-center justify-between gap-3 rounded-full border border-[#D8CEB9] bg-[#EFE9DC] p-2 sm:flex-row sm:pl-6">
              <div className="text-center sm:text-left">
                <p className="font-display text-lg font-bold leading-none text-[#3D1A1F]">
                  {data.weddingDateDisplay}
                </p>
                <p className="mt-0.5 text-[10px] text-[#5C3B3E]">{data.venueName}</p>
              </div>
              <Link
                href={rsvpHref}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#7B112D] px-6 text-xs font-bold uppercase tracking-[0.18em] text-[#FFFDF7] shadow-md transition hover:bg-[#881234] sm:w-auto"
              >
                <span>Submit RSVP</span>
                <SparkleStar className="h-3 w-3 text-[#F6C82F]" />
              </Link>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* 12. FAQ — 2-Column Editorial Accordion */}
      <section id="faq" className="ph-paper-bg px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
              Frequently Asked Questions
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-5xl">
              Questions You May Have
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C3B3E]">
              Everything from Amritsar winter coats to Gurdwara etiquette. And if you ever get lost on the way, ask any aunty at the haveli — she will know, and she will also feed you.
            </p>
          </RevealBlock>

          <div className="divide-y divide-[#E2C17A]/60 border-y border-[#E2C17A]/60 lg:col-span-7">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="flex items-start gap-3 font-display text-xl font-medium text-[#3D1A1F] sm:text-2xl">
                      <SparkleStar className="mt-2 h-3.5 w-3.5 text-[#D98C21]" />
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#7B112D] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pl-7 pr-4 text-sm leading-relaxed text-[#5C3B3E]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. FULL-BLEED TWILIGHT COURTYARD FOOTER */}
      <footer className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden bg-[#1B0D1D] px-4 pt-20 text-center text-[#FFFDF7] sm:px-6">
        <img
          src={data.images.footerTwilight}
          alt="Twilight watercolor of a heritage Punjabi haveli courtyard lit by lanterns"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,8,20,0.42) 0%, rgba(22,8,20,0.52) 55%, rgba(22,8,20,0.82) 100%)',
          }}
        />

        {/* Twinkling golden light motes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[
            { l: '14%', t: '26%', d: '4.5s', dl: '0s' },
            { l: '82%', t: '22%', d: '5.6s', dl: '1s' },
            { l: '32%', t: '62%', d: '6s', dl: '2s' },
            { l: '70%', t: '58%', d: '4.8s', dl: '0.6s' },
            { l: '50%', t: '38%', d: '5.2s', dl: '1.4s' },
          ].map((m, i) => (
            <span
              key={i}
              className="ph-mote absolute h-2 w-2 rounded-full bg-[#F6D37A]"
              style={
                {
                  left: m.l,
                  top: m.t,
                  '--dur': m.d,
                  '--delay': m.dl,
                  boxShadow: '0 0 14px #F6D37A',
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto my-auto max-w-5xl py-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-[#F2D58C]">
            With Love
          </p>
          <p className="ph-tracked-title mt-3 font-display text-lg text-[#FFFDF7]/90 sm:text-2xl">
            We can&apos;t wait to celebrate with you
          </p>

          {/* Split-Character Staggered Wordmark */}
          <h2
            aria-label={data.coupleDisplay}
            className="mt-6 font-display text-6xl italic leading-[1.02] text-[#FFFDF7] sm:text-8xl lg:text-[7.5rem]"
            style={{ textShadow: '0 10px 36px rgba(0,0,0,0.55)' }}
          >
            {wordmarkChars.map((ch, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                className="inline-block"
                style={{
                  animation: `ph-letter-rise 0.6s cubic-bezier(0.22,1,0.36,1) ${idx * 35}ms both`,
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h2>

          <Link
            href={rsvpHref}
            className="mt-9 inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#FFFDF7]/50 bg-white/14 px-8 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFDF7] backdrop-blur-md transition hover:bg-white/25"
          >
            <span>Submit RSVP</span>
            <SparkleStar className="h-3 w-3 text-[#F6C82F]" />
          </Link>
        </div>

        {/* Hairline Bottom Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-white/20 py-5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#FFFDF7]/85">
          <span>{data.coupleDisplay}</span>
          <span>{data.weddingDateCompact}</span>
          <span>{data.venueFull}</span>
        </div>
      </footer>
    </>
  );
}
