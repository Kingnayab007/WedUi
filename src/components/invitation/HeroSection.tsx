import { ChevronDown, CalendarDays } from 'lucide-react';
import type {
  LocaleCode,
  LocalizedHeroContent,
  MasterThemeId,
  MotifStyle,
  Tradition,
} from '@/types/invitation';
import { getDictionary } from '@/lib/i18n';
import { MotifBackdrop } from '@/components/themes/MotifBackdrop';
import { ThemeDivider } from '@/components/themes/ThemeDivider';
import { CoupleIllustration } from './CoupleIllustration';

interface HeroSectionProps {
  hero: LocalizedHeroContent;
  masterTheme: MasterThemeId;
  motifStyle: MotifStyle;
  heroImageUrl?: string | null;
  activeLocale: LocaleCode;
  isPreviewCompact?: boolean;
  /** Drives the sacred archway + couple attire in the hero illustration. */
  tradition?: Tradition | null;
}

export function HeroSection({
  hero,
  masterTheme,
  motifStyle,
  heroImageUrl,
  activeLocale,
  isPreviewCompact = false,
  tradition,
}: HeroSectionProps) {
  const dict = getDictionary(activeLocale);

  // When hero image is provided: full-bleed with scrim on mobile, split 50/50 on desktop
  if (heroImageUrl) {
    return (
      <section
        id="top"
        className={`relative w-full overflow-hidden ${
          isPreviewCompact ? 'min-h-[540px]' : 'min-h-[82svh] lg:min-h-[76svh]'
        }`}
      >
        {/* Mobile full-bleed photo with adaptive contrast scrim */}
        <div className={`relative h-full w-full ${isPreviewCompact ? 'block' : 'lg:hidden'}`}>
          <img
            src={heroImageUrl}
            alt={hero.title}
            className={`w-full object-cover ${
              isPreviewCompact ? 'h-[540px]' : 'h-[82svh]'
            }`}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'var(--bg-scrim)' }}
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-12 pt-24 text-center text-[#FAF9F6] animate-aura-fade-up">
            {hero.eyebrow && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F2DFB6]">
                {hero.eyebrow}
              </p>
            )}
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl text-[#FFFFFF]">
              {hero.title}
            </h1>
            <div className="my-4 h-px w-20 bg-[#F2DFB6]/70" />
            {hero.subtitle && (
              <p className="max-w-md text-sm sm:text-base text-[#F5EFE6]/95">
                {hero.subtitle}
              </p>
            )}
            {hero.date_summary && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/35 px-4 py-2 text-xs sm:text-sm font-semibold backdrop-blur-sm">
                <CalendarDays className="h-4 w-4 text-[#F2DFB6]" />
                <span>{hero.date_summary}</span>
              </div>
            )}
            <a
              href="#schedule"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#1F1A17] shadow-lg transition hover:bg-[#FAF8F5]"
            >
              <span>{dict.viewSchedule}</span>
              <ChevronDown className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Desktop editorial 50/50 split layout */}
        {!isPreviewCompact && (
          <div className="mx-auto hidden max-w-5xl items-stretch gap-8 px-6 py-14 lg:grid lg:grid-cols-2">
            <div
              className="relative overflow-hidden shadow-xl"
              style={{
                borderRadius: 'var(--radius-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <img
                src={heroImageUrl}
                alt={hero.title}
                className="h-full min-h-[500px] w-full object-cover"
              />
            </div>

            <div className="aura-card relative flex flex-col items-center justify-center overflow-hidden p-10 text-center animate-aura-fade-up">
              <MotifBackdrop motif={motifStyle} />
              <div className="relative z-10 flex flex-col items-center">
                {hero.eyebrow && (
                  <p
                    className="mb-4 text-xs font-semibold uppercase tracking-[0.22em]"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {hero.eyebrow}
                  </p>
                )}
                <h1
                  className="font-display text-5xl font-semibold tracking-tight xl:text-6xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {hero.title}
                </h1>
                <ThemeDivider theme={masterTheme} className="my-6" />
                {hero.subtitle && (
                  <p
                    className="max-w-sm text-base leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {hero.subtitle}
                  </p>
                )}
                {hero.date_summary && (
                  <div className="aura-pill mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
                    <CalendarDays className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>{hero.date_summary}</span>
                  </div>
                )}
                <a
                  href="#schedule"
                  className="aura-btn-primary mt-8 inline-flex min-h-[48px] items-center gap-2 px-7 text-sm font-semibold"
                >
                  <span>{dict.viewSchedule}</span>
                  <ChevronDown className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  // Typographic / Framed Hero (no hero photo)
  return (
    <section
      id="top"
      className={`mx-auto max-w-5xl px-4 sm:px-6 ${
        isPreviewCompact ? 'py-6' : 'py-8 sm:py-14'
      }`}
    >
      <div
        className={`aura-card relative flex flex-col items-center justify-center overflow-hidden text-center animate-aura-fade-up ${
          isPreviewCompact
            ? 'min-h-[420px] px-5 py-12'
            : 'min-h-[68svh] sm:min-h-[520px] px-6 py-16 sm:px-14 sm:py-24'
        }`}
      >
        <MotifBackdrop motif={motifStyle} />
        <div className="relative z-10 flex max-w-2xl flex-col items-center">
          {tradition && (
            <div className="mb-6 sm:mb-8">
              <CoupleIllustration
                tradition={tradition}
                compact={isPreviewCompact}
              />
            </div>
          )}
          {hero.eyebrow && (
            <p
              className="mb-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.22em]"
              style={{ color: 'var(--accent-primary)' }}
            >
              {hero.eyebrow}
            </p>
          )}
          <h1
            className={`font-display font-semibold tracking-tight ${
              isPreviewCompact ? 'text-4xl' : 'text-4xl sm:text-6xl lg:text-7xl'
            }`}
            style={{ color: 'var(--text-primary)' }}
          >
            {hero.title}
          </h1>
          <ThemeDivider theme={masterTheme} className="my-6" />
          {hero.subtitle && (
            <p
              className="max-w-lg text-sm sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {hero.subtitle}
            </p>
          )}
          {hero.date_summary && (
            <div className="aura-pill mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold">
              <CalendarDays className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
              <span>{hero.date_summary}</span>
            </div>
          )}
          <a
            href="#schedule"
            className="aura-btn-primary mt-8 inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2 px-7 text-sm font-semibold sm:w-auto"
          >
            <span>{dict.viewSchedule}</span>
            <ChevronDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
