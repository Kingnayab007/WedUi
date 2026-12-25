'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Monitor,
  Pencil,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import type { InvitationTemplate } from '@/lib/templates/types';
import { LAYOUT_LABELS, TEMPLATE_COLLECTIONS } from '@/lib/templates/catalog';
import { FONT_CATEGORY_LABELS } from '@/lib/templates/fonts';
import { getCollectionScene } from '@/lib/templates/collection-content';
import './theme-scenes.css';
import { DynamicFontLoader } from './DynamicFontLoader';
import { TemplateMotifSvg } from './TemplateMotifSvg';
import {
  ParallaxLayer,
  RevealBlock,
  ScrollProgressBar,
} from './ScrollChoreography';
import {
  AmbientParticles,
  CollectionShowcase,
} from './CollectionDecorations';
import { HallSetupSection } from './HallSetupSection';
import { PhotoGallerySection } from './PhotoGallerySection';

interface TemplateFullPreviewProps {
  template: InvitationTemplate;
}

export function TemplateFullPreview({ template }: TemplateFullPreviewProps) {
  const [viewport, setViewport] = useState<'mobile' | 'desktop'>('desktop');
  const [customTitle, setCustomTitle] = useState(template.sample.title);
  const [customDate, setCustomDate] = useState(template.sample.dateSummary);
  const [showCustomize, setShowCustomize] = useState(false);
  const [bridePhoto, setBridePhoto] = useState<string | null>(null);
  const [groomPhoto, setGroomPhoto] = useState<string | null>(null);

  const { palette, fontPairing, sample, layout } = template;
  const collection = TEMPLATE_COLLECTIONS.find((c) => c.id === template.collection);
  const scene = getCollectionScene(template.collection);

  const isArch = layout === 'arch';
  const isDouble = layout === 'double-frame';
  const isFullBorder = layout === 'full-border';
  const isCompact = viewport === 'mobile';

  return (
    <div className="min-h-screen bg-[#EFEBE3] text-[#1F1A17]">
      <DynamicFontLoader pairings={[fontPairing]} />
      <ScrollProgressBar color={palette.accentPrimary} />

      {/* Top Inspector Bar */}
      <header className="sticky top-0 z-40 border-b border-[#DDD4C6] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/templates"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DED2] text-[#5C534A] hover:bg-[#F4EFE7]"
              title="Back to templates"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-bold text-[#1F1A17] sm:text-base">
                {template.name}
              </h1>
              <p className="truncate text-[11px] text-[#5C534A]">
                {collection?.name} • {fontPairing.displayFamily} + {fontPairing.bodyFamily}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCustomize((v) => !v)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-xs font-semibold text-[#1F1A17] hover:bg-[#EFE9DE] cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5 text-[#8C6828]" />
              <span className="hidden sm:inline">Customize</span>
            </button>

            <div className="hidden items-center rounded-lg border border-[#DDD4C6] bg-[#FAF8F5] p-0.5 sm:flex">
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  viewport === 'mobile' ? 'bg-[#1F1A17] text-white' : 'text-[#5C534A]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                390px
              </button>
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  viewport === 'desktop' ? 'bg-[#1F1A17] text-white' : 'text-[#5C534A]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                Desktop
              </button>
            </div>

            <Link
              href={`/admin/invitations/new?template=${encodeURIComponent(template.id)}`}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#5C111E] px-4 text-xs font-semibold text-[#F8E29E] shadow-sm transition hover:bg-[#460B16] sm:px-5"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Edit in Studio</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-8">
        {/* Optional Quick Names / Date Customizer */}
        {showCustomize && (
          <div className="mb-5 grid gap-3 rounded-2xl border border-[#D8C7A8] bg-white p-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                {scene.kind === 'wedding' ? 'Bride & Groom Names' : 'Event / Host Title'}
              </label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#5C534A]">
                Date &amp; City Summary
              </label>
              <input
                type="text"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#DDD4C6] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#8C6828]"
              />
            </div>
          </div>
        )}

        {/* Spec Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDD4C6] bg-white px-5 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>
              <strong className="text-[#8C6828]">Font:</strong>{' '}
              {FONT_CATEGORY_LABELS[template.fontCategory]} ({fontPairing.vibe})
            </span>
            <span>
              <strong className="text-[#8C6828]">Layout:</strong> {LAYOUT_LABELS[layout]}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Body {template.contrastRatio.toFixed(1)}:1 • CTA {template.ctaContrastRatio.toFixed(1)}:1
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {[palette.bgPage, palette.bgSurface, palette.textPrimary, palette.accentPrimary].map(
              (hex, i) => (
                <span
                  key={`${hex}-${i}`}
                  title={hex}
                  className="h-5 w-5 rounded-full border border-black/15"
                  style={{ backgroundColor: hex }}
                />
              )
            )}
          </div>
        </div>

        {/* Full Scroll-Animated Themed Experience */}
        <div className="flex justify-center">
          <div
            className={`relative overflow-hidden rounded-[1.75rem] border-[6px] border-[#1F1A17] shadow-2xl transition-all duration-300 ${
              viewport === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
            }`}
            style={{
              backgroundColor: palette.bgPage,
              color: palette.textPrimary,
              fontFamily: fontPairing.bodyCss,
            }}
          >
            {/* Ambient Themed Floating Particles (Petals / Lanterns / Sparkles / Nodes) */}
            <AmbientParticles type={scene.ambienceType} accentColor={palette.accentPrimary} />

            {/* 1. PARALLAX HERO */}
            <section className="relative overflow-hidden px-5 py-16 sm:px-10 sm:py-24">
              <TemplateMotifSvg
                motif={template.motif}
                color={palette.accentPrimary}
                opacity={template.isDark ? 0.14 : 0.10}
                uid={`full-${template.id}`}
              />

              <ParallaxLayer speed={0.07}>
                <div
                  className={`relative z-10 mx-auto max-w-2xl px-6 py-14 text-center sm:px-12 sm:py-20 ${
                    isArch
                      ? 'rounded-t-[999px] rounded-b-2xl border-2'
                      : isDouble
                      ? 'rounded-xl border-2'
                      : isFullBorder
                      ? 'rounded-md border-[6px]'
                      : 'rounded-2xl border'
                  }`}
                  style={{
                    backgroundColor: palette.bgSurface,
                    borderColor: palette.accentPrimary,
                    boxShadow: template.isDark
                      ? '0 24px 60px rgba(0,0,0,0.45)'
                      : '0 18px 48px rgba(31,26,23,0.1)',
                  }}
                >
                  {(isArch || isDouble || isFullBorder) && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-3 border ${
                        isArch ? 'rounded-t-[999px] rounded-b-xl' : 'rounded-lg'
                      }`}
                      style={{ borderColor: palette.borderSubtle }}
                    />
                  )}

                  <div
                    className="aura-breathe mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border-2 text-xs font-bold"
                    style={{
                      borderColor: palette.accentPrimary,
                      backgroundColor: palette.bgElevated,
                      color: palette.accentPrimary,
                      fontFamily: fontPairing.displayCss,
                    }}
                  >
                    {sample.monogram}
                  </div>

                  <p
                    className="text-xs font-semibold uppercase tracking-[0.26em]"
                    style={{ color: palette.accentPrimary }}
                  >
                    {sample.eyebrow}
                  </p>

                  <h2
                    className={`mt-4 leading-[1.08] ${
                      fontPairing.category === 'script'
                        ? 'text-5xl sm:text-7xl font-normal'
                        : 'text-4xl sm:text-6xl font-semibold tracking-tight'
                    }`}
                    style={{ fontFamily: fontPairing.displayCss }}
                  >
                    {customTitle}
                  </h2>

                  <div
                    className="my-6 flex items-center justify-center gap-3"
                    style={{ color: palette.accentPrimary }}
                  >
                    <span className="h-px w-16 bg-current opacity-50" />
                    <span className="h-2 w-2 rotate-45 bg-current" />
                    <span className="h-px w-16 bg-current opacity-50" />
                  </div>

                  <p
                    className="mx-auto max-w-md text-sm leading-relaxed sm:text-base"
                    style={{ color: palette.textSecondary }}
                  >
                    {sample.subtitle}
                  </p>

                  <div
                    className="mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold sm:text-sm"
                    style={{
                      backgroundColor: palette.bgElevated,
                      border: `1px solid ${palette.borderSubtle}`,
                      color: palette.textPrimary,
                    }}
                  >
                    <CalendarDays className="h-4 w-4" style={{ color: palette.accentPrimary }} />
                    <span>{customDate}</span>
                  </div>

                  <div
                    className="mt-9 flex flex-col items-center gap-1 text-[10px] font-bold uppercase tracking-[0.26em] opacity-75"
                    style={{ color: palette.accentPrimary }}
                  >
                    <span>Scroll to Explore</span>
                    <ChevronDown className="h-4 w-4 animate-bounce" />
                  </div>
                </div>
              </ParallaxLayer>
            </section>

            {/* 2. BRIDE & GROOM / COLLECTION SHOWCASE */}
            <CollectionShowcase
              kind={scene.kind}
              eyebrow={scene.sectionTitles.showcaseEyebrow}
              title={scene.sectionTitles.showcaseTitle}
              subtitle={scene.sectionTitles.showcaseSubtitle}
              coupleTitle={customTitle}
              palette={palette}
              displayFontCss={fontPairing.displayCss}
              bridePhoto={bridePhoto}
              groomPhoto={groomPhoto}
              onUploadBridePhoto={setBridePhoto}
              onUploadGroomPhoto={setGroomPhoto}
            />

            {/* 3. SCROLL-ANIMATED JOURNEY / STORY / AGENDA TIMELINE */}
            <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
              <RevealBlock className="text-center">
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.28em]"
                  style={{ color: palette.accentPrimary }}
                >
                  {scene.sectionTitles.journeyEyebrow}
                </p>
                <h3
                  className="mt-2 text-3xl font-semibold sm:text-5xl"
                  style={{ fontFamily: fontPairing.displayCss }}
                >
                  {scene.sectionTitles.journeyTitle}
                </h3>
              </RevealBlock>

              <div className="relative mt-10 space-y-5">
                {/* Vertical connector line */}
                {!isCompact && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 md:block"
                    style={{ backgroundColor: palette.borderSubtle }}
                  />
                )}

                {scene.journey.map((step, i) => {
                  const isLeft = i % 2 === 0;
                  return (
                    <RevealBlock
                      key={i}
                      direction={isCompact ? 'up' : isLeft ? 'left' : 'right'}
                      delayMs={i * 90}
                      className={`grid items-center gap-4 ${
                        isCompact ? 'grid-cols-1' : 'md:grid-cols-2'
                      }`}
                    >
                      <div className={!isCompact && !isLeft ? 'md:order-2' : ''}>
                        <div
                          className="rounded-2xl border p-5 shadow-sm"
                          style={{
                            backgroundColor: palette.bgSurface,
                            borderColor: palette.borderSubtle,
                          }}
                        >
                          <span
                            className="text-[10px] font-bold uppercase tracking-[0.22em]"
                            style={{ color: palette.accentPrimary }}
                          >
                            {step.label}
                          </span>
                          <h4
                            className="mt-1 text-2xl font-semibold"
                            style={{ fontFamily: fontPairing.displayCss }}
                          >
                            {step.title}
                          </h4>
                          <p
                            className="mt-1.5 text-xs leading-relaxed sm:text-sm"
                            style={{ color: palette.textSecondary }}
                          >
                            {step.detail}
                          </p>
                        </div>
                      </div>
                      {!isCompact && <div className="hidden md:block" />}
                    </RevealBlock>
                  );
                })}
              </div>
            </section>

            {/* 4. INTERACTIVE VENUE & HALL SETUP (Floor Plan + Zone Cards) */}
            <HallSetupSection
              eyebrow={scene.sectionTitles.hallEyebrow}
              title={scene.sectionTitles.hallTitle}
              subtitle={scene.sectionTitles.hallSubtitle}
              zones={scene.hallZones}
              palette={palette}
              displayFontCss={fontPairing.displayCss}
              isCompact={isCompact}
            />

            {/* 5. PHOTO GALLERY WITH UPLOAD, URL & 3 LAYOUTS */}
            <PhotoGallerySection
              eyebrow={scene.sectionTitles.galleryEyebrow}
              title={scene.sectionTitles.galleryTitle}
              subtitle={scene.sectionTitles.gallerySubtitle}
              starterPhotos={scene.starterPhotos}
              palette={palette}
              displayFontCss={fontPairing.displayCss}
              isCompact={isCompact}
            />

            {/* 6. EVENT SCHEDULE CARDS */}
            <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
              <RevealBlock className="text-center">
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.28em]"
                  style={{ color: palette.accentPrimary }}
                >
                  Mark Your Calendar
                </p>
                <h3
                  className="mt-2 text-3xl font-semibold sm:text-5xl"
                  style={{ fontFamily: fontPairing.displayCss }}
                >
                  Event Schedule
                </h3>
              </RevealBlock>

              <div
                className={`mt-9 grid gap-5 ${
                  isCompact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
                }`}
              >
                {sample.events.map((ev, i) => (
                  <RevealBlock key={i} delayMs={i * 90} direction="up">
                    <div
                      className="flex h-full flex-col justify-between rounded-2xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                      style={{
                        backgroundColor: palette.bgSurface,
                        borderColor: palette.borderSubtle,
                      }}
                    >
                      <div>
                        <p
                          className="text-[11px] font-bold uppercase tracking-[0.2em]"
                          style={{ color: palette.accentPrimary }}
                        >
                          {ev.event_type}
                        </p>
                        <h4
                          className="mt-1.5 text-2xl font-semibold"
                          style={{ fontFamily: fontPairing.displayCss }}
                        >
                          {ev.title}
                        </h4>
                        <p
                          className="mt-2 flex items-center gap-1.5 text-xs"
                          style={{ color: palette.textSecondary }}
                        >
                          <MapPin className="h-3.5 w-3.5" style={{ color: palette.accentPrimary }} />
                          {ev.venue}
                        </p>
                        <p
                          className="mt-3 inline-block rounded-lg px-2.5 py-1 text-[11px] font-semibold"
                          style={{ backgroundColor: palette.bgElevated }}
                        >
                          Dress Code: {ev.dressCode}
                        </p>
                      </div>

                      <div
                        className="mt-5 flex min-h-[44px] items-center justify-center rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: palette.accentPrimary,
                          color: palette.textOnAccent,
                        }}
                      >
                        Get Directions
                      </div>
                    </div>
                  </RevealBlock>
                ))}
              </div>
            </section>

            {/* 7. FOOTER SIGN-OFF */}
            <footer
              className="border-t px-5 py-14 text-center"
              style={{
                borderColor: palette.borderSubtle,
                backgroundColor: palette.bgSurface,
              }}
            >
              <RevealBlock>
                <p
                  className="text-[11px] font-bold uppercase tracking-[0.28em]"
                  style={{ color: palette.accentPrimary }}
                >
                  {sample.hostLine}
                </p>
                <p
                  className={`mt-2 ${
                    fontPairing.category === 'script'
                      ? 'text-4xl font-normal'
                      : 'text-3xl font-semibold'
                  }`}
                  style={{ fontFamily: fontPairing.displayCss }}
                >
                  {customTitle}
                </p>
                <Link
                  href={`/admin/invitations/new?template=${encodeURIComponent(template.id)}`}
                  className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full px-7 text-xs font-bold uppercase tracking-[0.18em] transition hover:opacity-90"
                  style={{
                    backgroundColor: palette.accentPrimary,
                    color: palette.textOnAccent,
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  Edit &amp; Launch in Studio
                </Link>
              </RevealBlock>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
