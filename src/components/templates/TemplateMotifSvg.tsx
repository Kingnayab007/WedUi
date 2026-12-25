import type { TemplateMotifId } from '@/lib/templates/types';

interface TemplateMotifSvgProps {
  motif: TemplateMotifId;
  color: string;
  opacity?: number;
  uid: string;
}

export function TemplateMotifSvg({
  motif,
  color,
  opacity = 0.11,
  uid,
}: TemplateMotifSvgProps) {
  if (motif === 'none' || motif === 'minimal-frame') return null;

  const patId = `tm-${motif}-${uid.replace(/[^a-z0-9]/gi, '')}`;

  if (motif === 'mandala') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity, color }}
      >
        <defs>
          <pattern id={patId} width="96" height="96" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="0.9">
              <circle cx="48" cy="48" r="30" />
              <circle cx="48" cy="48" r="18" strokeDasharray="3 3" />
              <path d="M48 10 Q56 28 48 48 Q40 28 48 10 Z" />
              <path d="M48 86 Q56 68 48 48 Q40 68 48 86 Z" />
              <path d="M10 48 Q28 40 48 48 Q28 56 10 48 Z" />
              <path d="M86 48 Q68 40 48 48 Q68 56 86 48 Z" />
              <circle cx="48" cy="48" r="3.5" fill="currentColor" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>
    );
  }

  if (motif === 'arch-jali') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity, color }}
      >
        <defs>
          <pattern id={patId} width="44" height="52" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="0.9">
              <path d="M22 4 C34 12, 38 22, 38 48 H6 C6 22, 10 12, 22 4 Z" />
              <path d="M22 14 C28 19, 30 26, 30 44 H14 C14 26, 16 19, 22 14 Z" opacity="0.6" />
              <circle cx="22" cy="24" r="2" fill="currentColor" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>
    );
  }

  if (motif === 'art-deco') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity, color }}
      >
        <defs>
          <pattern id={patId} width="64" height="36" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M0 36 A32 32 0 0 1 64 36" />
              <path d="M10 36 A22 22 0 0 1 54 36" />
              <path d="M20 36 A12 12 0 0 1 44 36" />
              <line x1="32" y1="4" x2="32" y2="36" opacity="0.6" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>
    );
  }

  if (motif === 'botanical') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity, color }}
      >
        <defs>
          <pattern id={patId} width="84" height="84" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M16 74 Q36 42 66 10" />
              <path d="M30 54 C20 48, 18 36, 26 30 C34 36, 36 46, 30 54 Z" />
              <path d="M44 38 C52 44, 62 42, 66 32 C58 28, 48 30, 44 38 Z" />
              <path d="M52 24 C44 18, 42 10, 48 6 C54 10, 56 18, 52 24 Z" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>
    );
  }

  if (motif === 'stars') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity: Math.min(opacity + 0.08, 0.24), color }}
      >
        <defs>
          <pattern id={patId} width="88" height="88" patternUnits="userSpaceOnUse">
            <g fill="currentColor">
              <path d="M18 8 L20 15 L27 17 L20 19 L18 26 L16 19 L9 17 L16 15 Z" />
              <circle cx="62" cy="24" r="1.8" />
              <path d="M68 54 L69.5 59 L74.5 60.5 L69.5 62 L68 67 L66.5 62 L61.5 60.5 L66.5 59 Z" />
              <circle cx="26" cy="68" r="1.5" />
              <circle cx="44" cy="40" r="1.2" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>
    );
  }

  if (motif === 'confetti') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity: Math.min(opacity + 0.05, 0.2), color }}
      >
        <defs>
          <pattern id={patId} width="96" height="96" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="18" r="3.5" fill="currentColor" />
            <rect x="60" y="14" width="10" height="4" rx="2" transform="rotate(24 65 16)" fill="currentColor" />
            <polygon points="82,58 88,68 76,68" fill="currentColor" />
            <circle cx="34" cy="66" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <rect x="18" y="42" width="7" height="7" rx="1.5" transform="rotate(42 21 45)" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>
    );
  }

  if (motif === 'geometric') {
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity, color }}
      >
        <defs>
          <pattern id={patId} width="54" height="54" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="0.9">
              <path d="M27 0 L54 27 L27 54 L0 27 Z" />
              <path d="M27 12 L42 27 L27 42 L12 27 Z" opacity="0.6" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>
    );
  }

  // floral
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity, color }}
    >
      <defs>
        <pattern id={patId} width="78" height="78" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.9">
            <circle cx="39" cy="39" r="6" />
            <ellipse cx="39" cy="24" rx="5" ry="9" />
            <ellipse cx="39" cy="54" rx="5" ry="9" />
            <ellipse cx="24" cy="39" rx="9" ry="5" />
            <ellipse cx="54" cy="39" rx="9" ry="5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patId})`} />
    </svg>
  );
}
