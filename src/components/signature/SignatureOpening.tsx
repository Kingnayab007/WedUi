'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { SignatureTheme } from '@/lib/signature-themes/registry';

interface SignatureOpeningProps {
  theme: SignatureTheme;
  onEnterTap: () => void;
  onComplete: () => void;
}

export function SignatureOpening({
  theme,
  onEnterTap,
  onComplete,
}: SignatureOpeningProps) {
  const [phase, setPhase] = useState<'idle' | 'opening' | 'fading' | 'done'>('idle');
  const { palette, openingType, openingCta, couple, blessing, fontPairing } = theme;

  const handleOpen = () => {
    if (phase !== 'idle') return;
    onEnterTap();
    setPhase('opening');
    setTimeout(() => setPhase('fading'), openingType === 'envelope' ? 1450 : 1550);
    setTimeout(() => {
      setPhase('done');
      onComplete();
    }, openingType === 'envelope' ? 2150 : 2300);
  };

  if (phase === 'done') return null;

  const openedClass = phase === 'opening' || phase === 'fading' ? 'sig-opened' : '';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${openedClass}`}
      style={{ backgroundColor: palette.bgPage }}
    >
      {/* TYPE 1: CARVED TEMPLE DOORS */}
      {openingType === 'doors' && (
        <div className="relative h-full w-full overflow-hidden">
          {/* Glowing inner sanctum behind doors */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            style={{
              background: `radial-gradient(circle at 50% 50%, #FFF7DE 0%, ${palette.doorAccent} 48%, ${palette.doorPrimary} 100%)`,
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#4A1018]">
              {blessing.script}
            </p>
            <p
              className="mt-2 text-4xl font-semibold text-[#2E080E] sm:text-6xl"
              style={{ fontFamily: fontPairing.displayCss }}
            >
              {couple.display}
            </p>
          </div>

          {/* Left Door */}
          <div
            className="sig-door-left absolute inset-y-0 left-0 w-1/2 border-r-2"
            style={{
              background: `linear-gradient(90deg, #1E0A06 0%, ${palette.doorPrimary} 70%, ${palette.doorPrimary} 100%)`,
              borderColor: palette.doorAccent,
              boxShadow: 'inset -18px 0 42px rgba(0,0,0,0.5)',
            }}
          >
            <div
              className="absolute inset-5 sm:inset-10 rounded-tl-[7rem] border"
              style={{ borderColor: `${palette.doorAccent}88` }}
            />
            <div
              className="absolute inset-x-10 inset-y-24 opacity-25"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, ${palette.doorAccent} 0, ${palette.doorAccent} 1px, transparent 1px, transparent 22px), repeating-linear-gradient(-45deg, ${palette.doorAccent} 0, ${palette.doorAccent} 1px, transparent 1px, transparent 22px)`,
              }}
            />
            <div
              className="absolute right-5 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full border-4 shadow-lg"
              style={{ borderColor: palette.doorAccent }}
            />
          </div>

          {/* Right Door */}
          <div
            className="sig-door-right absolute inset-y-0 right-0 w-1/2 border-l-2"
            style={{
              background: `linear-gradient(270deg, #1E0A06 0%, ${palette.doorPrimary} 70%, ${palette.doorPrimary} 100%)`,
              borderColor: palette.doorAccent,
              boxShadow: 'inset 18px 0 42px rgba(0,0,0,0.5)',
            }}
          >
            <div
              className="absolute inset-5 sm:inset-10 rounded-tr-[7rem] border"
              style={{ borderColor: `${palette.doorAccent}88` }}
            />
            <div
              className="absolute inset-x-10 inset-y-24 opacity-25"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, ${palette.doorAccent} 0, ${palette.doorAccent} 1px, transparent 1px, transparent 22px), repeating-linear-gradient(-45deg, ${palette.doorAccent} 0, ${palette.doorAccent} 1px, transparent 1px, transparent 22px)`,
              }}
            />
            <div
              className="absolute left-5 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full border-4 shadow-lg"
              style={{ borderColor: palette.doorAccent }}
            />
          </div>

          {/* Center Toran garland hint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 flex justify-around pt-1 opacity-85"
          >
            {Array.from({ length: 11 }).map((_, i) => (
              <span
                key={i}
                className="h-5 w-5 rounded-full shadow-sm"
                style={{
                  backgroundColor: i % 2 === 0 ? '#E89B1E' : '#F4C44E',
                  transform: `translateY(${Math.sin((i / 10) * Math.PI) * 14}px)`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* TYPE 2: VELVET THEATRE CURTAINS */}
      {openingType === 'curtains' && (
        <div className="relative h-full w-full overflow-hidden">
          {/* Chandelier-lit reveal behind curtains */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            style={{
              background: `radial-gradient(circle at 50% 25%, rgba(244,218,146,0.45) 0%, ${palette.bgPage} 68%)`,
            }}
          >
            <p
              className="text-sm font-semibold tracking-wider"
              style={{ color: palette.doorAccent }}
            >
              {blessing.script}
            </p>
            <p
              className="mt-3 text-4xl font-semibold sm:text-6xl"
              style={{ fontFamily: fontPairing.displayCss, color: palette.textPrimary }}
            >
              {couple.display}
            </p>
          </div>

          {/* Pleated Left Curtain */}
          <div
            className="sig-curtain-left absolute inset-y-0 left-0 w-[52%] border-r-4 shadow-2xl"
            style={{
              background: `repeating-linear-gradient(90deg, ${palette.doorPrimary} 0px, rgba(0,0,0,0.42) 22px, ${palette.doorPrimary} 44px, rgba(255,255,255,0.06) 60px, ${palette.doorPrimary} 76px)`,
              borderColor: palette.doorAccent,
            }}
          />

          {/* Pleated Right Curtain */}
          <div
            className="sig-curtain-right absolute inset-y-0 right-0 w-[52%] border-l-4 shadow-2xl"
            style={{
              background: `repeating-linear-gradient(-90deg, ${palette.doorPrimary} 0px, rgba(0,0,0,0.42) 22px, ${palette.doorPrimary} 44px, rgba(255,255,255,0.06) 60px, ${palette.doorPrimary} 76px)`,
              borderColor: palette.doorAccent,
            }}
          />

          {/* Valance top drape trim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-8 border-b-2 shadow-md"
            style={{
              backgroundColor: palette.doorPrimary,
              borderColor: palette.doorAccent,
            }}
          />
        </div>
      )}

      {/* TYPE 3: WAX-SEALED 3D ENVELOPE */}
      {openingType === 'envelope' && (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center px-6"
          style={{
            background: `radial-gradient(circle at 50% 45%, #FFFFFF 0%, ${palette.bgPage} 80%)`,
          }}
        >
          <p
            className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.28em]"
            style={{ color: palette.accentPrimary }}
          >
            {blessing.script}
          </p>

          {/* 3D Envelope Body */}
          <div className="relative h-60 w-full max-w-sm sm:h-72 sm:max-w-md">
            {/* Back envelope pocket */}
            <div
              className="absolute inset-0 rounded-2xl border shadow-2xl"
              style={{
                backgroundColor: palette.doorPrimary,
                borderColor: `${palette.doorAccent}55`,
              }}
            />

            {/* Sliding Letter Card inside */}
            <div
              className="sig-env-letter absolute inset-x-4 bottom-3 top-6 flex flex-col items-center justify-center rounded-xl border bg-white px-5 text-center shadow-lg"
              style={{ borderColor: `${palette.doorAccent}44` }}
            >
              <p
                className="text-[10px] font-bold uppercase tracking-[0.26em]"
                style={{ color: palette.doorAccent }}
              >
                Save Our Date
              </p>
              <p
                className={`mt-2 leading-tight text-[#1F1A17] ${
                  fontPairing.category === 'script'
                    ? 'text-4xl font-normal'
                    : 'text-3xl font-semibold'
                }`}
                style={{ fontFamily: fontPairing.displayCss }}
              >
                {couple.display}
              </p>
              <p className="mt-2 text-xs text-[#5C534A]">{couple.dateDisplay}</p>
            </div>

            {/* Front lower V-flap */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-b-2xl"
              style={{
                backgroundColor: palette.doorPrimary,
                clipPath: 'polygon(0 32%, 50% 62%, 100% 32%, 100% 100%, 0 100%)',
                filter: 'brightness(0.96)',
              }}
            />

            {/* Top Hinged Flap */}
            <div
              aria-hidden="true"
              className="sig-env-flap pointer-events-none absolute inset-x-0 top-0 h-[58%] rounded-t-2xl"
              style={{
                backgroundColor: palette.doorPrimary,
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                filter: 'brightness(1.03)',
                borderTop: `1px solid ${palette.doorAccent}44`,
              }}
            />

            {/* Interactive Embossed Wax Seal Button */}
            <button
              type="button"
              onClick={handleOpen}
              className="sig-env-seal sig-seal-btn absolute left-1/2 top-[56%] z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-sm font-bold tracking-wider text-[#FFF7E2] cursor-pointer"
              style={{
                backgroundColor: palette.sealColor,
                borderColor: '#F3D98C',
                fontFamily: fontPairing.displayCss,
              }}
              aria-label={openingCta}
            >
              {couple.monogram}
            </button>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className={`mt-10 inline-flex min-h-[46px] items-center gap-2 rounded-full border px-7 text-xs font-bold uppercase tracking-[0.2em] transition cursor-pointer ${
              phase === 'idle' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            style={{
              backgroundColor: palette.accentPrimary,
              color: palette.textOnAccent,
              borderColor: palette.accentPrimary,
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {openingCta}
          </button>
        </div>
      )}

      {/* Center Overlay CTA for Doors & Curtains */}
      {openingType !== 'envelope' && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
            phase === 'idle' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(16,4,7,0.18) 0%, rgba(16,4,7,0.58) 100%)',
          }}
        >
          <p className="text-sm font-semibold tracking-wider text-[#F5DC8E]">
            {blessing.script}
          </p>
          <h1
            className="mt-3 text-4xl font-semibold text-[#FFF7E2] sm:text-6xl"
            style={{
              fontFamily: fontPairing.displayCss,
              textShadow: '0 6px 28px rgba(0,0,0,0.6)',
            }}
          >
            {couple.display}
          </h1>
          <p className="mt-2 max-w-sm text-xs text-[#F5E5BF]/90">{blessing.translation}</p>

          <button
            type="button"
            onClick={handleOpen}
            className="sig-seal-btn mt-8 inline-flex min-h-[54px] items-center gap-2.5 rounded-full border-2 border-[#FFF1C4] px-8 text-xs font-bold uppercase tracking-[0.22em] text-[#2B0A10] cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #F6DD92 0%, #D4A13B 55%, #A6741D 100%)',
            }}
          >
            <Sparkles className="h-4 w-4" />
            {openingCta}
          </button>
        </div>
      )}
    </div>
  );
}
