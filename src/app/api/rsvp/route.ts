import { NextResponse, type NextRequest } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { z } from 'zod';
import crypto from 'crypto';

const rsvpSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  guests: z.number().int().min(1).max(12),
  attending: z.enum(['yes', 'no']),
  message: z.string().trim().max(400).optional().or(z.literal('')),
  theme: z.string().trim().max(80).optional().or(z.literal('')),
});

export interface RsvpRecord {
  id: string;
  name: string;
  guests: number;
  attending: 'yes' | 'no';
  message?: string;
  theme?: string;
  submitted_at: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const RSVP_FILE = path.join(DATA_DIR, 'royal-rsvps.json');
let memoryRsvps: RsvpRecord[] = [];

async function readRsvps(): Promise<RsvpRecord[]> {
  try {
    const raw = await fs.readFile(RSVP_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as RsvpRecord[];
    if (Array.isArray(parsed)) {
      memoryRsvps = parsed;
      return parsed;
    }
  } catch {
    // File not created yet or read-only fs
  }
  return memoryRsvps;
}

async function writeRsvps(records: RsvpRecord[]): Promise<void> {
  memoryRsvps = records;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(RSVP_FILE, JSON.stringify(records, null, 2), 'utf-8');
  } catch {
    // Keep in-memory fallback
  }
}

export async function GET() {
  const records = await readRsvps();
  return NextResponse.json({
    count: records.length,
    attendingGuests: records
      .filter((r) => r.attending === 'yes')
      .reduce((sum, r) => sum + r.guests, 0),
    declinedCount: records.filter((r) => r.attending === 'no').length,
    records,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = rsvpSchema.safeParse({
      ...body,
      guests: Number(body?.guests ?? 1),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid RSVP details' },
        { status: 400 }
      );
    }

    const existing = await readRsvps();
    const record: RsvpRecord = {
      id: crypto.randomUUID(),
      name: parsed.data.name,
      guests: parsed.data.attending === 'yes' ? parsed.data.guests : 0,
      attending: parsed.data.attending,
      message: parsed.data.message || undefined,
      theme: parsed.data.theme || 'Royal Palace',
      submitted_at: new Date().toISOString(),
    };

    const next = [record, ...existing];
    await writeRsvps(next);

    return NextResponse.json({ ok: true, record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not save RSVP' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
  }
  const existing = await readRsvps();
  const next = existing.filter((r) => r.id !== id);
  await writeRsvps(next);
  return NextResponse.json({ ok: true, remaining: next.length });
}
