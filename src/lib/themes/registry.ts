import type {
  ContrastPresetId,
  CustomColorTokens,
  MasterThemeId,
  MotifStyle,
  Tradition,
} from '@/types/invitation';
import type { CSSProperties } from 'react';
import { hexToRgba, normalizeHex } from './contrast';

export interface ThemeTokens {
  bgPage: string;
  bgSurface: string;
  bgElevated: string;
  bgScrim: string;
  textPrimary: string;
  textSecondary: string;
  textOnAccent: string;
  accentPrimary: string;
  accentSubtle: string;
  borderSubtle: string;
  motifOpacity: number;
}

export interface MasterThemeDefinition {
  id: MasterThemeId;
  name: string;
  description: string;
  occasions: string;
  defaultMotif: MotifStyle;
  isDark: boolean;
  fontPairingLabel: string;
  tokens: ThemeTokens;
}

export interface ContrastPresetDefinition {
  id: ContrastPresetId;
  name: string;
  bestFor: string;
  isDark: boolean;
  tokens?: Omit<ThemeTokens, 'bgPage'>;
}

export const MASTER_THEMES: Record<MasterThemeId, MasterThemeDefinition> = {
  'minimalist-luxury': {
    id: 'minimalist-luxury',
    name: 'Minimalist Luxury',
    description: 'Ivory canvas, warm cream cards, antique bronze-gold accents, refined serif elegance.',
    occasions: 'Weddings, Engagements, Anniversaries',
    defaultMotif: 'minimal-frame',
    isDark: false,
    fontPairingLabel: 'Cormorant Garamond + Plus Jakarta Sans',
    tokens: {
      bgPage: '#FAF8F5',
      bgSurface: '#FFFFFF',
      bgElevated: '#F4EFE7',
      bgScrim: 'linear-gradient(180deg, rgba(24,18,14,0.22) 0%, rgba(24,18,14,0.80) 100%)',
      textPrimary: '#1F1A17',
      textSecondary: '#5C534A',
      textOnAccent: '#FFFFFF',
      accentPrimary: '#8C6828', // Darkened slightly from #9A7432 for strict 4.5+:1 AA white text contrast
      accentSubtle: 'rgba(140, 104, 40, 0.11)',
      borderSubtle: '#E6DDD0',
      motifOpacity: 0.08,
    },
  },
  'royal-traditional': {
    id: 'royal-traditional',
    name: 'Royal Traditional',
    description: 'Deep jewel maroon velvet, champagne gold typography, heritage mandala filigree.',
    occasions: 'Traditional Weddings, Festive, Housewarming',
    defaultMotif: 'floral',
    isDark: true,
    fontPairingLabel: 'Cinzel + Lora',
    tokens: {
      bgPage: '#2B0A10',
      bgSurface: '#3F0F18',
      bgElevated: '#521521',
      bgScrim: 'linear-gradient(180deg, rgba(35,7,12,0.35) 0%, rgba(35,7,12,0.88) 100%)',
      textPrimary: '#F9EEDB',
      textSecondary: '#DFC7A7',
      textOnAccent: '#24080D',
      accentPrimary: '#E0B85C',
      accentSubtle: 'rgba(224, 184, 92, 0.15)',
      borderSubtle: 'rgba(224, 184, 92, 0.28)',
      motifOpacity: 0.11,
    },
  },
  'modern-dark': {
    id: 'modern-dark',
    name: 'Modern Dark / Editorial',
    description: 'Obsidian charcoal surfaces, crisp chalk white ink, luminous amber-gold geometry.',
    occasions: 'Corporate Galas, Launches, Receptions',
    defaultMotif: 'geometric',
    isDark: true,
    fontPairingLabel: 'Instrument Serif + Inter',
    tokens: {
      bgPage: '#0A0A0C',
      bgSurface: '#141418',
      bgElevated: '#1E1E24',
      bgScrim: 'linear-gradient(180deg, rgba(10,10,12,0.35) 0%, rgba(10,10,12,0.86) 100%)',
      textPrimary: '#F5F5F7',
      textSecondary: '#A8A8B3',
      textOnAccent: '#0A0A0C',
      accentPrimary: '#E5C158',
      accentSubtle: 'rgba(229, 193, 88, 0.14)',
      borderSubtle: 'rgba(255, 255, 255, 0.13)',
      motifOpacity: 0.08,
    },
  },
  'vibrant-playful': {
    id: 'vibrant-playful',
    name: 'Vibrant & Playful',
    description: 'Soft rose-tinted canvas, crisp white cards, deep plum ink, lively berry accents.',
    occasions: 'Birthdays, Baby Showers, Casual Celebrations',
    defaultMotif: 'confetti',
    isDark: false,
    fontPairingLabel: 'Fraunces + DM Sans',
    tokens: {
      bgPage: '#FFF6F8',
      bgSurface: '#FFFFFF',
      bgElevated: '#FDEBF0',
      bgScrim: 'linear-gradient(180deg, rgba(39,21,56,0.28) 0%, rgba(39,21,56,0.82) 100%)',
      textPrimary: '#271538',
      textSecondary: '#5E4B70',
      textOnAccent: '#FFFFFF',
      accentPrimary: '#C92C5E',
      accentSubtle: 'rgba(201, 44, 94, 0.10)',
      borderSubtle: '#F2D5DF',
      motifOpacity: 0.10,
    },
  },
};

