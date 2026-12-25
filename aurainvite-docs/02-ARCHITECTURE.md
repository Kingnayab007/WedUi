# System Architecture — AuraInvite

## 1. Recommended Tech Stack

| Layer | Technology | Why It Fits This Project |
| :--- | :--- | :--- |
| **Framework** | Next.js 15+ (App Router) + TypeScript | Server Components for instant mobile loads, `generateMetadata` for WhatsApp OG tags, and API routes in one repo. |
| **Styling & Theming** | Tailwind CSS v4 + CSS Custom Properties | Zero-runtime CSS token switching for master themes and per-event contrast surfaces. |
| **Database & Auth** | Supabase (PostgreSQL + Auth + Storage) | Relational integrity (`invitations` -> `events`), JSONB for flexible multi-language text, RLS security, and image hosting. |
| **Dynamic OG Cards** | `next/og` (Satori) | Generates crisp 1200x630px themed WhatsApp/social preview images dynamically on the edge. |
| **Validation** | Zod + React Hook Form | Shared type-safe validation between Admin Dashboard forms and Server Actions. |
| **Icons & Motion** | `lucide-react` + CSS / `framer-motion` (lazy) | Lightweight icons and subtle, reduced-motion-safe scroll reveals. |
| **Hosting & CDN** | Vercel | Native Next.js ISR caching, global edge CDN, and automatic HTTPS. |

## 2. Repository Structure

```text
aurainvite/
├── docs/
│   ├── 01-PRD.md
│   ├── 02-ARCHITECTURE.md
│   ├── 03-THEME-AND-CONTRAST-SYSTEM.md
│   ├── 04-DATA-SCHEMA.md
│   ├── 05-UI-UX-RESPONSIVE-SPEC.md
│   └── 06-ROADMAP.md
├── public/
│   ├── motifs/                 # Lightweight SVG patterns (floral, geometric, art-deco)
│   └── fonts/                  # Local fallback font files for next/og Satori rendering
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── [slug]/
│   │   │   │   ├── page.tsx            # Public responsive invitation page (ISR)
│   │   │   │   ├── opengraph-image.tsx # Dynamic 1200x630 WhatsApp/Social preview card
│   │   │   │   └── not-found.tsx       # Custom invalid/unpublished slug page
│   │   ├── api/
│   │   │   └── calendar/
│   │   │       └── [eventId]/route.ts  # Generates downloadable RFC-5545 .ics file
│   │   ├── admin/
│   │   │   ├── layout.tsx              # Auth-guarded admin shell
│   │   │   ├── login/page.tsx          # Admin login screen
│   │   │   ├── page.tsx                # Invitations list, search, status filters
│   │   │   └── invitations/
│   │   │       ├── new/page.tsx        # Create invitation builder
│   │   │       └── [id]/edit/page.tsx  # Split-screen editor + mobile/desktop preview
│   │   ├── layout.tsx                  # Root layout + font variables
│   │   └── globals.css                 # Tailwind v4 + theme/contrast CSS variables
│   ├── components/
│   │   ├── invitation/                 # Hero, EventTimeline, EventCard, LanguageBar, ActionButtons
│   │   ├── themes/                     # Motif backdrops, decorative dividers per theme family
│   │   └── admin/                      # EventRepeater, ContrastPicker, ViewportPreview, OgPreview
│   ├── lib/
│   │   ├── supabase/                   # server.ts, client.ts, middleware.ts
│   │   ├── themes/                     # Theme registries, per-event presets, WCAG contrast util
│   │   ├── calendar/                   # .ics generator + Google Calendar URL builder
│   │   ├── maps/                       # Google Maps deep-link formatter
│   │   └── i18n/                       # UI chrome dictionaries (en.ts, hi.ts, bn.ts) + resolver
│   └── types/
│       └── invitation.ts               # Core TypeScript & Zod schemas
└── next.config.ts
```

## 3. Routing & Rendering Strategy

### 3.1 Public Invitation Pages (`/[slug]`)
- **Static + On-Demand Revalidation (ISR):** Public pages render on the server and are cached at the edge CDN for sub-100ms Time to First Byte (TTFB).
- **Instant Updates:** Whenever the Admin saves or publishes changes to an invitation, the Server Action calls `revalidatePath('/' + slug)` so guests immediately see updated times, venues, or contrast palettes.
- **Locale Resolution:** Defaults to the invitation's `default_locale` (or `?lang=hi` / `?lang=bn` query parameter so hosts can share direct language-specific links via WhatsApp, e.g., `domain.com/aarav-meera?lang=bn`). Client-side switching updates UI instantly and syncs the URL query param via `router.replace`.

### 3.2 Dynamic WhatsApp & Social Share Pipeline
1. `generateMetadata` in `src/app/(public)/[slug]/page.tsx` queries the invitation metadata (respecting optional `?lang=` parameter).
2. It emits `openGraph.title`, `openGraph.description`, and `openGraph.images` pointing to `/[slug]/opengraph-image?v=<updated_at_timestamp>&lang=<locale>`.
3. **Cache Busting:** Appending `?v=<timestamp>` ensures WhatsApp fetches the latest preview image whenever the Admin updates the event title, date, or theme.
4. `opengraph-image.tsx` uses `ImageResponse` to draw a 1200x630px PNG styled with the invitation's exact master theme background, accent border, high-contrast title, and event date summary.

### 3.3 Admin Security Flow
- `src/middleware.ts` intercepts all `/admin/*` routes (excluding `/admin/login`) and verifies the Supabase session cookie.
- All database writes execute through authenticated Next.js Server Actions validated against Zod schemas and enforced at the PostgreSQL layer by Row-Level Security (RLS).

## 4. Multi-Language (i18n) Architecture
Two distinct translation layers keep the system lightweight and scalable:
1. **Static UI Chrome (`src/lib/i18n/dictionaries/`):** Hardcoded typed dictionaries for reusable interface labels (`en`, `hi`, `bn`): *"Event Schedule"*, *"Dress Code"*, *"Get Directions"*, *"Add to Calendar"*, *"Share Invitation"*, *"Hosted By"*.
2. **Dynamic Content (`JSONB` in DB):** User-entered text (couple/host names, welcome note, event titles, venue names, dress codes) stored as `{ "en": "...", "hi": "...", "bn": "..." }`. A helper `resolveLocalizedText(field, activeLocale, fallbackLocale)` guarantees no blank fields even if a translation is partially filled.
