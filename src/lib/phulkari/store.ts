import { promises as fs } from 'fs';
import path from 'path';
import { PHULKARI_DATA } from './data';

export type PhulkariData = typeof PHULKARI_DATA;

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE_PATH = path.join(DATA_DIR, 'phulkari-override.json');

let memoryOverride: Partial<PhulkariData> | null = null;

export function mergePhulkariData(
  base: PhulkariData,
  ov?: Partial<PhulkariData> | null
): PhulkariData {
  if (!ov) return base;
  return {
    ...base,
    ...ov,
    images: { ...base.images, ...(ov.images ?? {}) },
    families: {
      bride: { ...base.families.bride, ...(ov.families?.bride ?? {}) },
      groom: { ...base.families.groom, ...(ov.families?.groom ?? {}) },
      closingLine: ov.families?.closingLine ?? base.families.closingLine,
    },
    events: ov.events ?? base.events,
    rituals: ov.rituals ?? base.rituals,
    stories: ov.stories ?? base.stories,
    threads: ov.threads ?? base.threads,
    citySpots: ov.citySpots ?? base.citySpots,
    guestGuide: ov.guestGuide ?? base.guestGuide,
    faqs: ov.faqs ?? base.faqs,
  };
}

export async function getEffectivePhulkariData(): Promise<{
  data: PhulkariData;
  isCustomized: boolean;
}> {
  try {
    const raw = await fs.readFile(FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PhulkariData>;
    memoryOverride = parsed;
    return { data: mergePhulkariData(PHULKARI_DATA, parsed), isCustomized: true };
  } catch {
    if (memoryOverride) {
      return { data: mergePhulkariData(PHULKARI_DATA, memoryOverride), isCustomized: true };
    }
    return { data: PHULKARI_DATA, isCustomized: false };
  }
}

export async function savePhulkariOverride(ov: Partial<PhulkariData>): Promise<PhulkariData> {
  memoryOverride = ov;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(ov, null, 2), 'utf-8');
  } catch {
    // Keep memory fallback
  }
  return mergePhulkariData(PHULKARI_DATA, ov);
}

export async function resetPhulkariOverride(): Promise<void> {
  memoryOverride = null;
  try {
    await fs.unlink(FILE_PATH);
  } catch {
    // Ignore missing file
  }
}
