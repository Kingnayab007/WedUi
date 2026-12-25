'use client';

import { useEffect, useState } from 'react';
import { PHULKARI_DATA } from '@/lib/phulkari/data';
import type { PhulkariData } from '@/lib/phulkari/store';
import { RevealBlock } from '@/components/templates/ScrollChoreography';
import { PhulkariDiamond, PhulkariRule, WaxSealBadge } from './PhulkariMotifs';

export function FamiliesAndEnvelope({ data = PHULKARI_DATA }: { data?: PhulkariData }) {
  const [envOpen, setEnvOpen] = useState(false);
  const [tick, setTick] = useState<{ d: string; h: string; m: string; s: string } | null>(null);

  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, new Date(data.weddingDateIso).getTime() - Date.now());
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
  }, [data.weddingDateIso]);

  return (
    <section className="ph-paper-bg px-4 py-20 sm:px-6 sm:py-28">
      {/* 1. OUR FAMILIES — Symmetrical Double-Line Gold Cusped Arches */}
      <div className="mx-auto max-w-5xl text-center">
        <RevealBlock>
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
            With Blessings From
          </p>
          <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-5xl">
            Our Families
          </h2>
          <PhulkariRule className="mt-4" />
        </RevealBlock>

        <div className="mt-12 grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
          {/* Bride's Family Arch */}
          <RevealBlock direction="left" delayMs={100}>
            <div className="relative rounded-t-[999px] rounded-b-2xl border-2 border-[#E2C17A] bg-[#FEF9ED] px-7 pb-10 pt-14 text-center shadow-xs">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-t-[999px] rounded-b-xl border border-[#E2C17A]/60"
              />
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
                {data.families.bride.eyebrow}
              </p>
              <p className="mt-3 font-display text-2xl font-semibold text-[#3D1A1F] sm:text-3xl">
                {data.families.bride.parents}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5C3B3E]">
                {data.families.bride.grandparents}
              </p>
              <p className="mt-5 font-display text-4xl italic text-[#D98C21]">
                {data.families.bride.highlight}
              </p>
            </div>
          </RevealBlock>

          {/* Center Phulkari Diamond + Saffron & */}
          <RevealBlock direction="scale" delayMs={180} className="flex flex-col items-center gap-2">
            <PhulkariDiamond className="h-7 w-7" />
            <span className="font-display text-6xl italic text-[#D98C21]">&amp;</span>
          </RevealBlock>

          {/* Groom's Family Arch */}
          <RevealBlock direction="right" delayMs={140}>
            <div className="relative rounded-t-[999px] rounded-b-2xl border-2 border-[#E2C17A] bg-[#FEF9ED] px-7 pb-10 pt-14 text-center shadow-xs">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-t-[999px] rounded-b-xl border border-[#E2C17A]/60"
              />
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
                {data.families.groom.eyebrow}
              </p>
              <p className="mt-3 font-display text-2xl font-semibold text-[#3D1A1F] sm:text-3xl">
                {data.families.groom.parents}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5C3B3E]">
                {data.families.groom.grandparents}
              </p>
              <p className="mt-5 font-display text-4xl italic text-[#D98C21]">
                {data.families.groom.highlight}
              </p>
            </div>
          </RevealBlock>
        </div>

        <RevealBlock delayMs={200}>
          <p className="mx-auto mt-10 max-w-xl font-display text-xl italic text-[#5C3B3E] sm:text-2xl">
            {data.families.closingLine}
          </p>
        </RevealBlock>
      </div>

      {/* 2. SAVE THE DATE — Interactive Peach Wax-Sealed Envelope with Live Countdown */}
      <div className="mx-auto mt-24 max-w-2xl text-center sm:mt-32">
        <RevealBlock>
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
            Save the Date
          </p>
          <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-4xl">
            Unseal the Countdown
          </h2>
          <p className="mx-auto mt-2.5 max-w-md text-sm text-[#5C3B3E]">
            A keepsake envelope waiting for you — tap the scalloped phulkari wax seal to reveal every ticking second.
          </p>
        </RevealBlock>

        {/* Interactive Envelope */}
        <RevealBlock direction="scale" delayMs={120} className="mt-20 sm:mt-24">
          <div
            className={`relative mx-auto h-64 w-full max-w-md select-none sm:h-72 ${
              envOpen ? 'ph-env-open' : ''
            }`}
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 rounded-2xl border border-[#DFBC8E] bg-[#F6D7BD] shadow-[0_22px_52px_rgba(61,26,31,0.16)]" />

            {/* Sliding Stationery Countdown Card */}
            <div className="ph-env-card absolute inset-x-4 bottom-4 top-5 z-10 flex flex-col items-center justify-center rounded-xl border border-[#E2C17A] bg-[#FEF9ED] px-4 py-6 text-center shadow-md sm:inset-x-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
                {data.weddingDateDisplay}
              </p>
              <p className="mt-1 font-display text-xl italic text-[#3D1A1F]">
                Countdown to the Anand Karaj
              </p>

              <div className="mt-4 grid w-full grid-cols-4 divide-x divide-[#E2C17A]/60 border-y border-[#E2C17A]/50 py-3">
                {[
                  { label: 'Days', val: tick?.d ?? '--' },
                  { label: 'Hours', val: tick?.h ?? '--' },
                  { label: 'Minutes', val: tick?.m ?? '--' },
                  { label: 'Seconds', val: tick?.s ?? '--' },
                ].map((u) => (
                  <div key={u.label} className="px-1">
                    <span className="block font-display text-2xl font-bold tabular-nums text-[#7B112D] sm:text-3xl">
                      {u.val}
                    </span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-[#5C3B3E]">
                      {u.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Front Lower V-Pocket */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 rounded-b-2xl bg-[#F4CFAF]"
              style={{ clipPath: 'polygon(0 30%, 50% 62%, 100% 30%, 100% 100%, 0 100%)' }}
            />

            {/* Top Hinged Flap */}
            <div
              aria-hidden="true"
              className="ph-env-flap pointer-events-none absolute inset-x-0 top-0 z-20 h-[58%] rounded-t-2xl bg-[#F8DDC4]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />

            {/* Interactive Wax Seal Toggle Button */}
            <button
              type="button"
              onClick={() => setEnvOpen((v) => !v)}
              aria-expanded={envOpen}
              aria-label={envOpen ? 'Close countdown envelope' : 'Open countdown envelope'}
              className="ph-env-seal absolute left-1/2 top-[56%] z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition hover:scale-105"
            >
              <WaxSealBadge size={68} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setEnvOpen((v) => !v)}
            className="mt-7 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#7B112D] underline decoration-[#D98C21] underline-offset-4 hover:text-[#3D1A1F] cursor-pointer"
          >
            {envOpen ? 'Tap again to close' : 'Tap the Phulkari seal to open'}
          </button>
        </RevealBlock>
      </div>
    </section>
  );
}
