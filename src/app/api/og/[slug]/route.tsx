import { type NextRequest } from 'next/server';
import { renderInvitationOgImage } from '@/lib/og/render-card';

export const runtime = 'nodejs';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const lang = request.nextUrl.searchParams.get('lang');
  const response = await renderInvitationOgImage(slug, lang);
  response.headers.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
  return response;
}
