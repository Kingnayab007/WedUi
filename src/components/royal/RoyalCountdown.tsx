'use client';

import { useEffect, useState } from 'react';
import { RoyalDivider } from './FloralOrnaments';
import { ScrollReveal } from './ScrollReveal';

interface RoyalCountdownProps {
  targetIso: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function RoyalCountdown({ targetIso }: RoyalCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetIso));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetIso));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  const units = [
    { label: 'Days', value: timeLeft ? String(timeLeft.days).padStart(2, '0') : '--' },
    { label: 'Hours', value: timeLeft ? String(timeLeft.hours).padStart(2, '0') : '--' },
    { label: 'Minutes', value: timeLeft ? String(timeLeft.minutes).padStart(2, '0') : '--' },
    { label: 'Seconds', value: timeLeft ? String(timeLeft.seconds).padStart(2, '0') : '--' },
  ];

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16">
      <ScrollReveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8C6828]">
          Counting Every Heartbeat
        </p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-[#5C111E] sm:text-5xl">
          The Royal Countdown
        </h2>
        <RoyalDivider className="my-4" />

        {timeLeft?.isPast ? (
          <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#C69436] bg-[#5C111E] px-6 py-8 text-[#FFF6DE] shadow-lg">
            <p className="font-display text-3xl font-semibold text-[#F4DA92]">
              The Celebrations Have Begun!
            </p>
            <p className="mt-2 text-sm text-[#F4E2B6]">
              Thank you for being a cherished part of our journey.
            </p>
          </div>
        ) : (
          <div className="mx-auto mt-8 grid max-w-xl grid-cols-4 gap-2.5 sm:gap-4">
            {units.map((u) => (
              <div
                key={u.label}
                className="relative overflow-hidden rounded-2xl border border-[#D4A13B]/65 bg-gradient-to-b from-[#5C111E] to-[#3B0811] px-2 py-4 text-center shadow-[0_12px_30px_rgba(92,17,30,0.22)] sm:px-4 sm:py-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5DC8E] to-transparent"
                />
                <span className="block font-display text-3xl font-bold tabular-nums text-[#F8E29E] sm:text-5xl">
                  {u.value}
                </span>
                <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6CE9D] sm:text-[11px]">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </ScrollReveal>
    </section>
  );
}
