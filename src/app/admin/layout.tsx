import Link from 'next/link';
import { LogOut, Plus } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { AdminNavLinks } from '@/components/admin/AdminNavLinks';
import { logoutAction } from './actions';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabaseLive = isSupabaseConfigured();

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#152238]">
      <header className="sticky top-0 z-40 border-b border-[#E5DED2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-2.5 shrink-0">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4A13B]/60 bg-[#0E1E3A] text-[11px] font-bold text-[#F2DC9B]">
                AI
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                AuraInvite{' '}
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#8A6518]">
                  Studio
                </span>
              </span>
            </Link>

            {!supabaseLive && (
              <span className="hidden rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 xl:inline-flex">
                Local Demo Store
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <AdminNavLinks />

            <Link
              href="/admin/invitations/new"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#0E1E3A] px-3.5 text-xs font-semibold text-[#F2DC9B] shadow-xs transition hover:bg-[#091428]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New</span>
            </Link>

            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DED2] text-[#4D5C70] transition hover:bg-[#F4EFE7] hover:text-[#152238] cursor-pointer"
                aria-label="Sign out of Studio"
                title="Sign out"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
