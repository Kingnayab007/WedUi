import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import {
  getEffectivePhulkariData,
  resetPhulkariOverride,
  savePhulkariOverride,
  type PhulkariData,
} from '@/lib/phulkari/store';

export async function GET() {
  const result = await getEffectivePhulkariData();
  return NextResponse.json(result);
}

export async function PUT(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<PhulkariData>;
    const updated = await savePhulkariOverride(body);
    revalidatePath('/phulkari-haveli');
    revalidatePath('/phulkari-haveli/edit');
    revalidatePath('/templates');
    return NextResponse.json({ ok: true, data: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}

export async function DELETE() {
  await resetPhulkariOverride();
  revalidatePath('/phulkari-haveli');
  revalidatePath('/phulkari-haveli/edit');
  return NextResponse.json({ ok: true, reset: true });
}
