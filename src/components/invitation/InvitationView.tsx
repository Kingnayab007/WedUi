'use client';

import { useState } from 'react';
import { ArrowUp, Download, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Invitation, LocaleCode } from '@/types/invitation';
import { getDictionary, resolveHeroContent } from '@/lib/i18n';
import { buildCustomTokenStyle } from '@/lib/themes/registry';
import { ThemeDivider } from '@/components/themes/ThemeDivider';
import { DynamicFontLoader } from '@/components/templates/DynamicFontLoader';
import { UtilityBar } from './UtilityBar';
import { HeroSection } from './HeroSection';
import { EventCard } from './EventCard';

interface InvitationViewProps {
  invitation: Invitation;
  initialLocale: LocaleCode;
  isDraftPreview?: boolean;
  previewMode?: boolean;
  previewViewport?: 'mobile' | 'desktop';
  forcedLocale?: LocaleCode;
}

export function InvitationView({
  invitation,
  initialLocale,
  isDraftPreview = false,
  previewMode = false,
  previewViewport,
  forcedLocale,
}: InvitationViewProps) {
  const [internalLocale, setInternalLocale] = useState<LocaleCode>(initialLocale);
  const activeLocale = forcedLocale ?? internalLocale;

  const dict = getDictionary(activeLocale);
  const hero = resolveHeroContent(
    invitation.localized_content,
    activeLocale,
    invitation.default_locale
  );

  const handleLocaleChange = (next: LocaleCode) => {
    setInternalLocale(next);
    if (!previewMode && typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url.toString());
      document.documentElement.lang = next;
    }
  };

  const monogram =
    hero.title
      .split(/[\s&]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase() || 'AI';

  const customRootStyle = buildCustomTokenStyle(invitation.custom_tokens);
  const isCompact = previewMode && previewViewport === 'mobile';
  const sortedEvents = [...invitation.events].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div
      data-theme={invitation.master_theme}
      data-locale={activeLocale}
      style={customRootStyle}
      className={`invitation-scope min-h-full w-full transition-colors ${
        previewMode ? '' : 'min-h-screen'
      }`}
    >
      {invitation.custom_tokens?.google_fonts_url && (
        <DynamicFontLoader href={invitation.custom_tokens.google_fonts_url} />
      )}
      {/* Status Banners */}
      {isDraftPreview && (
        <div className="flex items-center justify-center gap-2 bg-amber-500 px-4 py-2 text-center text-xs font-semibold text-amber-950">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>{dict.draftPreviewBanner}</span>
        </div>
      )}

      {invitation.status === 'archived' && (
        <div
          className="px-4 py-3 text-center"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderBottom: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          <p className="inline-flex items-center gap-2 text-sm font-semibold">
            <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
            <span>{dict.eventConcludedTitle}</span>
          </p>
          <p className="mx-auto mt-0.5 max-w-xl text-xs" style={{ color: 'var(--text-secondary)' }}>
            {dict.eventConcludedBody}
          </p>
        </div>
      )}

      <UtilityBar
        title={hero.title}
        monogram={monogram}
        activeLocale={activeLocale}
        supportedLocales={invitation.supported_locales}
        onLocaleChange={handleLocaleChange}
        slug={invitation.slug}
        previewMode={previewMode}
      />

      <main>
        <HeroSection
          hero={hero}
          masterTheme={invitation.master_theme}
          motifStyle={invitation.motif_style}
          heroImageUrl={invitation.hero_image_url}
          activeLocale={activeLocale}
          isPreviewCompact={isCompact}
          tradition={invitation.tradition}
        />

        {/* Multi-Event Schedule */}
        <section
          id="schedule"
          className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12"
        >
          <div className="mb-8 text-center sm:mb-12">
            <h2
              className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {dict.eventSchedule}
            </h2>
            <ThemeDivider theme={invitation.master_theme} className="mt-4" />
          </div>

          {sortedEvents.length === 0 ? (
            <div
              className="aura-card p-10 text-center text-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              {dict.noEventsScheduled}
            </div>
          ) : (
            <div
              data-tradition={invitation.tradition ?? 'interfaith'}
              className={`grid gap-6 ${
                isCompact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
              }`}
            >
              {sortedEvents.map((event, idx) => (
                <EventCard
                  key={event.id || idx}
                  invitation={invitation}
                  event={event}
                  activeLocale={activeLocale}
                  index={idx}
                  previewMode={previewMode}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer & Host Sign-Off */}
      <footer
        className="border-t px-4 py-12 text-center sm:px-6"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <div className="mx-auto flex max-w-xl flex-col items-center">
          {hero.host_line && (
            <>
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: 'var(--accent-primary)' }}
              >
                {dict.hostedBy}
              </p>
              <p
                className="mt-2 font-display text-2xl font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {hero.host_line}
              </p>
            </>
          )}

          {hero.welcome_note && (
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {hero.welcome_note}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {sortedEvents.length > 0 && (
              <a
                href={
                  previewMode
                    ? '#'
                    : `/api/calendar/${encodeURIComponent(invitation.slug)}?all=1&lang=${activeLocale}`
                }
                onClick={(e) => {
                  if (previewMode) e.preventDefault();
                }}
                className="aura-btn-primary inline-flex min-h-[44px] items-center gap-2 px-5 text-xs sm:text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                <span>{dict.downloadAllEvents}</span>
              </a>
            )}

            <a
              href="#top"
              className="aura-btn-secondary inline-flex min-h-[44px] items-center gap-2 px-5 text-xs sm:text-sm font-semibold"
            >
              <ArrowUp className="h-4 w-4" />
              <span>{dict.backToTop}</span>
            </a>
          </div>

          <p
            className="mt-8 text-[11px] uppercase tracking-[0.25em] opacity-65"
            style={{ color: 'var(--text-secondary)' }}
          >
            Crafted with AuraInvite
          </p>
        </div>
      </footer>
    </div>
  );
}
