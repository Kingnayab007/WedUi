import Link from 'next/link';
import {
  ArrowUpRight,
  Globe2,
  LayoutDashboard,
  MapPin,
  Palette,
  Share2,
  CalendarPlus,
  Sparkles,
} from 'lucide-react';
import { listInvitations } from '@/lib/data/repository';
import { MASTER_THEMES } from '@/lib/themes/registry';
import { CATEGORY_LABELS, resolveHeroContent } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const invitations = await listInvitations();
  const featured = invitations.filter((i) => i.status === 'published').slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1A17]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#E6DDD0] bg-[#FAF8F5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8C6828] text-xs font-bold text-white">
              AI
            </span>
            <span className="font-display text-xl font-bold tracking-tight">AuraInvite</span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/templates"
              className="rounded-full px-3 py-2 text-xs sm:text-sm font-semibold text-[#5C111E] transition hover:bg-[#F4EFE7]"
            >
              108 Templates
            </Link>
            <Link
              href="/themes"
              className="hidden rounded-full px-3 py-2 text-xs sm:text-sm font-medium text-[#5C534A] transition hover:bg-[#F4EFE7] hover:text-[#1F1A17] sm:inline-flex"
            >
              Contrast Lab
            </Link>
            <Link
              href="/admin"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1F1A17] px-4 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#3A312B]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Admin Studio</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pb-20 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD0] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6828]">
            <Sparkles className="h-3.5 w-3.5" />
            Multi-Theme Digital Invitations
          </span>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Every celebration, framed in effortless contrast.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5C534A] sm:text-lg">
            Create, customize, and publish responsive multi-event invitations for weddings, milestones, festive gatherings, and corporate galas — with live WCAG contrast guardrails, multi-script typography (EN / हिं / বাং), Maps, Calendar exports, and dynamic WhatsApp preview cards.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/royal-wedding"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#D4A13B] bg-[#5C111E] px-7 text-sm font-semibold text-[#F8E29E] shadow-md transition hover:bg-[#460B16] sm:w-auto"
            >
              <Sparkles className="h-4 w-4 text-[#F2D98D]" />
              <span>Open Royal Palace Invite</span>
            </Link>
            <Link
              href="/admin"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#8C6828] px-7 text-sm font-semibold text-white shadow-sm transition hover:brightness-95 sm:w-auto"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Launch Admin Studio</span>
            </Link>
            <Link
              href="/templates"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#C69436] bg-[#FFFDF8] px-7 text-sm font-semibold text-[#5C111E] transition hover:bg-[#F4EFE7] sm:w-auto"
            >
              <Palette className="h-4 w-4 text-[#8C6828]" />
              <span>Browse 108 Templates</span>
            </Link>
            <Link
              href="/themes"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#E6DDD0] bg-white px-7 text-sm font-semibold text-[#1F1A17] transition hover:bg-[#F4EFE7] sm:w-auto"
            >
              <Palette className="h-4 w-4 text-[#8C6828]" />
              <span>Inspect Contrast Lab</span>
            </Link>
          </div>
        </div>

        {/* Capability Strip */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Palette,
              title: '4 Themes × 8 Presets',
              desc: 'Master themes with isolated per-event contrast cards.',
            },
            {
              icon: Globe2,
              title: 'English, हिन्दी & বাংলা',
              desc: 'Paired Indic fonts with auto-tuned line heights.',
            },
            {
              icon: MapPin,
              title: 'Maps & Dual Calendar',
              desc: 'Deep-linked venue pins, Google Calendar & RFC-5545 .ics.',
            },
            {
              icon: Share2,
              title: 'Dynamic WhatsApp OG',
              desc: 'Auto-rendered 1200×630 themed social share cards.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E6DDD0] bg-white p-5 shadow-xs"
            >
              <item.icon className="h-5 w-5 text-[#8C6828]" />
              <h2 className="mt-3 text-sm font-bold text-[#1F1A17]">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5C534A]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Demo Invitations */}
      <section className="border-t border-[#E6DDD0] bg-white/60 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6828]">
                Live Templates
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold sm:text-4xl">
                Explore Published Invitations
              </h2>
            </div>
            <Link
              href="/admin/invitations/new"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C6828] hover:underline"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>Create New Invitation</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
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
                  className="group aura-card-hover relative flex flex-col justify-between overflow-hidden rounded-2xl border p-7"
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
                        className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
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

                    <h3 className="mt-5 font-display text-3xl font-semibold">{hero.title}</h3>
                    <p className="mt-1.5 text-sm" style={{ color: theme.tokens.textSecondary }}>
                      {hero.subtitle}
                    </p>
                  </div>

                  <div
                    className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs font-medium"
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
        </div>
      </section>

      <footer className="border-t border-[#E6DDD0] px-4 py-8 text-center text-xs text-[#5C534A]">
        AuraInvite — Multi-Theme Digital Invitation Platform
      </footer>
    </div>
  );
}
