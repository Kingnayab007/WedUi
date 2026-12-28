'use client';

import type { Tradition } from '@/types/invitation';

type Attire = 'ethnic' | 'suit' | 'gown';

interface CoupleIllustrationProps {
  /**
   * Drives the sacred architecture (mandap / gothic arch / chuppah / minaret /
   * archway) and the figures' attire. When omitted, a neutral arch is used.
   */
  tradition?: Tradition | null;
  /** Shrink the whole illustration for compact/preview contexts. */
  compact?: boolean;
  className?: string;
}

/**
 * An elegant, animated bride & groom couple rendered under a tradition-specific
 * sacred archway. Slides in on mount and gently drifts; all motion is gated
 * behind `prefers-reduced-motion` in globals.css.
 *
 * Colour is bound to the active theme tokens (`--text-primary`,
 * `--accent-primary`) so it stays WCAG-safe in every master/contrast theme.
 */
export function CoupleIllustration({
  tradition = 'interfaith',
  compact = false,
  className = '',
}: CoupleIllustrationProps) {
  const t = tradition;

  // -- Arch / canopy ---------------------------------------------------------
  const arch = (() => {
    switch (t) {
      case 'hindu':
        return (
          <g stroke="var(--accent-primary)" fill="none" strokeWidth="2">
            {/* Tiered gopuram arch */}
            <path d="M96 204 L96 120 Q96 92 160 84 Q224 92 224 120 L224 204" />
            <path d="M112 118 Q112 98 160 92 Q208 98 208 118" opacity="0.7" />
            {/* Kalash finial */}
            <line x1="160" y1="40" x2="160" y2="84" />
            <circle cx="160" cy="34" r="6" />
            <path d="M146 54 L160 62 L174 54" />
          </g>
        );
      case 'christian':
        return (
          <g stroke="var(--accent-primary)" fill="none" strokeWidth="2">
            {/* Pointed gothic arch */}
            <path d="M98 204 L98 132 Q98 96 160 82 Q222 96 222 132 L222 204" />
            {/* Cross */}
            <line x1="160" y1="30" x2="160" y2="72" />
            <line x1="146" y1="44" x2="174" y2="44" />
          </g>
        );
      case 'jewish':
        return (
          <g stroke="var(--accent-primary)" fill="none" strokeWidth="2">
            {/* Chuppah canopy: draped cloth on four poles */}
            <line x1="104" y1="66" x2="104" y2="204" />
            <line x1="216" y1="66" x2="216" y2="204" />
            <path d="M96 66 L224 66 L216 52 L104 52 Z" />
            {/* Drape fringe */}
            <path d="M96 66 L224 66" opacity="0.55" />
            {[108, 124, 140, 156, 172, 188, 204].map((x) => (
              <line key={x} x1={x} y1="66" x2={x - 4} y2="80" opacity="0.7" />
            ))}
          </g>
        );
      case 'muslim':
        return (
          <g stroke="var(--accent-primary)" fill="none" strokeWidth="2">
            {/* Minaret arch (no deity imagery) */}
            <path d="M98 204 L98 130 Q98 92 160 84 Q222 92 222 130 L222 204" />
            {/* Crescent finial */}
            <path d="M170 44 A12 12 0 1 0 170 68 A9 9 0 1 1 170 44 Z" />
            <circle cx="156" cy="52" r="2.5" fill="var(--accent-primary)" />
          </g>
        );
      case 'sikh':
        return (
          <g stroke="var(--accent-primary)" fill="none" strokeWidth="2">
            {/* Scalloped Darbar archway (no deity imagery) */}
            <path d="M96 204 L96 126 Q112 104 128 112 Q144 88 160 80 Q176 88 192 112 Q208 104 224 126 L224 204" />
            <path d="M112 204 L112 136 Q128 116 160 100 Q192 116 208 136 L208 204" opacity="0.55" />
          </g>
        );
      case 'buddhist':
      case 'jain':
        return (
          <g stroke="var(--accent-primary)" fill="none" strokeWidth="2">
            {/* Toran / lotus courtyard arch */}
            <path d="M98 204 L98 128 Q98 92 160 88 Q222 92 222 128 L222 204" />
            <path d="M130 92 Q145 78 160 72 Q175 78 190 92" opacity="0.7" />
          </g>
        );
      default:
        // interfaith / neutral archway
        return (
          <g stroke="var(--accent-primary)" fill="none" strokeWidth="2">
            <path d="M100 204 L100 128 Q100 92 160 92 Q220 92 220 128 L220 204" />
            {/* Laurel sprigs */}
            <path d="M100 150 Q86 154 82 168 M100 138 Q84 142 80 156" opacity="0.7" />
            <path d="M220 150 Q234 154 238 168 M220 138 Q236 142 240 156" opacity="0.7" />
          </g>
        );
    }
  })();

  // -- Groom figure ----------------------------------------------------------
  const groomAttire: Attire =
    t === 'hindu' || t === 'muslim' || t === 'sikh' || t === 'jain' ? 'ethnic' : 'suit';

  // -- Bride figure ----------------------------------------------------------
  const brideVeil = t === 'christian' || t === 'interfaith' || t === 'jewish' || t === 'buddhist';
  const brideDupatta = t === 'muslim' || t === 'hindu' || t === 'sikh' || t === 'jain';

  const groom = (() => {
    const head = <circle cx="132" cy="88" r="14" />;
    const jacket = <path d="M114 102 Q132 96 150 102 L146 150 L118 150 Z" />;
    const legs = (
      <g strokeWidth="3">
        <path d="M120 150 L119 204" />
        <path d="M144 150 L145 204" />
      </g>
    );
    const arm = <path d="M146 114 L160 126" strokeWidth="3.5" />;
    if (groomAttire === 'ethnic') {
      // Turban with kalash
      const turban = (
        <g>
          <path
            d="M118 82 Q132 68 146 82 L146 88 Q132 80 118 88 Z"
            fill="var(--accent-primary)"
            opacity="0.85"
          />
          <path d="M132 66 L132 74" stroke="var(--accent-primary)" strokeWidth="2" />
          <circle cx="132" cy="64" r="2.5" fill="var(--accent-primary)" />
        </g>
      );
      return (
        <g
          className="aura-couple-fig"
          fill="var(--text-primary)"
          stroke="var(--text-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          {head}
          {jacket}
          {legs}
          {arm}
          {turban}
        </g>
      );
    }
    // suit + bowtie
    return (
      <g
        className="aura-couple-fig"
        fill="var(--text-primary)"
        stroke="var(--text-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        {head}
        {jacket}
        {/* lapels */}
        <path d="M132 102 L124 120 M132 102 L140 120" strokeWidth="1.5" opacity="0.7" />
        {legs}
        {arm}
        <path d="M128 102 L136 102" stroke="var(--accent-primary)" strokeWidth="3" />
      </g>
    );
  })();

  const bride = (() => {
    const head = <circle cx="190" cy="90" r="13" />;
    // A-line gown
    const gown = <path d="M178 102 Q190 96 202 102 L214 204 L166 204 Z" />;
    const arm = <path d="M178 114 L162 126" strokeWidth="3.5" fill="none" />;
    const base = (
      <g
        className="aura-couple-fig"
        stroke="var(--text-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        {head}
        <g
          fill="var(--accent-subtle)"
          stroke="var(--accent-primary)"
          strokeWidth="2"
        >
          {gown}
        </g>
        {arm}
      </g>
    );
    if (brideDupatta) {
      // dupatta / sari pallu draped over head & shoulder
      return (
        <g>
          {base}
          <path
            d="M178 92 Q190 80 202 92 L202 120 Q190 132 178 120 Z"
            fill="var(--accent-primary)"
            opacity="0.55"
          />
        </g>
      );
    }
    if (brideVeil) {
      return (
        <g>
          {base}
          <path
            d="M179 86 Q190 78 201 86 L205 150 L180 150 Z"
            fill="var(--text-primary)"
            opacity="0.12"
            stroke="var(--text-primary)"
            strokeWidth="1"
          />
          {t === 'christian' && (
            <path
              d="M190 108 L190 122 M184 114 L196 114"
              stroke="var(--accent-primary)"
              strokeWidth="1.6"
            />
          )}
        </g>
      );
    }
    return base;
  })();

  const heart = (
    <path
      className="aura-couple-heart"
      d="M160 116 c-2 -4 -8 -4 -8 1 c0 4 8 8 8 8 c0 0 8 -4 8 -8 c0 -5 -6 -5 -8 -1 z"
      fill="var(--accent-primary)"
      opacity="0.9"
    />
  );

  // Drifting petals (staggered) — tradition-tinted accent.
  const petals = [
    { x: 92, y: 70, d: 0, s: 1 },
    { x: 232, y: 64, d: 0.9, s: 0.9 },
    { x: 112, y: 150, d: 1.8, s: 0.7 },
    { x: 214, y: 146, d: 0.5, s: 0.8 },
    { x: 160, y: 58, d: 1.2, s: 1 },
  ];

  return (
    <div
      className={`aura-couple-in relative inline-block ${className}`}
      style={{ width: compact ? 210 : 300, maxWidth: '100%' }}
      role="img"
      aria-label={`${t} bride and groom couple illustration`}
    >
      <svg
        viewBox="0 0 320 230"
        className="h-auto w-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Drifting petals behind the figures */}
        <g className="aura-couple-petals">
          {petals.map((p, i) => (
            <circle
              key={i}
              className="aura-couple-petal"
              cx={p.x}
              cy={p.y}
              r={3 * p.s}
              fill="var(--accent-primary)"
              style={{ animationDelay: `${p.d}s` }}
            />
          ))}
        </g>

        {/* Sacred archway / canopy */}
        {arch}

        {/* The couple */}
        <g className="aura-couple-idle">
          {groom}
          {bride}
          {heart}
        </g>

        {/* Ground line */}
        <line
          x1="96"
          y1="206"
          x2="224"
          y2="206"
          stroke="var(--border-subtle)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
