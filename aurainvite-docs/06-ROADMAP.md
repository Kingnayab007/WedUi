# Implementation Roadmap — AuraInvite

## Phase 1: Repository Foundation & Theme Contrast Engine (Days 1–3)
- Initialize Next.js (App Router) + TypeScript + Tailwind CSS v4 repository.
- Configure `next/font/google` multi-script font stacks (Latin, Devanagari, Bengali) with automatic Indic line-height rules.
- Implement `src/app/globals.css` with the complete CSS Custom Property contract for all 4 Master Themes (`minimalist-luxury`, `royal-traditional`, `modern-dark`, `vibrant-playful`) and all 8 Per-Event Contrast Presets (`haldi-marigold`, `mehendi-emerald`, `sangeet-midnight`, `crimson-ceremony`, `ivory-elegance`, `pastel-blush`, `pastel-sky`, `corporate-slate`).
- Build `src/lib/themes/contrast.ts` (WCAG 2.1 luminance & contrast ratio calculator + auto-ink helper).
- **Definition of Done:** Static showcase route renders all 4 master themes and 8 per-event contrast cards cleanly at 360px and 1440px with verified 4.5:1+ contrast across all text tokens.

## Phase 2: Database, Auth & Admin Core (Days 4–7)
- Provision Supabase project and run DDL migrations (`invitations`, `invitation_events`, RLS policies, triggers).
- Configure Supabase Storage bucket (`invitation-media`) with public read and admin-only upload policies.
- Implement `/admin/login` and Next.js `middleware.ts` route protection.
- Build `/admin` dashboard list with search, category filter, status toggles, and "Duplicate Invitation" action.
- **Definition of Done:** Authenticated admin can log in, create a draft invitation with multiple events, and verify RLS prevents unauthenticated users from reading draft records.

## Phase 3: Split-Screen Admin Builder & Live Preview (Days 8–12)
- Build the 4-tab Admin Builder (`Basics & Languages`, `Theme & Contrast`, `Event Schedule`, `WhatsApp Preview`) with React Hook Form + Zod validation.
- Add drag-and-drop event reordering (`sort_order`) and per-event contrast preset swatches.
- Implement the live Mobile (390px) / Desktop (1280px) viewport preview pane and live WCAG contrast checker for custom overrides.
- Wire Server Actions with `revalidatePath('/' + slug)` on save/publish.
- **Definition of Done:** Admin can assemble a full 4-event wedding or corporate gala in English, Hindi, and Bengali and inspect both mobile and desktop renders without leaving the editor.

## Phase 4: Guest Features — i18n, Maps, Calendar & WhatsApp OG (Days 13–17)
- Build public `/[slug]` Server Component with ISR caching and graceful handling for `draft` (secret `?preview=<token>` support) and `archived` states.
- Implement `src/lib/i18n/` UI dictionaries (`en`, `hi`, `bn`) and sticky instant Language Switcher syncing `?lang=`.
- Build Google Maps deep-link formatter (`src/lib/maps/`) and dual Add-to-Calendar engine (Google Calendar intent URL + `/api/calendar/[eventId]` RFC-5545 `.ics` endpoint supporting single-event and full-schedule export).
- Implement `src/app/(public)/[slug]/opengraph-image.tsx` using `next/og` to render themed 1200x630px WhatsApp/social preview cards with cache-busting `?v=<updated_at>`.
- **Definition of Done:** Sharing a published link in WhatsApp displays the custom themed preview card; tapping Maps opens the exact venue pin; tapping Calendar adds the properly timezone-adjusted event on both iOS and Android.

## Phase 5: QA, Accessibility Audit & Production Launch (Days 18–20)
- Test across real mobile devices (iOS Safari, Android Chrome, in-app WhatsApp browser) and desktop browsers (Chrome, Safari, Firefox) from 320px to 1920px.
- Validate WhatsApp, Facebook, and X link previews using Open Graph debuggers.
- Audit Devanagari and Bengali rendering across all 4 theme font pairings.
- Run Lighthouse Mobile & Desktop audits (target 90+ Performance, 95+ Accessibility, 100 SEO/Best Practices).
- Deploy to Vercel production with custom domain and seed 4 starter demo templates (one per event category).
