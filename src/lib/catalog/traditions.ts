/**
 * Single shared source of truth for wedding religion/tradition & regional style.
 *
 * Keep `region` (e.g. South Indian, Bengali, Marathi) separate from `tradition`
 * so filters, motifs, Supabase CHECK constraints, and stored overrides all agree.
 *
 * NOTE: Never place deity imagery on Sikh or Muslim designs.
 */

export const TRADITIONS = [
  'hindu',
  'muslim',
  'sikh',
  'christian',
  'jewish',
  'buddhist',
  'jain',
  'interfaith',
] as const;

export type Tradition = (typeof TRADITIONS)[number];

export const REGIONS = [
  'south-indian',
  'bengali',
  'marathi',
  'punjabi',
  'rajasthani',
  'goan',
  'lucknowi',
  'pan-indian',
  'international',
] as const;

export type Region = (typeof REGIONS)[number];

export const TRADITION_LABELS: Record<Tradition, string> = {
  hindu: 'Hindu',
  muslim: 'Muslim',
  sikh: 'Sikh',
  christian: 'Christian',
  jewish: 'Jewish',
  buddhist: 'Buddhist',
  jain: 'Jain',
  interfaith: 'Interfaith / Classic',
};

export const REGION_LABELS: Record<Region, string> = {
  'south-indian': 'South Indian',
  bengali: 'Bengali',
  marathi: 'Marathi',
  punjabi: 'Punjabi',
  rajasthani: 'Rajasthani',
  goan: 'Goan',
  lucknowi: 'Lucknowi',
  'pan-indian': 'Pan-Indian',
  international: 'International',
};

const TRADITION_SET = new Set<string>(TRADITIONS);
const REGION_SET = new Set<string>(REGIONS);

/**
 * Normalizes legacy stored values (`islamic`, `classic`, `regional`) into the
 * unified `TRADITIONS` list. Returns `null` for empty/unrecognized values.
 */
export function normalizeTradition(value: unknown): Tradition | null {
  if (typeof value !== 'string') return null;
  const v = value.trim().toLowerCase();
  if (!v) return null;
  if (v === 'islamic') return 'muslim';
  if (v === 'classic') return 'interfaith';
  if (v === 'regional') return 'hindu';
  return TRADITION_SET.has(v) ? (v as Tradition) : null;
}

export function normalizeRegion(value: unknown): Region | null {
  if (typeof value !== 'string') return null;
  const v = value.trim().toLowerCase();
  if (!v) return null;
  return REGION_SET.has(v) ? (v as Region) : null;
}

/**
 * Infers a region for legacy signature themes whose `traditionLabel` previously
 * carried regional identity before `region` became its own field.
 */
export function inferRegionFromLegacy(
  traditionLabel?: string,
  slug?: string
): Region | null {
  const hay = `${traditionLabel ?? ''} ${slug ?? ''}`.toLowerCase();
  if (hay.includes('south indian') || hay.includes('kanjivaram') || hay.includes('kalyanam')) {
    return 'south-indian';
  }
  if (hay.includes('bengali') || hay.includes('alpana') || hay.includes('biye')) {
    return 'bengali';
  }
  if (hay.includes('marathi') || hay.includes('paithani') || hay.includes('lagna')) {
    return 'marathi';
  }
  if (hay.includes('punjabi') || hay.includes('phulkari') || hay.includes('amritsar')) {
    return 'punjabi';
  }
  if (hay.includes('udaipur') || hay.includes('rajasthani') || hay.includes('jaipur')) {
    return 'rajasthani';
  }
  if (hay.includes('goan')) return 'goan';
  if (hay.includes('lucknow') || hay.includes('nawabi')) return 'lucknowi';
  return null;
}
