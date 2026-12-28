import { promises as fs } from 'fs';
import path from 'path';
import {
  SIGNATURE_THEMES,
  getSignatureThemeBySlug,
  type SignatureTheme,
} from './registry';
import {
  autoFixContrast,
  getContrastRatio,
  hexToRgba,
  pickBestInk,
} from '@/lib/themes/contrast';
import { FONT_PAIRING_MAP } from './fonts-bridge';
import {
  inferRegionFromLegacy,
  normalizeRegion,
  normalizeTradition,
} from '@/lib/catalog/traditions';

const DATA_DIR = path.join(process.cwd(), 'data');
const OVERRIDES_FILE = path.join(DATA_DIR, 'signature-overrides.json');

export type SignatureThemeOverride = Partial<
  Omit<SignatureTheme, 'slug' | 'contrastRatio' | 'ctaContrastRatio'>
> & {
  fontPairingId?: string;
};

let memoryOverrides: Record<string, SignatureThemeOverride> = {};

async function readOverrides(): Promise<Record<string, SignatureThemeOverride>> {
  try {
    const raw = await fs.readFile(OVERRIDES_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Record<string, SignatureThemeOverride>;
    if (parsed && typeof parsed === 'object') {
      memoryOverrides = parsed;
      return parsed;
    }
  } catch {
    // File doesn't exist yet or read-only fs
  }
  return memoryOverrides;
}

async function writeOverrides(next: Record<string, SignatureThemeOverride>): Promise<void> {
  memoryOverrides = next;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(OVERRIDES_FILE, JSON.stringify(next, null, 2), 'utf-8');
  } catch {
    // Keep memory fallback
  }
}

export function mergeSignatureTheme(
  base: SignatureTheme,
  override?: SignatureThemeOverride
): SignatureTheme {
  if (!override) return base;

  const fontPairing = override.fontPairingId
    ? FONT_PAIRING_MAP.get(override.fontPairingId) ?? base.fontPairing
    : override.fontPairing ?? base.fontPairing;

  const isDark = override.isDark ?? base.isDark;
  const rawBgPage = override.palette?.bgPage ?? base.palette.bgPage;
  const rawBgSurface = override.palette?.bgSurface ?? base.palette.bgSurface;
  const rawAccent = override.palette?.accentPrimary ?? base.palette.accentPrimary;

  const textPrimary =
    override.palette?.textPrimary ?? pickBestInk(rawBgSurface, '#1B1512', '#FAF6EE');
  const textSecondary =
    override.palette?.textSecondary ??
    autoFixContrast(isDark ? '#DCD0BC' : '#57483F', rawBgSurface, 4.5);

  const tentativeOnAccent = pickBestInk(rawAccent, '#1A130F', '#FFFFFF');
  const textOnAccent =
    override.palette?.textOnAccent ??
    (getContrastRatio(tentativeOnAccent, rawAccent) >= 4.5 ? tentativeOnAccent : '#FFFFFF');

  const palette: SignatureTheme['palette'] = {
    bgPage: rawBgPage,
    bgSurface: rawBgSurface,
    bgElevated: isDark ? hexToRgba(textPrimary, 0.08) : hexToRgba(rawAccent, 0.08),
    textPrimary,
    textSecondary,
    accentPrimary: rawAccent,
    textOnAccent,
    borderSubtle: hexToRgba(rawAccent, isDark ? 0.34 : 0.28),
    doorPrimary: override.palette?.doorPrimary ?? base.palette.doorPrimary,
    doorAccent: override.palette?.doorAccent ?? base.palette.doorAccent,
    sealColor: override.palette?.sealColor ?? base.palette.sealColor,
  };

  const normalizedTradition =
    normalizeTradition(override.tradition) ?? base.tradition;
  const normalizedRegion =
    override.region !== undefined
      ? normalizeRegion(override.region)
      : base.region ?? inferRegionFromLegacy(override.traditionLabel, base.slug);

  return {
    ...base,
    ...override,
    slug: base.slug,
    tradition: normalizedTradition,
    region: normalizedRegion,
    fontPairing,
    palette,
    contrastRatio: getContrastRatio(palette.textPrimary, palette.bgSurface),
    ctaContrastRatio: getContrastRatio(palette.textOnAccent, palette.accentPrimary),
    blessing: { ...base.blessing, ...(override.blessing ?? {}) },
    couple: { ...base.couple, ...(override.couple ?? {}) },
    families: { ...base.families, ...(override.families ?? {}) },
    ritualGuide: {
      ...base.ritualGuide,
      ...(override.ritualGuide ?? {}),
      steps: override.ritualGuide?.steps ?? base.ritualGuide.steps,
    },
    etiquette: {
      ...base.etiquette,
      ...(override.etiquette ?? {}),
      items: override.etiquette?.items ?? base.etiquette.items,
    },
    events: override.events ?? base.events,
    venue: { ...base.venue, ...(override.venue ?? {}) },
    galleryCaptions: override.galleryCaptions ?? base.galleryCaptions,
  };
}

export async function listCustomizedSignatureSlugs(): Promise<string[]> {
  const overrides = await readOverrides();
  return Object.keys(overrides);
}

export async function listEffectiveSignatureThemes(): Promise<SignatureTheme[]> {
  const overrides = await readOverrides();
  return SIGNATURE_THEMES.map((base) => mergeSignatureTheme(base, overrides[base.slug]));
}

export async function getEffectiveSignatureTheme(
  slug: string
): Promise<{ theme: SignatureTheme; isCustomized: boolean } | null> {
  const base = getSignatureThemeBySlug(slug);
  if (!base) return null;
  const overrides = await readOverrides();
  const ov = overrides[slug];
  return {
    theme: mergeSignatureTheme(base, ov),
    isCustomized: Boolean(ov),
  };
}

export async function saveSignatureThemeOverride(
  slug: string,
  override: SignatureThemeOverride
): Promise<SignatureTheme | null> {
  const base = getSignatureThemeBySlug(slug);
  if (!base) return null;
  const overrides = await readOverrides();
  overrides[slug] = override;
  await writeOverrides(overrides);
  return mergeSignatureTheme(base, override);
}

export async function resetSignatureThemeOverride(slug: string): Promise<boolean> {
  const overrides = await readOverrides();
  if (!(slug in overrides)) return false;
  delete overrides[slug];
  await writeOverrides(overrides);
  return true;
}
