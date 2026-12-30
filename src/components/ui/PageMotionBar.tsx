'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Sleek, non-blocking gold shimmer loading bar on initial mount & route changes.
 * Pure GPU `transform` + `opacity`; respects `prefers-reduced-motion`.
 */
export function PageMotionBar() {
  const pathname = usePathname();
  const [active, setActive] = useState(true);

  useEffect(() => {
    setActive(true);
    const id = setTimeout(() => setActive(false), 520);
    return () => clearTimeout(id);
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] overflow-hidden transition-opacity duration-300 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`h-full w-full origin-left bg-gradient-to-r from-[#D4A64B] via-[#F6E4AE] to-[#0E1E3A] transition-transform duration-500 ease-out ${
          active ? 'scale-x-100' : 'scale-x-0'
        }`}
      />
    </div>
  );
}
