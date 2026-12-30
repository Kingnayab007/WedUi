'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/shop/CartContext';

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
  const { totalCount, setIsOpen } = useCart();

  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  const activeIdx = NAV_ITEMS.findIndex(
    (item) => pathname === item.href || pathname?.startsWith(`${item.href}/`)
  );

  useEffect(() => {
    const updateIndicator = () => {
      if (activeIdx < 0) {
        setIndicator(null);
        return;
      }
      const el = tabRefs.current[activeIdx];
      const scroller = scrollerRef.current;
      if (!el || !scroller) return;
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
      // Gently center active tab inside the horizontal rail on small screens
      const targetScroll =
        el.offsetLeft - scroller.clientWidth / 2 + el.offsetWidth / 2;
      scroller.scrollTo({ left: Math.max(0, targetScroll), behavior: 'smooth' });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeIdx, pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4A64B]/35 bg-[#FAF8F4]/92 backdrop-blur-lg shadow-[0_6px_24px_rgba(14,30,58,0.07)]">
      {/* Row 1: Brand + Cart + Admin Studio */}
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4A64B]/80 bg-[#0E1E3A] text-[11px] font-bold tracking-wider text-[#F2DC9B] shadow-xs transition group-hover:scale-105">
            AI
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#152238] sm:text-xl">
              AuraInvite
            </span>
            <span className="text-[8px] font-semibold uppercase tracking-[0.28em] text-[#8A6518]">
              Royal Sapphire Atelier
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Customer Cart Button */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Open cart (${totalCount} items)`}
            className="relative inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#D4A64B]/60 bg-white px-3.5 text-xs font-semibold text-[#0E1E3A] shadow-xs transition hover:border-[#0E1E3A] hover:bg-[#F7F1E1] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#8A6518]" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums transition-transform ${
                totalCount > 0
                  ? 'scale-100 bg-[#0E1E3A] text-[#F2DC9B]'
                  : 'scale-95 bg-[#ECE8DE] text-[#4D5C70]'
              }`}
            >
              {totalCount}
            </span>
          </button>

          <Link
            href="/admin"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#0E1E3A] px-3.5 text-xs font-semibold text-[#F2DC9B] shadow-xs transition hover:bg-[#091428] sm:px-4"
          >
            <LayoutDashboard className="h-3.5 w-3.5 text-[#D4A64B]" />
            <span className="hidden sm:inline">Admin Studio</span>
          </Link>
        </div>
      </div>

      {/* Row 2: Unified Sliding Tab Bar */}
      <div className="border-t border-[#E4DEC9] bg-[#F1EEE6]/85">
        <div
          ref={scrollerRef}
          className="no-scrollbar mx-auto flex h-11 max-w-7xl items-center overflow-x-auto px-3 sm:px-6 lg:px-8"
        >
          <nav
            aria-label="Primary navigation"
            className="relative flex items-center gap-1 py-1"
          >
            {/* Animated Sliding Active Pill Indicator (GPU transform only) */}
            {indicator && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#0E1E3A] shadow-[0_4px_14px_rgba(14,30,58,0.3)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: `${indicator.width}px`,
                }}
              />
            )}

            {NAV_ITEMS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative z-10 inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                    active
                      ? 'text-[#F2DC9B]'
                      : 'text-[#445368] hover:text-[#0E1E3A]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
