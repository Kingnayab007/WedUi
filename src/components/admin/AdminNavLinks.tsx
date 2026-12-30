'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ClipboardList,
  Crown,
  Globe,
  IndianRupee,
  LayoutGrid,
  Library,
  SlidersHorizontal,
} from 'lucide-react';

const ADMIN_LINKS = [
  { href: '/admin', label: 'Invitations', icon: LayoutGrid, exact: true },
  { href: '/admin/clients', label: 'Client Sites', icon: Globe, exact: false },
  { href: '/admin/pricing', label: 'Pricing', icon: IndianRupee, exact: false },
  { href: '/admin/rsvps', label: 'RSVPs', icon: ClipboardList, exact: false },
  { href: '/signature-themes', label: 'Signature', icon: Crown, exact: false },
  { href: '/templates', label: 'Templates', icon: Library, exact: false },
  { href: '/themes', label: 'Contrast Lab', icon: SlidersHorizontal, exact: false },
];

export function AdminNavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Studio navigation" className="flex items-center gap-1">
      {ADMIN_LINKS.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname?.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition sm:px-3 ${
              active
                ? 'bg-[#0E1E3A]/10 text-[#0E1E3A]'
                : 'text-[#4D5C70] hover:bg-[#F4EFE7] hover:text-[#152238]'
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
            <span className="hidden md:inline">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
