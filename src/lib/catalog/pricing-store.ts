import { promises as fs } from 'fs';
import path from 'path';
import { LISTINGS, type Listing } from './shop';

const DATA_DIR = path.join(process.cwd(), 'data');
const PRICING_FILE = path.join(DATA_DIR, 'pricing-overrides.json');

export type ListingOverride = Partial<Pick<Listing, 'price' | 'badge' | 'comingSoon' | 'image'>>;
export type PricingOverridesMap = Record<string, ListingOverride>;

let memoryOverrides: PricingOverridesMap = {};

export async function readPricingOverrides(): Promise<PricingOverridesMap> {
  try {
    const raw = await fs.readFile(PRICING_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as PricingOverridesMap;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      memoryOverrides = parsed;
      return parsed;
    }
  } catch {
    // No overrides saved yet or read-only fs
  }
  return memoryOverrides;
}

async function writePricingOverrides(next: PricingOverridesMap): Promise<void> {
  memoryOverrides = next;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(PRICING_FILE, JSON.stringify(next, null, 2), 'utf-8');
  } catch {
    // Keep memory fallback
  }
}

export async function getEffectiveListings(): Promise<Record<string, Listing>> {
  const overrides = await readPricingOverrides();
  const merged: Record<string, Listing> = { ...LISTINGS };

  for (const [id, ov] of Object.entries(overrides)) {
    const base = LISTINGS[id] ?? {};
    merged[id] = {
      ...base,
      ...(ov.price !== undefined ? { price: ov.price ?? undefined } : {}),
      ...(ov.badge !== undefined ? { badge: ov.badge ?? undefined } : {}),
      ...(ov.comingSoon !== undefined ? { comingSoon: Boolean(ov.comingSoon) } : {}),
      ...(ov.image !== undefined ? { image: ov.image || undefined } : {}),
    };
  }
  return merged;
}

export async function savePricingOverride(
  id: string,
  override: ListingOverride
): Promise<Listing> {
  const overrides = await readPricingOverrides();
  const nextEntry: ListingOverride = { ...(overrides[id] ?? {}) };

  if ('price' in override) {
    if (override.price === undefined || override.price === null) {
      delete nextEntry.price;
    } else {
      nextEntry.price = override.price;
    }
  }
  if ('badge' in override) {
    if (!override.badge) delete nextEntry.badge;
    else nextEntry.badge = override.badge;
  }
  if ('comingSoon' in override) {
    nextEntry.comingSoon = Boolean(override.comingSoon);
  }
  if ('image' in override) {
    if (!override.image) delete nextEntry.image;
    else nextEntry.image = override.image;
  }

  overrides[id] = nextEntry;
  await writePricingOverrides(overrides);
  const all = await getEffectiveListings();
  return all[id] ?? {};
}

export async function resetPricingOverride(id: string): Promise<void> {
  const overrides = await readPricingOverrides();
  delete overrides[id];
  await writePricingOverrides(overrides);
}
