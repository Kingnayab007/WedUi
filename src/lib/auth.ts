import { cookies } from 'next/headers';
import { DEMO_SESSION_COOKIE, isSupabaseConfigured } from './supabase/config';
import { createClient } from './supabase/server';

export async function requireAdmin() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (data.user) return;
  } else if (process.env.NODE_ENV !== 'production' || process.env.ALLOW_DEMO_ADMIN === '1') {
    if ((await cookies()).get(DEMO_SESSION_COOKIE)?.value === '1') return;
  }
  throw new Error('Unauthorized');
}
