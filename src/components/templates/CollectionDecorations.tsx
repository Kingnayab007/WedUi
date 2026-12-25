'use client';

import { useRef } from 'react';
import { Camera, Crown, Flame, Heart, Sparkles, Star } from 'lucide-react';
import type { SceneKind } from '@/lib/templates/collection-content';
import { RevealBlock } from './ScrollChoreography';

interface AmbientParticlesProps {
  type: 'petals' | 'lanterns' | 'sparkles' | 'nodes';
  accentColor: string;
}

export function AmbientParticles({ type, accentColor }: AmbientParticlesProps) {
  const items = [
    { left: '6%', dur: '14s', delay: '0s', drift: '28px', size: 12 },
    { left: '18%', dur: '17s', delay: '2s', drift: '-22px', size: 9 },
    { left: '34%', dur: '13s', delay: '4.5s', drift: '30px', size: 11 },
    { left: '52%', dur: '16s', delay: '1.2s', drift: '-26px', size: 8 },
    { left: '68%', dur: '15s', delay: '3.4s', drift: '24px', size: 12 },
    { left: '84%', dur: '18s', delay: '0.8s', drift: '-28px', size: 10 },
    { left: '93%', dur: '12.5s', delay: '5s', drift: '-18px', size: 8 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {items.map((it, idx) => (
        <span
          key={idx}
          className="aura-petal absolute top-0"
          style={
            {
              left: it.left,
              '--dur': it.dur,
              '--delay': it.delay,
              '--drift-x': it.drift,
              color: accentColor,
            } as React.CSSProperties
          }
        >
          {type === 'petals' && (
            <svg width={it.size * 1.4} height={it.size * 1.4} viewBox="0 0 20 20" fill="currentColor" opacity="0.55">
              <path d="M10 2 C15 4, 17 11, 10 18 C3 11, 5 4, 10 2 Z" />
            </svg>
          )}
          {type === 'lanterns' && (
            <span
              className="block rounded-full"
              style={{
                width: it.size,
                height: it.size * 1.2,
                backgroundColor: accentColor,
                opacity: 0.48,
                boxShadow: `0 0 12px ${accentColor}`,
              }}
            />
          )}
          {type === 'sparkles' && (
            <Sparkles size={it.size + 2} style={{ opacity: 0.6 }} />
          )}
          {type === 'nodes' && (
            <span
              className="block rotate-45 border"
              style={{
                width: it.size,
                height: it.size,
                borderColor: accentColor,
                opacity: 0.35,
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}

interface CollectionShowcaseProps {
  kind: SceneKind;
  title: string;
  eyebrow: string;
  subtitle: string;
  coupleTitle: string;
  palette: {
    bgSurface: string;
    bgElevated: string;
    textPrimary: string;
    textSecondary: string;
    accentPrimary: string;
    textOnAccent: string;
    borderSubtle: string;
  };
  displayFontCss: string;
  bridePhoto: string | null;
  groomPhoto: string | null;
  onUploadBridePhoto: (url: string) => void;
  onUploadGroomPhoto: (url: string) => void;
}

function BrideSilhouette({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 140" className="h-32 w-28 sm:h-36 sm:w-32" fill="none" aria-hidden="true">
      {/* Ornate halo arch */}
      <path d="M18 128 V62 C18 32 36 14 60 14 C84 14 102 32 102 62 V128" stroke={color} strokeWidth="1.4" opacity="0.5" />
      {/* Veil & bun */}
      <circle cx="60" cy="40" r="14" fill={color} opacity="0.92" />
      <circle cx="60" cy="24" r="5" fill={color} opacity="0.7" />
      <path d="M46 40 C36 52 34 74 34 102 L48 92 Z" fill={color} opacity="0.32" />
      <path d="M74 40 C84 52 86 74 86 102 L72 92 Z" fill={color} opacity="0.32" />
      {/* Lehenga flare */}
      <path d="M48 58 H72 L78 86 L98 130 H22 L42 86 Z" fill={color} opacity="0.88" />
      {/* Dupatta drape & subtle gold hairline */}
      <path d="M44 62 Q60 76 76 62" stroke="#FFF4D6" strokeWidth="1.6" opacity="0.7" />
      <path d="M38 112 Q60 104 82 112" stroke="#FFF4D6" strokeWidth="1.2" opacity="0.55" />
    </svg>
  );
}

function GroomSilhouette({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 140" className="h-32 w-28 sm:h-36 sm:w-32" fill="none" aria-hidden="true">
      <path d="M18 128 V62 C18 32 36 14 60 14 C84 14 102 32 102 62 V128" stroke={color} strokeWidth="1.4" opacity="0.5" />
      {/* Royal safa / turban */}
      <path d="M43 34 C43 22 77 22 77 34 C79 39 74 44 60 44 C46 44 41 39 43 34 Z" fill={color} opacity="0.96" />
      <path d="M68 23 L74 14 L78 24" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="60" cy="44" r="12" fill={color} opacity="0.88" />
      {/* Sherwani silhouette */}
      <path d="M42 58 Q60 54 78 58 L84 102 L80 130 H40 L36 102 Z" fill={color} opacity="0.9" />
      {/* Buttons & stole */}
      <line x1="60" y1="60" x2="60" y2="108" stroke="#FFF4D6" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.75" />
      <path d="M42 62 L54 96 L40 122" stroke="#FFF4D6" strokeWidth="1.6" opacity="0.55" />
    </svg>
  );
}

export function CollectionShowcase({
  kind,
  title,
  eyebrow,
  subtitle,
  coupleTitle,
  palette,
  displayFontCss,
  bridePhoto,
  groomPhoto,
  onUploadBridePhoto,
  onUploadGroomPhoto,
}: CollectionShowcaseProps) {
  const brideInputRef = useRef<HTMLInputElement>(null);
  const groomInputRef = useRef<HTMLInputElement>(null);

  const names = coupleTitle
    .split(/&|\band\b/i)
    .map((s) => s.trim())
    .filter(Boolean);
  const firstName = names[0] || 'Bride';
  const secondName = names[1] || 'Groom';

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>, cb: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    cb(URL.createObjectURL(file));
  };

  if (kind !== 'wedding') {
    return (
      <section className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-8">
        <RevealBlock direction="scale">
          <div
            className="relative overflow-hidden rounded-3xl border px-6 py-12 sm:px-12"
            style={{
              backgroundColor: palette.bgSurface,
              borderColor: palette.borderSubtle,
            }}
          >
            <div
              className="aura-breathe mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2"
              style={{
                borderColor: palette.accentPrimary,
                backgroundColor: palette.bgElevated,
                color: palette.accentPrimary,
              }}
            >
              {kind === 'festive' && <Flame className="h-9 w-9" />}
              {kind === 'milestone' && <Star className="h-9 w-9" />}
              {kind === 'corporate' && <Crown className="h-9 w-9" />}
            </div>
            <p
              className="mt-5 text-[11px] font-bold uppercase tracking-[0.26em]"
              style={{ color: palette.accentPrimary }}
            >
              {eyebrow}
            </p>
            <h3
              className="mt-2 text-3xl font-semibold sm:text-4xl"
              style={{ fontFamily: displayFontCss }}
            >
              {title}
            </h3>
            <p
              className="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base"
              style={{ color: palette.textSecondary }}
            >
              {subtitle}
            </p>
          </div>
        </RevealBlock>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <RevealBlock className="text-center">
        <p
          className="text-[11px] font-bold uppercase tracking-[0.28em]"
          style={{ color: palette.accentPrimary }}
        >
          {eyebrow}
        </p>
        <h3
          className="mt-2 text-3xl font-semibold sm:text-5xl"
          style={{ fontFamily: displayFontCss }}
        >
          {title}
        </h3>
        <p
          className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed"
          style={{ color: palette.textSecondary }}
        >
          {subtitle}
        </p>
      </RevealBlock>

      {/* Animated Bride & Groom Portrait Cards */}
      <div className="mt-10 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        {/* Bride Card */}
        <RevealBlock direction="left" delayMs={100}>
          <div
            className="aura-couple-float relative flex flex-col items-center overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 px-6 pb-8 pt-10 text-center shadow-lg"
            style={{
              backgroundColor: palette.bgSurface,
              borderColor: palette.accentPrimary,
            }}
          >
            <div
              className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-t-[999px] rounded-b-2xl border"
              style={{
                backgroundColor: palette.bgElevated,
                borderColor: palette.borderSubtle,
              }}
            >
              {bridePhoto ? (
                <img src={bridePhoto} alt={firstName} className="h-full w-full object-cover" />
              ) : (
                <BrideSilhouette color={palette.accentPrimary} />
              )}
            </div>

            <p
              className="mt-5 text-[10px] font-bold uppercase tracking-[0.26em]"
              style={{ color: palette.accentPrimary }}
            >
              The Bride
            </p>
            <h4
              className="mt-1 text-3xl font-semibold"
              style={{ fontFamily: displayFontCss }}
            >
              {firstName}
            </h4>
            <p className="mt-1.5 text-xs" style={{ color: palette.textSecondary }}>
              Grace, laughter &amp; radiant warmth
            </p>

            <input
              ref={brideInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e, onUploadBridePhoto)}
            />
            <button
              type="button"
              onClick={() => brideInputRef.current?.click()}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition hover:opacity-85 cursor-pointer"
              style={{
                borderColor: palette.borderSubtle,
                backgroundColor: palette.bgElevated,
                color: palette.textPrimary,
              }}
            >
              <Camera className="h-3.5 w-3.5" style={{ color: palette.accentPrimary }} />
              {bridePhoto ? 'Change Photo' : 'Add Bride Photo'}
            </button>
          </div>
        </RevealBlock>

        {/* Animated Center Heart Crest */}
        <RevealBlock direction="scale" delayMs={200} className="flex justify-center">
          <div
            className="aura-breathe flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-md"
            style={{
              backgroundColor: palette.accentPrimary,
              borderColor: palette.bgSurface,
              color: palette.textOnAccent,
            }}
          >
            <Heart className="h-7 w-7 fill-current" />
          </div>
        </RevealBlock>

        {/* Groom Card */}
        <RevealBlock direction="right" delayMs={150}>
          <div
            className="aura-couple-float relative flex flex-col items-center overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 px-6 pb-8 pt-10 text-center shadow-lg"
            style={{
              backgroundColor: palette.bgSurface,
              borderColor: palette.accentPrimary,
              animationDelay: '0.9s',
            }}
          >
            <div
              className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-t-[999px] rounded-b-2xl border"
              style={{
                backgroundColor: palette.bgElevated,
                borderColor: palette.borderSubtle,
              }}
            >
              {groomPhoto ? (
                <img src={groomPhoto} alt={secondName} className="h-full w-full object-cover" />
              ) : (
                <GroomSilhouette color={palette.accentPrimary} />
              )}
            </div>

            <p
              className="mt-5 text-[10px] font-bold uppercase tracking-[0.26em]"
              style={{ color: palette.accentPrimary }}
            >
              The Groom
            </p>
            <h4
              className="mt-1 text-3xl font-semibold"
              style={{ fontFamily: displayFontCss }}
            >
              {secondName}
            </h4>
            <p className="mt-1.5 text-xs" style={{ color: palette.textSecondary }}>
              Devotion, strength &amp; timeless charm
            </p>

            <input
              ref={groomInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e, onUploadGroomPhoto)}
            />
            <button
              type="button"
              onClick={() => groomInputRef.current?.click()}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition hover:opacity-85 cursor-pointer"
              style={{
                borderColor: palette.borderSubtle,
                backgroundColor: palette.bgElevated,
                color: palette.textPrimary,
              }}
            >
              <Camera className="h-3.5 w-3.5" style={{ color: palette.accentPrimary }} />
              {groomPhoto ? 'Change Photo' : 'Add Groom Photo'}
            </button>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
