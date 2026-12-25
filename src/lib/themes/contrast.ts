export type ContrastRating = 'AAA' | 'AA' | 'AA-Large' | 'FAIL';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export function normalizeHex(hex: string): string | null {
  if (!hex) return null;
  const cleaned = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return '#' + cleaned.toUpperCase();
  }
  return null;
}

export function hexToRgb(hex: string): RgbColor | null {
  const norm = normalizeHex(hex);
  if (!norm) return null;
  const intVal = parseInt(norm.slice(1), 16);
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

/**
 * WCAG 2.1 relative luminance for an sRGB color.
 */
export function getRelativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const linearize = (channel: number) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const R = linearize(rgb.r);
  const G = linearize(rgb.g);
  const B = linearize(rgb.b);
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/**
 * WCAG 2.1 contrast ratio between two hex colors (1 to 21).
 */
export function getContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = getRelativeLuminance(foregroundHex);
  const l2 = getRelativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function getContrastRating(ratio: number): ContrastRating {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA-Large';
  return 'FAIL';
}

export function formatContrastRatio(ratio: number): string {
  return `${ratio.toFixed(1)} : 1`;
}

/**
 * Picks the best high-contrast ink (#1A1A1A or #FAF9F6) for any surface background.
 */
export function pickBestInk(
  backgroundHex: string,
  darkInk = '#1A1A1A',
  lightInk = '#FAF9F6'
): string {
  const darkRatio = getContrastRatio(darkInk, backgroundHex);
  const lightRatio = getContrastRatio(lightInk, backgroundHex);
  return darkRatio >= lightRatio ? darkInk : lightInk;
}

/**
 * Adjusts foreground brightness iteratively until it satisfies the target WCAG contrast ratio.
 */
export function autoFixContrast(
  foregroundHex: string,
  backgroundHex: string,
  minRatio = 4.5
): string {
  const currentRatio = getContrastRatio(foregroundHex, backgroundHex);
  if (currentRatio >= minRatio) {
    return normalizeHex(foregroundHex) ?? foregroundHex;
  }

  const fgRgb = hexToRgb(foregroundHex);
  if (!fgRgb) return pickBestInk(backgroundHex);

  const bgLum = getRelativeLuminance(backgroundHex);
  const shouldLighten = bgLum < 0.4;

  // Blend progressively toward pure white (if dark bg) or pure near-black (if light bg)
  const target: RgbColor = shouldLighten ? { r: 250, g: 249, b: 246 } : { r: 20, g: 18, b: 16 };

  for (let step = 1; step <= 20; step++) {
    const t = step / 20;
    const candidate = rgbToHex({
      r: fgRgb.r + (target.r - fgRgb.r) * t,
      g: fgRgb.g + (target.g - fgRgb.g) * t,
      b: fgRgb.b + (target.b - fgRgb.b) * t,
    });
    if (getContrastRatio(candidate, backgroundHex) >= minRatio) {
      return candidate;
    }
  }

  return pickBestInk(backgroundHex);
}

/**
 * Converts a hex color to rgba() string with specified opacity.
 */
export function hexToRgba(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return `rgba(0, 0, 0, ${alpha})`;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}
