import { z } from 'zod';
import {
  REGIONS,
  TRADITIONS,
  type Region,
  type Tradition,
} from '@/lib/catalog/traditions';
import { TIERS, type Tier } from '@/lib/catalog/tiers';

export { REGIONS, TIERS, TRADITIONS, type Region, type Tier, type Tradition };

export const LOCALE_CODES = ['en', 'hi', 'bn'] as const;
export type LocaleCode = (typeof LOCALE_CODES)[number];

export const INVITATION_CATEGORIES = [
  'wedding',
  'milestone',
  'social_festive',
  'corporate',
] as const;
export type InvitationCategory = (typeof INVITATION_CATEGORIES)[number];

export const INVITATION_STATUSES = ['draft', 'published', 'archived'] as const;
export type InvitationStatus = (typeof INVITATION_STATUSES)[number];

export const MASTER_THEME_IDS = [
  'minimalist-luxury',
  'royal-traditional',
  'modern-dark',
  'vibrant-playful',
] as const;
export type MasterThemeId = (typeof MASTER_THEME_IDS)[number];

export const MOTIF_STYLES = [
  'none',
  'floral',
  'geometric',
  'confetti',
  'minimal-frame',
  'mandap',
  'church',
  'menorah',
  'crescent',
  'arch',
] as const;
export type MotifStyle = (typeof MOTIF_STYLES)[number];

export const CONTRAST_PRESET_IDS = [
  'inherit',
  'haldi-marigold',
  'mehendi-emerald',
  'sangeet-midnight',
  'crimson-ceremony',
  'ivory-elegance',
  'pastel-blush',
  'pastel-sky',
  'corporate-slate',
] as const;
export type ContrastPresetId = (typeof CONTRAST_PRESET_IDS)[number];

export interface LocalizedHeroContent {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  host_line?: string;
  welcome_note?: string;
  date_summary: string;
}

export interface LocalizedEventDetails {
  title: string;
  subtitle?: string;
  venue_name: string;
  dress_code?: string;
  notes?: string;
}

export interface CustomColorTokens {
  bg_page?: string;
  bg_surface?: string;
  bg_elevated?: string;
  text_primary?: string;
  text_secondary?: string;
  accent_primary?: string;
  text_on_accent?: string;
  border_subtle?: string;
  display_font?: string;
  body_font?: string;
  google_fonts_url?: string;
}

export interface OgConfig {
  custom_tagline?: string;
  show_date_badge?: boolean;
  show_motif?: boolean;
}

export interface InvitationEvent {
  id: string;
  invitation_id: string;
  sort_order: number;
  event_type: string;
  start_at: string;
  end_at?: string | null;
  timezone: string;
  venue_address?: string | null;
  maps_url?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  contrast_preset: ContrastPresetId;
  card_image_url?: string | null;
  custom_palette?: CustomColorTokens | null;
  localized_details: Partial<Record<LocaleCode, LocalizedEventDetails>>;
  created_at?: string;
  updated_at?: string;
}

export interface Invitation {
  id: string;
  slug: string;
  category: InvitationCategory;
  status: InvitationStatus;
  master_theme: MasterThemeId;
  hero_image_url?: string | null;
  motif_style: MotifStyle;
  tradition?: Tradition | null;
  region?: Region | null;
  tier?: Tier;
  custom_domain?: string | null;
  custom_tokens?: CustomColorTokens | null;
  default_locale: LocaleCode;
  supported_locales: LocaleCode[];
  localized_content: Partial<Record<LocaleCode, LocalizedHeroContent>>;
  og_config: OgConfig;
  preview_token: string;
  created_by?: string | null;
  published_at?: string | null;
  created_at: string;
  updated_at: string;
  events: InvitationEvent[];
}

// ---------------------------------------------------------------------------
// Zod Validation Schemas (shared between Admin forms & Server Actions)
// ---------------------------------------------------------------------------

const hexColorSchema = z
  .string()
  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, 'Must be a valid hex color (e.g. #1F1A17)')
  .optional()
  .or(z.literal(''));

export const customColorTokensSchema = z
  .object({
    bg_page: hexColorSchema,
    bg_surface: hexColorSchema,
    bg_elevated: hexColorSchema,
    text_primary: hexColorSchema,
    text_secondary: hexColorSchema,
    accent_primary: hexColorSchema,
    text_on_accent: hexColorSchema,
    border_subtle: z.string().optional().or(z.literal('')),
    display_font: z.string().optional().or(z.literal('')),
    body_font: z.string().optional().or(z.literal('')),
    google_fonts_url: z.string().optional().or(z.literal('')),
  })
  .optional()
  .nullable();

