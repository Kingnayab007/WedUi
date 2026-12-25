import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import {
  getEffectiveSignatureTheme,
  resetSignatureThemeOverride,
  saveSignatureThemeOverride,
  type SignatureThemeOverride,
} from '@/lib/signature-themes/store';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const result = await getEffectiveSignatureTheme(slug);
  if (!result) {
    return NextResponse.json({ error: 'Signature theme not found' }, { status: 404 });
  }
  return NextResponse.json(result);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  try {
    const body = (await request.json()) as SignatureThemeOverride;
    const updated = await saveSignatureThemeOverride(slug, body);
    if (!updated) {
      return NextResponse.json({ error: 'Signature theme not found' }, { status: 404 });
    }
    revalidatePath('/');
    revalidatePath('/signature-themes');
    revalidatePath(`/signature-themes/${slug}`);
    revalidatePath(`/signature-themes/${slug}/edit`);
    return NextResponse.json({ ok: true, theme: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const wasReset = await resetSignatureThemeOverride(slug);
  revalidatePath('/signature-themes');
  revalidatePath(`/signature-themes/${slug}`);
  revalidatePath(`/signature-themes/${slug}/edit`);
  return NextResponse.json({ ok: true, reset: wasReset });
}
