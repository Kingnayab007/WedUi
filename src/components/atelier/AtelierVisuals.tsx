'use client';

import { useState } from 'react';
import { ParallaxLayer } from '@/components/templates/ScrollChoreography';
import './atelier.css';

export type ColorBlockTone = 'maroon' | 'emerald' | 'marigold' | 'ivory';

export function ColorBlockedSection({
  tone,
  children,
  className = '',
  id,
}: {
  tone: ColorBlockTone;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const toneClass =
    tone === 'maroon'
      ? 'at-block-maroon'
      : tone === 'emerald'
      ? 'at-block-emerald'
      : tone === 'marigold'
      ? 'at-block-marigold'
      : 'at-block-ivory';

  return (
    <section id={id} className={`w-full px-4 py-16 sm:px-6 sm:py-24 ${toneClass} ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

interface DepthStageProps {
  background: React.ReactNode;
  accentColor: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Three-plane depth stage:
 * - Background plane (slow parallax)
 * - Mid decorative arches plane (medium parallax + shadow)
 * - Foreground card plane (fast gentle lift + warm rim shadow)
 */
export function DepthStage({
  background,
  accentColor,
  children,
  className = '',
}: DepthStageProps) {
  return (
    <div className={`at-cinematic-light relative w-full overflow-hidden ${className}`}>
      {/* Background plane */}
      <ParallaxLayer speed={0.04} className="pointer-events-none absolute inset-0 z-0">
        {background}
      </ParallaxLayer>

      {/* Mid plane: twin architectural arches with subtle shadow */}
      <ParallaxLayer
        speed={0.08}
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 800 520"
          className="h-full w-full max-w-5xl opacity-35 drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)]"
          fill="none"
        >
          <path
            d="M120 510 L120 220 Q120 70 400 32 Q680 70 680 220 L680 510"
            stroke={accentColor}
            strokeWidth="2"
          />
          <path
            d="M168 510 L168 238 Q168 112 400 76 Q632 112 632 238 L632 510"
            stroke={accentColor}
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
        </svg>
      </ParallaxLayer>

      {/* Foreground card plane */}
      <ParallaxLayer speed={-0.025} className="relative z-10 flex w-full justify-center px-4 py-20 sm:px-6 sm:py-28">
        {children}
      </ParallaxLayer>
    </div>
  );
}

interface SuiteCard3DProps {
  title: string;
  eyebrow: string;
  dateLabel: string;
  venueLabel: string;
  monogram: string;
  bgPage: string;
  bgSurface: string;
  accentColor: string;
  textPrimary: string;
  displayFontCss: string;
}

/**
 * Interactive layered 3D invitation suite using pure CSS `preserve-3d`.
 * Animates only `transform`; flattens cleanly under `prefers-reduced-motion`.
 */
export function SuiteCard3D({
  title,
  eyebrow,
  dateLabel,
  venueLabel,
  monogram,
  bgPage,
  bgSurface,
  accentColor,
  textPrimary,
  displayFontCss,
}: SuiteCard3DProps) {
  const [tilt, setTilt] = useState({ rx: 4, ry: -6 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 16 });
  };

  return (
    <div
      className="at-suite-stage mx-auto w-full max-w-sm py-8"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 4, ry: -6 })}
    >
      <div
        className="at-suite-3d relative mx-auto h-[340px] w-full max-w-[290px]"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Back RSVP Slip */}
        <div
          aria-hidden="true"
          className="at-suite-layer-back absolute inset-3 rounded-2xl border shadow-lg"
          style={{
            backgroundColor: bgPage,
            borderColor: accentColor,
          }}
        />

        {/* Mid Envelope Sleeve */}
        <div
          aria-hidden="true"
          className="at-suite-layer-mid absolute inset-2 rounded-2xl border shadow-xl"
          style={{
            backgroundColor: accentColor,
            borderColor: 'rgba(255,244,214,0.45)',
          }}
        />

        {/* Front Layered Invitation Card */}
        <div
          className="at-suite-layer-front at-rim-shadow relative flex h-full w-full flex-col items-center justify-center rounded-2xl border-2 px-6 py-8 text-center"
          style={{
            backgroundColor: bgSurface,
            borderColor: accentColor,
            color: textPrimary,
          }}
        >
          <span
            className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border-2 text-xs font-bold tracking-wider"
            style={{ borderColor: accentColor, color: accentColor, fontFamily: displayFontCss }}
          >
            {monogram}
          </span>
          <p
            className="text-[10px] font-bold uppercase tracking-[0.24em]"
            style={{ color: accentColor }}
          >
            {eyebrow}
          </p>
          <h3
            className="mt-2 text-3xl font-semibold leading-tight"
            style={{ fontFamily: displayFontCss }}
          >
            {title}
          </h3>
          <div className="my-4 h-px w-12 opacity-60" style={{ backgroundColor: accentColor }} />
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-85">
            {dateLabel}
          </p>
          <p className="mt-1 text-xs opacity-75">{venueLabel}</p>
        </div>
      </div>
    </div>
  );
}
