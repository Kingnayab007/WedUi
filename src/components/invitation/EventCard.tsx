'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CalendarPlus,
  Clock,
  Download,
  ExternalLink,
  MapPin,
  Sparkles,
  Info,
} from 'lucide-react';
import type { Invitation, InvitationEvent, LocaleCode } from '@/types/invitation';
import {
  formatEventDateTime,
  getDictionary,
  resolveEventDetails,
} from '@/lib/i18n';
import { buildGoogleMapsUrl } from '@/lib/maps';
import { buildGoogleCalendarUrl } from '@/lib/calendar';
import { buildCustomTokenStyle } from '@/lib/themes/registry';

interface EventCardProps {
  invitation: Invitation;
  event: InvitationEvent;
  activeLocale: LocaleCode;
  index: number;
  previewMode?: boolean;
}

export function EventCard({
  invitation,
  event,
  activeLocale,
  index,
  previewMode = false,
}: EventCardProps) {
  const dict = getDictionary(activeLocale);
  const details = resolveEventDetails(
    event.localized_details,
    activeLocale,
    invitation.default_locale
  );
  const { dateLabel, timeLabel, tzShort } = formatEventDateTime(
    event.start_at,
    event.end_at,
    event.timezone,
    activeLocale
  );

  const mapsUrl = buildGoogleMapsUrl(event, details.venue_name);
  const gcalUrl = buildGoogleCalendarUrl(invitation, event, activeLocale);
  const icsUrl = `/api/calendar/${encodeURIComponent(event.id)}?lang=${activeLocale}`;

  const [calOpen, setCalOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!calOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setCalOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [calOpen]);

  const contrastAttr =
    event.contrast_preset && event.contrast_preset !== 'inherit'
      ? event.contrast_preset
      : undefined;

  const customStyle = buildCustomTokenStyle(event.custom_palette);

  return (
    <article
      data-card-reveal
      data-contrast={contrastAttr}
      style={{
        ...customStyle,
        animationDelay: `${0.1 + index * 0.12}s`,
      }}
      className="aura-card aura-card-hover relative flex flex-col justify-between overflow-visible p-5 sm:p-7"
    >
      <div>
        {/* 0. Per-Event Photo Banner (optional, spec 05 §2.3) */}
        {event.card_image_url ? (
          <div
            className="relative mb-4 h-44 overflow-hidden rounded-2xl sm:h-56"
            style={{
              border: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={event.card_image_url}
              alt={details.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Theme scrim anchors text/legibility above the photo (spec 03) */}
            <div
              className="absolute inset-0"
              style={{ backgroundImage: 'var(--bg-scrim)' }}
              aria-hidden="true"
            />
          </div>
        ) : null}

        {/* 1. Date & Time Badge */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide"
            style={{
              backgroundColor: 'var(--accent-subtle)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
            <span>{dateLabel}</span>
            {timeLabel && <span>• {timeLabel}</span>}
            {tzShort && <span className="opacity-80">{tzShort}</span>}
          </span>
        </div>

        {/* 2. Event Title & Subtitle */}
        <h3
          className="font-display text-2xl sm:text-3xl font-semibold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          {details.title}
        </h3>
        {details.subtitle && (
          <p
            className="mt-1.5 text-sm sm:text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            {details.subtitle}
          </p>
        )}

        {/* Optional divider */}
        <div
          className="my-4 h-px w-full"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        />

        {/* 3. Venue Block */}
        {(details.venue_name || event.venue_address) && (
          <div className="flex items-start gap-3">
            <span
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--accent-primary)',
              }}
            >
              <MapPin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              {details.venue_name && (
                <p
                  className="text-sm sm:text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {details.venue_name}
                </p>
              )}
              {event.venue_address && (
                <p
                  className="mt-0.5 text-xs sm:text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {event.venue_address}
                </p>
              )}
            </div>
          </div>
        )}

        {/* 4. Dress Code & Notes Pills */}
        {(details.dress_code || details.notes) && (
          <div className="mt-4 space-y-2.5">
            {details.dress_code && (
              <div
                className="aura-pill inline-flex max-w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm"
                style={{ color: 'var(--text-primary)' }}
              >
                <Sparkles
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: 'var(--accent-primary)' }}
                />
                <span className="font-semibold opacity-80">{dict.dressCode}:</span>
                <span className="font-medium">{details.dress_code}</span>
              </div>
            )}

            {details.notes && (
              <p
                className="flex items-start gap-2 text-xs sm:text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-80" />
                <span>{details.notes}</span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* 5. Action Row */}
      <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {mapsUrl ? (
          <a
            href={mapsUrl}
            target={previewMode ? undefined : '_blank'}
            rel="noopener noreferrer"
            onClick={(e) => {
              if (previewMode) e.preventDefault();
            }}
            className="aura-btn-primary flex min-h-[48px] items-center justify-center gap-2 px-4 text-sm font-semibold"
          >
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{dict.getDirections}</span>
          </a>
        ) : (
          <div />
        )}

        <div className="relative" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setCalOpen((v) => !v)}
            className="aura-btn-secondary flex min-h-[48px] w-full items-center justify-center gap-2 px-4 text-sm font-semibold cursor-pointer"
            aria-expanded={calOpen}
          >
            <CalendarPlus className="h-4 w-4 shrink-0" />
            <span>{dict.addToCalendar}</span>
          </button>

          {calOpen && (
            <div
              className="absolute right-0 bottom-full z-30 mb-2 w-60 overflow-hidden rounded-xl p-1.5 shadow-xl"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <a
                href={gcalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (previewMode) e.preventDefault();
                  setCalOpen(false);
                }}
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                <span>{dict.googleCalendar}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
              <a
                href={previewMode ? '#' : icsUrl}
                onClick={(e) => {
                  if (previewMode) e.preventDefault();
                  setCalOpen(false);
                }}
                className="flex min-h-[44px] items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                <span>{dict.appleOutlookIcs}</span>
                <Download className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
