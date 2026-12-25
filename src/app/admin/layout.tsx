import Link from 'next/link';
import { LogOut, Palette, Plus, LayoutGrid } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { logoutAction } from './actions';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabaseLive = isSupabaseConfigured();

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1F1A17]">
      <header className="sticky top-0 z-40 border-b border-[#E5DED2] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8C6828] text-xs font-bold text-white">
                AI
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                AuraInvite <span className="font-sans text-xs font-semibold uppercase tracking-widest text-[#8C6828]">Studio</span>
              </span>
            </Link>

            {!supabaseLive && (
              <span className="hidden rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 md:inline-flex">
                Local Demo Store
              </span>
            )}
          </div>

          <nav className="flex items-center gap-2">
            <Link
              href="/admin"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7] hover:text-[#1F1A17]"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Invitations</span>
            </Link>
            <Link
              href="/templates"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-[#5C111E] hover:bg-[#F4EFE7]"
            >
              <Palette className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">108 Templates</span>
            </Link>
            <Link
              href="/themes"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7] hover:text-[#1F1A17]"
            >
              <Palette className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Contrast Lab</span>
            </Link>
            <Link
              href="/admin/invitations/new"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1F1A17] px-3.5 text-xs font-semibold text-white hover:bg-[#3A312B]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New</span>
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5DED2] px-2.5 text-xs font-semibold text-[#5C534A] hover:bg-[#F4EFE7] hover:text-[#1F1A17] cursor-pointer"
                title="Sign out"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </form>
          </nav>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
