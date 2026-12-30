import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/auth';
import {
  getEffectiveListings,
  resetPricingOverride,
  savePricingOverride,
} from '@/lib/catalog/pricing-store';

const updatePricingSchema = z.object({
  id: z.string().trim().min(1).max(120),
  price: z.number().int().min(0).max(10_000_000).nullable().optional(),
  badge: z.enum(['Popular', 'New']).nullable().optional(),
  comingSoon: z.boolean().optional(),
  image: z.string().trim().max(500).nullable().optional(),
});

export async function GET() {
  const listings = await getEffectiveListings();
  return NextResponse.json({ listings });
}

export async function PUT(request: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = updatePricingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid pricing payload' },
        { status: 400 }
      );
    }

    const updated = await savePricingOverride(parsed.data.id, {
      ...(parsed.data.price !== undefined
        ? { price: parsed.data.price ?? undefined }
        : {}),
      ...(parsed.data.badge !== undefined
        ? { badge: parsed.data.badge ?? undefined }
        : {}),
      ...(parsed.data.comingSoon !== undefined
        ? { comingSoon: parsed.data.comingSoon }
        : {}),
      ...(parsed.data.image !== undefined
        ? { image: parsed.data.image ?? undefined }
        : {}),
    });

    revalidatePath('/collections');
    revalidatePath('/designs');
    revalidatePath('/admin/pricing');

    return NextResponse.json({ ok: true, id: parsed.data.id, listing: updated });
  } catch {
    return NextResponse.json({ error: 'Could not save pricing' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get('id')?.trim();
  if (!id) {
    return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
  }

  await resetPricingOverride(id);
  revalidatePath('/collections');
  revalidatePath('/designs');
  revalidatePath('/admin/pricing');
  return NextResponse.json({ ok: true, reset: id });
}
