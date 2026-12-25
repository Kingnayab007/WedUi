'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ROYAL_WEDDING_CONFIG } from '@/lib/royal-wedding/config';
import './royal.css';
import { PalaceDoorIntro } from './PalaceDoorIntro';
import { MusicController, type MusicControllerHandle } from './MusicController';
import { RoyalHero } from './RoyalHero';
import { GoldScratchCard } from './GoldScratchCard';
import { RoyalCountdown } from './RoyalCountdown';
import { CelebrationsTimeline } from './CelebrationsTimeline';
import { VenueSection } from './VenueSection';
import { RsvpSection } from './RsvpSection';
import { RoyalDivider } from './FloralOrnaments';

export function RoyalInvitationExperience() {
  const musicRef = useRef<MusicControllerHandle>(null);
  const [entered, setEntered] = useState(false);

  const cfg = ROYAL_WEDDING_CONFIG;

  return (
    <div
      data-theme="minimalist-luxury"
      className="royal-cream-bg relative min-h-screen w-full overflow-x-clip text-[#2D1418]"
      style={{
        fontFamily: 'var(--font-lora), Georgia, serif',
        ['--font-display' as string]: 'var(--font-cormorant), Georgia, serif',
      }}
    >
      {/* 1. Opening Palace Doors Video / 3D Fallback */}
      <PalaceDoorIntro
        videoUrl={cfg.videoUrl}
        coupleDisplay={cfg.coupleDisplay}
        blessingLine={cfg.blessingLine}
        onEnterTap={() => musicRef.current?.start()}
        onComplete={() => setEntered(true)}
      />

      {/* Soft Instrumental Music + Corner Mute Toggle */}
      <MusicController ref={musicRef} musicUrl={cfg.musicUrl} visible={entered} />

      {/* Main Royal Invitation Content */}
      <main
        className={`transition-opacity duration-1000 ${
          entered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* 2. Hero */}
        <RoyalHero
          shloka={cfg.shloka}
          blessingLine={cfg.blessingLine}
          eyebrow={cfg.eyebrow}
          brideName={cfg.brideName}
          groomName={cfg.groomName}
          subtitle={cfg.subtitle}
          city={cfg.saveTheDate.city}
          monogram={cfg.monogram}
        />

        {/* 3. Save the Date — Interactive Gold Scratch Card */}
        <GoldScratchCard
          dayOfWeek={cfg.saveTheDate.dayOfWeek}
          dateDisplay={cfg.saveTheDate.dateDisplay}
          timeDisplay={cfg.saveTheDate.timeDisplay}
          city={cfg.saveTheDate.city}
        />

        {/* 4. Live Countdown Timer */}
        <RoyalCountdown targetIso={cfg.weddingDateIso} />

        {/* 5. Celebrations Schedule (5 Events) */}
        <CelebrationsTimeline
          events={cfg.events}
          coupleDisplay={cfg.coupleDisplay}
          venueName={cfg.venue.name}
          venueAddress={cfg.venue.fullAddress}
        />

        {/* 6. Venue & Google Maps Directions */}
        <VenueSection
          name={cfg.venue.name}
          addressLine1={cfg.venue.addressLine1}
          addressLine2={cfg.venue.addressLine2}
          fullAddress={cfg.venue.fullAddress}
          note={cfg.venue.note}
          googleMapsUrl={cfg.venue.googleMapsUrl}
        />

        {/* 7. RSVP Form */}
        <RsvpSection />
      </main>

      {/* Royal Footer Sign-Off */}
      <footer className="border-t border-[#D4A13B]/40 bg-[#5C111E] px-4 py-12 text-center text-[#FFF4D6]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EED282]">
          With Love &amp; Gratitude
        </p>
        <p className="mt-2 font-display text-3xl font-semibold text-[#F8E29E]">
          {cfg.coupleDisplay}
        </p>
        <RoyalDivider className="my-4" />
        <p className="mx-auto max-w-md text-xs text-[#EEDBB6]">{cfg.hostLine}</p>
        <p className="mt-6 text-[11px] tracking-[0.22em] uppercase text-[#E6CE9D]/65">
          Crafted with{' '}
          <Link href="/" className="underline underline-offset-4 hover:text-[#F8E29E]">
            AuraInvite
          </Link>
        </p>
      </footer>
    </div>
  );
}
