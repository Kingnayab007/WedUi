import { ArrowUpRight } from 'lucide-react';
import { PHULKARI_DATA } from '@/lib/phulkari/data';
import type { PhulkariData } from '@/lib/phulkari/store';
import { RevealBlock } from '@/components/templates/ScrollChoreography';
import {
  EventSpotArt,
  PhulkariDiamond,
  PhulkariRule,
  SparkleStar,
} from './PhulkariMotifs';

export function FestivitiesAndWineBand({ data = PHULKARI_DATA }: { data?: PhulkariData }) {
  return (
    <>
      {/* 3. WEDDING FESTIVITIES — Alternating 2-Column Vertical Timeline */}
      <section id="celebrations" className="ph-paper-bg px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <RevealBlock className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9781A]">
              Four Days of Joy
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-5xl">
              Wedding Festivities
            </h2>
            <PhulkariRule className="mt-4" />
          </RevealBlock>

          <div className="relative mt-16 space-y-14 sm:space-y-20">
            {/* Thin Gold Center Timeline Line (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-[#E2C17A] md:block"
            />

            {data.events.map((ev, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={ev.id}
                  className="relative grid items-center gap-8 md:grid-cols-2 md:gap-14"
                >
                  {/* 4-Point Saffron Star Timeline Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FBF2DF] p-1.5 md:flex"
                  >
                    <SparkleStar className="h-4 w-4 text-[#D98C21]" />
                  </div>

                  {/* Text Column */}
                  <RevealBlock
                    direction={isLeft ? 'left' : 'right'}
                    delayMs={80}
                    className={isLeft ? 'md:text-right' : 'md:order-2 md:text-left'}
                  >
                    <p className="font-display text-lg italic text-[#C9781A]">
                      {ev.roman} · {ev.date}
                    </p>
                    <h3 className="mt-1 font-display text-4xl font-semibold text-[#3D1A1F] sm:text-5xl">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-[#7B112D]">
                      {ev.time}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C3B3E]">
                      {ev.description}
                    </p>

                    <div
                      className={`mt-5 space-y-2 border-t border-[#E2C17A]/60 pt-4 text-xs ${
                        isLeft ? 'md:text-right' : 'md:text-left'
                      }`}
                    >
                      <p className="text-[#5C3B3E]">
                        <strong className="mr-2 uppercase tracking-[0.2em] text-[#C9781A]">
                          Where
                        </strong>
                        {ev.where}
                      </p>
                      <p className="text-[#5C3B3E]">
                        <strong className="mr-2 uppercase tracking-[0.2em] text-[#C9781A]">
                          Wear
                        </strong>
                        {ev.wear}
                      </p>
                    </div>

                    <a
                      href={ev.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 border-b border-[#7B112D]/60 pb-0.5 text-xs font-semibold text-[#7B112D] transition hover:border-[#7B112D]"
                    >
                      <span>Get directions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </RevealBlock>

                  {/* Watercolor Halo Illustration Column */}
                  <RevealBlock
                    direction="scale"
                    delayMs={120}
                    className={`flex justify-center ${isLeft ? '' : 'md:order-1'}`}
                  >
                    <div
                      className="relative flex h-60 w-60 items-center justify-center rounded-full sm:h-68 sm:w-68"
                      style={{ background: ev.haloColor }}
                    >
                      <EventSpotArt motif={ev.motif} accent={ev.accentHex} />
                    </div>
                  </RevealBlock>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DEEP AUBERGINE-WINE BAND (#471422) — Swatches & Ritual Arches */}
      <section className="bg-[#471422] py-20 text-[#FFFDF7] sm:py-28">
        {/* 4A. Dress the Part — A Colour for Every Day */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <RevealBlock className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E9C46A]">
              Dress the Part
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#FFFDF7] sm:text-5xl">
              A Colour for Every Day
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#E9CFD4]">
              Dress in the palette of each celebration — joyful, radiant, and unmistakably Punjabi.
            </p>
          </RevealBlock>

          <div className="ph-no-scrollbar mt-12 flex gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {data.events.map((ev, i) => (
              <RevealBlock
                key={ev.id}
                delayMs={i * 75}
                direction="up"
                className="w-[210px] shrink-0 lg:w-auto"
              >
                <div
                  className="flex h-[320px] flex-col justify-between rounded-t-[999px] rounded-b-2xl p-6 text-center shadow-xl transition hover:-translate-y-1.5"
                  style={{
                    backgroundColor: ev.swatchColor,
                    color: ev.swatchTextDark ? '#2B1510' : '#FFFDF7',
                  }}
                >
                  <span className="pt-8 text-xs font-bold tracking-[0.26em] opacity-80">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-medium italic leading-tight">
                      {ev.title}
                    </h3>
                    <div className="mx-auto my-3 h-px w-10 bg-current opacity-35" />
                    <p className="text-[11px] leading-relaxed opacity-90">{ev.swatchNote}</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-75">
                    {ev.date.split(',')[0]}
                  </span>
                </div>
              </RevealBlock>
            ))}
          </div>
          <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.24em] text-[#D9A7B2] lg:hidden">
            Swipe sideways for every colour →
          </p>
        </div>

        {/* Thin horizontal divider */}
        <div className="mx-auto my-20 h-px max-w-6xl bg-[#9A5F6C]/45 sm:my-24" />

        {/* 4B. A Guest's Guide — The Rituals, Gently Explained */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealBlock className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E9C46A]">
              A Guest&apos;s Guide
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#FFFDF7] sm:text-5xl">
              The Rituals, Gently Explained
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#E9CFD4]">
              Whether it is your first Anand Karaj or your fiftieth, here is the meaning woven into each sacred moment.
            </p>
          </RevealBlock>

          <div className="ph-no-scrollbar mt-12 flex gap-5 overflow-x-auto px-2 pb-4">
            {data.rituals.map((r, i) => (
              <RevealBlock
                key={r.roman}
                delayMs={i * 70}
                className="w-[265px] shrink-0 sm:w-[290px]"
              >
                <div className="flex h-full flex-col items-center rounded-t-[999px] rounded-b-2xl border border-[#9A5F6C]/70 bg-[#531828]/45 px-7 pb-10 pt-14 text-center transition hover:border-[#E9C46A]">
                  <PhulkariDiamond color="#E9C46A" className="h-5 w-5" />
                  <span className="mt-4 font-display text-lg italic text-[#E9C46A]">
                    {r.roman}
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-medium text-[#FFFDF7]">
                    {r.title}
                  </h3>
                  <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D98C21]">
                    {r.subtitle}
                  </p>
                  <div className="my-4 h-px w-10 bg-[#9A5F6C]/60" />
                  <p className="text-xs leading-relaxed text-[#EEDBE0]">{r.description}</p>
                </div>
              </RevealBlock>
            ))}
          </div>

          <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-[0.26em] text-[#C996A2]">
            Scroll sideways to see every ritual →
          </p>
        </div>
      </section>

      {/* 5. VENUE SPOTLIGHT — Full-Bleed Golden Temple Watercolor */}
      <section
        id="venue"
        className="relative flex min-h-[78svh] items-center justify-center overflow-hidden bg-[#F4E6CE] px-4 py-20 sm:px-6"
      >
        <img
          src={data.images.venue}
          alt="Serene dawn watercolor of Sri Harmandir Sahib reflected in the sarovar"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(251,242,223,0.18) 0%, rgba(45,14,20,0.28) 100%)',
          }}
        />

        <RevealBlock direction="scale" className="relative z-10 w-full max-w-lg">
          <div className="relative rounded-2xl border border-[#E2C17A] bg-[#FEF9ED]/95 px-8 py-12 text-center shadow-[0_28px_68px_rgba(45,14,20,0.26)] backdrop-blur-xs sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#E2C17A]/60"
            />
            <PhulkariDiamond className="mx-auto h-6 w-6" />
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#C9781A]">
              The Anand Karaj
            </p>
            <h2 className="ph-tracked-title mt-2 font-display text-3xl font-semibold text-[#3D1A1F] sm:text-4xl">
              Gurdwara Sahib
            </h2>
            <p className="mt-1 font-display text-lg italic text-[#5C3B3E]">
              Sri Harmandir Sahib Vicinity, Amritsar
            </p>
            <div className="mx-auto my-5 h-px w-16 bg-[#E2C17A]" />
            <p className="text-xs leading-relaxed text-[#5C3B3E] sm:text-sm">
              Please arrive by 9:00 AM with your head gently covered (rumals and scarves provided). Footwear is left respectfully at the joda ghar before stepping into the Darbar Hall.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sri+Harmandir+Sahib+Amritsar"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#7B112D] px-7 text-xs font-bold uppercase tracking-[0.18em] text-[#FFFDF7] shadow-md transition hover:bg-[#881234]"
            >
              <span>Get directions</span>
              <SparkleStar className="h-3 w-3 text-[#F6C82F]" />
            </a>
          </div>
        </RevealBlock>
      </section>
    </>
  );
}
