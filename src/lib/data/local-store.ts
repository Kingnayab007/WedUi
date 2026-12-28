import { promises as fs } from 'fs';
import path from 'path';
import type { Invitation } from '@/types/invitation';
import { normalizeRegion, normalizeTradition } from '@/lib/catalog/traditions';
import { normalizeTier } from '@/lib/catalog/tiers';
import { SEED_INVITATIONS } from './seed';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'aurainvite-local.json');

let memoryFallback: Invitation[] | null = null;
// v2: re-seeded with tradition-aware fixtures (Hindu/mandap + Christian/church)

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export async function readLocalInvitations(): Promise<Invitation[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Invitation[];
    if (Array.isArray(parsed)) {
      const normalized = parsed.map((inv) => ({
        ...inv,
        tradition: normalizeTradition(inv.tradition),
        region: normalizeRegion(inv.region),
        tier: normalizeTier(inv.tier),
      }));
      memoryFallback = normalized;
      return normalized;
    }
  } catch {
    // File does not exist yet or filesystem is read-only (e.g. serverless)
  }

  if (!memoryFallback) {
    memoryFallback = clone(SEED_INVITATIONS);
    await writeLocalInvitations(memoryFallback).catch(() => {});
  }

  return clone(memoryFallback);
}

export async function writeLocalInvitations(items: Invitation[]): Promise<void> {
  memoryFallback = clone(items);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf-8');
  } catch {
    // Keep memoryFallback when disk is not writable
  }
}
