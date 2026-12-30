import { type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: ['/admin/:path*', '/udaipur-palace/edit', '/phulkari-haveli/edit', '/signature-themes/:slug/edit',
    '/api/rsvp', '/api/pricing', '/api/udaipur-palace', '/api/phulkari-haveli', '/api/signature-themes/:path*'],
};
