import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import {
  getEffectiveUdaipurData,
  resetUdaipurOverride,
  saveUdaipurOverride,
  type UdaipurData,
} from '@/lib/udaipur/store';

export async function GET() {
  const result = await getEffectiveUdaipurData();
  return NextResponse.json(result);
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<UdaipurData>;
    const updated = await saveUdaipurOverride(body);
    revalidatePath('/udaipur-palace');
    revalidatePath('/udaipur-palace/edit');
    revalidatePath('/templates');
    return NextResponse.json({ ok: true, data: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}

export async function DELETE() {
  await resetUdaipurOverride();
  revalidatePath('/udaipur-palace');
  revalidatePath('/udaipur-palace/edit');
  return NextResponse.json({ ok: true, reset: true });
}
