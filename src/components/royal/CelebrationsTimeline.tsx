import {
  CalendarPlus,
  Clock,
  Crown,
  Flame,
  Flower2,
  Music,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { RoyalEvent } from '@/lib/royal-wedding/config';
import { RoyalDivider } from './FloralOrnaments';
import { ScrollReveal } from './ScrollReveal';

interface CelebrationsTimelineProps {
  events: RoyalEvent[];
  coupleDisplay: string;
  venueName: string;
  venueAddress: string;
}

function EventIcon({ icon }: { icon: RoyalEvent['icon'] }) {
  switch (icon) {
    case 'mehendi':
      return <Flower2 className="h-5 w-5" />;
    case 'haldi':
      return <Sun className="h-5 w-5" />;
    case 'sangeet':
      return <Music className="h-5 w-5" />;
    case 'wedding':
      return <Flame className="h-5 w-5" />;
    case 'reception':
      return <Crown className="h-5 w-5" />;
  }
}

function toGcalStamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function buildGcalLink(ev: RoyalEvent, coupleDisplay: string, venueName: string, venueAddress: string) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${ev.name} — ${coupleDisplay}`,
    dates: `${toGcalStamp(ev.startIso)}/${toGcalStamp(ev.endIso)}`,
    ctz: 'Asia/Kolkata',
    details: `${ev.tagline}\nDress Code: ${ev.dressCode}`,
    location: `${ev.venueLine}, ${venueName}, ${venueAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function CelebrationsTimeline({
  events,
  coupleDisplay,
  venueName,
  venueAddress,
}: CelebrationsTimelineProps) {
  return (
    <section id="celebrations" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <ScrollReveal className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8C6828]">
          The Festivities
        </p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-[#5C111E] sm:text-5xl">
          Celebrations
        </h2>
        <RoyalDivider className="my-4" />
        <p className="mx-auto max-w-md text-sm text-[#5B3A31]">
          Four unforgettable days of colour, music, rituals, and royal hospitality.
        </p>
      </ScrollReveal>

      <div className="relative mt-10 grid gap-5 sm:grid-cols-2">
        {events.map((ev, index) => {
          const isCenterpiece = ev.icon === 'wedding';
          return (
            <ScrollReveal
              key={ev.id}
              delayMs={index * 75}
              className={isCenterpiece ? 'sm:col-span-2' : ''}
            >
              <article
                className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border bg-[#FFFDF8] p-6 shadow-[0_14px_38px_rgba(92,17,30,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(92,17,30,0.13)] sm:p-7 ${
                  isCenterpiece
                    ? 'border-[#C69436] bg-gradient-to-br from-[#5C111E] via-[#4D0D18] to-[#360710] text-[#FFF6DE]'
                    : 'border-[#D9BE80] text-[#2D1418]'
                }`}
              >
                {/* Accent Top Strip */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1"
                  style={{
                    backgroundColor: isCenterpiece ? '#E9C86E' : ev.accentHex,
                  }}
                />

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border"
                        style={
                          isCenterpiece
                            ? {
                                backgroundColor: 'rgba(233, 200, 110, 0.16)',
                                borderColor: 'rgba(233, 200, 110, 0.5)',
                                color: '#F6DE99',
                              }
                            : {
                                backgroundColor: ev.badgeBgHex,
                                borderColor: `${ev.accentHex}33`,
                                color: ev.accentHex,
                              }
                        }
                      >
                        <EventIcon icon={ev.icon} />
                      </span>
                      <div>
                        <p
                          className="text-[10px] font-bold uppercase tracking-[0.22em]"
                          style={{ color: isCenterpiece ? '#EED282' : ev.accentHex }}
                        >
                          {ev.venueLine}
                        </p>
                        <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                          {ev.name}
                        </h3>
                      </div>
                    </div>

                    <a
                      href={buildGcalLink(ev, coupleDisplay, venueName, venueAddress)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                        isCenterpiece
                          ? 'border-[#E9C86E]/45 text-[#F6DE99] hover:bg-white/10'
                          : 'border-[#D9BE80] text-[#5C111E] hover:bg-[#FBF2DC]'
                      }`}
                      title={`Add ${ev.name} to Google Calendar`}
                      aria-label={`Add ${ev.name} to Google Calendar`}
                    >
                      <CalendarPlus className="h-4 w-4" />
                    </a>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isCenterpiece ? 'text-[#F3DFB4]' : 'text-[#5A3A31]'
                    }`}
                  >
                    {ev.tagline}
                  </p>

                  <div
                    className={`my-4 h-px w-full ${
                      isCenterpiece ? 'bg-[#E9C86E]/25' : 'bg-[#EADBB6]'
                    }`}
                  />

                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 font-semibold">
                      <Clock
                        className="h-4 w-4 shrink-0"
                        style={{ color: isCenterpiece ? '#EED282' : ev.accentHex }}
                      />
                      <span>
                        {ev.date} • {ev.time}
                      </span>
                    </div>

                    <div
                      className={`inline-flex max-w-full items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-medium ${
                        isCenterpiece
                          ? 'bg-white/10 text-[#FFF5DC] border border-[#E9C86E]/30'
                          : 'border border-[#E5D3A8]'
                      }`}
                      style={
                        isCenterpiece
                          ? undefined
                          : { backgroundColor: ev.badgeBgHex, color: '#2D1418' }
                      }
                    >
                      <Sparkles
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: isCenterpiece ? '#F5DC8E' : ev.accentHex }}
                      />
                      <span>
                        <strong>Dress Code:</strong> {ev.dressCode}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
