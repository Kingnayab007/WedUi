'use client';

import { useState } from 'react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import { FloralCorner, RoyalDivider } from './FloralOrnaments';
import { ScrollReveal } from './ScrollReveal';

interface VenueSectionProps {
  name: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  note: string;
  googleMapsUrl: string;
}

export function VenueSection({
  name,
  addressLine1,
  addressLine2,
  fullAddress,
  note,
  googleMapsUrl,
}: VenueSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section id="venue" className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-[#D4A13B]/65 bg-[#FFFDF8] px-6 py-12 text-center shadow-[0_20px_54px_rgba(92,17,30,0.12)] sm:px-12 sm:py-16">
          <FloralCorner position="tl" className="absolute left-2 top-2 h-16 w-16 sm:h-24 sm:w-24" />
          <FloralCorner position="tr" className="absolute right-2 top-2 h-16 w-16 sm:h-24 sm:w-24" />
          <FloralCorner position="bl" className="absolute bottom-2 left-2 h-16 w-16 sm:h-24 sm:w-24" />
          <FloralCorner position="br" className="absolute bottom-2 right-2 h-16 w-16 sm:h-24 sm:w-24" />

          <div className="relative z-10 flex flex-col items-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C69436] bg-[#5C111E] text-[#F5DC8E] shadow-md">
              <MapPin className="h-6 w-6" />
            </span>

            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8C6828]">
              The Royal Venue
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#5C111E] sm:text-5xl">
              {name}
            </h2>

            <RoyalDivider className="my-4" />

            <p className="text-sm font-medium text-[#3B211B] sm:text-base">{addressLine1}</p>
            <p className="text-sm text-[#5B3A31] sm:text-base">{addressLine2}</p>

            <p className="mt-4 max-w-md rounded-xl border border-[#EADBB6] bg-[#FBF6E8] px-4 py-2.5 text-xs text-[#6E4D1B]">
              {note}
            </p>

            <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full border border-[#D8AC4E] bg-[#5C111E] px-6 text-sm font-semibold text-[#FFF4D6] shadow-md transition hover:bg-[#460B16] active:scale-98"
              >
                <Navigation className="h-4 w-4 text-[#F3D88C]" />
                <span>Get Directions</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#C69436]/60 bg-white px-5 text-sm font-semibold text-[#5C111E] transition hover:bg-[#FBF2DC] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
