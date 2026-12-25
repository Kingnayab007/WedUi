'use client';

import type { LocaleCode, MasterThemeId } from '@/types/invitation';
import { MASTER_THEMES } from '@/lib/themes/registry';

interface WhatsAppPreviewProps {
  slug: string;
  title: string;
  subtitle: string;
  dateSummary: string;
  tagline?: string;
  masterTheme: MasterThemeId;
  activeLocale: LocaleCode;
}

export function WhatsAppPreview({
  slug,
  title,
  subtitle,
  dateSummary,
  tagline,
  masterTheme,
  activeLocale,
}: WhatsAppPreviewProps) {
  const theme = MASTER_THEMES[masterTheme];
  const t = theme.tokens;
  const domain = 'aurainvite.app';
  const displayUrl = `${domain}/${slug || 'your-slug'}${
    activeLocale !== 'en' ? `?lang=${activeLocale}` : ''
  }`;

  return (
    <div className="rounded-2xl border border-[#D8D1C5] bg-[#E5DDD5] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#54656F]">
        <span>WhatsApp Link Preview Simulator</span>
        <span>1200 × 630 Card</span>
      </div>

      {/* Outgoing WhatsApp Chat Bubble */}
      <div className="ml-auto max-w-md rounded-xl rounded-tr-sm bg-[#D9FDD3] p-1.5 shadow-sm">
        {/* Embedded OG Card */}
        <div className="overflow-hidden rounded-lg border border-black/5 bg-white">
          {/* 1200x630 Aspect Ratio Preview */}
          <div
            className="relative flex aspect-[1200/630] w-full flex-col items-center justify-center p-5 text-center"
            style={{ backgroundColor: t.bgPage }}
          >
            <div
              className="flex h-full w-full flex-col items-center justify-center rounded-lg border-2 px-6 py-4"
              style={{
                backgroundColor: t.bgSurface,
                borderColor: t.accentPrimary,
              }}
            >
              <span
                className="text-[9px] font-bold uppercase tracking-[0.22em]"
                style={{ color: t.accentPrimary }}
              >
                {tagline || 'You Are Invited'}
              </span>
              <p
                className="mt-1.5 font-display text-xl sm:text-2xl font-bold leading-tight line-clamp-2"
                style={{ color: t.textPrimary }}
              >
                {title || 'Your Event Title'}
              </p>
              <div className="my-2 flex items-center gap-2">
                <span className="h-px w-8" style={{ backgroundColor: t.accentPrimary, opacity: 0.5 }} />
                <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: t.accentPrimary }} />
                <span className="h-px w-8" style={{ backgroundColor: t.accentPrimary, opacity: 0.5 }} />
              </div>
              <span
                className="rounded-full px-3 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: t.bgElevated,
                  color: t.textPrimary,
                  border: `1px solid ${t.borderSubtle}`,
                }}
              >
                {dateSummary || 'Date • City'}
              </span>
            </div>
          </div>

          {/* Link Metadata Footer */}
          <div className="bg-[#F0F2F5] px-3 py-2.5 text-left">
            <p className="truncate text-[13px] font-semibold text-[#111B21]">
              {title || 'Your Event Title'}
            </p>
            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#667781]">
              {[subtitle, dateSummary].filter(Boolean).join(' • ') ||
                'Tap to view schedule, directions & calendar links.'}
            </p>
            <p className="mt-1 truncate text-[10px] font-medium text-[#8696A0]">{displayUrl}</p>
          </div>
        </div>

        {/* Message caption */}
        <div className="px-2 pb-1 pt-2 text-[12px] text-[#111B21]">
          <p className="break-all text-[#027EB5] underline">https://{displayUrl}</p>
          <p className="mt-0.5 text-right text-[10px] text-[#667781]">17:08 ✓✓</p>
        </div>
      </div>
    </div>
  );
}
