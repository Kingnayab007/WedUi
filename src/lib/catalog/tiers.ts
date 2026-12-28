import { SIGNATURE_THEMES } from '@/lib/signature-themes/registry';
import { TRADITIONS, type Region, type Tradition } from '@/lib/catalog/traditions';

export const COMMUNITIES = TRADITIONS;

export const TIERS = ['essential', 'signature', 'royal', 'bespoke'] as const;
export type Tier = (typeof TIERS)[number];

export type TierFeature =
  | 'one_page'
  | 'fade_motion'
  | 'map'
  | 'calendar'
  | 'envelope_or_curtain_opening'
  | 'multi_event'
  | 'rsvp'
  | 'music'
  | 'door_3d_intro'
  | 'parallax'
  | 'three_languages'
  | 'rsvp_dashboard_csv'
  | 'custom_art'
  | 'custom_domain';

export interface TierMeta {
  id: Tier;
  label: string;
  tagline: string;
  maxEvents: number | null; // null = unlimited
  maxLanguages: number;
  features: TierFeature[];
}

export const TIER_FEATURES: Record<Tier, TierMeta> = {
  essential: {
    id: 'essential',
    label: 'Essential',
    tagline: 'One page, fade reveal, one language, map & calendar',
    maxEvents: 1,
    maxLanguages: 1,
    features: ['one_page', 'fade_motion', 'map', 'calendar'],
  },
  signature: {
    id: 'signature',
    label: 'Signature',
    tagline: '+ Envelope or curtain opening, multi-event, RSVP & music',
    maxEvents: null,
    maxLanguages: 1,
    features: [
      'one_page',
      'fade_motion',
      'map',
      'calendar',
      'envelope_or_curtain_opening',
      'multi_event',
      'rsvp',
      'music',
    ],
  },
  royal: {
    id: 'royal',
    label: 'Royal',
    tagline: '+ 3D door intro, parallax, 3 languages, RSVP dashboard & CSV',
    maxEvents: null,
    maxLanguages: 3,
    features: [
      'one_page',
      'fade_motion',
      'map',
      'calendar',
      'envelope_or_curtain_opening',
      'multi_event',
      'rsvp',
      'music',
      'door_3d_intro',
      'parallax',
      'three_languages',
      'rsvp_dashboard_csv',
    ],
  },
  bespoke: {
    id: 'bespoke',
    label: 'Bespoke',
    tagline: '+ Custom artwork & custom domain',
    maxEvents: null,
    maxLanguages: 3,
    features: [
      'one_page',
      'fade_motion',
      'map',
      'calendar',
      'envelope_or_curtain_opening',
      'multi_event',
      'rsvp',
      'music',
      'door_3d_intro',
      'parallax',
      'three_languages',
      'rsvp_dashboard_csv',
      'custom_art',
      'custom_domain',
    ],
  },
};

export const TIER_LIST: TierMeta[] = TIERS.map((id) => TIER_FEATURES[id]);

export function normalizeTier(value: unknown): Tier {
  if (typeof value === 'string') {
    const v = value.trim().toLowerCase();
    if ((TIERS as readonly string[]).includes(v)) return v as Tier;
  }
  return 'signature';
}

export function hasTierFeature(tier: Tier, feature: TierFeature): boolean {
  return TIER_FEATURES[tier].features.includes(feature);
}

/**
 * Server-side enforcement of tier limits on invitations.
 * Returns an error string when the payload exceeds its tier, or `null` if valid.
 */
export function enforceTierLimits(input: {
  tier?: Tier | null;
  supported_locales: string[];
  events: unknown[];
  custom_domain?: string | null;
}): string | null {
  const tier = normalizeTier(input.tier);
  const meta = TIER_FEATURES[tier];

  if (meta.maxEvents !== null && input.events.length > meta.maxEvents) {
    return `${meta.label} tier supports up to ${meta.maxEvents} event. Upgrade to Signature or higher for multi-event schedules.`;
  }

  if (input.supported_locales.length > meta.maxLanguages) {
    return `${meta.label} tier supports up to ${meta.maxLanguages} language${meta.maxLanguages === 1 ? '' : 's'}. Upgrade to Royal or Bespoke for 3 languages.`;
  }

  if (input.custom_domain && input.custom_domain.trim().length > 0 && !hasTierFeature(tier, 'custom_domain')) {
    return `Custom domains require the Bespoke tier.`;
  }

  return null;
}

export interface Design {
  id: string;
  name: string;
  tier: Tier;
  communities: Tradition[];
  region?: Region | null;
  href: string;
}

const all: Tradition[] = [...COMMUNITIES];

export const PHASE4_DESIGN_SUMMARIES: Design[] = [
  { id: 'design:kashi-ghat', name: 'Kashi Ghat', tier: 'royal', communities: ['hindu'], region: 'pan-indian', href: '/designs/kashi-ghat' },
  { id: 'design:sarovar-dawn', name: 'Sarovar Dawn', tier: 'royal', communities: ['sikh'], region: 'punjabi', href: '/designs/sarovar-dawn' },
  { id: 'design:noor-mahal', name: 'Noor Mahal', tier: 'royal', communities: ['muslim'], region: 'lucknowi', href: '/designs/noor-mahal' },
  { id: 'design:stained-glass', name: 'Stained Glass', tier: 'signature', communities: ['christian'], region: 'international', href: '/designs/stained-glass' },
  { id: 'design:white-chapel', name: 'White Chapel', tier: 'essential', communities: ['christian'], region: 'goan', href: '/designs/white-chapel' },
  { id: 'design:chuppah-grove', name: 'Chuppah Grove', tier: 'signature', communities: ['jewish'], region: 'international', href: '/designs/chuppah-grove' },
  { id: 'design:bodhi-courtyard', name: 'Bodhi Courtyard', tier: 'essential', communities: ['buddhist'], region: 'pan-indian', href: '/designs/bodhi-courtyard' },
  { id: 'design:jain-toran', name: 'Jain Toran', tier: 'royal', communities: ['jain'], region: 'pan-indian', href: '/designs/jain-toran' },
];

export const DESIGNS: Design[] = [
  { id: 'templates', name: '108 classic templates', tier: 'essential', communities: all, href: '/templates' },
  ...SIGNATURE_THEMES.map((t): Design => ({
    id: `signature:${t.slug}`,
    name: t.name,
    tier: 'signature',
    communities: t.tradition === 'interfaith' ? all : [t.tradition],
    region: t.region ?? null,
    href: `/signature-themes/${t.slug}`,
  })),
  ...PHASE4_DESIGN_SUMMARIES,
  { id: 'udaipur', name: 'Udaipur Palace', tier: 'royal', communities: ['hindu'], region: 'rajasthani', href: '/udaipur-palace' },
  { id: 'phulkari', name: 'Phulkari Haveli', tier: 'royal', communities: ['sikh'], region: 'punjabi', href: '/phulkari-haveli' },
  { id: 'royal', name: 'Royal Palace', tier: 'royal', communities: ['hindu'], region: 'rajasthani', href: '/royal-wedding' },
];
