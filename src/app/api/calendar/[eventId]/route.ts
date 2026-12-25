import { NextResponse, type NextRequest } from 'next/server';
import { getEventById, getInvitationBySlug } from '@/lib/data/repository';
import { generateIcsFile } from '@/lib/calendar';
import { resolveActiveLocale } from '@/lib/i18n';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ eventId: string }> }
) {
  const { eventId } = await context.params;
  const langParam = request.nextUrl.searchParams.get('lang');
  const allFlag = request.nextUrl.searchParams.get('all') === '1';

  // Support /api/calendar/<slug>?all=1 to download all events in an invitation
  if (allFlag) {
    const invitation = await getInvitationBySlug(eventId, {
      previewToken: request.nextUrl.searchParams.get('preview') ?? undefined,
    });
    if (!invitation || invitation.events.length === 0) {
      return NextResponse.json({ error: 'Invitation or events not found' }, { status: 404 });
    }
    const locale = resolveActiveLocale(
      langParam,
      invitation.supported_locales,
      invitation.default_locale
    );
    const ics = generateIcsFile(invitation, invitation.events, locale);
    return new NextResponse(ics, {
      status: 200,
      headers: {
        'Content-Type': 'text/calendar; charset=utf-8',
        'Content-Disposition': `attachment; filename="${invitation.slug}-all-events.ics"`,
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  const found = await getEventById(eventId);
  if (!found) {
    return NextResponse.json({ error: 'Event not found' }, { status: 404 });
  }

  const { event, invitation } = found;
  const locale = resolveActiveLocale(
    langParam,
    invitation.supported_locales,
    invitation.default_locale
  );

  const ics = generateIcsFile(invitation, [event], locale);
  const safeName = `${invitation.slug}-${event.event_type}`.replace(/[^a-zA-Z0-9_-]/g, '-');

  return new NextResponse(ics, {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${safeName}.ics"`,
      'Cache-Control': 'public, max-age=300',
    },
  });
}
