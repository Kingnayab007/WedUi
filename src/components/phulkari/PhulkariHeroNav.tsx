'use client';

import Link from 'next/link';
import { PHULKARI_DATA } from '@/lib/phulkari/data';
import type { PhulkariData } from '@/lib/phulkari/store';
import { SparkleStar } from './PhulkariMotifs';

const PETALS = [
  { left: '8%', dur: '13s', delay: '0s', dx: '34px', color: '#F29AB5' },
  { left: '22%', dur: '16s', delay: '2.4s', dx: '-28px', color: '#F6C82F' },
  { left: '38%', dur: '14s', delay: '5s', dx: '26px', color: '#F7C4B4' },
  { left: '56%', dur: '17s', delay: '1.2s', dx: '-36px', color: '#E0517F' },
  { left: '72%', dur: '12.5s', delay: '3.6s', dx: '22px', color: '#F6C82F' },
  { left: '86%', dur: '15s', delay: '0.8s', dx: '-24px', color: '#F29AB5' },
];

export function PhulkariHeroNav({
  data = PHULKARI_DATA,
  rsvpHref = '/phulkari-haveli/rsvp',
  showEdit = true,
}: {
  data?: PhulkariData;
  rsvpHref?: string;
  showEdit?: boolean;
}) {
  const navLinks = [
    { href: '#story', label: 'Our Story' },
    { href: '#celebrations', label: 'Celebrations' },
    { href: '#venue', label: 'Venue' },
    { href: '#guide', label: 'Guest Guide' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <>
      {/* Persistent Floating Cream Pill Navbar */}
      <nav
        aria-label="Wedding navigation"
        className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full border border-[#E2C17A]/65 bg-[#FAF4EB]/92 px-3 py-1.5 shadow-[0_10px_30px_rgba(61,26,31,0.16)] backdrop-blur-md sm:px-5"
      >
        <div className="flex items-center gap-3 sm:gap-6">
          <a
            href="#home"
            className="whitespace-nowrap font-display text-lg font-semibold italic text-[#3D1A1F]"
          >
            {data.monogram}
          </a>

          <div className="hidden items-center gap-5 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="whitespace-nowrap text-[12px] font-medium text-[#5C3B3E] transition hover:text-[#7B112D]"
              >
                {l.label}
              </a>
            ))}
          </div>

          {showEdit && (
            <Link
              href="/phulkari-haveli/edit"
              className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C3B3E] transition hover:text-[#7B112D]"
            >
              Edit
            </Link>
          )}

          <Link
            href={rsvpHref}
            className="inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#7B112D] px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFFDF7] transition hover:bg-[#881234]"
          >
            <span>RSVP</span>
            <SparkleStar className="h-2.5 w-2.5 text-[#F6C82F]" />
          </Link>
        </div>
      </nav>

      {/* Full-Bleed Watercolor Haveli Hero */}
      <section
        id="home"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#471422]"
      >
        <img
          src={data.images.hero}
          alt="Hand-painted watercolor Punjabi brick-red haveli framed by mustard fields and marigolds"
          className="absolute inset-0 h-full w-full scale-[1.06] object-cover object-center"
        />

        {/* Subtle directional scrim ensuring razor-sharp white serif legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(42,10,16,0.34) 0%, rgba(42,10,16,0.16) 42%, rgba(42,10,16,0.52) 100%)',
          }}
        />

        {/* Drifting petals */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {PETALS.map((p, i) => (
            <svg
              key={i}
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill={p.color}
              className="ph-petal absolute top-0 opacity-75"
              style={
                {
                  left: p.left,
                  '--dur': p.dur,
                  '--delay': p.delay,
                  '--dx': p.dx,
                } as React.CSSProperties
              }
            >
              <path d="M10 2 C15 4 17 11 10 18 C3 11 5 4 10 2 Z" />
            </svg>
          ))}
        </div>

        {/* Corner Top Micro-labels */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-24 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FFFDF7]/95 sm:px-8">
          <span>The Wedding Of</span>
          <span>{data.city}</span>
        </div>

        {/* Monumental Center Serif Title */}
        <div className="relative z-10 mx-auto my-auto px-4 text-center">
          <h1
            className="font-display text-6xl font-normal leading-[0.94] tracking-tight text-[#FFFDF7] sm:text-8xl lg:text-[9.5rem]"
            style={{ textShadow: '0 8px 34px rgba(32,6,12,0.45)' }}
          >
            <span className="block sm:inline">{data.bride}</span>{' '}
            <span className="italic font-light text-[#F7DC94]">&amp;</span>{' '}
            <span className="block sm:inline">{data.groom}</span>
          </h1>
        </div>

        {/* Corner Bottom Micro-labels */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-5 pb-9 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFFDF7]/95 sm:px-8">
          <span className="font-display text-base italic normal-case tracking-normal text-[#FFF6DC]">
            {data.tagline}
          </span>
          <span>{data.weddingDayLabel}</span>
        </div>
      </section>

      {/* Compact Save the Date Strip */}
      <div className="border-b border-[#E2C17A]/55 bg-[#FEF9ED] px-4 py-5 text-center">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-1.5 text-xs sm:text-sm">
          <span className="font-display text-lg italic font-medium text-[#7B112D]">
            Save the date
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-[#D98C21] sm:inline-block" />
          <span className="text-[#5C3B3E]">{data.tagline}</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#D98C21] sm:inline-block" />
          <span className="font-bold tracking-[0.18em] text-[#3D1A1F]">
            {data.weddingDateCompact}
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-[#D98C21] sm:inline-block" />
          <span className="text-[#5C3B3E]">{data.venueName}</span>
        </div>
      </div>
    </>
  );
}
