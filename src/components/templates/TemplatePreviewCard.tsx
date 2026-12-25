import Link from 'next/link';
import { Eye, Pencil } from 'lucide-react';
import type { InvitationTemplate } from '@/lib/templates/types';
import { LAYOUT_LABELS } from '@/lib/templates/catalog';
import { FONT_CATEGORY_LABELS } from '@/lib/templates/fonts';
import { TemplateMotifSvg } from './TemplateMotifSvg';

interface TemplatePreviewCardProps {
  template: InvitationTemplate;
}

export function TemplatePreviewCard({ template }: TemplatePreviewCardProps) {
  const { palette, fontPairing, layout, sample } = template;

  const isArch = layout === 'arch';
  const isDouble = layout === 'double-frame';
  const isEditorial = layout === 'editorial-split';
  const isTicket = layout === 'ticket-pass';
  const isSeal = layout === 'circular-seal';
  const isRibbon = layout === 'ribbon-crest';
  const isScallop = layout === 'scallop-border';
  const isDiagonal = layout === 'diagonal-band';
  const isFullBorder = layout === 'full-border';
  const isGeoGrid = layout === 'geometric-grid';

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DED2] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Live Visual Mini-Invitation Poster (4:5 aspect) */}
      <Link
        href={`/templates/${template.id}`}
        className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden p-4 sm:p-5"
        style={{ backgroundColor: palette.bgPage }}
      >
        <TemplateMotifSvg
          motif={template.motif}
          color={palette.accentPrimary}
          opacity={template.isDark ? 0.14 : 0.10}
          uid={template.id}
        />

        {/* Editorial Top Band */}
        {isEditorial && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16"
            style={{ backgroundColor: palette.accentPrimary }}
          />
        )}

        {/* Diagonal Accent Ribbon */}
        {isDiagonal && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rotate-45 opacity-90"
            style={{ backgroundColor: palette.accentPrimary }}
          />
        )}

        {/* Inner Invitation Card adapted per layout */}
        <div
          className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-4 py-5 text-center transition-transform duration-300 group-hover:scale-[1.015] ${
            isArch
              ? 'rounded-t-[999px] rounded-b-xl border-2'
              : isDouble
              ? 'rounded-lg border-2'
              : isTicket
              ? 'rounded-xl border-2 border-dashed'
              : isScallop
              ? 'rounded-3xl border-[3px] border-dotted'
              : isFullBorder
              ? 'rounded-sm border-[5px]'
              : isGeoGrid
              ? 'rounded-none border'
              : 'rounded-2xl border'
          }`}
          style={{
            backgroundColor: palette.bgSurface,
            borderColor: palette.accentPrimary,
            color: palette.textPrimary,
            boxShadow: template.isDark
              ? '0 14px 36px rgba(0,0,0,0.42)'
              : '0 10px 28px rgba(31,26,23,0.08)',
          }}
        >
          {/* Second inner frame for Double Frame / Arch / Full Border */}
          {(isDouble || isArch || isFullBorder) && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-2 border ${
                isArch ? 'rounded-t-[999px] rounded-b-lg' : isFullBorder ? 'rounded-none' : 'rounded-md'
              }`}
              style={{ borderColor: palette.borderSubtle }}
            />
          )}

          {/* Top Ribbon Crest */}
          {isRibbon && (
            <div
              className="mb-3 rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-[0.22em]"
              style={{
                backgroundColor: palette.accentPrimary,
                color: palette.textOnAccent,
              }}
            >
              {sample.monogram}
            </div>
          )}

          {/* Circular Monogram Seal */}
          {isSeal && (
            <div
              className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 text-xs font-bold tracking-wider"
              style={{
                borderColor: palette.accentPrimary,
                backgroundColor: palette.bgElevated,
                color: palette.accentPrimary,
                fontFamily: fontPairing.displayCss,
              }}
            >
              {sample.monogram}
            </div>
          )}

          {/* Eyebrow */}
          <p
            className="text-[9px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: palette.accentPrimary, fontFamily: fontPairing.bodyCss }}
          >
            {sample.eyebrow}
          </p>

          {/* Main Display Title in Template's REAL Font */}
          <h3
            className={`mt-2.5 leading-[1.12] px-1 ${
              fontPairing.category === 'script'
                ? 'text-[30px] sm:text-[32px] font-normal'
                : 'text-[23px] sm:text-[26px] font-semibold tracking-tight'
            }`}
            style={{
              color: palette.textPrimary,
              fontFamily: fontPairing.displayCss,
            }}
          >
            {sample.title}
          </h3>

          {/* Ornamental Divider */}
          <div className="my-3 flex items-center gap-2" style={{ color: palette.accentPrimary }}>
            <span className="h-px w-8 bg-current opacity-50" />
            <span className="h-1.5 w-1.5 rotate-45 bg-current" />
            <span className="h-px w-8 bg-current opacity-50" />
          </div>

          {/* Subtitle */}
          <p
            className="line-clamp-2 max-w-[190px] text-[10.5px] leading-relaxed"
            style={{ color: palette.textSecondary, fontFamily: fontPairing.bodyCss }}
          >
            {sample.subtitle}
          </p>

          {/* Date Pill */}
          <span
            className="mt-4 inline-flex items-center rounded-full px-3 py-1 text-[9.5px] font-semibold tracking-wide"
            style={{
              backgroundColor: palette.bgElevated,
              color: palette.textPrimary,
              border: `1px solid ${palette.borderSubtle}`,
              fontFamily: fontPairing.bodyCss,
            }}
          >
            {sample.dateSummary}
          </span>

          {/* Ticket Pass Perforation Footer */}
          {isTicket && (
            <div
              className="mt-4 w-full border-t border-dashed pt-2 text-[9px] font-bold uppercase tracking-[0.2em]"
              style={{
                borderColor: palette.borderSubtle,
                color: palette.accentPrimary,
                fontFamily: fontPairing.bodyCss,
              }}
            >
              Admit One • {template.tags[0] || 'VIP'}
            </div>
          )}
        </div>

        {/* Hover Preview Pill */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center opacity-0 transition group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
            <Eye className="h-3.5 w-3.5" />
            Live Preview
          </span>
        </div>
      </Link>

      {/* Metadata Footer */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-semibold text-sm text-[#1F1A17] leading-snug">{template.name}</h4>
            <span className="shrink-0 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
              {template.contrastRatio.toFixed(1)}:1
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[#5C534A]">{template.tagline}</p>

          <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-medium">
            <span className="rounded-md bg-[#F4EFE7] px-2 py-0.5 text-[#5C534A]">
              {FONT_CATEGORY_LABELS[template.fontCategory]}
            </span>
            <span className="rounded-md bg-[#F4EFE7] px-2 py-0.5 text-[#5C534A]">
              {LAYOUT_LABELS[template.layout]}
            </span>
            <span className="rounded-md border border-[#E5DED2] px-2 py-0.5 text-[#5C534A] truncate max-w-[165px]">
              {fontPairing.displayFamily}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <Link
            href={`/templates/${template.id}`}
            className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-full border border-[#DDD4C6] bg-white text-xs font-semibold text-[#1F1A17] transition hover:bg-[#F4EFE7]"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Preview</span>
          </Link>
          <Link
            href={`/admin/invitations/new?template=${encodeURIComponent(template.id)}`}
            className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-full bg-[#1F1A17] text-xs font-semibold text-white transition hover:bg-[#3A312B]"
            title="Open this template in the Invitation Studio editor"
          >
            <Pencil className="h-3 w-3 text-[#E5C158]" />
            <span>Edit</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
