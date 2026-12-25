import type { Invitation, InvitationEvent, LocaleCode } from '@/types/invitation';
import { resolveEventDetails, resolveHeroContent } from '@/lib/i18n';

function toIcsUtcStamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  }
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function getEffectiveEndIso(event: InvitationEvent): string {
  if (event.end_at) {
    const end = new Date(event.end_at);
    if (!Number.isNaN(end.getTime())) return event.end_at;
  }
  const start = new Date(event.start_at);
  const fallback = new Date((Number.isNaN(start.getTime()) ? Date.now() : start.getTime()) + 2 * 60 * 60 * 1000);
  return fallback.toISOString();
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildGoogleCalendarUrl(
  invitation: Invitation,
  event: InvitationEvent,
  locale: LocaleCode
): string {
  const hero = resolveHeroContent(invitation.localized_content, locale, invitation.default_locale);
  const details = resolveEventDetails(event.localized_details, locale, invitation.default_locale);

  const title = `${details.title} — ${hero.title}`;
  const startStamp = toIcsUtcStamp(event.start_at);
  const endStamp = toIcsUtcStamp(getEffectiveEndIso(event));
  const location = [details.venue_name, event.venue_address].filter(Boolean).join(', ');
  const descParts = [
    details.subtitle,
    details.dress_code ? `Dress Code: ${details.dress_code}` : null,
    details.notes ? `Notes: ${details.notes}` : null,
    event.maps_url ? `Maps: ${event.maps_url}` : null,
  ].filter(Boolean);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startStamp}/${endStamp}`,
    ctz: event.timezone || 'Asia/Kolkata',
    details: descParts.join('\n'),
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function buildVEventBlock(
  invitation: Invitation,
  event: InvitationEvent,
  locale: LocaleCode
): string {
  const hero = resolveHeroContent(invitation.localized_content, locale, invitation.default_locale);
  const details = resolveEventDetails(event.localized_details, locale, invitation.default_locale);

  const summary = `${details.title} — ${hero.title}`;
  const dtStart = toIcsUtcStamp(event.start_at);
  const dtEnd = toIcsUtcStamp(getEffectiveEndIso(event));
  const dtStamp = toIcsUtcStamp(new Date().toISOString());
  const location = [details.venue_name, event.venue_address].filter(Boolean).join(', ');
  const description = [
    details.subtitle,
    details.dress_code ? `Dress Code: ${details.dress_code}` : null,
    details.notes ? `Notes: ${details.notes}` : null,
    event.maps_url ? `Maps: ${event.maps_url}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const lines = [
    'BEGIN:VEVENT',
    `UID:${event.id}@aurainvite.app`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    location ? `LOCATION:${escapeIcsText(location)}` : '',
    description ? `DESCRIPTION:${escapeIcsText(description)}` : '',
    event.maps_url ? `URL:${event.maps_url}` : '',
    'END:VEVENT',
  ].filter(Boolean);

  return lines.join('\r\n');
}

export function generateIcsFile(
  invitation: Invitation,
  events: InvitationEvent[],
  locale: LocaleCode
): string {
  const hero = resolveHeroContent(invitation.localized_content, locale, invitation.default_locale);
  const vevents = events.map((evt) => buildVEventBlock(invitation, evt, locale)).join('\r\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AuraInvite//Digital Invitation Platform//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(hero.title)}`,
    vevents,
    'END:VCALENDAR',
  ].join('\r\n');
}
