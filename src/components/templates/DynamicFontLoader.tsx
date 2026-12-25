'use client';

import { useEffect } from 'react';
import { buildGoogleFontsUrl, type FontPairing } from '@/lib/templates/fonts';

interface DynamicFontLoaderProps {
  pairings?: FontPairing[];
  href?: string | null;
}

/**
 * Dynamically injects a deduplicated Google Fonts CSS2 stylesheet link
 * so 28+ font pairings render crisply without inflating the root bundle.
 */
export function DynamicFontLoader({ pairings, href }: DynamicFontLoaderProps) {
  const resolvedHref = href ?? (pairings ? buildGoogleFontsUrl(pairings) : null);

  useEffect(() => {
    if (!resolvedHref) return;
    const existing = document.querySelector(`link[data-aura-fonts="${resolvedHref}"]`);
    if (existing) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = resolvedHref;
    link.dataset.auraFonts = resolvedHref;
    document.head.appendChild(link);
  }, [resolvedHref]);

  return null;
}
