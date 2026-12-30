import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarPlus,
  Crown,
  DoorOpen,
  Globe2,
  Library,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Theater,
  MailOpen,
} from 'lucide-react';
import { listInvitations } from '@/lib/data/repository';
import { MASTER_THEMES } from '@/lib/themes/registry';
import { CATEGORY_LABELS, resolveHeroContent } from '@/lib/i18n';
import { SiteHeader } from '@/components/ui/SiteHeader';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const invitations = await listInvitations();
  const featured = invitations.filter((i) => i.status === 'published').slice(0, 4);

  return (
    <div className="aura-atelier-bg min-h-screen text-[#152238]">
      <SiteHeader />

      {/* EDITORIAL SPLIT HERO */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DFC68A] bg-[#FFFDF8] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#0E1E3A] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#8A6518]" />
              Bespoke Digital Invitations
            </span>

            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl xl:text-[4.25rem]">
              Every celebration,{' '}
              <span className="aura-gold-headline italic">framed in effortless contrast.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4D5C70] sm:text-lg">
              Craft animated Indian &amp; modern digital invitations with carved palace doors, velvet curtains, wax-sealed envelopes, 108 font-rich templates, live WCAG contrast guardrails, and instant RSVP tracking.
            </p>

            {/* Clean 2-CTA Primary Hierarchy */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/signature-themes"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#D4A13B]/70 bg-[#0E1E3A] px-7 text-sm font-semibold text-[#F2DC9B] shadow-[0_12px_30px_rgba(92,17,30,0.22)] transition hover:bg-[#091428]"
              >
                <Crown className="h-4 w-4 text-[#F0CE73]" />
                <span>Explore Signature Themes</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/templates"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#CFC4B2] bg-white px-7 text-sm font-semibold text-[#152238] shadow-xs transition hover:border-[#8A6518] hover:bg-[#F4EFE7]"
              >
                <Library className="h-4 w-4 text-[#8A6518]" />
                <span>Browse 108 Templates</span>
              </Link>
            </div>

            {/* Subtle Secondary Utility Links */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#4D5C70]">
              <Link
                href="/udaipur-palace"
                className="inline-flex items-center gap-1 font-bold text-[#6B4E4E] underline decoration-[#C9AD76] underline-offset-4 hover:text-[#3D2E2C]"
              >
                New: Udaipur Palace (Meher &amp; Kabir)
              </Link>
              <Link
                href="/phulkari-haveli"
                className="inline-flex items-center gap-1 font-bold text-[#0E1E3A] underline decoration-[#D98C21] underline-offset-4 hover:text-[#3D1A1F]"
              >
                Phulkari Haveli (Amritsar)
              </Link>
              <Link
                href="/royal-wedding"
                className="inline-flex items-center gap-1 underline decoration-[#D4A13B] underline-offset-4 hover:text-[#0E1E3A]"
              >
                Palace Video Invite
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 underline decoration-[#CFC4B2] underline-offset-4 hover:text-[#152238]"
              >
                Open Admin Studio
              </Link>
            </div>
          </div>

          {/* Right Layered Invitation Card Collage */}
          <div className="relative mx-auto flex h-[390px] w-full max-w-lg items-center justify-center sm:h-[440px] lg:col-span-6">
            {/* Soft warm halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl opacity-45"
              style={{
                background: 'radial-gradient(circle, #E6C168 0%, #0E1E3A 65%, transparent 100%)',
              }}
            />

            {/* Back-Left Card: Mukhmal (Dark Burgundy Velvet) */}
            <Link
              href="/signature-themes/mukhmal-nikah"
              className="aura-collage-card absolute left-2 top-8 flex h-[280px] w-[195px] -rotate-6 flex-col items-center justify-center rounded-t-[999px] rounded-b-2xl border-2 border-[#E9C46A]/80 bg-[#0E1E3A] p-5 text-center text-[#FAF6EE] shadow-2xl sm:left-4 sm:h-[310px] sm:w-[215px]"
            >
              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#E9C46A]">
                Velvet Curtains
              </span>
              <p className="mt-3 font-display text-3xl font-semibold leading-tight text-[#FFF6DC]">
                Zara &amp; Ayaan
              </p>
              <div className="my-3 h-px w-12 bg-[#E9C46A]/60" />
              <span className="rounded-full border border-[#E9C46A]/35 bg-white/10 px-3 py-1 text-[10px] font-semibold">
                Mukhmal • Nikah
              </span>
            </Link>

            {/* Back-Right Card: Ivory Swan (Old-Money Classic) */}
            <Link
              href="/signature-themes/ivory-swan"
              className="aura-collage-card absolute bottom-6 right-2 flex h-[265px] w-[185px] rotate-6 flex-col items-center justify-center rounded-2xl border border-[#C9B38A] bg-[#FFFFFF] p-5 text-center text-[#152238] shadow-2xl sm:right-4 sm:h-[295px] sm:w-[210px]"
            >
              <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#8A6518]">
                Wax-Seal Envelope
              </span>
              <p className="mt-3 font-display text-3xl italic text-[#152238]">
                Elena &amp; Rohan
              </p>
              <div className="my-3 h-px w-12 bg-[#C9B38A]" />
              <span className="rounded-full bg-[#F4EFE7] px-3 py-1 text-[10px] font-semibold text-[#4D5C70]">
                Ivory Swan
              </span>
            </Link>

            {/* Center Focal Card: Shubh Dwar (Carved Temple Doors) */}
            <Link
              href="/signature-themes/shubh-dwar"
              className="aura-collage-card relative z-20 flex h-[325px] w-[225px] flex-col items-center justify-center rounded-t-[999px] rounded-b-2xl border-2 border-[#C69436] bg-[#FFFDF8] p-6 text-center text-[#2D1418] shadow-[0_26px_65px_rgba(92,17,30,0.22)] sm:h-[360px] sm:w-[250px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-t-[999px] rounded-b-xl border border-[#D4A13B]/40"
              />
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C69436] bg-[#0E1E3A] text-[10px] font-bold text-[#F2DC9B]">
                A&amp;M
              </span>
              <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.24em] text-[#8A6518]">
                ॐ श्री गणेशाय नमः
              </p>
              <p className="mt-2 font-display text-4xl font-semibold leading-tight text-[#0E1E3A]">
                Aarav &amp; Meera
              </p>
              <div className="my-3 h-px w-14 bg-[#C69436]/60" />
              <p className="text-[11px] font-medium text-[#4D5C70]">19 Feb 2027 • Jaipur</p>
              <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#0E1E3A] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F2DC9B]">
                <DoorOpen className="h-3 w-3" />
                Shubh Dwar
              </span>
            </Link>
          </div>
        </div>

        {/* Hairline Trust Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 divide-y divide-[#E5DDD0] border-y border-[#E5DDD0] bg-white/60 backdrop-blur-xs sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            { value: '108+', label: 'Curated Templates' },
            { value: '10', label: 'Signature Opening Rituals' },
            { value: '28', label: 'Google Font Pairings' },
            { value: 'AA / AAA', label: 'WCAG Verified Contrast' },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-6 text-center">
              <p className="font-display text-3xl font-bold tabular-nums text-[#0E1E3A] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-[#4D5C70]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* THREE SIGNATURE EXPERIENCE PORTALS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#8A6518]">
              Three Ways to Impress
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold sm:text-5xl">
              Crafted for Unforgettable First Impressions
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              href: '/signature-themes',
              badge: 'Cultural Collection',
              title: 'Signature Opening Rituals',
              desc: 'Carved temple doors, burgundy velvet curtains & 3D wax-sealed envelopes with Four Laavan, Sapta Padi, Nikah guides & fireworks scratch reveals.',
              icon: Theater,
              bg: '#0E1E3A',
              fg: '#FAF6EE',
              accent: '#E9C46A',
              cta: 'Open 10 Experiences',
            },
            {
              href: '/templates',
              badge: '9 Collections',
              title: '108 Template Atelier',
              desc: 'Search across 12 architectural layouts, 28 serif/script/editorial font pairings, interactive hall floor plans & 3-layout photo galleries.',
              icon: Library,
              bg: '#FFFFFF',
              fg: '#152238',
              accent: '#8A6518',
              cta: 'Browse Gallery',
            },
            {
              href: '/royal-wedding',
              badge: 'Video + Scratch Card',
              title: 'Royal Palace Video Invite',
              desc: 'Full-screen palace door video intro, soft instrumental background music with mute control, metallic scratch card, live countdown & RSVP.',
              icon: MailOpen,
              bg: '#FBF3E4',
              fg: '#2D1418',
              accent: '#0E1E3A',
              cta: 'Preview Palace Invite',
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group aura-card-hover flex flex-col justify-between rounded-3xl border p-7 sm:p-8"
              style={{
                backgroundColor: card.bg,
                color: card.fg,
                borderColor: `${card.accent}44`,
                boxShadow: 'var(--shadow-1)',
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: `${card.accent}20`,
                      color: card.accent,
                    }}
                  >
                    <card.icon className="h-5 w-5" />
                  </span>
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.22em]"
                    style={{ color: card.accent }}
                  >
                    {card.badge}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-3xl font-semibold leading-tight">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed opacity-80">{card.desc}</p>
              </div>

              <div
                className="mt-7 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: card.accent }}
              >
                <span>{card.cta}</span>
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CORE PLATFORM CAPABILITIES */}
      <section className="border-y border-[#E5DDD0] bg-white/70 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                step: '01',
                title: 'Guaranteed Contrast',
                desc: 'Automated WCAG 2.1 luminance checks keep gold, pastels & jewel tones razor-legible on every phone.',
              },
              {
                icon: Globe2,
                step: '02',
                title: 'English, हिन्दी & বাংলা',
                desc: 'Paired Indic scripts with generous line-height so Devanagari & Bengali diacritics never clip.',
              },
              {
                icon: MapPin,
                step: '03',
                title: 'Maps & Dual Calendar',
                desc: 'Direct Google Maps deep links alongside pre-filled Google Calendar and RFC-5545 .ics downloads.',
              },
              {
                icon: Share2,
                step: '04',
                title: 'Dynamic WhatsApp Cards',
                desc: 'Auto-rendered 1200×630 Open Graph preview PNGs + built-in RSVP dashboard with CSV export.',
              },
            ].map((item) => (
              <div key={item.step} className="relative flex flex-col">
                <span className="font-display text-sm font-bold tracking-[0.2em] text-[#8A6518]">
                  {item.step}
                </span>
                <item.icon className="mt-3 h-5 w-5 text-[#0E1E3A]" strokeWidth={1.75} />
                <h3 className="mt-3 text-base font-bold text-[#152238]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D5C70]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE PUBLISHED INVITATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#8A6518]">
              Live Guest Links
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold sm:text-5xl">
              Explore Published Invitations
            </h2>
          </div>
          <Link
            href="/admin/invitations/new"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#CFC4B2] bg-white px-5 text-xs font-semibold text-[#152238] hover:bg-[#F4EFE7]"
          >
            <CalendarPlus className="h-4 w-4 text-[#8A6518]" />
            <span>Create Invitation</span>
          </Link>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {featured.map((inv) => {
            const theme = MASTER_THEMES[inv.master_theme];
            const hero = resolveHeroContent(
              inv.localized_content,
              inv.default_locale,
              inv.default_locale
            );

            return (
              <Link
                key={inv.id}
                href={`/${inv.slug}`}
                className="group aura-card-hover relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 sm:p-8"
                style={{
                  backgroundColor: theme.tokens.bgSurface,
                  borderColor: theme.tokens.borderSubtle,
                  color: theme.tokens.textPrimary,
                  boxShadow: 'var(--shadow-1)',
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]"
                      style={{
                        backgroundColor: theme.tokens.accentSubtle,
                        color: theme.tokens.accentPrimary,
                      }}
                    >
                      {CATEGORY_LABELS[inv.category]} • {theme.name}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      style={{ color: theme.tokens.accentPrimary }}
                    />
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">
                    {hero.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.tokens.textSecondary }}>
                    {hero.subtitle}
                  </p>
                </div>

                <div
                  className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs font-medium"
                  style={{
                    borderColor: theme.tokens.borderSubtle,
                    color: theme.tokens.textSecondary,
                  }}
                >
                  <span>{hero.date_summary}</span>
                  <span className="flex items-center gap-2">
                    <span>{inv.events.length} events</span>
                    <span>•</span>
                    <span>{inv.supported_locales.map((l) => l.toUpperCase()).join(' / ')}</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* LUXURY DEEP-MAROON FOOTER */}
      <footer className="border-t border-[#D4A13B]/30 bg-[#2B0A10] text-[#F9EEDB]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0B85C] bg-[#3F0F18] text-xs font-bold text-[#F0D08A]">
                AI
              </span>
              <span className="font-display text-2xl font-semibold text-[#F9EEDB]">
                AuraInvite
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#DFC7A7]">
              Responsive, high-contrast digital stationery engineered for Indian weddings, cultural ceremonies, milestones, and executive galas.
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E0B85C]">
              Collections
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#DFC7A7]">
              <li><Link href="/signature-themes" className="hover:text-white">Signature Cultural Themes</Link></li>
              <li><Link href="/templates" className="hover:text-white">108 Templates Gallery</Link></li>
              <li><Link href="/royal-wedding" className="hover:text-white">Royal Palace Video Invite</Link></li>
              <li><Link href="/themes" className="hover:text-white">WCAG Contrast Lab</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E0B85C]">
              Studio
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#DFC7A7]">
              <li><Link href="/admin" className="hover:text-white">Invitations Directory</Link></li>
              <li><Link href="/admin/invitations/new" className="hover:text-white">Create New Invitation</Link></li>
              <li><Link href="/admin/rsvps" className="hover:text-white">RSVP Dashboard &amp; CSV</Link></li>
              <li><Link href="/admin/login" className="hover:text-white">Admin Sign In</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#E0B85C]/20 px-4 py-5 text-center text-[11px] tracking-[0.2em] uppercase text-[#DFC7A7]/70">
          AuraInvite — Digital Invitation Atelier
        </div>
      </footer>
    </div>
  );
}
