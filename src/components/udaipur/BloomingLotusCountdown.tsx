'use client';

import { useEffect, useState } from 'react';
import { UDAIPUR_DATA } from '@/lib/udaipur/data';
import type { UdaipurData } from '@/lib/udaipur/store';
import { RevealBlock } from '@/components/templates/ScrollChoreography';

interface TickState {
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
  progress: number;
}

export function BloomingLotusCountdown({ data = UDAIPUR_DATA }: { data?: UdaipurData }) {
  const [tick, setTick] = useState<TickState | null>(null);

  useEffect(() => {
    const startMs = new Date(data.countdownStartIso).getTime();
    const targetMs = new Date(data.weddingDateIso).getTime();
    const span = Math.max(1, targetMs - startMs);

    const calc = () => {
      const now = Date.now();
      const diff = Math.max(0, targetMs - now);
      const elapsedRatio = Math.min(1, Math.max(0.18, (now - startMs) / span));
      setTick({
        days: Math.floor(diff / 86400000),
        hours: String(Math.floor((diff / 3600000) % 24)).padStart(2, '0'),
        minutes: String(Math.floor((diff / 60000) % 60)).padStart(2, '0'),
        seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
        progress: elapsedRatio,
      });
    };

    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [data.countdownStartIso, data.weddingDateIso]);

  const outerPetals = 16;
  const innerPetals = 12;
  const progress = tick?.progress ?? 0.62;
  const filledOuter = Math.round(outerPetals * progress);
  const filledInner = Math.round(innerPetals * progress);

  return (
    <section className="bg-[#E2E4E0] px-4 py-20 text-center text-[#3D2E2C] sm:px-6 sm:py-28">
      <RevealBlock className="mx-auto max-w-3xl">
        <p
          className="text-4xl text-[#6B4E4E] sm:text-5xl"
          style={{ fontFamily: '"Pinyon Script", cursive' }}
        >
          Counting the days
        </p>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#524A47]">
          Until we say yes, again
        </p>

        {/* Dual-Ring Blooming Lotus Radial SVG */}
        <div className="relative mx-auto mt-10 flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
          <svg
            viewBox="0 0 320 320"
            className="h-full w-full"
            aria-label="Blooming lotus countdown indicator"
          >
            {/* Outer hairline gold orbit */}
            <circle cx="160" cy="160" r="148" fill="none" stroke="#C9AD76" strokeWidth="1" opacity="0.65" />
            <circle cx="160" cy="160" r="136" fill="none" stroke="#C9AD76" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.6" />

            {/* Outer ring of 16 lotus petals */}
            {Array.from({ length: outerPetals }).map((_, i) => {
              const angle = (i * 360) / outerPetals;
              const isFilled = i < filledOuter;
              return (
                <path
                  key={`o-${i}`}
                  d="M160 28 C176 58 176 86 160 112 C144 86 144 58 160 28 Z"
                  transform={`rotate(${angle} 160 160)`}
                  fill={isFilled ? '#DFB5B4' : '#FCF8F1'}
                  fillOpacity={isFilled ? 0.88 : 0.72}
                  stroke="#C9AD76"
                  strokeWidth="1"
                  className="transition-colors duration-700"
                />
              );
            })}

            {/* Inner ring of 12 lotus petals */}
            {Array.from({ length: innerPetals }).map((_, i) => {
              const angle = (i * 360) / innerPetals + 15;
              const isFilled = i < filledInner;
              return (
                <path
                  key={`i-${i}`}
                  d="M160 66 C172 86 172 104 160 120 C148 104 148 86 160 66 Z"
                  transform={`rotate(${angle} 160 160)`}
                  fill={isFilled ? '#C89B9B' : '#F8F2E8'}
                  fillOpacity={isFilled ? 0.85 : 0.8}
                  stroke="#C9AD76"
                  strokeWidth="0.9"
                  className="transition-colors duration-700"
                />
              );
            })}
          </svg>

          {/* Center Gold-Rimmed Cream Medallion */}
          <div className="absolute flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#C9AD76] bg-[#FCF8F1] shadow-md sm:h-32 sm:w-32">
            <span
              className="text-4xl font-medium tabular-nums leading-none text-[#4D3636] sm:text-5xl"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              {tick?.days ?? '--'}
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#7D5B59]">
              Days to go
            </span>
          </div>
        </div>

        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6B4E4E]/80">
          The lotus opens a little further each day
        </p>

        {/* Live 3-Column H / M / S Readout */}
        <div className="mx-auto mt-9 grid max-w-md grid-cols-3 divide-x divide-[#C9AD76]/60 border-y border-[#C9AD76]/50 py-5">
          {[
            { label: 'Hours', val: tick?.hours ?? '--' },
            { label: 'Minutes', val: tick?.minutes ?? '--' },
            { label: 'Seconds', val: tick?.seconds ?? '--' },
          ].map((u) => (
            <div key={u.label} className="px-2">
              <span
                className="block text-3xl font-medium tabular-nums text-[#4D3636] sm:text-4xl"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                {u.val}
              </span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.24em] text-[#6B4E4E]">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </RevealBlock>
    </section>
  );
}
