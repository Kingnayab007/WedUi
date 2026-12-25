import { ChevronDown } from 'lucide-react';
import {
  FloralCorner,
  FloatingParticles,
  RoyalDivider,
} from './FloralOrnaments';

interface RoyalHeroProps {
  shloka: string;
  blessingLine: string;
  eyebrow: string;
  brideName: string;
  groomName: string;
  subtitle: string;
  city: string;
  monogram: string;
}

export function RoyalHero({
  shloka,
  blessingLine,
  eyebrow,
  brideName,
  groomName,
  subtitle,
  city,
  monogram,
}: RoyalHeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-6"
    >
      <FloatingParticles />

      {/* Outer ornate cream & gold floral card */}
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-[#D4A13B]/55 bg-[#FFFDF8]/92 px-6 py-14 text-center shadow-[0_24px_70px_rgba(92,17,30,0.12)] backdrop-blur-xs sm:px-14 sm:py-20">
        {/* Four Gold Floral Corners */}
        <FloralCorner position="tl" className="absolute left-2 top-2 h-20 w-20 sm:h-28 sm:w-28" />
        <FloralCorner position="tr" className="absolute right-2 top-2 h-20 w-20 sm:h-28 sm:w-28" />
        <FloralCorner position="bl" className="absolute bottom-2 left-2 h-20 w-20 sm:h-28 sm:w-28" />
        <FloralCorner position="br" className="absolute bottom-2 right-2 h-20 w-20 sm:h-28 sm:w-28" />

        {/* Subtle Inner Hairline Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[1.25rem] border border-[#D4A13B]/25 sm:inset-6"
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Sacred Shloka & Monogram Seal */}
          <p
            className="text-sm font-semibold tracking-wider text-[#5C111E]"
            style={{ fontFamily: 'var(--font-noto-serif-dev), serif' }}
          >
            {shloka}
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8C6828]">
            {blessingLine}
          </p>

          <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#C69436] bg-[#5C111E] text-xs font-semibold tracking-wider text-[#F4DA92] shadow-md">
            {monogram}
          </div>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6E4D1B]">
            {eyebrow}
          </p>

          {/* Shimmering Gold Serif Couple Names */}
          <h1 className="mt-4 flex flex-col items-center font-display leading-[1.06]">
            <span className="royal-gold-shimmer text-5xl font-semibold tracking-tight sm:text-7xl">
              {brideName}
            </span>
            <span className="my-1.5 font-display text-2xl italic text-[#5C111E] sm:text-3xl">
              &amp;
            </span>
            <span className="royal-gold-shimmer text-5xl font-semibold tracking-tight sm:text-7xl">
              {groomName}
            </span>
          </h1>

          <RoyalDivider className="my-6" />

          <p className="max-w-sm text-sm leading-relaxed text-[#4F2D24] sm:text-base">
            {subtitle}
          </p>

          <div className="mt-6 inline-flex items-center rounded-full border border-[#C69436]/60 bg-[#FBF2DC] px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#5C111E]">
            {city}
          </div>

          <a
            href="#save-the-date"
            className="mt-8 inline-flex flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8C6828] transition hover:text-[#5C111E]"
          >
            <span>Scroll to Reveal</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
