# Product Requirements Document (PRD) — AuraInvite

## 1. Product Vision
AuraInvite is a responsive, multi-theme digital invitation platform engineered for both mobile and desktop viewports. Managed through a centralized Admin Dashboard, it enables an operator to create, customize, and publish client invitation links across any occasion—from multi-day Indian weddings to corporate galas—while guaranteeing high-contrast visual legibility on every background and per-event card.

## 2. Target Personas
- **Agency / Platform Admin (Primary Creator):** Creates client invitations, configures multi-event timelines, selects master themes and per-event contrast presets, manages translations, previews mobile/desktop layouts in real time, and shares final client links.
- **Invitation Guest (Primary Consumer, 80%+ Mobile):** Opens links predominantly from WhatsApp, SMS, or email on mobile phones (360px–430px) or desktop browsers (1280px+). Needs instant loading, clear dates/times/dress codes, one-tap Google Maps directions, one-tap calendar saving, and effortless language switching.
- **Event Host / Client (Stakeholder):** Reviews preview links before publishing and distributes the final URL across family, friends, or professional networks.

## 3. Supported Occasions & Themes (v1 Scope)

### 3.1 Event Categories
1. **Multi-Event Weddings:** Haldi, Mehendi, Sangeet, Engagement/Ring Ceremony, Wedding Ceremony (Nikah/Pheras/Vows), Reception, After-Party.
2. **Personal Milestones:** Birthdays, Anniversaries, Baby Showers, Naming Ceremonies.
3. **Social & Cultural Gatherings:** Engagements, Housewarming (Griha Pravesh), Festive Events (Diwali, Eid, Durga Puja, Christmas, New Year).
4. **Professional & Formal:** Corporate Conferences, Formal Galas, Award Nights, Product Launches.

### 3.2 Master Visual Themes
1. **Minimalist Luxury:** Ivory, warm cream, subtle antique gold accents, refined serif typography, generous whitespace.
2. **Royal Traditional:** Deep jewel tones (maroon, emerald, royal navy), champagne gold typography, vector floral/mandala filigree overlays with contrast scrims.
3. **Modern Dark / Editorial:** Obsidian and charcoal surfaces, high-contrast chalk white ink, crisp geometric grids, platinum or amber highlights.
4. **Vibrant & Playful:** Soft pastels or festive gradients paired with deep high-contrast ink tokens and expressive rounded display typography.

## 4. Core Functional Requirements

### 4.1 Admin Dashboard (`/admin`)
- **Authentication:** Email/password login protected via Supabase Auth and middleware (single-admin or multi-admin role support).
- **Invitation CRUD:** Create, edit, duplicate (clone as template), archive, and soft-delete invitations.
- **Custom Slugs:** Human-readable URLs (e.g., `domain.com/aarav-and-meera`, `domain.com/apex-summit-2026`) with real-time uniqueness validation.
- **Publishing Lifecycle:** `draft` (previewable by admin via secret preview token), `published` (publicly accessible and cached), and `archived` (displays graceful "Event Concluded" banner).
- **Multi-Event Builder:** Drag-and-drop reorderable list of events under a single invitation. Each event supports:
  - Event Title, Subtitle/Tagline, Event Type
  - Start Date/Time, End Date/Time, and explicit IANA Timezone (e.g., `Asia/Kolkata`)
  - Venue Name, Full Address, Google Maps URL / Coordinates
  - Dress Code & Special Instructions (e.g., "Yellow Traditional", "Black Tie")
  - **Per-Event Contrast Override:** Inherit master theme or assign an event-specific surface contrast preset (e.g., Marigold Light for Haldi, Emerald Dark for Mehendi, Midnight Navy for Reception).
- **Multi-Language Editor:** Configure `default_locale` and enabled `supported_locales` (`en`, `hi`, `bn`, extensible). Side-by-side translation tabs for invitation copy and each event card.
- **Live Split Preview:** Real-time viewport toggle between Mobile (`390x844`) and Desktop (`1280x800`), plus a live WhatsApp Link Preview card simulator.
- **WCAG Contrast Guardrail:** Real-time contrast ratio indicator when custom colors are selected; flags combinations below 4.5:1 for normal text.

### 4.2 Guest-Facing Invitation Page (`/[slug]`)
- **Responsive Multi-Event Schedule:** Displays hero invitation header followed by chronological event cards. Each card renders its configured contrast palette cleanly without visual clashing.
- **Google Maps Venue Pin:** Direct deep link to Google Maps app/web with venue coordinates or place query, plus optional collapsible map preview.
- **Add-to-Calendar:** Dual-mode export for every individual event (and optional "Add All Events"):
  - Google Calendar pre-filled web intent link.
  - Standards-compliant `.ics` file download (Apple Calendar, Outlook, Android native calendar).
- **Dynamic WhatsApp / Social Share Cards:** Server-rendered Open Graph (`og:title`, `og:description`, `og:image`) and Twitter Card tags per invitation, dynamically rendering a 1200x630px themed preview card reflecting the invitation's title, date range, and theme palette.
- **Multi-Language Switcher:** Sticky, unobtrusive language selector (`English | हिन्दी | বাংলা`) that updates both static UI chrome ("Get Directions", "Add to Calendar", "Dress Code") and localized event content instantly without losing scroll position.

## 5. Non-Functional Requirements
- **Mobile-First Performance:** First Contentful Paint (FCP) under 1.2s on 4G mobile connections; Lighthouse Mobile Performance score of 90+.
- **Cross-Viewport Integrity:** Zero horizontal overflow across widths from 320px to 2560px; minimum touch target size of 44x44px on mobile.
- **Accessibility & Contrast:** Strict WCAG 2.1 AA compliance (4.5:1 minimum for body text, 3:1 minimum for large display headings and interactive borders) across all built-in themes and per-event contrast presets.
- **Script Legibility:** Proper line-height and Unicode font loading for Latin, Devanagari (Hindi), and Bengali scripts without fallback glyph clipping.
