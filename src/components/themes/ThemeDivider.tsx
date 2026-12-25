import type { MasterThemeId } from '@/types/invitation';

interface ThemeDividerProps {
  theme: MasterThemeId;
  className?: string;
}

export function ThemeDivider({ theme, className = '' }: ThemeDividerProps) {
  if (theme === 'royal-traditional') {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center gap-3 ${className}`}
        style={{ color: 'var(--accent-primary)' }}
      >
        <span className="h-px w-12 sm:w-20 bg-current opacity-45" />
        <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
          <path d="M13 1L17 7L13 13L9 7L13 1Z" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="13" cy="7" r="2" fill="currentColor" />
          <circle cx="4" cy="7" r="1.5" fill="currentColor" opacity="0.65" />
          <circle cx="22" cy="7" r="1.5" fill="currentColor" opacity="0.65" />
        </svg>
        <span className="h-px w-12 sm:w-20 bg-current opacity-45" />
      </div>
    );
  }

  if (theme === 'modern-dark') {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center gap-2 ${className}`}
        style={{ color: 'var(--accent-primary)' }}
      >
        <span className="h-px w-16 sm:w-24 bg-current opacity-40" />
        <span className="h-1.5 w-1.5 rotate-45 bg-current" />
        <span className="h-px w-16 sm:w-24 bg-current opacity-40" />
      </div>
    );
  }

  if (theme === 'vibrant-playful') {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center gap-2 ${className}`}
        style={{ color: 'var(--accent-primary)' }}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-45" />
        <span className="h-2 w-2 rounded-full bg-current opacity-75" />
        <span className="h-1.5 w-10 rounded-full bg-current" />
        <span className="h-2 w-2 rounded-full bg-current opacity-75" />
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-45" />
      </div>
    );
  }

  // minimalist-luxury
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
      style={{ color: 'var(--accent-primary)' }}
    >
      <span className="h-px w-14 sm:w-24 bg-current opacity-40" />
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 1L13 7L7 13L1 7L7 1Z" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span className="h-px w-14 sm:w-24 bg-current opacity-40" />
    </div>
  );
}