export const MASTER_THEME_LIST = Object.values(MASTER_THEMES);

export const CONTRAST_PRESETS: Record<ContrastPresetId, ContrastPresetDefinition> = {
  inherit: {
    id: 'inherit',
    name: 'Inherit Master Theme',
    bestFor: 'Matches the invitation canvas seamlessly',
    isDark: false,
  },
  'haldi-marigold': {
    id: 'haldi-marigold',
    name: 'Haldi Marigold',
    bestFor: 'Haldi, Gaye Holud, Daylight Festive',
    isDark: false,
    tokens: {
      bgSurface: '#FFF5D6',
      bgElevated: '#FCE9AC',
      bgScrim: 'linear-gradient(180deg, rgba(61,34,0,0.25) 0%, rgba(61,34,0,0.78) 100%)',
      textPrimary: '#3D2200',
      textSecondary: '#6E470B',
      accentPrimary: '#A35A00',
      textOnAccent: '#FFFFFF',
      accentSubtle: 'rgba(163, 90, 0, 0.12)',
      borderSubtle: '#EBD38B',
      motifOpacity: 0.09,
    },
  },
  'mehendi-emerald': {
    id: 'mehendi-emerald',
    name: 'Mehendi Emerald',
    bestFor: 'Mehendi, Garden Events, Nikah Lawn',
    isDark: true,
    tokens: {
      bgSurface: '#0E3328',
      bgElevated: '#164738',
      bgScrim: 'linear-gradient(180deg, rgba(8,29,23,0.30) 0%, rgba(8,29,23,0.84) 100%)',
      textPrimary: '#F5F2EA',
      textSecondary: '#C7DBD2',
      accentPrimary: '#D9B25F',
      textOnAccent: '#0E3328',
      accentSubtle: 'rgba(217, 178, 95, 0.16)',
      borderSubtle: 'rgba(217, 178, 95, 0.30)',
      motifOpacity: 0.10,
    },
  },
  'sangeet-midnight': {
    id: 'sangeet-midnight',
    name: 'Sangeet Midnight',
    bestFor: 'Sangeet, Cocktail Night, Gala',
    isDark: true,
    tokens: {
      bgSurface: '#13162E',
      bgElevated: '#1F2347',
      bgScrim: 'linear-gradient(180deg, rgba(13,16,38,0.32) 0%, rgba(13,16,38,0.86) 100%)',
      textPrimary: '#F8F4EC',
      textSecondary: '#C5C8E0',
      accentPrimary: '#E6B85C',
      textOnAccent: '#13162E',
      accentSubtle: 'rgba(230, 184, 92, 0.16)',
      borderSubtle: 'rgba(230, 184, 92, 0.28)',
      motifOpacity: 0.09,
    },
  },
  'crimson-ceremony': {
    id: 'crimson-ceremony',
    name: 'Crimson Ceremony',
    bestFor: 'Pheras, Nikah, Bridal Procession',
    isDark: true,
    tokens: {
      bgSurface: '#4D0F1B',
      bgElevated: '#631424',
      bgScrim: 'linear-gradient(180deg, rgba(45,8,15,0.32) 0%, rgba(45,8,15,0.85) 100%)',
      textPrimary: '#FDF3E3',
      textSecondary: '#E5C8B0',
      accentPrimary: '#E8C168',
      textOnAccent: '#2B080E',
      accentSubtle: 'rgba(232, 193, 104, 0.16)',
      borderSubtle: 'rgba(232, 193, 104, 0.30)',
      motifOpacity: 0.10,
    },
  },
  'ivory-elegance': {
    id: 'ivory-elegance',
    name: 'Ivory Elegance',
    bestFor: 'Reception, Formal Tea, Vows',
    isDark: false,
    tokens: {
      bgSurface: '#FBF9F4',
      bgElevated: '#F1ECE2',
      bgScrim: 'linear-gradient(180deg, rgba(30,27,24,0.25) 0%, rgba(30,27,24,0.78) 100%)',
      textPrimary: '#1E1B18',
      textSecondary: '#575049',
      accentPrimary: '#866326',
      textOnAccent: '#FFFFFF',
      accentSubtle: 'rgba(134, 99, 38, 0.11)',
      borderSubtle: '#E2D9C9',
      motifOpacity: 0.07,
    },
  },
  'pastel-blush': {
    id: 'pastel-blush',
    name: 'Pastel Blush',
    bestFor: 'Baby Shower, Birthday, Bridal Brunch',
    isDark: false,
    tokens: {
      bgSurface: '#FCEEF2',
      bgElevated: '#F7DBE3',
      bgScrim: 'linear-gradient(180deg, rgba(51,18,32,0.26) 0%, rgba(51,18,32,0.80) 100%)',
      textPrimary: '#331220',
      textSecondary: '#6B3B4E',
      accentPrimary: '#B82E5D',
      textOnAccent: '#FFFFFF',
      accentSubtle: 'rgba(184, 46, 93, 0.12)',
      borderSubtle: '#EBC8D3',
      motifOpacity: 0.09,
    },
  },
  'pastel-sky': {
    id: 'pastel-sky',
    name: 'Pastel Sky',
    bestFor: 'Baby Shower, Naming Ceremony, Daytime',
    isDark: false,
    tokens: {
      bgSurface: '#EDF6FC',
      bgElevated: '#DCECF7',
      bgScrim: 'linear-gradient(180deg, rgba(15,41,64,0.26) 0%, rgba(15,41,64,0.80) 100%)',
      textPrimary: '#0F2940',
      textSecondary: '#3E5C76',
      accentPrimary: '#186394',
      textOnAccent: '#FFFFFF',
      accentSubtle: 'rgba(24, 99, 148, 0.12)',
      borderSubtle: '#C6DFEE',
      motifOpacity: 0.09,
    },
  },
  'corporate-slate': {
    id: 'corporate-slate',
    name: 'Corporate Slate',
    bestFor: 'Keynotes, Product Launches, Summits',
    isDark: true,
    tokens: {
      bgSurface: '#111827',
      bgElevated: '#1F2937',
      bgScrim: 'linear-gradient(180deg, rgba(10,15,28,0.34) 0%, rgba(10,15,28,0.88) 100%)',
      textPrimary: '#F9FAFB',
      textSecondary: '#CBD5E1',
      accentPrimary: '#38BDF8',
      textOnAccent: '#081421',
      accentSubtle: 'rgba(56, 189, 248, 0.14)',
      borderSubtle: 'rgba(148, 163, 184, 0.24)',
      motifOpacity: 0.07,
    },
  },
};

