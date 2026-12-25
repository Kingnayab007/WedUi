'use client';

import { AlertTriangle, CheckCircle2, Wand2 } from 'lucide-react';
import {
  autoFixContrast,
  formatContrastRatio,
  getContrastRating,
  getContrastRatio,
  normalizeHex,
} from '@/lib/themes/contrast';

interface ContrastCheckerProps {
  label: string;
  foregroundHex: string;
  backgroundHex: string;
  onAutoFix: (fixedHex: string) => void;
}

export function ContrastChecker({
  label,
  foregroundHex,
  backgroundHex,
  onAutoFix,
}: ContrastCheckerProps) {
  const fg = normalizeHex(foregroundHex);
  const bg = normalizeHex(backgroundHex);
  if (!fg || !bg) return null;

  const ratio = getContrastRatio(fg, bg);
  const rating = getContrastRating(ratio);
  const isPassing = ratio >= 4.5;

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
        isPassing
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
          : 'border-amber-300 bg-amber-50 text-amber-950'
      }`}
    >
      <div className="flex items-center gap-2">
        {isPassing ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
        ) : (
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
        )}
        <span>
          <strong>{label}:</strong> {formatContrastRatio(ratio)}{' '}
          <span className="font-bold">({rating})</span>
        </span>
      </div>

      {!isPassing && (
        <button
          type="button"
          onClick={() => onAutoFix(autoFixContrast(fg, bg, 4.6))}
          className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-700 cursor-pointer"
        >
          <Wand2 className="h-3 w-3" />
          Auto-Fix Contrast
        </button>
      )}
    </div>
  );
}
