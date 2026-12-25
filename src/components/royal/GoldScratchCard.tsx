'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { RoyalDivider } from './FloralOrnaments';
import { ScrollReveal } from './ScrollReveal';

interface GoldScratchCardProps {
  dayOfWeek: string;
  dateDisplay: string;
  timeDisplay: string;
  city: string;
}

const SPARKLES = [
  { dx: '-90px', dy: '-50px', delay: '0ms' },
  { dx: '95px', dy: '-45px', delay: '60ms' },
  { dx: '-110px', dy: '15px', delay: '120ms' },
  { dx: '110px', dy: '20px', delay: '90ms' },
  { dx: '-60px', dy: '62px', delay: '150ms' },
  { dx: '65px', dy: '58px', delay: '40ms' },
  { dx: '0px', dy: '-70px', delay: '100ms' },
  { dx: '0px', dy: '72px', delay: '140ms' },
];

export function GoldScratchCard({
  dayOfWeek,
  dateDisplay,
  timeDisplay,
  city,
}: GoldScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [percent, setPercent] = useState(0);

  const paintGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // Rich metallic gold-foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#B98727');
    grad.addColorStop(0.22, '#E9C86E');
    grad.addColorStop(0.45, '#FFF0B8');
    grad.addColorStop(0.62, '#D39F38');
    grad.addColorStop(0.85, '#F2D88A');
    grad.addColorStop(1, '#A4721C');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle brushed foil shimmer lines
    ctx.strokeStyle = 'rgba(255, 250, 224, 0.22)';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h * 0.45, h);
      ctx.stroke();
    }

    // Embossed gold speckles
    for (let i = 0; i < 120; i++) {
      const sx = (i * 73) % w;
      const sy = (i * 41) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(120,76,12,0.18)';
      ctx.fillRect(sx, sy, 2.2, 2.2);
    }

    // Decorative inner border & prompt
    ctx.strokeStyle = 'rgba(92, 17, 30, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    ctx.fillStyle = '#4A101B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 18px Georgia, serif';
    ctx.fillText('SCRATCH TO REVEAL', w / 2, h / 2 - 12);
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillStyle = '#5C2A14';
    ctx.fillText('Use your finger or cursor', w / 2, h / 2 + 16);

    strokeCountRef.current = 0;
    setPercent(0);
    setRevealed(false);
  }, []);

  useEffect(() => {
    paintGoldFoil();
  }, [paintGoldFoil]);

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let sampled = 0;

    // Sample every 16th pixel for instant performance on mobile
    for (let i = 3; i < pixels.length; i += 64) {
      sampled++;
      if (pixels[i] < 128) cleared++;
    }

    const pct = Math.round((cleared / Math.max(1, sampled)) * 100);
    setPercent(pct);

    if (pct >= 42) {
      setRevealed(true);
    }
  }, [revealed]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      checkProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getLocalPoint(e);
    lastPointRef.current = null;
    scratchAt(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || revealed) return;
    const pt = getLocalPoint(e);
    scratchAt(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  return (
    <section id="save-the-date" className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6 sm:py-20">
      <ScrollReveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8C6828]">
          A Golden Surprise
        </p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-[#5C111E] sm:text-5xl">
          Save the Date
        </h2>
        <RoyalDivider className="my-4" />
        <p className="mx-auto max-w-md text-sm text-[#5B3A31]">
          Gently scratch the royal gold foil below to uncover the auspicious wedding date.
        </p>

        {/* Scratch Card Container */}
        <div className="relative mx-auto mt-8 w-full max-w-md rounded-3xl border-2 border-[#C69436] bg-[#FFFDF8] p-2.5 shadow-[0_20px_50px_rgba(92,17,30,0.16)]">
          <div className="relative h-[210px] w-full overflow-hidden rounded-2xl bg-[#5C111E]">
            {/* Underlying Date Reveal */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-[#FFF6DE]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F1D583]">
                {dayOfWeek}
              </p>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {dateDisplay}
              </p>
              <div className="my-2.5 h-px w-20 bg-[#D8AC4E]/60" />
              <p className="text-xs font-medium tracking-wider text-[#F4E2B6]">
                {timeDisplay}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#E6C36B]">
                {city}
              </p>
            </div>

            {/* Interactive Metallic Gold Foil Canvas */}
            <canvas
              ref={canvasRef}
              width={440}
              height={210}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`absolute inset-0 h-full w-full touch-none select-none cursor-crosshair transition-opacity duration-700 ${
                revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            />

            {/* Golden Sparkle Burst on Full Reveal */}
            {revealed && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                {SPARKLES.map((s, i) => (
                  <span
                    key={i}
                    className="absolute left-1/2 top-1/2 text-[#FBE399]"
                    style={
                      {
                        '--dx': s.dx,
                        '--dy': s.dy,
                        animation: `royal-sparkle-pop 950ms ease-out ${s.delay} both`,
                      } as React.CSSProperties
                    }
                  >
                    <Sparkles className="h-5 w-5" />
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Progress / Reset Bar */}
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-[#6E4D1B]">
          {!revealed ? (
            <span>
              {percent > 0 ? `${percent}% revealed — keep scratching!` : 'Tap & drag across the gold foil'}
            </span>
          ) : (
            <button
              type="button"
              onClick={paintGoldFoil}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C69436]/50 bg-white px-4 py-1.5 text-xs font-semibold text-[#5C111E] hover:bg-[#FBF2DC] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Scratch Again
            </button>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
