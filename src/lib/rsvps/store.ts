import crypto from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';

export interface RsvpRecord {
  id: string;
  invitation_slug: string;
  name: string;
  guests: number;
  attending: 'yes' | 'no';
  message?: string;
  theme?: string;
  submitted_at: string;
}

export interface CreateRsvpInput {
  invitation_slug: string;
  name: string;
  guests: number;
  attending: 'yes' | 'no';
  message?: string;
  theme?: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const RSVP_FILE = path.join(DATA_DIR, 'royal-rsvps.json');

let memoryRsvps: RsvpRecord[] = [];

function normalizeSlugFromLegacy(theme?: string): string {
  const base = (theme ?? 'royal-wedding')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
  return base || 'royal-wedding';
}

function normalizeRecord(raw: Partial<RsvpRecord>): RsvpRecord {
  return {
    id: raw.id || crypto.randomUUID(),
    invitation_slug:
      typeof raw.invitation_slug === 'string' && raw.invitation_slug.trim()
        ? raw.invitation_slug.trim().toLowerCase()
        : normalizeSlugFromLegacy(raw.theme),
    name: raw.name ?? 'Guest',
    guests: typeof raw.guests === 'number' ? raw.guests : 0,
    attending: raw.attending === 'no' ? 'no' : 'yes',
    message: raw.message || undefined,
    theme: raw.theme || 'Royal Palace',
    submitted_at: raw.submitted_at || new Date().toISOString(),
  };
}

async function readLocalRsvps(): Promise<RsvpRecord[]> {
  try {
    const raw = await fs.readFile(RSVP_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryRsvps = parsed.map((item) => normalizeRecord(item as Partial<RsvpRecord>));
      return memoryRsvps;
    }
  } catch {
    // File not created yet or read-only fs
  }
  return memoryRsvps;
}

async function writeLocalRsvps(records: RsvpRecord[]): Promise<void> {
  memoryRsvps = records;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(RSVP_FILE, JSON.stringify(records, null, 2), 'utf-8');
  } catch {
    // Keep in-memory fallback
  }
}

export async function listRsvps(options?: { slug?: string }): Promise<{
  records: RsvpRecord[];
  slugs: string[];
}> {
  const filterSlug = options?.slug?.trim().toLowerCase() || undefined;

  if (isSupabaseConfigured()) {
    const db = await createClient();
    const { data: allSlugsRows, error: slugErr } = await db
      .from('rsvps')
      .select('invitation_slug');
    if (slugErr) throw new Error(slugErr.message);

    const slugs = Array.from(
      new Set(
        (allSlugsRows ?? [])
          .map((row) => String((row as { invitation_slug?: string }).invitation_slug ?? '').trim())
          .filter(Boolean)
      )
    ).sort();

    let query = db
      .from('rsvps')
      .select('id, invitation_slug, name, guests, attending, message, theme, submitted_at')
      .order('submitted_at', { ascending: false });

    if (filterSlug) {
      query = query.eq('invitation_slug', filterSlug);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);

    const records = ((data ?? []) as Partial<RsvpRecord>[]).map(normalizeRecord);
    return { records, slugs };
  }

  const all = await readLocalRsvps();
  const slugs = Array.from(new Set(all.map((r) => r.invitation_slug))).sort();
  const records = filterSlug ? all.filter((r) => r.invitation_slug === filterSlug) : all;
  return { records, slugs };
}

export async function createRsvp(input: CreateRsvpInput): Promise<RsvpRecord> {
  const record: RsvpRecord = {
    id: crypto.randomUUID(),
    invitation_slug: input.invitation_slug.trim().toLowerCase(),
    name: input.name.trim(),
    guests: input.attending === 'yes' ? input.guests : 0,
    attending: input.attending,
    message: input.message?.trim() || undefined,
    theme: input.theme?.trim() || 'Royal Palace',
    submitted_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const db = await createClient();
    const { error } = await db.from('rsvps').insert({
      id: record.id,
      invitation_slug: record.invitation_slug,
      name: record.name,
      guests: record.guests,
      attending: record.attending,
      message: record.message ?? null,
      theme: record.theme ?? null,
      submitted_at: record.submitted_at,
    });
    if (error) throw new Error(error.message);
    return record;
  }

  const existing = await readLocalRsvps();
  await writeLocalRsvps([record, ...existing]);
  return record;
}

export async function deleteRsvp(id: string): Promise<number> {
  if (isSupabaseConfigured()) {
    const db = await createClient();
    const { error } = await db.from('rsvps').delete().eq('id', id);
    if (error) throw new Error(error.message);
    const { count } = await db.from('rsvps').select('id', { count: 'exact', head: true });
    return count ?? 0;
  }

  const existing = await readLocalRsvps();
  const next = existing.filter((r) => r.id !== id);
  await writeLocalRsvps(next);
  return next.length;
}
