'use client';

import { useState } from 'react';
import { BookOpen, Info } from 'lucide-react';
import type { EtiquetteItem, RitualStep } from '@/lib/signature-themes/registry';
import { RevealBlock } from '@/components/templates/ScrollChoreography';

interface RitualGuideSectionProps {
  ritualGuide: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: RitualStep[];
  };
  etiquette: {
    title: string;
    items: EtiquetteItem[];
  };
  palette: {
    bgSurface: string;
    bgElevated: string;
    textPrimary: string;
    textSecondary: string;
    accentPrimary: string;
    textOnAccent: string;
    borderSubtle: string;
  };
  displayFontCss: string;
}

export function RitualGuideSection({
  ritualGuide,
  etiquette,
  palette,
  displayFontCss,
}: RitualGuideSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ritualGuide.steps[activeIdx] ?? ritualGuide.steps[0];

  return (
    <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-20">
      <RevealBlock className="text-center">
        <p
          className="text-[11px] font-bold uppercase tracking-[0.28em]"
          style={{ color: palette.accentPrimary }}
        >
          {ritualGuide.eyebrow}
        </p>
        <h2
          className="mt-2 text-3xl font-semibold sm:text-5xl"
          style={{ fontFamily: displayFontCss }}
        >
          {ritualGuide.title}
        </h2>
        <p
          className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed"
          style={{ color: palette.textSecondary }}
        >
          {ritualGuide.intro}
        </p>
      </RevealBlock>

      {/* Interactive Ritual Stepper */}
      <RevealBlock delayMs={100} className="mt-9">
        <div
          className="rounded-3xl border p-5 shadow-lg sm:p-8"
          style={{
            backgroundColor: palette.bgSurface,
            borderColor: palette.borderSubtle,
          }}
        >
          <div className="flex flex-wrap justify-center gap-2">
            {ritualGuide.steps.map((step, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="min-h-[42px] rounded-full border px-4 text-xs font-bold transition cursor-pointer"
                  style={
                    active
                      ? {
                          backgroundColor: palette.accentPrimary,
                          color: palette.textOnAccent,
                          borderColor: palette.accentPrimary,
                        }
                      : {
                          backgroundColor: palette.bgElevated,
                          color: palette.textPrimary,
                          borderColor: palette.borderSubtle,
                        }
                  }
                >
                  {step.number} • {step.title}
                </button>
              );
            })}
          </div>

          {current && (
            <div
              className="mt-6 rounded-2xl border p-6 text-center transition-all"
              style={{
                backgroundColor: palette.bgElevated,
                borderColor: palette.borderSubtle,
              }}
            >
              <BookOpen
                className="mx-auto h-6 w-6"
                style={{ color: palette.accentPrimary }}
              />
              <p
                className="mt-3 text-[11px] font-bold uppercase tracking-[0.24em]"
                style={{ color: palette.accentPrimary }}
              >
                {current.subtitle}
              </p>
              <h3
                className="mt-1 text-2xl font-semibold sm:text-3xl"
                style={{ fontFamily: displayFontCss }}
              >
                {current.title}
              </h3>
              <p
                className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed"
                style={{ color: palette.textSecondary }}
              >
                {current.description}
              </p>
            </div>
          )}
        </div>
      </RevealBlock>

      {/* Guest Etiquette & Notes */}
      {etiquette.items.length > 0 && (
        <RevealBlock delayMs={160} className="mt-8">
          <h3
            className="mb-4 text-center text-2xl font-semibold"
            style={{ fontFamily: displayFontCss }}
          >
            {etiquette.title}
          </h3>
          <div
            className={`grid gap-4 ${
              etiquette.items.length === 2
                ? 'sm:grid-cols-2'
                : etiquette.items.length === 3
                ? 'sm:grid-cols-3'
                : 'sm:grid-cols-2'
            }`}
          >
            {etiquette.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border p-5"
                style={{
                  backgroundColor: palette.bgSurface,
                  borderColor: palette.borderSubtle,
                }}
              >
                <div className="flex items-start gap-2.5">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: palette.accentPrimary }}
                  />
                  <div>
                    <p className="text-sm font-bold">{item.title}</p>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: palette.textSecondary }}
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
      )}
    </section>
  );
}
