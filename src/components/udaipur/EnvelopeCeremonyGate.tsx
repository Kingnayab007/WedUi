'use client';

import { useState } from 'react';
import { ChevronRight, Leaf } from 'lucide-react';
import { UDAIPUR_DATA } from '@/lib/udaipur/data';
import type { UdaipurData } from '@/lib/udaipur/store';

interface EnvelopeCeremonyGateProps {
  onComplete: () => void;
  data?: UdaipurData;
  showEdit?: boolean;
}

export function EnvelopeCeremonyGate({
  onComplete,
  data = UDAIPUR_DATA,
  showEdit = true,
}: EnvelopeCeremonyGateProps) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'fading' | 'done'>('closed');

  const handleSkip = () => {
    setPhase('done');
    onComplete();
  };

  const handleOpen = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    setTimeout(() => setPhase('fading'), 1550);
    setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2250);
  };

  if (phase === 'done') return null;

  const isOpened = phase === 'opening' || phase === 'fading';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F5EFE4] px-5 text-center transition-opacity duration-700 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${isOpened ? 'ud-opened' : ''}`}
      style={{ fontFamily: '"Manrope", system-ui, sans-serif' }}
    >
      {/* Translucent Silk Curtain Parting Layers */}
      <div
        aria-hidden="true"
        className="ud-curtain-l pointer-events-none fixed inset-y-0 left-0 z-40 w-1/2 bg-gradient-to-r from-[#EBDCD6]/70 via-[#F5EFE4]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="ud-curtain-r pointer-events-none fixed inset-y-0 right-0 z-40 w-1/2 bg-gradient-to-l from-[#EBDCD6]/70 via-[#F5EFE4]/50 to-transparent"
      />

      {/* Top-Left Edit Link & Top-Right SKIP Escape Pill */}
      {showEdit && (
        <a
          href="/udaipur-palace/edit"
          className="fixed left-5 top-5 z-50 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#C9AD76]/60 bg-[#FCF8F1]/90 px-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6B4E4E] backdrop-blur-xs transition hover:border-[#6B4E4E] hover:bg-white"
        >
          Edit
        </a>
      )}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-5 top-5 z-50 inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#C9AD76]/60 bg-[#FCF8F1]/90 px-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6B4E4E] backdrop-blur-xs transition hover:border-[#6B4E4E] hover:bg-white cursor-pointer"
      >
        <span>Skip</span>
        <ChevronRight className="h-3 w-3" />
      </button>

      {/* Top Script Eyebrow */}
      <div
        className={`transition-opacity duration-500 ${
          isOpened ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p
          className="text-3xl text-[#6B4E4E] sm:text-4xl"
          style={{ fontFamily: '"Pinyon Script", cursive' }}
        >
          {data.eyebrow}
        </p>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#7D5B59]">
          {data.invitationLine}
        </p>
      </div>

      {/* Centered Parchment Envelope with Ribbon & Sculptural Wax Seal */}
      <div className="relative my-10 h-60 w-full max-w-[340px] sm:my-12 sm:h-72 sm:max-w-[440px]">
        {/* Outer Envelope Back */}
        <div className="absolute inset-0 rounded-xl border border-[#C9AD76]/75 bg-[#EFE6D6] shadow-[0_28px_70px_rgba(82,64,58,0.18)]">
          {/* Inner corner antique gold filigrees */}
          <span className="absolute left-2.5 top-2.5 h-6 w-6 border-l border-t border-[#C9AD76]/70" />
          <span className="absolute right-2.5 top-2.5 h-6 w-6 border-r border-t border-[#C9AD76]/70" />
          <span className="absolute bottom-2.5 left-2.5 h-6 w-6 border-b border-l border-[#C9AD76]/70" />
          <span className="absolute bottom-2.5 right-2.5 h-6 w-6 border-b border-r border-[#C9AD76]/70" />
        </div>

        {/* Tucked Watercolor Invitation Card */}
        <div className="ud-env-card absolute inset-x-4 bottom-4 top-6 z-10 flex flex-col items-center justify-center rounded-lg border border-[#C9AD76]/70 bg-[#FCF8F1] px-5 text-center shadow-lg">
          <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#7D5B59]">
            {data.dateAndCity}
          </p>
          <p
            className="mt-2 text-4xl text-[#4D3636] sm:text-5xl"
            style={{ fontFamily: '"Pinyon Script", cursive' }}
          >
            {data.coupleDisplay}
          </p>
          <div className="my-2 h-px w-14 bg-[#C9AD76]/70" />
          <p
            className="text-xs italic text-[#6B4E4E]"
            style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          >
            {data.venue.name}
          </p>
        </div>

        {/* Lower Front V-Pocket */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-b-xl bg-[#F4ECE0]"
          style={{
            clipPath: 'polygon(0 28%, 50% 62%, 100% 28%, 100% 100%, 0 100%)',
          }}
        />

        {/* Hinged Triangular Top Flap */}
        <div
          aria-hidden="true"
          className="ud-env-flap pointer-events-none absolute inset-x-0 top-0 z-20 h-[58%] rounded-t-xl bg-[#FAF4E9] shadow-sm"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            borderTop: '1px solid rgba(201,173,118,0.65)',
          }}
        />

        {/* Horizontal Dusty-Rose Silk Ribbon */}
        <div
          aria-hidden="true"
          className="ud-ribbon-h pointer-events-none absolute inset-x-0 top-[56%] z-20 h-4 -translate-y-1/2 shadow-xs"
          style={{
            background:
              'linear-gradient(180deg, #C7A4A3 0%, #B48F8E 50%, #9E7877 100%)',
          }}
        />

        {/* Sculptural Dusty-Rosewood Wax Seal */}
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Touch the wax seal to open your invitation"
          className="ud-seal-btn absolute left-1/2 top-[56%] z-30 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#E6CFCF]/80 text-[#FCF8F1] shadow-[0_10px_28px_rgba(107,78,78,0.45)] transition hover:scale-105 cursor-pointer"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #9C7272 0%, #7D5B59 48%, #5D3E3D 100%)',
          }}
        >
          <span
            className="text-sm font-medium tracking-wider"
            style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          >
            {data.monogram}
          </span>
          <Leaf className="mt-0.5 h-3 w-3 opacity-80" />
        </button>
      </div>

      {/* Bottom Prompt */}
      <button
        type="button"
        onClick={handleOpen}
        className={`inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6B4E4E] transition-opacity duration-500 cursor-pointer ${
          isOpened ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span className="h-px w-8 bg-[#C9AD76]" />
        <span>Touch the seal to open your invitation</span>
        <span className="h-px w-8 bg-[#C9AD76]" />
      </button>
    </div>
  );
}
