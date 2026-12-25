import type { InvitationEvent } from '@/types/invitation';

/**
 * Constructs a reliable Google Maps deep link for mobile & desktop.
 */
export function buildGoogleMapsUrl(
  event: Pick<InvitationEvent, 'maps_url' | 'latitude' | 'longitude' | 'venue_address'>,
  venueName?: string
): string | null {
  if (event.maps_url && event.maps_url.trim().length > 0) {
    return event.maps_url.trim();
  }

  if (
    typeof event.latitude === 'number' &&
    typeof event.longitude === 'number' &&
    Number.isFinite(event.latitude) &&
    Number.isFinite(event.longitude)
  ) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${event.latitude},${event.longitude}`
    )}`;
  }

  const queryParts = [venueName, event.venue_address].filter(Boolean).join(', ');
  if (queryParts.length > 0) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(queryParts)}`;
  }

  return null;
}
