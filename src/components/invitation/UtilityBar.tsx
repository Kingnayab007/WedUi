'use client';

import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import type { LocaleCode } from '@/types/invitation';
import { getDictionary } from '@/lib/i18n';

interface UtilityBarProps {
  title: string;
  monogram: string;
  activeLocale: LocaleCode;
  supportedLocales: LocaleCode[];
  onLocaleChange: (locale: LocaleCode) => void;
  slug?: string;
  previewMode?: boolean;
}

export function UtilityBar({
  title,
  monogram,
  activeLocale,
  supportedLocales,
  onLocaleChange,
  previewMode = false,
}: UtilityBarProps) {
  const dict = getDictionary(activeLocale);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    if (typeof navigator !== 'undefined' && navigator.share && !previewMode) {
      try {
        await navigator.share({ title, url: shareUrl });
        return;
      } catch {
        // User cancelled or Web Share unavailable; fall through to copy
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard && shareUrl) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        // Ignore clipboard errors in restricted frames
      }
    }
  };

  return (
    <header
      className={`${
        previewMode ? 'sticky top-0' : 'sticky top-0'
      } z-40 w-full backdrop-blur-md transition-colors`}
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 84%, transparent)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 sm:px-6">
        {/* Left: Compact Monogram */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 text-sm font-semibold tracking-wider uppercase"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
            style={{
              backgroundColor: 'var(--accent-subtle)',
              color: 'var(--accent-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {monogram}
          </span>
          <span className="truncate font-display text-base font-semibold tracking-normal normal-case max-w-[160px] sm:max-w-[260px]">
            {title}
          </span>
        </a>

        {/* Right: Language Switcher + Share */}
        <div className="flex shrink-0 items-center gap-2">
          {supportedLocales.length >= 2 && (
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center rounded-full p-0.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {supportedLocales.map((code) => {
                const isActive = code === activeLocale;
                const d = getDictionary(code);
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLocaleChange(code)}
                    className="min-h-[32px] min-w-[36px] rounded-full px-2.5 text-xs font-semibold transition-all cursor-pointer"
                    style={
                      isActive
                        ? {
                            backgroundColor: 'var(--accent-primary)',
                            color: 'var(--text-on-accent)',
                          }
                        : { color: 'var(--text-secondary)' }
                    }
                    aria-pressed={isActive}
                  >
                    {d.shortLabel}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={handleShare}
            className="aura-btn-secondary flex min-h-[36px] items-center gap-1.5 px-3 text-xs font-semibold cursor-pointer"
            aria-label={dict.shareInvitation}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span className="hidden sm:inline">{dict.linkCopied}</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{dict.shareInvitation}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile copy confirmation toast */}
      {copied && (
        <div
          className="sm:hidden px-4 py-1.5 text-center text-xs font-medium"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--text-on-accent)',
          }}
        >
          {dict.linkCopied}
        </div>
      )}
    </header>
  );
}
