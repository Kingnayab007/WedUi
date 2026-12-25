import Link from 'next/link';
import { ArrowLeft, CheckCircle2, MapPin, CalendarPlus, Sparkles } from 'lucide-react';
import {
  CONTRAST_PRESET_LIST,
  MASTER_THEME_LIST,
} from '@/lib/themes/registry';
import {
  formatContrastRatio,
  getContrastRating,
  getContrastRatio,
} from '@/lib/themes/contrast';
import { MotifBackdrop } from '@/components/themes/MotifBackdrop';
import { ThemeDivider } from '@/components/themes/ThemeDivider';

export const metadata = {
  title: 'Theme & Contrast System Showcase',
};

export default function ThemesShowcasePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1F1A17]">
      <header className="sticky top-0 z-30 border-b border-[#E6DDD0] bg-[#FAF8F5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C534A] hover:text-[#1F1A17]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back Home</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-semibold uppercase tracking-widest text-[#8C6828] sm:inline">
              WCAG 2.1 AA / AAA Verified
            </span>
            <Link
              href="/admin"
              className="rounded-full bg-[#1F1A17] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
            >
              Open Admin
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6828]">
            Two-Layer Token Architecture
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">
            Theme &amp; Contrast System
          </h1>
          <p className="mt-3 text-base text-[#5C534A]">
            Every master theme and per-event contrast preset is verified mathematically with our WCAG 2.1 relative luminance engine across Latin, Devanagari (हिन्दी), and Bengali (বাংলা) scripts.
          </p>
        </div>

        {/* Section 1: 4 Master Themes */}
        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-tight">Layer 1 — Master Themes (4)</h2>
          <p className="mt-1 text-sm text-[#5C534A]">
            Controls outer canvas, typography hierarchy, SVG motif overlays, and button geometry.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {MASTER_THEME_LIST.map((theme) => {
              const bodyRatio = getContrastRatio(theme.tokens.textPrimary, theme.tokens.bgSurface);
              const secondaryRatio = getContrastRatio(
                theme.tokens.textSecondary,
                theme.tokens.bgSurface
              );
              const ctaRatio = getContrastRatio(
                theme.tokens.textOnAccent,
                theme.tokens.accentPrimary
              );
              const bodyRating = getContrastRating(bodyRatio);
              const ctaRating = getContrastRating(ctaRatio);

              return (
                <div
                  key={theme.id}
                  data-theme={theme.id}
                  className="invitation-scope relative overflow-hidden rounded-2xl border p-6"
                  style={{
                    borderColor: theme.tokens.borderSubtle,
                    boxShadow: 'var(--shadow-1)',
                  }}
                >
                  <div className="aura-card relative overflow-hidden p-6">
                    <MotifBackdrop motif={theme.defaultMotif} />
                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="text-[11px] font-bold uppercase tracking-[0.18em]"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {theme.id}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          {bodyRating} {formatContrastRatio(bodyRatio)}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-3xl font-semibold">
                        {theme.name}
                      </h3>
                      <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {theme.description}
                      </p>

                      <ThemeDivider theme={theme.id} className="my-4" />

                      {/* Multi-script sample */}
                      <div className="space-y-1 text-sm" style={{ color: 'var(--text-primary)' }}>
                        <p className="font-semibold">Aarav &amp; Meera • December 12–14, 2026</p>
                        <p style={{ fontFamily: 'var(--font-noto-serif-dev)' }}>
                          आरव एवं मीरा • शुभ विवाह उत्सव
                        </p>
                        <p style={{ fontFamily: 'var(--font-noto-serif-bn)' }}>
                          আরভ ও মীরা • শুভ বিবাহ অনুষ্ঠান
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <span className="aura-btn-primary inline-flex min-h-[40px] items-center gap-1.5 px-4 text-xs font-semibold">
                          <MapPin className="h-3.5 w-3.5" />
                          Get Directions
                        </span>
                        <span className="aura-btn-secondary inline-flex min-h-[40px] items-center gap-1.5 px-4 text-xs font-semibold">
                          <CalendarPlus className="h-3.5 w-3.5" />
                          Add to Calendar
                        </span>
                      </div>

                      <div
                        className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t pt-3 text-[11px]"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <span>Primary: {formatContrastRatio(bodyRatio)} ({bodyRating})</span>
                        <span>Secondary: {formatContrastRatio(secondaryRatio)} ({getContrastRating(secondaryRatio)})</span>
                        <span>CTA: {formatContrastRatio(ctaRatio)} ({ctaRating})</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: 8 Per-Event Contrast Presets */}
        <section className="mt-16">
          <h2 className="text-xl font-bold tracking-tight">
            Layer 2 — Per-Event Surface Contrast Presets (8)
          </h2>
          <p className="mt-1 text-sm text-[#5C534A]">
            Assign any event card to override surface, ink, border, and button tokens cleanly without clashing.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONTRAST_PRESET_LIST.filter((p) => p.id !== 'inherit' && p.tokens).map((preset) => {
              const t = preset.tokens!;
              const ratio = getContrastRatio(t.textPrimary, t.bgSurface);
              const secRatio = getContrastRatio(t.textSecondary, t.bgSurface);
              const ctaRatio = getContrastRatio(t.textOnAccent, t.accentPrimary);

              return (
                <div
                  key={preset.id}
                  data-contrast={preset.id}
                  className="aura-card aura-card-hover flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {preset.id}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: 'var(--accent-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {getContrastRating(ratio)} {ratio.toFixed(1)}:1
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold">
                      {preset.name}
                    </h3>
                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {preset.bestFor}
                    </p>

                    <div className="aura-pill mt-4 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium">
                      <Sparkles className="h-3 w-3" style={{ color: 'var(--accent-primary)' }} />
                      <span>Dress Code Pill</span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="aura-btn-primary flex min-h-[38px] items-center justify-center text-xs font-semibold">
                      Action Button ({ctaRatio.toFixed(1)}:1)
                    </div>
                    <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
                      Surface {t.bgSurface} • Ink {t.textPrimary} • Sec {secRatio.toFixed(1)}:1
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