export const CONTRAST_PRESET_LIST = Object.values(CONTRAST_PRESETS);

export const MOTIF_OPTIONS: { id: MotifStyle; label: string; description: string }[] = [
  { id: 'none', label: 'None (Pure Canvas)', description: 'Clean solid backdrop' },
  { id: 'minimal-frame', label: 'Minimal Frame', description: 'Hairline corners & editorial lines' },
  { id: 'floral', label: 'Floral / Mandala', description: 'Heritage lotus & mandala filigree' },
  { id: 'geometric', label: 'Geometric Deco', description: 'Architectural grid & diamond accents' },
  { id: 'confetti', label: 'Festive Confetti', description: 'Playful scattered geometric shapes' },
  { id: 'mandap', label: 'Mandap (Hindu)', description: 'Temple gopuram arches & kalash finials' },
  { id: 'church', label: 'Church (Christian)', description: 'Gothic arches, cross & rose-window tracery' },
  { id: 'menorah', label: 'Menorah (Jewish)', description: 'Candelabrum silhouette & star-of-David lattice' },
  { id: 'crescent', label: 'Crescent (Muslim)', description: 'Minaret arches, crescent & star tessellation' },
  { id: 'arch', label: 'Arches (Interfaith)', description: 'Neutral archways & laurel, any tradition' },
];

export interface TraditionThemeProfile {
  id: Tradition;
  label: string;
  description: string;
  /** Motif that best expresses the tradition's sacred architecture. */
  motif: MotifStyle;
  /** Master theme whose palette suits the tradition's ambience. */
  masterTheme: MasterThemeId;
  /** Suggested per-event contrast preset for the main ceremony. */
  ceremonyPreset: ContrastPresetId;
  /** Human label shown in the admin picker. */
  tagline: string;
}

