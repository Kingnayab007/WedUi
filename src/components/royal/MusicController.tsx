'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export interface MusicControllerHandle {
  start: () => void;
}

interface MusicControllerProps {
  musicUrl: string;
  visible: boolean;
}

/**
 * Plays public/media/instrumental.mp3 on tap when available.
 * If no mp3 file is dropped in yet, synthesizes a gentle, serene tanpura/ambient
 * chord pad via Web Audio API so the music & mute control work immediately.
 */
export const MusicController = forwardRef<MusicControllerHandle, MusicControllerProps>(
  function MusicController({ musicUrl, visible }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const ctxRef = useRef<AudioContext | null>(null);
    const masterGainRef = useRef<GainNode | null>(null);
    const usingFallbackRef = useRef(false);

    const [isMuted, setIsMuted] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);

    const startAmbientFallback = () => {
      if (ctxRef.current) {
        ctxRef.current.resume().catch(() => {});
        if (masterGainRef.current) {
          masterGainRef.current.gain.setTargetAtTime(0.06, ctxRef.current.currentTime, 0.8);
        }
        return;
      }

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 2.2);

      // Gentle low-pass filter for warm sitar/tanpura-like timbre
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, ctx.currentTime);
      filter.connect(master);
      master.connect(ctx.destination);

      // Raag-inspired warm Sa-Pa-Sa drone (D3, A3, D4) with soft shimmer LFO
      const freqs = [146.83, 220.0, 293.66];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        gain.gain.setValueAtTime(idx === 2 ? 0.25 : 0.45, ctx.currentTime);
        osc.connect(gain);
        gain.connect(filter);
        osc.start();
      });

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
      lfoGain.gain.setValueAtTime(140, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      ctxRef.current = ctx;
      masterGainRef.current = master;
      usingFallbackRef.current = true;
    };

    useImperativeHandle(ref, () => ({
      start: async () => {
        setHasStarted(true);
        setIsMuted(false);

        const el = audioRef.current;
        if (el) {
          el.volume = 0.42;
          try {
            await el.play();
            usingFallbackRef.current = false;
            return;
          } catch {
            // File missing or blocked — activate soft ambient fallback
          }
        }
        startAmbientFallback();
      },
    }));

    useEffect(() => {
      return () => {
        ctxRef.current?.close().catch(() => {});
      };
    }, []);

    const toggleMute = () => {
      const nextMuted = !isMuted;
      setIsMuted(nextMuted);

      if (usingFallbackRef.current && ctxRef.current && masterGainRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          nextMuted ? 0 : 0.06,
          ctxRef.current.currentTime,
          0.25
        );
        return;
      }

      const el = audioRef.current;
      if (!el) return;
      if (nextMuted) {
        el.pause();
      } else {
        el.play().catch(() => startAmbientFallback());
      }
    };

    return (
      <>
        <audio ref={audioRef} src={musicUrl} loop preload="none" />

        {visible && hasStarted && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A13B]/70 bg-[#4A0D18]/90 text-[#F4DA92] shadow-lg backdrop-blur-md transition hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              boxShadow: isMuted
                ? '0 4px 16px rgba(0,0,0,0.35)'
                : '0 0 22px rgba(212,161,59,0.45)',
            }}
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>
        )}
      </>
    );
  }
);
