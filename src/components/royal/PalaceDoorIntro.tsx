'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface PalaceDoorIntroProps {
  videoUrl: string;
  coupleDisplay: string;
  blessingLine: string;
  onEnterTap: () => void;
  onComplete: () => void;
}

export function PalaceDoorIntro({
  videoUrl,
  coupleDisplay,
  blessingLine,
  onEnterTap,
  onComplete,
}: PalaceDoorIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideo, setHasVideo] = useState(true);
  const [phase, setPhase] = useState<'idle' | 'opening' | 'fading' | 'done'>('idle');

  // Ensure video stays paused on its first frame
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    try {
      v.currentTime = 0;
    } catch {
      // Ignore before metadata loads
    }
  }, []);

  const handleEnter = async () => {
    if (phase !== 'idle') return;
    onEnterTap(); // Triggers music inside user gesture for iOS/Android autoplay compliance
    setPhase('opening');

    const v = videoRef.current;
    if (hasVideo && v) {
      try {
        await v.play();
        // Wait for video ended event (safety timeout in case video is long or stalled)
        return;
      } catch {
        setHasVideo(false);
      }
    }

    // Fallback 3D palace doors timing
    setTimeout(() => setPhase('fading'), 1650);
    setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2450);
  };

  const handleVideoEnded = () => {
    setPhase('fading');
    setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 850);
  };

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#23060B] transition-opacity duration-700 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Layer A: Real palace doors video (when public/media/palace-doors.mp4 is provided) */}
      {hasVideo && (
        <video
          ref={videoRef}
          src={videoUrl}
          playsInline
          muted
          preload="auto"
          onEnded={handleVideoEnded}
          onError={() => setHasVideo(false)}
          className="h-full w-full object-cover"
        />
      )}

      {/* Layer B: Animated 3D Royal Indian Palace Doors Fallback */}
      {!hasVideo && (
        <div
          className={`relative h-full w-full overflow-hidden ${
            phase === 'opening' || phase === 'fading' ? 'royal-door-open' : ''
          }`}
        >
          {/* Radiant golden sanctuary behind the doors */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, #FFF6DA 0%, #E7C371 38%, #8F5E1A 76%, #3A0A12 100%)',
            }}
          >
            <div className="text-center px-6">
              <p className="text-xs uppercase tracking-[0.28em] text-[#5C111E] font-semibold">
                Welcome To
              </p>
              <p className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#3C0912]">
                {coupleDisplay}
              </p>
            </div>
          </div>

          {/* Left Royal Door */}
          <div
            className="royal-door-left absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#D8AC4E]"
            style={{
              background:
                'linear-gradient(90deg, #2A060C 0%, #4C0D18 55%, #5C121F 100%)',
              boxShadow: 'inset -18px 0 40px rgba(0,0,0,0.45)',
            }}
          >
            <div className="absolute inset-4 sm:inset-8 border border-[#C69436]/55 rounded-tl-[8rem]" />
            <div className="absolute inset-7 sm:inset-12 border border-[#D8AC4E]/35 rounded-tl-[6.5rem]" />
            {/* Decorative Brass Panel Lattice */}
            <div
              className="absolute inset-x-10 inset-y-24 sm:inset-x-16 sm:inset-y-28 opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, #D8AC4E 0, #D8AC4E 1px, transparent 1px, transparent 22px), repeating-linear-gradient(-45deg, #D8AC4E 0, #D8AC4E 1px, transparent 1px, transparent 22px)',
              }}
            />
            {/* Brass Door Ring Knocker */}
            <div className="absolute right-4 sm:right-7 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="h-5 w-5 rounded-full border-2 border-[#F0D17B] bg-[#9E6E1A] shadow-md" />
              <div className="mt-0.5 h-10 w-10 rounded-full border-[5px] border-[#DFB34E] shadow-lg" />
            </div>
          </div>

          {/* Right Royal Door */}
          <div
            className="royal-door-right absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#D8AC4E]"
            style={{
              background:
                'linear-gradient(270deg, #2A060C 0%, #4C0D18 55%, #5C121F 100%)',
              boxShadow: 'inset 18px 0 40px rgba(0,0,0,0.45)',
            }}
          >
            <div className="absolute inset-4 sm:inset-8 border border-[#C69436]/55 rounded-tr-[8rem]" />
            <div className="absolute inset-7 sm:inset-12 border border-[#D8AC4E]/35 rounded-tr-[6.5rem]" />
            <div
              className="absolute inset-x-10 inset-y-24 sm:inset-x-16 sm:inset-y-28 opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, #D8AC4E 0, #D8AC4E 1px, transparent 1px, transparent 22px), repeating-linear-gradient(-45deg, #D8AC4E 0, #D8AC4E 1px, transparent 1px, transparent 22px)',
              }}
            />
            <div className="absolute left-4 sm:left-7 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="h-5 w-5 rounded-full border-2 border-[#F0D17B] bg-[#9E6E1A] shadow-md" />
              <div className="mt-0.5 h-10 w-10 rounded-full border-[5px] border-[#DFB34E] shadow-lg" />
            </div>
          </div>

          {/* Center seam glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-transparent via-[#F5DC8E] to-transparent transition-opacity duration-500 ${
              phase === 'idle' ? 'opacity-80' : 'opacity-0'
            }`}
          />
        </div>
      )}

      {/* Subtle dark vignette + Glowing "Tap to Enter" CTA overlay */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
          phase === 'idle' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(28,5,9,0.20) 0%, rgba(28,5,9,0.62) 100%)',
        }}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#F2D98D]">
          {blessingLine}
        </p>

        <h1
          className="mt-3 font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#FFF6DC]"
          style={{ textShadow: '0 4px 28px rgba(0,0,0,0.6)' }}
        >
          {coupleDisplay}
        </h1>

        <button
          type="button"
          onClick={handleEnter}
          className="royal-gold-button mt-9 inline-flex min-h-[54px] items-center gap-2.5 rounded-full border border-[#FFF2C6]/80 px-9 text-sm font-bold uppercase tracking-[0.2em] cursor-pointer"
        >
          <Sparkles className="h-4 w-4" />
          <span>Tap to Enter</span>
        </button>

        <p className="mt-4 text-[11px] tracking-[0.18em] uppercase text-[#EED9A7]/80">
          Turn sound on for the full experience
        </p>
      </div>
    </div>
  );
}
