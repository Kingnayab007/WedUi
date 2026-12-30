'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarPlus,
  CheckCircle2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import type { DesignV2Spec } from '@/lib/catalog/designs-v2';
import type { SignatureTheme } from '@/lib/signature-themes/registry';
import { REGION_LABELS, TRADITION_LABELS } from '@/lib/catalog/traditions';
import { TIER_FEATURES } from '@/lib/catalog/tiers';
import { DynamicFontLoader } from '@/components/templates/DynamicFontLoader';
import { TemplateMotifSvg } from '@/components/templates/TemplateMotifSvg';
import { SignatureOpening } from '@/components/signature/SignatureOpening';
import '@/components/signature/signature.css';
import {
  ColorBlockedSection,
  DepthStage,
  SuiteCard3D,
} from './AtelierVisuals';

interface DesignExperienceProps {
  spec: DesignV2Spec;
  theme: SignatureTheme;
}

function buildGcalUrl(
  ev: DesignV2Spec['events'][number],
  couple: string,
  venue: DesignV2Spec['venue'],
  dateIso: string
) {
  const start = new Date(dateIso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const end = new Date(Date.parse(dateIso) + 3 * 3600 * 1000)
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${ev.name} — ${couple}`,
    dates: `${start}/${end}`,
    details: `Dress code: ${ev.dressCode}`,
    location: `${ev.venue}, ${venue.name}, ${venue.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function DesignExperience({ spec, theme }: DesignExperienceProps) {
  const [entered, setEntered] = useState(spec.tier === 'essential');
  const { palette, fontPairing } = theme;
  const tierMeta = TIER_FEATURES[spec.tier];

  return (
    <div
      className="min-h-screen w-full overflow-x-clip"
      style={{
        backgroundColor: palette.bgPage,
        color: palette.textPrimary,
        fontFamily: fontPairing.bodyCss,
      }}
    >
      <DynamicFontLoader pairings={[fontPairing]} />

      {/* Reuse existing SignatureOpening (doors / curtains / envelope) for Signature+ tiers */}
      {!entered && spec.tier !== 'essential' && (
        <SignatureOpening
          theme={theme}
          onEnterTap={() => {}}
          onComplete={() => setEntered(true)}
        />
      )}

      {/* Subtle Skip pill when opening is active */}
      {!entered && spec.tier !== 'essential' && (
        <button
          type="button"
          onClick={() => setEntered(true)}
          className="fixed right-5 top-5 z-[60] rounded-full border border-white/50 bg-black/50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xs hover:bg-black/70 cursor-pointer"
        >
          Skip
        </button>
      )}

      {/* Top Navigation */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          borderColor: palette.borderSubtle,
          backgroundColor: `${palette.bgSurface}E6`,
        }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/designs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold hover:opacity-75"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Designs</span>
          </Link>

          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
            <span
              className="rounded-full px-2.5 py-1"
              style={{
                backgroundColor: palette.accentPrimary,
                color: palette.textOnAccent,
              }}
            >
              {tierMeta.label}
            </span>
            <span className="hidden opacity-75 sm:inline">
              {TRADITION_LABELS[spec.tradition]}
              {spec.region ? ` · ${REGION_LABELS[spec.region]}` : ''}
            </span>
          </div>
        </div>
      </header>

      <main className={`transition-opacity duration-700 ${entered ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero with Phase 3 Depth Stage (background, mid arches, foreground card) + Cinematic Light */}
        <DepthStage
          accentColor={palette.accentPrimary}
          className="min-h-[86svh] flex items-center"
          background={
            <div className="relative h-full w-full overflow-hidden" style={{ backgroundColor: palette.bgPage }}>
              {spec.image ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={spec.image}
                    alt={`${spec.name} watercolor background`}
                    className="at-bg-kenburns h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background: spec.isDark
                        ? 'radial-gradient(circle at 50% 45%, rgba(10,16,24,0.34) 0%, rgba(10,16,24,0.68) 100%)'
                        : 'radial-gradient(circle at 50% 45%, rgba(252,248,241,0.38) 0%, rgba(250,246,240,0.18) 65%, rgba(42,24,20,0.28) 100%)',
                    }}
                  />
                </>
              ) : (
                <TemplateMotifSvg
                  motif={spec.motif}
                  color={palette.accentPrimary}
                  opacity={spec.isDark ? 0.14 : 0.09}
                  uid={`dv2-${spec.slug}`}
                />
              )}
            </div>
          }
        >
          <div
            className="at-rim-shadow mx-auto w-full max-w-2xl rounded-t-[999px] rounded-b-3xl border-2 px-6 py-16 text-center sm:px-12 sm:py-20"
            style={{
              backgroundColor: palette.bgSurface,
              borderColor: palette.accentPrimary,
            }}
          >
            <p
              className="text-[11px] font-bold uppercase tracking-[0.26em]"
              style={{ color: palette.accentPrimary }}
            >
              {spec.blessing.script}
            </p>
            <h1
              className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-6xl"
              style={{ fontFamily: fontPairing.displayCss }}
            >
              {spec.couple.display}
            </h1>
            <div
              className="mx-auto my-5 h-px w-16 opacity-60"
              style={{ backgroundColor: palette.accentPrimary }}
            />
            <p className="mx-auto max-w-md text-sm opacity-90 sm:text-base">
              {spec.couple.tagline}
            </p>
            <p
              className="mt-5 text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: palette.accentPrimary }}
            >
              {spec.couple.dateDisplay} · {spec.couple.city}
            </p>

            {/* Reminder per AGENTS.md: verify religious wording & confirm no deity imagery */}
            {spec.blessing.verifyWithClient && (
              <p className="mx-auto mt-6 inline-flex items-center gap-1.5 rounded-full border border-current/20 px-3 py-1 text-[10px] font-medium opacity-80">
                <ShieldCheck className="h-3 w-3 shrink-0" />
                Religious wording flagged for client review
                {spec.noDeityImagery ? ' · Non-deity motifs only' : ''}
              </p>
            )}
          </div>
        </DepthStage>

        {/* Phase 3 Color-Blocked Band + Interactive 3D Layered Invitation Suite */}
        <ColorBlockedSection tone={spec.blockTone}>
          <div className="at-scroll-rise grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] opacity-80">
                Layered 3D Suite
              </p>
              <h2
                className="mt-2 text-3xl font-semibold sm:text-5xl"
                style={{ fontFamily: fontPairing.displayCss }}
              >
                {spec.name}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed opacity-90">
                {spec.subtitle}
              </p>

              <ul className="mt-6 space-y-2 text-xs font-medium opacity-95">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Tier: {tierMeta.label} — {tierMeta.tagline}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Opening: {spec.openingLabel}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  WCAG Body Contrast {theme.contrastRatio.toFixed(1)}:1 · CTA {theme.ctaContrastRatio.toFixed(1)}:1
                </li>
              </ul>
            </div>

            <SuiteCard3D
              title={spec.couple.display}
              eyebrow={spec.name}
              dateLabel={spec.couple.dateDisplay}
              venueLabel={spec.venue.name}
              monogram={spec.couple.monogram}
              bgPage={palette.bgPage}
              bgSurface={palette.bgSurface}
              accentColor={palette.accentPrimary}
              textPrimary={palette.textPrimary}
              displayFontCss={fontPairing.displayCss}
            />
          </div>
        </ColorBlockedSection>

        {/* Events Schedule */}
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="at-scroll-rise text-center">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.26em]"
              style={{ color: palette.accentPrimary }}
            >
              Celebrations
            </p>
            <h2
              className="mt-2 text-3xl font-semibold sm:text-5xl"
              style={{ fontFamily: fontPairing.displayCss }}
            >
              Schedule &amp; Venue
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {spec.events.map((ev) => (
              <div
                key={ev.name}
                className="at-scroll-rise flex flex-col justify-between rounded-2xl border p-6 shadow-xs"
                style={{
                  backgroundColor: palette.bgSurface,
                  borderColor: palette.borderSubtle,
                }}
              >
                <div>
                  <p
                    className="text-[10px] font-bold uppercase tracking-[0.22em]"
                    style={{ color: palette.accentPrimary }}
                  >
                    {ev.date} · {ev.time}
                  </p>
                  <h3
                    className="mt-1.5 text-2xl font-semibold"
                    style={{ fontFamily: fontPairing.displayCss }}
                  >
                    {ev.name}
                  </h3>
                  <p className="mt-2 flex items-center gap-1.5 text-xs opacity-85">
                    <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: palette.accentPrimary }} />
                    {ev.venue}
                  </p>
                  <p className="mt-1 text-xs opacity-75">Dress code: {ev.dressCode}</p>
                </div>

                <a
                  href={buildGcalUrl(ev, spec.couple.display, spec.venue, spec.couple.weddingDateIso)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full text-xs font-bold uppercase tracking-[0.14em]"
                  style={{
                    backgroundColor: palette.accentPrimary,
                    color: palette.textOnAccent,
                  }}
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  Add to Calendar
                </a>
              </div>
            ))}
          </div>

          {/* Venue Maps Card */}
          <div
            className="at-scroll-rise mt-8 rounded-2xl border p-6 text-center sm:p-8"
            style={{
              backgroundColor: palette.bgSurface,
              borderColor: palette.borderSubtle,
            }}
          >
            <h3
              className="text-2xl font-semibold"
              style={{ fontFamily: fontPairing.displayCss }}
            >
              {spec.venue.name}
            </h3>
            <p className="mt-1 text-xs opacity-80 sm:text-sm">{spec.venue.address}</p>
            <a
              href={spec.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-6 text-xs font-bold uppercase tracking-[0.16em]"
              style={{
                borderColor: palette.accentPrimary,
                color: palette.accentPrimary,
              }}
            >
              <span>Get Directions</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Closing Color-Blocked Footer */}
        <ColorBlockedSection tone={spec.blockTone === 'ivory' ? 'maroon' : 'ivory'} className="py-12 text-center">
          <p
            className="text-2xl font-semibold sm:text-3xl"
            style={{ fontFamily: fontPairing.displayCss }}
          >
            {spec.couple.display}
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] opacity-75">
            {spec.couple.dateDisplay} · {spec.couple.city}
          </p>
          <Link
            href="/collections"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 opacity-90 hover:opacity-100"
          >
            Explore all tiers &amp; religions
          </Link>
        </ColorBlockedSection>
      </main>
    </div>
  );
}
