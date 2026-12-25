# UI/UX & Responsive Specification — AuraInvite

## 1. Breakpoint & Viewport Strategy

| Tier | Width Range | Primary Container | Key Layout Behavior |
| :--- | :--- | :--- | :--- |
| **Mobile (Primary)** | 320px – 639px | Full-bleed with `16px–20px` side padding | Single-column flow, `100svh` hero, stacked full-width action buttons (48px min height). |
| **Tablet** | 640px – 1023px | Centered `max-w-2xl` canvas | Framed invitation card look with subtle outer backdrop padding (`24px`). |
| **Desktop** | 1024px – 1440px+ | Centered `max-w-5xl` editorial container | Optional split hero (imagery + typography), 2-column event grid or alternating vertical timeline, hover micro-interactions. |

## 2. Guest-Facing Page Anatomy (`/[slug]`)

### 2.1 Sticky Minimalist Utility Bar
- Floats unobtrusively at the top with subtle backdrop blur (`backdrop-filter: blur(12px)`), inheriting theme contrast tokens.
- **Left:** Compact event monogram or category label (visible on scroll).
- **Right:**
  - **Language Switcher Pill:** Renders only when `supported_locales.length` is 2 or more (e.g., `EN | हिं | বাং`). Tapping switches language instantaneously without full page reload.
  - **Share Button:** Uses Web Share API (`navigator.share`) on mobile (opens native WhatsApp share sheet) and copies the localized link with a toast confirmation on desktop.

### 2.2 Hero Invitation Section
- Adapts cleanly to the Master Theme (`minimalist-luxury`, `royal-traditional`, `modern-dark`, `vibrant-playful`).
- Displays: Eyebrow text → Display Title → Ornamental Theme Divider → Subtitle → Date & City Summary → Scroll cue ("View Schedule").
- When `hero_image_url` is set:
  - **Mobile:** Full-bleed background image with bottom-heavy contrast scrim (`--bg-scrim`) anchoring typography cleanly above the fold.
  - **Desktop:** Editorial 50/50 split layout (framed portrait/landscape photo on one side, typography on pure theme surface on the other) OR centered framed hero card.

### 2.3 Multi-Event Schedule & Per-Event Contrast Cards
- Events render chronologically in `sort_order`.
- Each `<EventCard>` sets `data-contrast={event.contrast_preset}` on its wrapper, cleanly isolating its background color, primary ink, secondary ink, border, and button contrast from neighboring cards.
- **Card Information Hierarchy:**
  1. **Date & Time Badge:** Formatted cleanly in the event's IANA timezone and active locale (e.g., `SAT, DEC 12 • 10:00 AM – 1:00 PM IST`).
  2. **Event Title & Subtitle:** High-contrast display font.
  3. **Venue Block:** Venue Name + Full Address.
  4. **Dress Code / Notes Pill:** High-contrast `--bg-elevated` pill with coat/sparkles icon.
  5. **Action Row (Side-by-side on Desktop, Stacked/50-50 Grid on Mobile):**
     - **Open in Maps:** Opens `maps_url` (or constructs `https://www.google.com/maps/search/?api=1&query=<lat>,<lng>`).
     - **Add to Calendar:** Opens a compact popover/drawer with two options: **Google Calendar** (direct intent URL) and **Apple / Outlook (.ics)** (hits `/api/calendar/[eventId]`).

### 2.4 Footer & Host Sign-Off
- Displays `host_line`, optional `welcome_note`, and a clean "Download All Events (.ics)" or "Back to Top" button.

## 3. WhatsApp / Social Share Card Layout (1200x630px)
- Designed specifically to remain readable even when WhatsApp crops thumbnails to square or compact landscape cards:
  - **Safe Center Zone:** All core text (Eyebrow, Title, Date Summary) stays inside the central `900x480px` safe zone.
  - **Visual Fidelity:** Uses the exact `--bg-surface`, `--text-primary`, and `--accent-primary` colors of the invitation's Master Theme, framed by a clean hairline border.

## 4. Admin Dashboard UX (`/admin`)
- **Invitations Directory (`/admin`):** Clean table/card list showing Client Title, Slug (with one-click Copy Link button), Category badge, Master Theme swatch, Status pill (`Draft`/`Published`/`Archived`), and Quick Actions (`Edit`, `Preview`, `Duplicate`).
- **Split-Screen Invitation Builder (`/admin/invitations/[id]/edit`):**
  - **Left Pane (60% Desktop / Tab 1 Mobile):** Structured accordion/tabs:
    1. *Basics & Languages:* Slug, Category, Status, Enabled Languages (`EN`, `HI`, `BN`), Hero Content per language.
    2. *Theme & Contrast:* Visual swatch cards for the 4 Master Themes, Motif selector, Hero Image uploader, and live WCAG Contrast Ratio badge.
    3. *Event Schedule:* Reorderable event cards with Date/Time/Timezone pickers, Google Maps URL paste field, localized Dress Code/Venue fields, and a visual **Per-Event Contrast Preset** dropdown.
    4. *WhatsApp Preview:* Live mock WhatsApp chat bubble displaying the rendered OG card, title, and description.
  - **Right Pane (40% Desktop / Tab 2 Mobile):** Real-time interactive preview frame with a segmented toggle for **Mobile (390px)** vs **Desktop (1280px)** and an in-preview Language Switcher so the Admin can inspect every script and contrast surface before clicking **Publish**.