export const localizedHeroSchema = z.object({
  eyebrow: z.string().max(120).optional().or(z.literal('')),
  title: z.string().min(1, 'Title is required').max(120),
  subtitle: z.string().max(240).optional().or(z.literal('')),
  host_line: z.string().max(200).optional().or(z.literal('')),
  welcome_note: z.string().max(600).optional().or(z.literal('')),
  date_summary: z.string().min(1, 'Date summary is required').max(120),
});

export const partialLocalizedHeroSchema = z.object({
  eyebrow: z.string().max(120).optional().or(z.literal('')),
  title: z.string().max(120).optional().or(z.literal('')),
  subtitle: z.string().max(240).optional().or(z.literal('')),
  host_line: z.string().max(200).optional().or(z.literal('')),
  welcome_note: z.string().max(600).optional().or(z.literal('')),
  date_summary: z.string().max(120).optional().or(z.literal('')),
});

export const localizedEventDetailsSchema = z.object({
  title: z.string().min(1, 'Event title is required').max(120),
  subtitle: z.string().max(200).optional().or(z.literal('')),
  venue_name: z.string().min(1, 'Venue name is required').max(160),
  dress_code: z.string().max(120).optional().or(z.literal('')),
  notes: z.string().max(400).optional().or(z.literal('')),
});

export const partialLocalizedEventDetailsSchema = z.object({
  title: z.string().max(120).optional().or(z.literal('')),
  subtitle: z.string().max(200).optional().or(z.literal('')),
  venue_name: z.string().max(160).optional().or(z.literal('')),
  dress_code: z.string().max(120).optional().or(z.literal('')),
  notes: z.string().max(400).optional().or(z.literal('')),
});

export const invitationEventInputSchema = z.object({
  id: z.string().optional(),
  sort_order: z.number().int().min(0),
  event_type: z.string().min(1, 'Event type is required').max(60),
  start_at: z.string().min(1, 'Start date & time is required'),
  end_at: z.string().optional().nullable().or(z.literal('')),
  timezone: z.string().min(1),
  venue_address: z.string().max(300).optional().nullable().or(z.literal('')),
  maps_url: z
    .string()
    .url('Enter a valid URL')
    .optional()
    .nullable()
    .or(z.literal('')),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  contrast_preset: z.enum(CONTRAST_PRESET_IDS),
  card_image_url: z.string().optional().nullable().or(z.literal('')),
  custom_palette: customColorTokensSchema,
  localized_details: z.object({
    en: partialLocalizedEventDetailsSchema.optional(),
    hi: partialLocalizedEventDetailsSchema.optional(),
    bn: partialLocalizedEventDetailsSchema.optional(),
  }),
});

export const ogConfigSchema = z.object({
  custom_tagline: z.string().max(120).optional().or(z.literal('')),
  show_date_badge: z.boolean().optional(),
  show_motif: z.boolean().optional(),
});

export const slugSchema = z
  .string()
  .min(3, 'Slug must be at least 3 characters')
  .max(80, 'Slug must be at most 80 characters')
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Use lowercase letters, numbers, and single hyphens only'
  );

export const invitationFormSchema = z.object({
  id: z.string().optional(),
  slug: slugSchema,
  category: z.enum(INVITATION_CATEGORIES),
  status: z.enum(INVITATION_STATUSES),
  master_theme: z.enum(MASTER_THEME_IDS),
  hero_image_url: z.string().optional().nullable().or(z.literal('')),
  motif_style: z.enum(MOTIF_STYLES),
  tradition: z.enum(TRADITIONS).optional().nullable().or(z.literal('')),
  region: z.enum(REGIONS).optional().nullable().or(z.literal('')),
  tier: z.enum(TIERS).optional(),
  custom_domain: z
    .string()
    .trim()
    .max(253, 'Domain name is too long')
    .regex(/^([a-z0-9-]+\.)+[a-z]{2,}$/i, 'Enter a valid domain (e.g. riyaandarjun.com)')
    .optional()
    .nullable()
    .or(z.literal('')),
  custom_tokens: customColorTokensSchema,
  default_locale: z.enum(LOCALE_CODES),
  supported_locales: z.array(z.enum(LOCALE_CODES)).min(1, 'Enable at least one language'),
  localized_content: z.object({
    en: partialLocalizedHeroSchema.optional(),
    hi: partialLocalizedHeroSchema.optional(),
    bn: partialLocalizedHeroSchema.optional(),
  }),
  og_config: ogConfigSchema,
  events: z.array(invitationEventInputSchema),
});

export type InvitationFormValues = z.infer<typeof invitationFormSchema>;
export type InvitationEventInput = z.infer<typeof invitationEventInputSchema>;
