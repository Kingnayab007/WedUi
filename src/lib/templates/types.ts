import type {
  InvitationCategory,
  MasterThemeId,
  MotifStyle,
} from '@/types/invitation';
import type { FontCategory, FontPairing } from './fonts';

export type TemplateCollectionId =
  | 'royal-palace'
  | 'minimal-luxury'
  | 'script-romance'
  | 'modern-dark'
  | 'art-deco-vintage'
  | 'floral-coastal'
  | 'festive-cultural'
  | 'milestones-playful'
  | 'corporate-gala';

export type TemplateLayoutId =
  | 'arch'
  | 'double-frame'
  | 'minimal-card'
  | 'editorial-split'
  | 'classic-poster'
  | 'geometric-grid'
  | 'ribbon-crest'
  | 'ticket-pass'
  | 'circular-seal'
  | 'scallop-border'
  | 'diagonal-band'
  | 'full-border';

export type TemplateMotifId =
  | 'floral'
  | 'mandala'
  | 'geometric'
  | 'confetti'
  | 'minimal-frame'
  | 'arch-jali'
  | 'botanical'
  | 'art-deco'
  | 'stars'
  | 'none';

export interface TemplateCollectionMeta {
  id: TemplateCollectionId;
  name: string;
  description: string;
  category: InvitationCategory;
}

export interface InvitationTemplate {
  id: string;
  name: string;
  tagline: string;
  collection: TemplateCollectionId;
  category: InvitationCategory;
  masterTheme: MasterThemeId;
  layout: TemplateLayoutId;
  motif: TemplateMotifId;
  baseMotifStyle: MotifStyle;
  isDark: boolean;
  fontPairing: FontPairing;
  fontCategory: FontCategory;
  palette: {
    bgPage: string;
    bgSurface: string;
    bgElevated: string;
    textPrimary: string;
    textSecondary: string;
    accentPrimary: string;
    textOnAccent: string;
    borderSubtle: string;
  };
  contrastRatio: number;
  ctaContrastRatio: number;
  sample: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dateSummary: string;
    hostLine: string;
    monogram: string;
    events: {
      event_type: string;
      title: string;
      venue: string;
      dressCode: string;
      dateOffsetDays: number;
    }[];
  };
  tags: string[];
}
