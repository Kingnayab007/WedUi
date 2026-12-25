'use client';

import { useState } from 'react';
import {
  Crown,
  DoorOpen,
  LayoutGrid,
  Map,
  Music,
  Users,
  Utensils,
  Wine,
} from 'lucide-react';
import type { HallZone } from '@/lib/templates/collection-content';
import { RevealBlock } from './ScrollChoreography';

interface HallSetupSectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  zones: HallZone[];
  palette: {
    bgPage: string;
    bgSurface: string;
    bgElevated: string;
    textPrimary: string;
    textSecondary: string;
    accentPrimary: string;
    textOnAccent: string;
    borderSubtle: string;
  };
  displayFontCss: string;
  isCompact?: boolean;
}

function ZoneIcon({ icon }: { icon: HallZone['icon'] }) {
  switch (icon) {
    case 'stage':
      return <Crown className="h-4 w-4" />;
    case 'gate':
      return <DoorOpen className="h-4 w-4" />;
    case 'dining':
      return <Utensils className="h-4 w-4" />;
    case 'music':
      return <Music className="h-4 w-4" />;
    case 'lounge':
      return <Wine className="h-4 w-4" />;
    case 'seating':
      return <Users className="h-4 w-4" />;
  }
}

export function HallSetupSection({
  eyebrow,
  title,
  subtitle,
  zones,
  palette,
  displayFontCss,
  isCompact = false,
}: HallSetupSectionProps) {
  const [viewMode, setViewMode] = useState<'map' | 'cards'>('map');
  const [activeZoneId, setActiveZoneId] = useState<string>(zones[0]?.id ?? '');

  const activeZone = zones.find((z) => z.id === activeZoneId) ?? zones[0];
  const byPos = (pos: HallZone['position']) => zones.find((z) => z.position === pos);

  const stage = byPos('stage');
  const leftSeat = byPos('seating-left');
  const rightSeat = byPos('seating-right');
  const center = byPos('center');
  const dining = byPos('dining');
  const lounge = byPos('lounge');
  const entrance = byPos('entrance');

  const renderNode = (zone?: HallZone, highlight = false, extraClass = '') => {
    if (!zone) return null;
    const isActive = zone.id === activeZoneId;
    return (
      <button
        type="button"
        onClick={() => setActiveZoneId(zone.id)}
        className={`flex flex-col items-center justify-center rounded-2xl border p-3 text-center transition duration-200 cursor-pointer ${
          highlight ? 'aura-stage-beacon' : ''
        } ${isActive ? 'scale-[1.02] shadow-md' : 'opacity-90 hover:opacity-100'} ${extraClass}`}
        style={
          {
            backgroundColor: isActive || highlight ? palette.accentPrimary : palette.bgElevated,
            color: isActive || highlight ? palette.textOnAccent : palette.textPrimary,
            borderColor: palette.accentPrimary,
            '--pulse-color': `${palette.accentPrimary}55`,
          } as React.CSSProperties
        }
      >
        <ZoneIcon icon={zone.icon} />
        <span className="mt-1.5 text-[11px] font-bold leading-tight sm:text-xs">
          {zone.title}
        </span>
        {zone.capacity && (
          <span className="mt-0.5 text-[9.5px] opacity-80">{zone.capacity}</span>
        )}
      </button>
    );
  };

  return (
    <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <RevealBlock className="text-center">
        <p
          className="text-[11px] font-bold uppercase tracking-[0.28em]"
          style={{ color: palette.accentPrimary }}
        >
          {eyebrow}
        </p>
        <h3
          className="mt-2 text-3xl font-semibold sm:text-5xl"
          style={{ fontFamily: displayFontCss }}
        >
          {title}
        </h3>
        <p
          className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed"
          style={{ color: palette.textSecondary }}
        >
          {subtitle}
        </p>

        {/* View Toggle */}
        <div
          className="mt-6 inline-flex rounded-full border p-1"
          style={{
            backgroundColor: palette.bgSurface,
            borderColor: palette.borderSubtle,
          }}
        >
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition cursor-pointer"
            style={
              viewMode === 'map'
                ? { backgroundColor: palette.accentPrimary, color: palette.textOnAccent }
                : { color: palette.textSecondary }
            }
          >
            <Map className="h-3.5 w-3.5" />
            Floor Plan View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('cards')}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition cursor-pointer"
            style={
              viewMode === 'cards'
                ? { backgroundColor: palette.accentPrimary, color: palette.textOnAccent }
                : { color: palette.textSecondary }
            }
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Zone Cards
          </button>
        </div>
      </RevealBlock>

      {viewMode === 'map' ? (
        <RevealBlock direction="scale" delayMs={120} className="mt-8">
          <div
            className="relative overflow-hidden rounded-3xl border-2 p-4 sm:p-8 shadow-lg"
            style={{
              backgroundColor: palette.bgSurface,
              borderColor: palette.borderSubtle,
            }}
          >
            {/* Architectural grid background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: `linear-gradient(${palette.textPrimary} 1px, transparent 1px), linear-gradient(90deg, ${palette.textPrimary} 1px, transparent 1px)`,
                backgroundSize: '28px 28px',
              }}
            />

            <div className="relative z-10 space-y-3 sm:space-y-4">
              {/* Row 1: Main Stage / Mandap */}
              {renderNode(stage, true, 'w-full py-5 rounded-t-[2rem]')}

              {/* Row 2: Seating Wings + Center Aisle */}
              <div
                className={`grid gap-3 ${
                  isCompact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {renderNode(leftSeat, false, 'min-h-[96px]')}
                {renderNode(center, false, 'min-h-[96px]')}
                {renderNode(rightSeat, false, 'min-h-[96px]')}
              </div>

              {/* Row 3: Dining Hall & Lounge */}
              <div
                className={`grid gap-3 ${
                  isCompact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {renderNode(dining, false, 'min-h-[82px]')}
                {renderNode(lounge, false, 'min-h-[82px]')}
              </div>

              {/* Row 4: Entrance Gate */}
              <div className="flex justify-center pt-1">
                {renderNode(entrance, false, 'w-full max-w-sm py-3.5')}
              </div>
            </div>

            {/* Selected Zone Detail Readout */}
            {activeZone && (
              <div
                className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-4"
                style={{
                  backgroundColor: palette.bgElevated,
                  borderColor: palette.borderSubtle,
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: palette.accentPrimary,
                      color: palette.textOnAccent,
                    }}
                  >
                    <ZoneIcon icon={activeZone.icon} />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{activeZone.title}</p>
                    <p className="text-xs" style={{ color: palette.textSecondary }}>
                      {activeZone.subtitle}
                    </p>
                  </div>
                </div>
                {activeZone.capacity && (
                  <span
                    className="rounded-full border px-3 py-1 text-[11px] font-bold"
                    style={{
                      borderColor: palette.accentPrimary,
                      color: palette.accentPrimary,
                    }}
                  >
                    {activeZone.capacity}
                  </span>
                )}
              </div>
            )}
          </div>
        </RevealBlock>
      ) : (
        <div
          className={`mt-8 grid gap-4 ${
            isCompact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {zones.map((z, idx) => (
            <RevealBlock key={z.id} delayMs={idx * 65}>
              <div
                className="flex h-full flex-col justify-between rounded-2xl border p-5 shadow-xs"
                style={{
                  backgroundColor: palette.bgSurface,
                  borderColor: palette.borderSubtle,
                }}
              >
                <div>
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: palette.bgElevated,
                      color: palette.accentPrimary,
                      border: `1px solid ${palette.borderSubtle}`,
                    }}
                  >
                    <ZoneIcon icon={z.icon} />
                  </span>
                  <h4
                    className="mt-3 text-xl font-semibold"
                    style={{ fontFamily: displayFontCss }}
                  >
                    {z.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: palette.textSecondary }}>
                    {z.subtitle}
                  </p>
                </div>
                {z.capacity && (
                  <p
                    className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em]"
                    style={{ color: palette.accentPrimary }}
                  >
                    {z.capacity}
                  </p>
                )}
              </div>
            </RevealBlock>
          ))}
        </div>
      )}
    </section>
  );
}
