import type { Design, TierFeature } from '@/lib/catalog/tiers';

/**
 * Single place to configure each design's storefront listing.
 * Leave `price` out to show "Price on request"; leave `badge` out to show no badge.
 */
export interface Listing {
  price?: number;
  badge?: 'Popular' | 'New';
  comingSoon?: boolean;
  image?: string;
  /** Override the verified feature list for an individual design. */
  features?: TierFeature[];
}

export const LISTINGS: Record<string, Listing> = {
  udaipur: { image: '/images/udaipur/hero-palace-arch.jpg' },
  phulkari: { image: '/images/phulkari/hero-haveli.jpg' },
  royal: { image: '/images/previews/royal-palace.jpg' },
  templates: { image: '/images/previews/classic-templates.jpg' },
  'design:kashi-ghat': { image: '/images/previews/kashi-ghat.jpg' },
  'design:sarovar-dawn': { image: '/images/previews/sarovar-dawn.jpg' },
  'design:noor-mahal': { image: '/images/previews/noor-mahal.jpg' },
  'design:stained-glass': { image: '/images/previews/stained-glass.jpg' },
  'design:white-chapel': { image: '/images/previews/white-chapel.jpg' },
  'design:chuppah-grove': { image: '/images/previews/chuppah-grove.jpg' },
  'design:bodhi-courtyard': { image: '/images/previews/bodhi-courtyard.jpg' },
  'design:jain-toran': { image: '/images/previews/jain-toran.jpg' },
};

export const FEATURE_LABELS: Record<TierFeature, string> = {
  one_page: 'Single page',
  fade_motion: 'Fade reveal',
  map: 'Venue map',
  calendar: 'Add to calendar',
  envelope_or_curtain_opening: 'Opening animation',
  multi_event: 'Multiple events',
  rsvp: 'RSVP',
  music: 'Music',
  door_3d_intro: '3D door intro',
  parallax: 'Parallax',
  three_languages: '3 languages',
  rsvp_dashboard_csv: 'Guest list export',
  custom_art: 'Custom artwork',
  custom_domain: 'Your own domain',
};

// Verified against the actual demo routes; see the audit notes in the summary.
// Features not listed here are not implemented in that design (even if tiers.ts promises them).
const TEMPLATE_FEATURES: TierFeature[] = ['fade_motion', 'parallax'];

const SIGNATURE_THEME_FEATURES: TierFeature[] = [
  'one_page',
  'fade_motion',
  'map',
  'calendar',
  'envelope_or_curtain_opening',
  'multi_event',
  'rsvp',
  'music',
  'parallax',
];

const SIGNATURE_DOOR_FEATURES: TierFeature[] = [
  'one_page',
  'fade_motion',
  'map',
  'calendar',
  'envelope_or_curtain_opening',
  'door_3d_intro',
  'multi_event',
  'rsvp',
  'music',
  'parallax',
];

// /designs/[slug]: essential designs skip their declared envelope opening,
// and the shared Google Calendar link uses one date for every event.
const DESIGN_BASE: TierFeature[] = ['one_page', 'fade_motion', 'map', 'parallax'];
const DESIGN_OPENING: TierFeature[] = [...DESIGN_BASE, 'envelope_or_curtain_opening'];
const DESIGN_OPENING_DOORS: TierFeature[] = [...DESIGN_OPENING, 'door_3d_intro'];
const DESIGN_OPENING_MULTI: TierFeature[] = [...DESIGN_OPENING, 'multi_event'];
const DESIGN_OPENING_DOORS_MULTI: TierFeature[] = [...DESIGN_OPENING_DOORS, 'multi_event'];

const DESIGN_FEATURES: Record<string, TierFeature[]> = {
  'design:kashi-ghat': DESIGN_OPENING_DOORS_MULTI,
  'design:sarovar-dawn': DESIGN_OPENING_DOORS_MULTI,
  'design:noor-mahal': DESIGN_OPENING_MULTI,
  'design:stained-glass': DESIGN_OPENING_DOORS_MULTI,
  'design:white-chapel': DESIGN_BASE,
  'design:chuppah-grove': DESIGN_OPENING_MULTI,
  'design:bodhi-courtyard': DESIGN_BASE,
  'design:jain-toran': DESIGN_OPENING_DOORS_MULTI,
  udaipur: [
    'one_page',
    'fade_motion',
    'map',
    'envelope_or_curtain_opening',
    'multi_event',
    'rsvp',
    'parallax',
  ],
  phulkari: [
    'fade_motion',
    'map',
    'envelope_or_curtain_opening',
    'multi_event',
    'rsvp',
  ],
  royal: [
    'one_page',
    'fade_motion',
    'map',
    'calendar',
    'multi_event',
    'rsvp',
    'music',
    'door_3d_intro',
  ],
  templates: TEMPLATE_FEATURES,
};

const DOOR_SIGNATURE_SLUGS = new Set([
  'shubh-dwar',
  'anand-karaj',
  'kanjivaram-kalyanam',
]);

export function featuresForDesign(design: Design): TierFeature[] {
  if (LISTINGS[design.id]?.features) return LISTINGS[design.id].features!;
  if (DESIGN_FEATURES[design.id]) return DESIGN_FEATURES[design.id];
  if (design.id.startsWith('signature:')) {
    const slug = design.id.slice('signature:'.length);
    return DOOR_SIGNATURE_SLUGS.has(slug)
      ? SIGNATURE_DOOR_FEATURES
      : SIGNATURE_THEME_FEATURES;
  }
  return [];
}

const whatsappLink = (design: string, message: string): string | undefined => {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');
  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : undefined;
};

// Digits only with country code, for example 91XXXXXXXXXX.
export const orderLink = (design: string): string | undefined =>
  whatsappLink(design, `Hi, I am interested in the ${design} invitation.`);

export const notifyLink = (design: string): string | undefined =>
  whatsappLink(design, `Hi, please notify me when the ${design} invitation is available.`);
