import type { PhulkariEvent, PhulkariThread } from '@/lib/phulkari/data';

export function SparkleStar({
  className = 'h-3 w-3',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={color}
      className={`shrink-0 ${className}`}
    >
      <path d="M12 1.5 L14.6 9.4 L22.5 12 L14.6 14.6 L12 22.5 L9.4 14.6 L1.5 12 L9.4 9.4 Z" />
    </svg>
  );
}

export function PhulkariDiamond({
  className = 'h-5 w-5',
  color = '#D98C21',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      <path d="M18 2 L34 18 L18 34 L2 18 Z" stroke={color} strokeWidth="1.5" />
      <path d="M18 8 L28 18 L18 28 L8 18 Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1" />
      <path d="M18 12 L24 18 L18 24 L12 18 Z" fill={color} />
      <circle cx="18" cy="18" r="2" fill="#FFFDF7" />
    </svg>
  );
}

export function PhulkariRule({
  color = '#D98C21',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-14 sm:w-24" style={{ backgroundColor: color, opacity: 0.45 }} />
      <PhulkariDiamond color={color} className="h-4 w-4" />
      <span className="h-px w-14 sm:w-24" style={{ backgroundColor: color, opacity: 0.45 }} />
    </div>
  );
}

export function WaxSealBadge({
  size = 56,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`drop-shadow-md ${className}`}
    >
      {/* Scalloped saffron wax edge */}
      <path
        d="M32 3 C37 3 40 7 45 7 C50 7 52 12 56 16 C60 20 58 25 60 30 C62 35 58 39 58 44 C58 49 52 52 48 56 C44 60 38 58 33 60 C28 62 23 58 18 57 C13 56 11 50 7 46 C3 42 6 37 4 32 C2 27 6 22 7 17 C8 12 14 10 18 6 C22 2 27 3 32 3 Z"
        fill="#D98C21"
      />
      <circle cx="32" cy="32" r="21" fill="#C47614" stroke="#F7D488" strokeWidth="1.2" />
      {/* White 8-point Phulkari star */}
      <path
        d="M32 16 L35.2 25.6 L44.8 22 L38.4 30 L48 32 L38.4 34 L44.8 42 L35.2 38.4 L32 48 L28.8 38.4 L19.2 42 L25.6 34 L16 32 L25.6 30 L19.2 22 L28.8 25.6 Z"
        fill="#FFFDF7"
      />
      <circle cx="32" cy="32" r="3.2" fill="#D98C21" />
    </svg>
  );
}

