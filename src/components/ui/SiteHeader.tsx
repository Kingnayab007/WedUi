'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/collections', label: 'Collections' },
  { href: '/designs', label: 'New Designs' },
  { href: '/udaipur-palace', label: 'Udaipur Palace' },
  { href: '/phulkari-haveli', label: 'Phulkari Haveli' },
  { href: '/signature-themes', label: 'Signature Themes' },
  { href: '/templates', label: '108 Templates' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DDD0]/90 bg-[#FAF8F5]/88 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A13B]/60 bg-[#5C111E] text-xs font-bold tracking-wider text-[#F8E29E] shadow-xs transition group-hover:scale-105">
            AI
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-tight text-[#1F1A17]">
              AuraInvite
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#8C6828]">
              Digital Atelier
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#5C111E]/10 text-[#5C111E]'
                    : 'text-[#5C534A] hover:bg-[#EFE9DE] hover:text-[#1F1A17]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="hidden min-h-[38px] items-center gap-1.5 rounded-full bg-[#1F1A17] px-4 text-xs font-semibold text-[#FAF8F5] shadow-xs transition hover:bg-[#3A312B] sm:inline-flex"
          >
            <LayoutDashboard className="h-3.5 w-3.5 text-[#E5C158]" />
            <span>Admin Studio</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#1F1A17] hover:bg-[#F4EFE7] lg:hidden cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5DDD0] bg-[#FAF8F5] px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold transition ${
                    active
                      ? 'bg-[#5C111E] text-[#F8E29E]'
                      : 'text-[#1F1A17] hover:bg-[#EFE9DE]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1F1A17] px-4 text-sm font-semibold text-white"
            >
              <LayoutDashboard className="h-4 w-4 text-[#E5C158]" />
              <span>Admin Studio</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
