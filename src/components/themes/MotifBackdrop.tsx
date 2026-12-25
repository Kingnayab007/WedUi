import type { MotifStyle } from '@/types/invitation';

interface MotifBackdropProps {
  motif: MotifStyle;
  className?: string;
}

/**
 * Decorative SVG watermark strictly capped at --motif-opacity (0.06–0.14)
 * with pointer-events: none so it never interferes with readability or taps.
 */
export function MotifBackdrop({ motif, className = '' }: MotifBackdropProps) {
  if (motif === 'none') return null;

  if (motif === 'floral') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ opacity: 'var(--motif-opacity, 0.10)', color: 'var(--accent-primary)' }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="aura-floral-pattern"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="60" cy="60" r="36" />
                <circle cx="60" cy="60" r="24" strokeDasharray="3 4" />
                <path d="M60 12 C70 30, 70 36, 60 60 C50 36, 50 30, 60 12 Z" />
                <path d="M60 108 C70 90, 70 84, 60 60 C50 84, 50 90, 60 108 Z" />
                <path d="M12 60 C30 50, 36 50, 60 60 C36 70, 30 70, 12 60 Z" />
                <path d="M108 60 C90 50, 84 50, 60 60 C84 70, 90 70, 108 60 Z" />
                <path d="M26 26 C42 30, 48 36, 60 60 C36 48, 30 42, 26 26 Z" />
                <path d="M94 26 C78 30, 72 36, 60 60 C84 48, 90 42, 94 26 Z" />
                <path d="M26 94 C42 90, 48 84, 60 60 C36 72, 30 78, 26 94 Z" />
                <path d="M94 94 C78 90, 72 84, 60 60 C84 72, 90 78, 94 94 Z" />
                <circle cx="60" cy="60" r="5" fill="currentColor" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aura-floral-pattern)" />
        </svg>
      </div>
    );
  }

  if (motif === 'geometric') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ opacity: 'var(--motif-opacity, 0.08)', color: 'var(--accent-primary)' }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="aura-geo-pattern"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M36 0 L72 36 L36 72 L0 36 Z" />
                <path d="M36 14 L58 36 L36 58 L14 36 Z" />
                <line x1="0" y1="0" x2="72" y2="72" opacity="0.4" />
                <line x1="72" y1="0" x2="0" y2="72" opacity="0.4" />
                <circle cx="36" cy="36" r="3" fill="currentColor" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aura-geo-pattern)" />
        </svg>
      </div>
    );
  }

  if (motif === 'confetti') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ opacity: 'var(--motif-opacity, 0.10)', color: 'var(--accent-primary)' }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="aura-confetti-pattern"
              width="140"
              height="140"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="18" cy="24" r="5" fill="currentColor" />
              <rect x="78" y="16" width="12" height="5" rx="2.5" transform="rotate(28 84 18)" fill="currentColor" />
              <polygon points="118,52 126,64 110,64" fill="currentColor" />
              <circle cx="52" cy="84" r="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <rect x="14" y="108" width="14" height="5" rx="2.5" transform="rotate(-32 21 110)" fill="currentColor" />
              <circle cx="106" cy="112" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="64" y="48" width="8" height="8" rx="2" transform="rotate(45 68 52)" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aura-confetti-pattern)" />
        </svg>
      </div>
    );
  }

  if (motif === 'mandap') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ opacity: 'var(--motif-opacity, 0.10)', color: 'var(--accent-primary)' }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="aura-mandap-pattern"
              width="160"
              height="160"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                {/* Tiered gopuram arches */}
                <path d="M40 150 L40 96 Q40 74 80 62 Q120 74 120 96 L120 150" />
                <path d="M56 96 Q56 82 80 74 Q104 82 104 96" />
                <path d="M68 82 Q68 74 80 68 Q92 74 92 82" />
                {/* Kalash finials */}
                <path d="M80 30 L80 44" />
                <circle cx="80" cy="26" r="5" />
                <path d="M64 40 L80 46 L96 40" />
                {/* Lotus base petals */}
                <path d="M40 150 Q80 138 120 150" />
                <path d="M52 150 Q80 142 108 150" />
                {/* Side pillars */}
                <line x1="40" y1="96" x2="40" y2="150" />
                <line x1="120" y1="96" x2="120" y2="150" />
                {/* Corner lotus rosettes */}
                <circle cx="24" cy="24" r="9" strokeDasharray="2 3" />
                <circle cx="136" cy="136" r="9" strokeDasharray="2 3" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aura-mandap-pattern)" />
        </svg>
      </div>
    );
  }

  if (motif === 'church') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ opacity: 'var(--motif-opacity, 0.09)', color: 'var(--accent-primary)' }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="aura-church-pattern"
              width="180"
              height="180"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                {/* Pointed gothic arch */}
                <path d="M48 168 L48 84 Q48 52 90 40 Q132 52 132 84 L132 168" />
                <path d="M90 40 L90 24" />
                {/* Cross */}
                <line x1="90" y1="18" x2="90" y2="52" />
                <line x1="76" y1="30" x2="104" y2="30" />
                {/* Rose window */}
                <circle cx="90" cy="96" r="26" />
                <circle cx="90" cy="96" r="14" strokeDasharray="3 4" />
                <path d="M90 70 L90 122 M64 96 L116 96 M72 78 L108 114 M72 114 L108 78" opacity="0.7" />
                {/* Base step */}
                <path d="M40 168 L140 168 M52 168 L128 158" />
                {/* Corner trefoils */}
                <circle cx="26" cy="150" r="8" strokeDasharray="2 3" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aura-church-pattern)" />
        </svg>
      </div>
    );
  }

  if (motif === 'menorah') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ opacity: 'var(--motif-opacity, 0.09)', color: 'var(--accent-primary)' }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="aura-menorah-pattern"
              width="170"
              height="170"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                {/* Star of David lattice */}
                <path d="M85 40 L120 100 L50 100 Z" />
                <path d="M85 130 L50 70 L120 70 Z" />
                {/* Menorah: central stem + curved arms + flames */}
                <line x1="85" y1="120" x2="85" y2="70" />
                <path d="M60 92 Q85 66 110 92" />
                <path d="M52 104 Q85 72 118 104" />
                <circle cx="85" cy="64" r="4" />
                <circle cx="60" cy="88" r="3.5" />
                <circle cx="110" cy="88" r="3.5" />
                <circle cx="50" cy="100" r="3" />
                <circle cx="120" cy="100" r="3" />
                {/* Base */}
                <path d="M70 124 L100 124 M62 132 L108 132" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aura-menorah-pattern)" />
        </svg>
      </div>
    );
  }

  if (motif === 'crescent') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ opacity: 'var(--motif-opacity, 0.09)', color: 'var(--accent-primary)' }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="aura-crescent-pattern"
              width="170"
              height="170"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                {/* Minaret arch */}
                <path d="M44 150 L44 78 Q44 60 85 54 Q126 60 126 78 L126 150" />
                <path d="M85 54 L85 40 M76 40 L94 40" />
                {/* Crescent + star */}
                <path d="M104 96 A20 20 0 1 0 104 76 A16 16 0 1 1 104 96 Z" />
                <path d="M66 92 L72 108 L56 100 L74 100 L58 108 Z" />
                {/* 8-point star tessellation */}
                <path d="M85 100 L92 128 L85 156 L78 128 Z" opacity="0.7" />
                <circle cx="85" cy="128" r="14" strokeDasharray="2 3" />
                {/* Base */}
                <path d="M38 150 L132 150 M50 150 L120 142" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aura-crescent-pattern)" />
        </svg>
      </div>
    );
  }

  if (motif === 'arch') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ opacity: 'var(--motif-opacity, 0.09)', color: 'var(--accent-primary)' }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="aura-arch-pattern"
              width="170"
              height="170"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1.2">
                {/* Neutral archway */}
                <path d="M44 150 L44 84 Q44 52 85 52 Q126 52 126 84 L126 150" />
                <path d="M58 150 L58 88 Q58 66 85 66 Q112 66 112 88 L112 150" opacity="0.6" />
                {/* Laurel sprigs flanking */}
                <path d="M44 120 Q34 124 30 136 M44 108 Q30 112 26 124" />
                <path d="M126 120 Q136 124 140 136 M126 108 Q140 112 144 124" />
                {/* Central light */}
                <circle cx="85" cy="100" r="20" strokeDasharray="3 4" />
                <circle cx="85" cy="100" r="4" fill="currentColor" />
                {/* Base steps */}
                <path d="M36 150 L134 150 M48 150 L122 142" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aura-arch-pattern)" />
        </svg>
      </div>
    );
  }

  // minimal-frame
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-3 sm:inset-5 rounded-[inherit] border ${className}`}
      style={{
        borderColor: 'var(--accent-primary)',
        opacity: 'calc(var(--motif-opacity, 0.08) * 3.2)',
      }}
    >
      <span
        className="absolute -left-px -top-px h-5 w-5 border-l-2 border-t-2"
        style={{ borderColor: 'var(--accent-primary)' }}
      />
      <span
        className="absolute -right-px -top-px h-5 w-5 border-r-2 border-t-2"
        style={{ borderColor: 'var(--accent-primary)' }}
      />
      <span
        className="absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2"
        style={{ borderColor: 'var(--accent-primary)' }}
      />
      <span
        className="absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2"
        style={{ borderColor: 'var(--accent-primary)' }}
      />
    </div>
  );
}
