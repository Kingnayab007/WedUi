import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { DEMO_SESSION_COOKIE, isSupabaseConfigured } from './config';

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const pathname = request.nextUrl.pathname;

  const isApi = pathname.startsWith('/api/');
  // Guests may submit an RSVP and read showcase content; everything else here is admin-only.
  const protectedApi = isApi && (pathname === '/api/rsvp'
    ? request.method !== 'POST'
    : !['GET', 'HEAD'].includes(request.method));
  const isAdminRoute = pathname.startsWith('/admin') || pathname.endsWith('/edit') || protectedApi;
  const deny = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const isLoginRoute = pathname === '/admin/login';

  if (!isAdminRoute) {
    return response;
  }

  if (!isSupabaseConfigured()) {
    // The demo cookie can be faked, so it is off on live sites.
    if (process.env.NODE_ENV === 'production' && process.env.ALLOW_DEMO_ADMIN !== '1') {
      return new NextResponse('Configure Supabase to use admin pages.', { status: 503 });
    }
    const hasDemoSession = request.cookies.get(DEMO_SESSION_COOKIE)?.value === '1';
    if (!hasDemoSession && !isLoginRoute) {
      if (isApi) return deny();
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/admin/login';
      return NextResponse.redirect(loginUrl);
    }
    if (hasDemoSession && isLoginRoute) {
      const adminUrl = request.nextUrl.clone();
      adminUrl.pathname = '/admin';
      return NextResponse.redirect(adminUrl);
    }
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isLoginRoute) {
    if (isApi) return deny();
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/admin/login';
    return NextResponse.redirect(loginUrl);
  }

  if (user && isLoginRoute) {
    const adminUrl = request.nextUrl.clone();
    adminUrl.pathname = '/admin';
    return NextResponse.redirect(adminUrl);
  }

  return response;
}
