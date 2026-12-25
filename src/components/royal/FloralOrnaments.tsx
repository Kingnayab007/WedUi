export function FloralCorner({
  position,
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}) {
  const rotateClass =
    position === 'tr'
      ? 'scale-x-[-1]'
      : position === 'bl'
      ? 'scale-y-[-1]'
      : position === 'br'
      ? 'scale-[-1]'
      : '';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      className={`pointer-events-none select-none ${rotateClass} ${className}`}
    >
      {/* Ornate gold outer corner L-lines */}
      <path d="M6 114 V22 Q6 6 22 6 H114" stroke="#C69436" strokeWidth="1.6" opacity="0.85" />
      <path d="M13 102 V28 Q13 13 28 13 H102" stroke="#D8AC4E" strokeWidth="0.9" opacity="0.6" />
      {/* Corner lotus / paisley blossom */}
      <path
        d="M14 14 C24 14, 34 20, 38 30 C28 32, 20 26, 14 14 Z"
        fill="#C69436"
        opacity="0.72"
      />
      <path
        d="M14 14 C14 24, 20 34, 30 38 C32 28, 26 20, 14 14 Z"
        fill="#A6761E"
        opacity="0.65"
      />
      <path
        d="M28 12 C42 12, 52 18, 58 26 C46 27, 36 22, 28 12 Z"
        stroke="#C69436"
        strokeWidth="1"
        fill="#E9CA79"
        fillOpacity="0.28"
      />
      <path
        d="M12 28 C12 42, 18 52, 26 58 C27 46, 22 36, 12 28 Z"
        stroke="#C69436"
        strokeWidth="1"
        fill="#E9CA79"
        fillOpacity="0.28"
      />
      {/* Delicate gold vine leaves */}
      <path
        d="M42 14 C56 6, 70 10, 82 14"
        stroke="#C69436"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M14 42 C6 56, 10 70, 14 82"
        stroke="#C69436"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="88" cy="14" r="2.2" fill="#C69436" opacity="0.75" />
      <circle cx="14" cy="88" r="2.2" fill="#C69436" opacity="0.75" />
      <circle cx="44" cy="44" r="2" fill="#D8AC4E" opacity="0.65" />
      <circle cx="24" cy="24" r="3" fill="#5C111E" opacity="0.85" />
      <circle cx="24" cy="24" r="1.4" fill="#F2D98D" />
    </svg>
  );
}

export function RoyalDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#C69436]" />
      <svg width="38" height="18" viewBox="0 0 38 18" fill="none">
        <path
          d="M19 1.5 L24 9 L19 16.5 L14 9 L19 1.5 Z"
          stroke="#B58325"
          strokeWidth="1.2"
          fill="#F1D684"
          fillOpacity="0.45"
        />
        <circle cx="19" cy="9" r="2.2" fill="#5C111E" />
        <path d="M5 9 C8 5, 11 5, 14 9 C11 13, 8 13, 5 9 Z" fill="#C69436" opacity="0.65" />
        <path d="M33 9 C30 5, 27 5, 24 9 C27 13, 30 13, 33 9 Z" fill="#C69436" opacity="0.65" />
      </svg>
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#C69436]" />
    </div>
  );
}

export function FloatingParticles() {
  const dots = [
    { left: '8%', top: '14%', size: 5, dur: '7.5s', delay: '0s' },
    { left: '88%', top: '18%', size: 6, dur: '8.4s', delay: '1.2s' },
    { left: '16%', top: '52%', size: 4, dur: '6.8s', delay: '0.6s' },
    { left: '82%', top: '60%', size: 5, dur: '9.1s', delay: '2.1s' },
    { left: '26%', top: '82%', size: 4, dur: '7.2s', delay: '1.5s' },
    { left: '72%', top: '84%', size: 5, dur: '8.0s', delay: '0.4s' },
    { left: '50%', top: '10%', size: 4, dur: '6.5s', delay: '1.8s' },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <span
          key={i}
          className="royal-particle absolute rounded-full bg-[#D9A741]"
          style={
            {
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              '--dur': d.dur,
              '--delay': d.delay,
              boxShadow: '0 0 10px rgba(217, 167, 65, 0.7)',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
