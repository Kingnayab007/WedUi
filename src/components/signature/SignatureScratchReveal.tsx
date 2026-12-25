'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import type { ScratchEffect } from '@/lib/signature-themes/registry';

interface SignatureScratchRevealProps {
  dayOfWeek: string;
  dateDisplay: string;
  muhurthamLabel: string;
  city: string;
  effect: ScratchEffect;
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

const BURST_RAYS = [
  { fx: '-120px', fy: '-65px', delay: '0ms', color: '#F8DE8C' },
  { fx: '125px', fy: '-60px', delay: '50ms', color: '#FFCB6B' },
  { fx: '-135px', fy: '20px', delay: '100ms', color: '#FFF0BE' },
  { fx: '130px', fy: '28px', delay: '80ms', color: '#F8DE8C' },
  { fx: '-75px', fy: '75px', delay: '120ms', color: '#E8A848' },
  { fx: '80px', fy: '78px', delay: '40ms', color: '#FFDF8A' },
  { fx: '0px', fy: '-85px', delay: '90ms', color: '#FFFFFF' },
  { fx: '-42px', fy: '-90px', delay: '150ms', color: '#F8DE8C' },
  { fx: '48px', fy: '-88px', delay: '130ms', color: '#F26A6A' },
  { fx: '-95px', fy: '-18px', delay: '60ms', color: '#FFFFFF' },
];

export function SignatureScratchReveal({
  dayOfWeek,
  dateDisplay,
  muhurthamLabel,
  city,
  effect,
  palette,
  displayFontCss,
}: SignatureScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const strokesRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [pct, setPct] = useState(0);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width: w, height: h } = canvas;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (effect === 'pearls') {
      grad.addColorStop(0, '#E9D6D0');
      grad.addColorStop(0.28, '#FFF5F1');
      grad.addColorStop(0.55, '#D8B9B1');
      grad.addColorStop(0.8, '#FAF0EC');
      grad.addColorStop(1, '#C9A299');
    } else {
      grad.addColorStop(0, '#B88424');
      grad.addColorStop(0.26, '#F1D480');
      grad.addColorStop(0.5, '#FFF3C4');
      grad.addColorStop(0.75, '#CF9A34');
      grad.addColorStop(1, '#9E6E1A');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h * 0.45, h);
      ctx.stroke();
    }

    ctx.strokeStyle = effect === 'pearls' ? 'rgba(110,48,60,0.28)' : 'rgba(62,24,10,0.34)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    ctx.fillStyle = effect === 'pearls' ? '#5E2735' : '#3B180B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 17px Georgia, serif';
    ctx.fillText('SCRATCH TO REVEAL DATE', w / 2, h / 2 - 12);
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(
      effect === 'fireworks'
        ? 'Swipe with your finger for fireworks'
        : effect === 'pearls'
        ? 'Swipe with your finger for pearl sparkles'
        : 'Swipe with your finger or cursor',
      w / 2,
      h / 2 + 16
    );

    strokesRef.current = 0;
    setPct(0);
    setRevealed(false);
  }, [effect]);

  useEffect(() => {
    paintFoil();
  }, [paintFoil]);

  const measure = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let sampled = 0;
    for (let i = 3; i < data.length; i += 64) {
      sampled++;
      if (data[i] < 128) cleared++;
    }
    const nextPct = Math.round((cleared / Math.max(1, sampled)) * 100);
    setPct(nextPct);
    if (nextPct >= 40) setRevealed(true);
  }, [revealed]);

  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    if (lastRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastRef.current.x, lastRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    lastRef.current = { x, y };
    strokesRef.current++;
    if (strokesRef.current % 6 === 0) measure();
  };

  const toPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height,
    };
  };

  return (
    <div className="mx-auto w-full max-w-md text-center">
      <div
        className="relative rounded-3xl border-2 p-2.5 shadow-xl"
        style={{
          backgroundColor: palette.bgSurface,
          borderColor: palette.accentPrimary,
        }}
      >
        <div
          className="relative h-[215px] w-full overflow-hidden rounded-2xl"
          style={{
            backgroundColor: palette.accentPrimary,
            color: palette.textOnAccent,
          }}
        >
          {/* Underlying Revealed Date */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] opacity-85">
              {dayOfWeek}
            </p>
            <p
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: displayFontCss }}
            >
              {dateDisplay}
            </p>
            <div className="my-2.5 h-px w-20 bg-current opacity-40" />
            <p className="text-xs font-semibold tracking-wider opacity-95">{muhurthamLabel}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.22em] opacity-80">{city}</p>
          </div>

          <canvas
            ref={canvasRef}
            width={440}
            height={215}
            onPointerDown={(e) => {
              if (revealed) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drawingRef.current = true;
              lastRef.current = null;
              const p = toPt(e);
              scratch(p.x, p.y);
            }}
            onPointerMove={(e) => {
              if (!drawingRef.current || revealed) return;
              const p = toPt(e);
              scratch(p.x, p.y);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
              lastRef.current = null;
              measure();
            }}
            onPointerCancel={() => {
              drawingRef.current = false;
              lastRef.current = null;
              measure();
            }}
            className={`absolute inset-0 h-full w-full touch-none select-none cursor-crosshair transition-opacity duration-700 ${
              revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          />

          {/* Celebration Burst Layer: Fireworks / Pearls / Gold Dust */}
          {revealed && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {BURST_RAYS.map((r, i) =>
                effect === 'pearls' ? (
                  <span
                    key={i}
                    className="absolute left-1/2 top-1/2 h-4 w-4 rounded-full border border-white/80 bg-[#FFFDF9] shadow-md"
                    style={
                      {
                        '--fx': r.fx,
                        '--fy': `${60 + (i % 4) * 24}px`,
                        animation: `sig-pearl-rise 1200ms ease-out ${r.delay} both`,
                      } as React.CSSProperties
                    }
                  />
                ) : (
                  <span
                    key={i}
                    className="absolute left-1/2 top-1/2"
                    style={
                      {
                        '--fx': r.fx,
                        '--fy': r.fy,
                        color: r.color,
                        animation: `sig-firework-burst 1050ms ease-out ${r.delay} both`,
                      } as React.CSSProperties
                    }
                  >
                    {effect === 'fireworks' ? (
                      <span
                        className="block h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor: r.color,
                          boxShadow: `0 0 14px ${r.color}`,
                        }}
                      />
                    ) : (
                      <Sparkles className="h-5 w-5" />
                    )}
                  </span>
                )
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-center text-xs" style={{ color: palette.textSecondary }}>
        {!revealed ? (
          <span>{pct > 0 ? `${pct}% scratched — keep going!` : 'Swipe across the foil to reveal'}</span>
        ) : (
          <button
            type="button"
            onClick={paintFoil}
            className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: palette.bgSurface,
              borderColor: palette.borderSubtle,
              color: palette.textPrimary,
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Scratch Again
          </button>
        )}
      </div>
    </div>
  );
}
