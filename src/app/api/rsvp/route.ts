import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/auth';
import { getInvitationBySlug } from '@/lib/data/repository';
import { hasTierFeature, normalizeTier } from '@/lib/catalog/tiers';
import {
  createRsvp,
  deleteRsvp,
  listRsvps,
  type RsvpRecord,
} from '@/lib/rsvps/store';

export type { RsvpRecord };

const SLUG_REGEX = /^[a-z0-9-]+$/;

const rsvpSchema = z.object({
  invitation_slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1)
    .max(80)
    .regex(SLUG_REGEX, 'Invalid invitation link')
    .optional(),
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  guests: z.number().int().min(1).max(12),
  attending: z.enum(['yes', 'no']),
  message: z.string().trim().max(400).optional().or(z.literal('')),
  theme: z.string().trim().max(80).optional().or(z.literal('')),
  // Honeypot spam trap — real guests leave this blank
  website: z.string().max(200).optional().or(z.literal('')),
});

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function getClientKey(request: NextRequest, slug: string): string {
  const fwd = request.headers.get('x-forwarded-for');
  const ip = fwd ? fwd.split(',')[0].trim() : request.headers.get('x-real-ip') || 'unknown';
  return `${ip}:${slug}`;
}

function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const prev = rateBuckets.get(key) ?? [];
  const active = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (active.length >= RATE_MAX_REQUESTS) {
    const oldest = active[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(key, active);
    return { allowed: false, retryAfterSec };
  }
  active.push(now);
  rateBuckets.set(key, active);
  // Occasional pruning so the map stays small
  if (rateBuckets.size > 1000) {
    for (const [k, list] of rateBuckets.entries()) {
      const kept = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (kept.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, kept);
    }
  }
  return { allowed: true, retryAfterSec: 0 };
}

function deriveSlug(theme?: string): string {
  const derived = (theme ?? 'royal-wedding')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
  return derived || 'royal-wedding';
}

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const rawSlug = request.nextUrl.searchParams.get('slug')?.trim().toLowerCase() || '';
  if (rawSlug && !SLUG_REGEX.test(rawSlug)) {
    return NextResponse.json({ error: 'Invalid slug filter' }, { status: 400 });
  }

  try {
    const { records, slugs } = await listRsvps({ slug: rawSlug || undefined });
    return NextResponse.json({
      count: records.length,
      attendingGuests: records
        .filter((r) => r.attending === 'yes')
        .reduce((sum, r) => sum + r.guests, 0),
      declinedCount: records.filter((r) => r.attending === 'no').length,
      slugs,
      records,
    });
  } catch {
    return NextResponse.json({ error: 'Could not load RSVPs' }, { status: 500 });
  }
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

    // Silently discard automated bot submissions that fill the honeypot field
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const invitationSlug = parsed.data.invitation_slug || deriveSlug(parsed.data.theme);

    // Server-side tier enforcement: block RSVP submissions for Essential-tier invitations.
    const matchedInvitation = await getInvitationBySlug(invitationSlug).catch(() => null);
    if (matchedInvitation && !hasTierFeature(normalizeTier(matchedInvitation.tier), 'rsvp')) {
      return NextResponse.json(
        { error: 'RSVP is not enabled on the Essential tier for this invitation.' },
        { status: 403 }
      );
    }

    const limit = checkRateLimit(getClientKey(request, invitationSlug));
    if (!limit.allowed) {
      return NextResponse.json(
        { error: 'Too many RSVP attempts. Please wait a minute and try again.' },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSec) },
        }
      );
    }

    const record = await createRsvp({
      invitation_slug: invitationSlug,
      name: parsed.data.name,
      guests: parsed.data.guests,
      attending: parsed.data.attending,
      message: parsed.data.message || undefined,
      theme: parsed.data.theme || 'Royal Palace',
    });

    return NextResponse.json({ ok: true, record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not save RSVP' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get('id')?.trim();
  if (!id || id.length > 100) {
    return NextResponse.json({ error: 'Missing or invalid id parameter' }, { status: 400 });
  }

  try {
    const remaining = await deleteRsvp(id);
    return NextResponse.json({ ok: true, remaining });
  } catch {
    return NextResponse.json({ error: 'Could not delete RSVP' }, { status: 500 });
  }
}