export const TRADITION_PROFILES: Record<Tradition, TraditionThemeProfile> = {
  hindu: {
    id: 'hindu',
    label: 'Hindu · Mandap',
    tagline: 'Temple gopuram arches, kalash finials & sacred mandap',
    motif: 'mandap',
    masterTheme: 'royal-traditional',
    ceremonyPreset: 'crimson-ceremony',
    description:
      'Crimson heritage silk, marigold gold, pheras beneath a carved mandap. Couples enter in ceremonial drape.',
  },
  christian: {
    id: 'christian',
    label: 'Christian · Church',
    tagline: 'Gothic arches, rose-window tracery & the cross',
    motif: 'church',
    masterTheme: 'minimalist-luxury',
    ceremonyPreset: 'ivory-elegance',
    description:
      'Ivory cathedral light, stained-glass accents, vows before the altar & the cross.',
  },
  jewish: {
    id: 'jewish',
    label: 'Jewish · Chuppah',
    tagline: 'Chuppah canopy, menorah & star-of-David lattice',
    motif: 'menorah',
    masterTheme: 'modern-dark',
    ceremonyPreset: 'sangeet-midnight',
    description:
      'A canopy of celebration, shadchan & sheva brachot under the chuppah. Elegant editorial tones.',
  },
  muslim: {
    id: 'muslim',
    label: 'Muslim · Nikah',
    tagline: 'Minaret arches, crescent & geometric star tessellation',
    motif: 'crescent',
    masterTheme: 'royal-traditional',
    ceremonyPreset: 'mehendi-emerald',
    description:
      'Emerald garden lawns, geometric arabesque & the mahr ceremony, followed by walima. No deity imagery.',
  },
  sikh: {
    id: 'sikh',
    label: 'Sikh · Anand Karaj',
    tagline: 'Scalloped floral arches, warm saffron & ivory silk',
    motif: 'arch',
    masterTheme: 'royal-traditional',
    ceremonyPreset: 'haldi-marigold',
    description:
      'Peaceful Anand Karaj celebration with floral archways, saffron gold, and family blessings. No deity imagery.',
  },
  buddhist: {
    id: 'buddhist',
    label: 'Buddhist · Courtyard',
    tagline: 'Serene lotus motifs, calm linen & quiet lantern light',
    motif: 'floral',
    masterTheme: 'minimalist-luxury',
    ceremonyPreset: 'ivory-elegance',
    description:
      'Mindful celebration inspired by lotus courtyards, warm earth tones, and gentle blessings.',
  },
  jain: {
    id: 'jain',
    label: 'Jain · Toran',
    tagline: 'Delicate toran borders, pearl ivory & antique gold',
    motif: 'minimal-frame',
    masterTheme: 'minimalist-luxury',
    ceremonyPreset: 'ivory-elegance',
    description:
      'Graceful ahimsa-first celebration framed by fine toran geometry, ivory linen, and soft gold.',
  },
  interfaith: {
    id: 'interfaith',
    label: 'Interfaith / Secular',
    tagline: 'Neutral archways & laurel — every tradition welcome',
    motif: 'arch',
    masterTheme: 'minimalist-luxury',
    ceremonyPreset: 'ivory-elegance',
    description:
      'A calm, universal stage: clean archways, laurel and light, no single liturgical symbol.',
  },
};

export const TRADITION_LIST = Object.values(TRADITION_PROFILES);

/**
 * Returns the recommended motif + master theme + ceremony contrast preset for
 * a given tradition. If the tradition is missing, falls back to the invitation's
 * existing selections so nothing breaks.
 */
export function resolveTraditionProfile(
  invitation: {
    tradition?: Tradition | null;
    motif_style: MotifStyle;
    master_theme: MasterThemeId;
  }
): TraditionThemeProfile | null {
  const t = invitation.tradition;
  if (!t) return null;
  const profile = TRADITION_PROFILES[t];
  if (!profile) return null;
  // Keep the admin's chosen motif/master_theme if they intentionally picked
  // something else; only fill gaps from the profile.
  return {
    ...profile,
    motif: invitation.motif_style === 'none' ? profile.motif : invitation.motif_style,
  };
}

/**
 * Generates inline CSS custom property overrides from optional custom admin tokens.
 */
export function buildCustomTokenStyle(
  custom?: CustomColorTokens | null
): CSSProperties | undefined {
  if (!custom) return undefined;
  const style: Record<string, string> = {};
  const map: [keyof CustomColorTokens, string][] = [
    ['bg_page', '--bg-page'],
    ['bg_surface', '--bg-surface'],
    ['bg_elevated', '--bg-elevated'],
    ['text_primary', '--text-primary'],
    ['text_secondary', '--text-secondary'],
    ['accent_primary', '--accent-primary'],
    ['text_on_accent', '--text-on-accent'],
  ];

  for (const [key, cssVar] of map) {
    const val = custom[key];
    const norm = val ? normalizeHex(val) : null;
    if (norm) {
      style[cssVar] = norm;
      if (key === 'accent_primary') {
        style['--accent-subtle'] = hexToRgba(norm, 0.14);
      }
    }
  }

  if (custom.border_subtle) style['--border-subtle'] = custom.border_subtle;
  if (custom.display_font) style['--font-display'] = custom.display_font;
  if (custom.body_font) style['--font-body'] = custom.body_font;

  return Object.keys(style).length > 0 ? (style as CSSProperties) : undefined;
}
