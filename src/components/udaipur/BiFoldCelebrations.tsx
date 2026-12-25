'use client';

import { useEffect, useState } from 'react';
import { Flower2, Music, Sparkles, Sun, X } from 'lucide-react';
import { UDAIPUR_DATA, type UdaipurEvent } from '@/lib/udaipur/data';
import type { UdaipurData } from '@/lib/udaipur/store';
import { RevealBlock } from '@/components/templates/ScrollChoreography';

function MotifBadge({ motif, color }: { motif: UdaipurEvent['motif']; color: string }) {
  const Icon =
    motif === 'haldi'
      ? Sun
      : motif === 'mehendi'
      ? Flower2
      : motif === 'sangeet'
      ? Music
      : Sparkles;
  return <Icon className="h-9 w-9" style={{ color }} strokeWidth={1.5} />;
}

export function BiFoldCelebrations({ data = UDAIPUR_DATA }: { data?: UdaipurData }) {
  const [selected, setSelected] = useState<UdaipurEvent | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section id="celebrations" className="ud-parchment px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <RevealBlock className="text-center">
          <p
            className="text-4xl text-[#6B4E4E] sm:text-5xl"
            style={{ fontFamily: '"Pinyon Script", cursive' }}
          >
            Wedding Celebrations
          </p>
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7D5B59]">
            Tap any card to open the bi-fold invitation
          </p>
        </RevealBlock>

        {/* Fanned Deck of 4 Pastel-Matted Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.events.map((ev, idx) => (
            <RevealBlock key={ev.id} delayMs={idx * 80} direction="up">
              <button
                type="button"
                onClick={() => setSelected(ev)}
                className={`group relative flex h-[310px] w-full flex-col items-center justify-between rounded-xl border-2 p-6 text-center shadow-[0_14px_34px_rgba(82,64,58,0.12)] transition duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_22px_50px_rgba(82,64,58,0.2)] cursor-pointer ${ev.tilt}`}
                style={{
                  backgroundColor: ev.cardBg,
                  borderColor: ev.borderTint,
                }}
              >
                {/* Double inner hairline gold frame */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-lg border"
                  style={{ borderColor: `${ev.borderTint}88` }}
                />

                <p
                  className="relative z-10 text-[9px] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: ev.accentHex }}
                >
                  {ev.eyebrow}
                </p>

                <div className="relative z-10 flex flex-col items-center">
                  <MotifBadge motif={ev.motif} color={ev.accentHex} />
                  <h3
                    className="mt-4 text-4xl font-medium italic text-[#3D2E2C]"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  >
                    {ev.title}
                  </h3>
                  <div className="my-3 h-px w-10" style={{ backgroundColor: ev.borderTint }} />
                  <p className="text-[11px] font-medium text-[#524A47]">{ev.where}</p>
                </div>

                {/* 3 Outfit Swatch Dots */}
                <div className="relative z-10 flex items-center gap-1.5">
                  {ev.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="h-4 w-4 rounded-full border border-white shadow-xs"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </button>
            </RevealBlock>
          ))}
        </div>
      </div>

      {/* BI-FOLD MODAL DIALOG */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} invitation details`}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1E1E]/55 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-2xl border border-[#C9AD76] bg-[#FCF8F1] shadow-[0_32px_90px_rgba(32,18,18,0.45)] md:grid-cols-2"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close invitation card"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#C9AD76]/60 bg-[#FCF8F1] text-[#6B4E4E] hover:bg-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Panel: Pastel-Matted Watercolor Vignette */}
            <div
              className="flex flex-col items-center justify-center p-10 text-center"
              style={{
                backgroundColor: selected.cardBg,
                borderRight: `1px solid ${selected.borderTint}55`,
              }}
            >
              <div
                className="flex h-36 w-36 items-center justify-center rounded-t-[999px] rounded-b-2xl border-2 bg-white/55"
                style={{ borderColor: selected.borderTint }}
              >
                <MotifBadge motif={selected.motif} color={selected.accentHex} />
              </div>
              <p
                className="mt-5 text-[10px] font-semibold uppercase tracking-[0.26em]"
                style={{ color: selected.accentHex }}
              >
                {selected.eyebrow}
              </p>
              <p
                className="mt-2 max-w-xs text-sm italic text-[#524A47]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                &ldquo;{selected.blurb}&rdquo;
              </p>
            </div>

            {/* Right Panel: Ivory Structured Itinerary */}
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#7D5B59]">
                Bi-Fold Invitation
              </p>
              <h3
                className="mt-1 text-5xl font-medium italic text-[#3D2E2C]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                {selected.title}
              </h3>

              <div className="my-5 h-px w-16 bg-[#C9AD76]" />

              <dl className="space-y-4 text-xs">
                <div>
                  <dt className="font-bold uppercase tracking-[0.24em] text-[#C9AD76]">When</dt>
                  <dd className="mt-1 text-sm text-[#3D2E2C]">{selected.when}</dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-[0.24em] text-[#C9AD76]">Where</dt>
                  <dd className="mt-1 text-sm text-[#3D2E2C]">{selected.where}</dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-[0.24em] text-[#C9AD76]">Wear</dt>
                  <dd className="mt-1 text-sm text-[#3D2E2C]">{selected.wear}</dd>
                  <div className="mt-2 flex items-center gap-2">
                    {selected.swatches.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="h-5 w-5 rounded-full border border-black/10 shadow-xs"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
