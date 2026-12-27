import { promises as fs } from 'fs';
import path from 'path';
import { UDAIPUR_DATA } from './data';

export type UdaipurData = typeof UDAIPUR_DATA;

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE_PATH = path.join(DATA_DIR, 'udaipur-override.json');

let memoryOverride: Partial<UdaipurData> | null = null;

export function mergeUdaipurData(
  base: UdaipurData,
  ov?: Partial<UdaipurData> | null
): UdaipurData {
  if (!ov) return base;
  return {
    ...base,
    ...ov,
    images: { ...base.images, ...(ov.images ?? {}) },
    venue: {
      ...base.venue,
      ...(ov.venue ?? {}),
      accordions: ov.venue?.accordions ?? base.venue.accordions,
    },
    stories: ov.stories ?? base.stories,
    events: ov.events ?? base.events,
    guestNotes: ov.guestNotes ?? base.guestNotes,
    faqs: ov.faqs ?? base.faqs,
    contacts: ov.contacts ?? base.contacts,
  };
}

export async function getEffectiveUdaipurData(): Promise<{
  data: UdaipurData;
  isCustomized: boolean;
}> {
  try {
    const raw = await fs.readFile(FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<UdaipurData>;
    memoryOverride = parsed;
    return { data: mergeUdaipurData(UDAIPUR_DATA, parsed), isCustomized: true };
  } catch {
    if (memoryOverride) {
      return { data: mergeUdaipurData(UDAIPUR_DATA, memoryOverride), isCustomized: true };
    }
    return { data: UDAIPUR_DATA, isCustomized: false };
  }
}

export async function saveUdaipurOverride(ov: Partial<UdaipurData>): Promise<UdaipurData> {
  memoryOverride = ov;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(ov, null, 2), 'utf-8');
  } catch {
    // Keep memory fallback
  }
  return mergeUdaipurData(UDAIPUR_DATA, ov);
}

export async function resetUdaipurOverride(): Promise<void> {
  memoryOverride = null;
  try {
    await fs.unlink(FILE_PATH);
  } catch {
    // Ignore missing file
  }
}