export function TextileSwatchArt({ type, accent }: { type: PhulkariThread['patternType']; accent: string }) {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-[#E2C17A]/50"
      style={{ backgroundColor: '#FBF3E2' }}
    >
      <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
        {type === 'bagh' && (
          <g>
            {[0, 60, 120, 180].map((x) =>
              [0, 60, 120].map((y) => (
                <g key={`${x}-${y}`} transform={`translate(${x + 30},${y + 30})`}>
                  <path d="M0 -26 L26 0 L0 26 L-26 0 Z" fill={accent} fillOpacity="0.82" />
                  <path d="M0 -14 L14 0 L0 14 L-14 0 Z" fill="#F6C82F" fillOpacity="0.88" />
                  <circle cx="0" cy="0" r="4" fill="#FFFDF7" />
                </g>
              ))
            )}
          </g>
        )}
        {type === 'chope' && (
          <g>
            <rect width="240" height="180" fill="#7B112D" fillOpacity="0.08" />
            {[30, 90, 150, 210].map((x) => (
              <g key={x}>
                <path d={`M${x} 10 L${x + 22} 90 L${x} 170 L${x - 22} 90 Z`} fill={accent} fillOpacity="0.72" />
                <path d={`M${x} 38 L${x + 12} 90 L${x} 142 L${x - 12} 90 Z`} stroke="#F7D488" strokeWidth="2" fill="none" />
                <circle cx={x} cy="90" r="5" fill="#F7D488" />
              </g>
            ))}
          </g>
        )}
        {type === 'surajmukhi' && (
          <g transform="translate(120,90)">
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-44"
                rx="11"
                ry="26"
                transform={`rotate(${i * 30})`}
                fill={i % 2 === 0 ? accent : '#F6C82F'}
                fillOpacity="0.82"
              />
            ))}
            <circle cx="0" cy="0" r="24" fill="#471422" />
            <circle cx="0" cy="0" r="12" fill="#F6C82F" />
          </g>
        )}
        {type === 'dhoop' && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M0 ${i * 32} L120 ${i * 32 - 24} L240 ${i * 32} L240 ${i * 32 + 24} L120 ${i * 32} L0 ${i * 32 + 24} Z`}
                fill={i % 3 === 0 ? accent : i % 3 === 1 ? '#F6C82F' : '#E0517F'}
                fillOpacity="0.75"
              />
            ))}
          </g>
        )}
        {type === 'tilpatra' && (
          <g>
            <rect width="240" height="180" fill="#471422" fillOpacity="0.92" />
            {[24, 60, 96, 132, 168, 204].map((x, xi) =>
              [24, 60, 96, 132, 164].map((y, yi) => (
                <path
                  key={`${xi}-${yi}`}
                  d={`M${x} ${y - 6} L${x + 6} ${y} L${x} ${y + 6} L${x - 6} ${y} Z`}
                  fill={(xi + yi) % 2 === 0 ? '#E9C46A' : '#E0517F'}
                  fillOpacity="0.85"
                />
              ))
            )}
          </g>
        )}
        {type === 'darshan' && (
          <g>
            {[40, 120, 200].map((x) => (
              <g key={x}>
                <path
                  d={`M${x - 32} 170 V78 C${x - 32} 42 ${x} 24 ${x} 24 C${x} 24 ${x + 32} 42 ${x + 32} 78 V170`}
                  fill={accent}
                  fillOpacity="0.18"
                  stroke={accent}
                  strokeWidth="2.5"
                />
                <path
                  d={`M${x - 18} 170 V88 C${x - 18} 64 ${x} 52 ${x} 52 C${x} 52 ${x + 18} 64 ${x + 18} 88 V170`}
                  fill="#7B112D"
                  fillOpacity="0.75"
                />
                <circle cx={x} cy="92" r="6" fill="#F6C82F" />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}

export function EventSpotArt({
  motif,
  accent,
}: {
  motif: PhulkariEvent['motif'];
  accent: string;
}) {
  return (
    <svg viewBox="0 0 180 180" className="relative z-10 h-44 w-44 sm:h-52 sm:w-52" fill="none" aria-hidden="true">
      {motif === 'mehndi' && (
        <g>
          <path d="M90 22 C112 52 132 76 132 106 C132 134 114 152 90 152 C66 152 48 134 48 106 C48 76 68 52 90 22 Z" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2.2" />
          <path d="M90 48 C104 68 112 86 112 106 C112 122 102 134 90 134 C78 134 68 122 68 106 C68 86 76 68 90 48 Z" stroke={accent} strokeWidth="1.6" />
          <circle cx="90" cy="106" r="14" fill={accent} fillOpacity="0.75" />
          <circle cx="90" cy="106" r="5" fill="#FFFDF7" />
        </g>
      )}
      {motif === 'maiyan' && (
        <g>
          <circle cx="90" cy="90" r="50" fill="#F6C82F" fillOpacity="0.28" stroke="#C98A00" strokeWidth="2" />
          {Array.from({ length: 10 }).map((_, i) => (
            <ellipse key={i} cx="90" cy="40" rx="10" ry="18" transform={`rotate(${i * 36} 90 90)`} fill="#F6C82F" fillOpacity="0.82" stroke="#C98A00" strokeWidth="1" />
          ))}
          <circle cx="90" cy="90" r="22" fill="#D98C21" />
          <circle cx="90" cy="90" r="10" fill="#FFF8DC" />
        </g>
      )}
      {motif === 'jaggo' && (
        <g>
          {/* Traditional lit brass pot */}
          <path d="M58 92 C48 118 60 146 90 146 C120 146 132 118 122 92 Z" fill={accent} fillOpacity="0.85" />
          <rect x="64" y="76" width="52" height="16" rx="8" fill="#D98C21" />
          {[68, 90, 112].map((x) => (
            <g key={x}>
              <path d={`M${x} 74 C${x - 7} 60 ${x} 44 ${x} 44 C${x} 44 ${x + 7} 60 ${x} 74 Z`} fill="#F6C82F" />
              <circle cx={x} cy="64" r="3" fill="#FFFDF7" />
            </g>
          ))}
        </g>
      )}
      {motif === 'anand' && (
        <g>
          <path d="M36 146 V80 C36 48 64 30 90 24 C116 30 144 48 144 80 V146" fill="#F7E9C8" stroke="#D98C21" strokeWidth="2.4" />
          <path d="M54 146 V86 C54 64 74 52 90 48 C106 52 126 64 126 86 V146" stroke="#D98C21" strokeWidth="1.4" />
          <circle cx="90" cy="94" r="18" fill="#D98C21" fillOpacity="0.25" stroke="#A66F12" strokeWidth="2" />
          <path d="M90 78 L96 94 L90 110 L84 94 Z" fill="#A66F12" />
        </g>
      )}
      {motif === 'reception' && (
        <g>
          <path d="M58 60 H84 L78 104 H64 Z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="2" transform="rotate(-12 71 84)" />
          <path d="M96 60 H122 L116 104 H102 Z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="2" transform="rotate(12 109 84)" />
          <line x1="70" y1="104" x2="64" y2="144" stroke={accent} strokeWidth="2" />
          <line x1="110" y1="104" x2="116" y2="144" stroke={accent} strokeWidth="2" />
          <path d="M90 22 L94 34 L106 38 L94 42 L90 54 L86 42 L74 38 L86 34 Z" fill="#D98C21" />
        </g>
      )}
    </svg>
  );
}
