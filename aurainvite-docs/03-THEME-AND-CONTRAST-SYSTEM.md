# Multi-Theme & Background Contrast System — AuraInvite

## 1. Architecture: Two-Layer Token Model
To support weddings, birthdays, festive gatherings, and corporate galas without text ever becoming unreadable against rich backgrounds, styling is split into two independent CSS layers:

1. **Layer 1 — Master Theme (`data-theme="..."` on page root):** Controls page canvas background, typography hierarchy, decorative SVG motifs, border radius, and button geometry.
2. **Layer 2 — Surface Contrast Preset (`data-contrast="..."` on individual event cards or sections):** Overrides surface background, text ink hierarchy, border color, accent button contrast, and pattern scrim opacity inside any specific event card.

This allows a single Minimalist Luxury wedding page to seamlessly transition into a sunlit **Haldi Marigold** card, a deep **Mehendi Emerald** card, and a sleek **Reception Obsidian/Gold** card—each preserving WCAG AA/AAA readability.

## 2. Semantic CSS Token Contract

Every theme and per-event contrast preset MUST define this exact set of CSS custom properties:

```css
:root,
[data-theme],
[data-contrast] {
  /* Backgrounds & Surfaces */
  --bg-page: ;           /* Outer viewport backdrop */
  --bg-surface: ;        /* Primary card / section background */
  --bg-elevated: ;       /* Badges, pills, secondary callouts */
  --bg-scrim: ;          /* Semi-transparent overlay protecting text over photos/motifs */

  /* Typography & Ink */
  --text-primary: ;      /* Headings & core details (Target >= 7:1 AAA, Min 4.5:1 AA) */
  --text-secondary: ;    /* Subtitles, addresses, labels (Min 4.5:1 AA) */
  --text-on-accent: ;    /* Text placed inside primary CTA buttons */

  /* Accents & Borders */
  --accent-primary: ;    /* Primary buttons, icons, highlight dividers */
  --accent-subtle: ;     /* Soft highlight tint for active states */
  --border-subtle: ;     /* Card borders and timeline connectors */
  --motif-opacity: ;     /* Safe opacity cap (0.06–0.14) for background SVG patterns */
}
```

## 3. Master Themes Palette & Contrast Matrix (v1)

| Theme ID | Target Occasions | `--bg-page` | `--bg-surface` | `--text-primary` | `--text-secondary` | `--accent-primary` | `--text-on-accent` | Contrast Ratio (`primary` on `surface`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `minimalist-luxury` | Weddings, Engagements, Anniversaries | `#FAF8F5` | `#FFFFFF` | `#1F1A17` | `#5C534A` | `#9A7432` | `#FFFFFF` | **17.4 : 1 (AAA)** |
| `royal-traditional` | Traditional Weddings, Festive, Housewarming | `#2B0A10` | `#3F0F18` | `#F9EEDB` | `#DFC7A7` | `#E0B85C` | `#24080D` | **13.2 : 1 (AAA)** |
| `modern-dark` | Corporate Galas, Launches, Receptions | `#0A0A0C` | `#141418` | `#F5F5F7` | `#A8A8B3` | `#E5C158` | `#0A0A0C` | **17.1 : 1 (AAA)** |
| `vibrant-playful` | Birthdays, Baby Showers, Casual Celebrations | `#FFF6F8` | `#FFFFFF` | `#271538` | `#5E4B70` | `#D9386B` | `#FFFFFF` | **15.8 : 1 (AAA)** |

> **Note on Gold & Pastels:** Pure light gold (`#D4AF37`) fails contrast checks on white backgrounds (`~2.1:1`). On light surfaces (`minimalist-luxury`), AuraInvite uses **Antique Bronze-Gold (`#9A7432`)** for text/buttons (4.6:1 AA) and reserves bright gold strictly for hairline decorative borders and non-text flourishes.

## 4. Per-Event Surface Contrast Presets (`data-contrast`)
Admins can assign any event card to `inherit` (uses master theme) or pick a curated high-contrast preset:

| Preset ID | Best For | Surface Background | Primary Ink | Secondary Ink | Accent | Min Text Ratio |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `haldi-marigold` | Haldi, Daylight Festive | `#FFF5D6` | `#3D2200` | `#6E470B` | `#C77700` | 13.4 : 1 |
| `mehendi-emerald` | Mehendi, Garden Events | `#0E3328` | `#F5F2EA` | `#C7DBD2` | `#D9B25F` | 12.8 : 1 |
| `sangeet-midnight` | Sangeet, Cocktail, Gala | `#13162E` | `#F8F4EC` | `#C5C8E0` | `#E6B85C` | 15.9 : 1 |
| `crimson-ceremony` | Nikah, Pheras, Bridal | `#4D0F1B` | `#FDF3E3` | `#E5C8B0` | `#E8C168` | 11.7 : 1 |
| `ivory-elegance` | Reception, Formal Tea | `#FBF9F4` | `#1E1B18` | `#575049` | `#8F6B2D` | 16.5 : 1 |
| `pastel-blush` | Baby Shower, Birthday | `#FCEEF2` | `#331220` | `#6B3B4E` | `#B82E5D` | 13.1 : 1 |
| `pastel-sky` | Baby Shower, Naming | `#EDF6FC` | `#0F2940` | `#3E5C76` | `#1D6FA5` | 13.8 : 1 |
| `corporate-slate` | Keynotes, Launches | `#111827` | `#F9FAFB` | `#CBD5E1` | `#38BDF8` | 16.8 : 1 |

## 5. Photo, Gradient & Motif Background Contrast Rules
When a hero banner or event card uses a **background photograph**, **floral motif**, or **festive gradient**:
1. **Adaptive Scrim Overlay (`--bg-scrim`):** All text placed over imagery MUST sit above a directional linear gradient scrim (e.g., `linear-gradient(180deg, rgba(10,10,12,0.35) 0%, rgba(10,10,12,0.82) 100%)` for light text, or `rgba(255,255,255,0.88)` frosted glass card for dark text).
2. **Motif Opacity Cap:** Decorative SVG watermarks (mandalas, botanicals, confetti, geometric lines) are strictly capped at `opacity: 0.06` to `0.14` and rendered behind content with `pointer-events: none`.
3. **Automated Admin Contrast Guardrail:** If an Admin enters custom hex overrides, `src/lib/themes/contrast.ts` computes WCAG 2.1 relative luminance:
   - Automatically picks `#1A1A1A` or `#FAF9F6` as the default foreground ink.
   - Displays a live badge: **AAA (7.0+)**, **AA (4.5+)**, or **Low Contrast Warning (below 4.5)** with a one-click *"Auto-Fix Contrast"* button that darkens/lightens the foreground token until it passes 4.5:1.

## 6. Multi-Script Typography Pairing Matrix
All fonts load via `next/font/google` with `display: 'swap'` and explicit script subsets so Hindi and Bengali render cleanly without clipping matras/vowel marks:

| Theme Family | English Display | English Body | Hindi (Devanagari) | Bengali |
| :--- | :--- | :--- | :--- | :--- |
| `minimalist-luxury` | `Cormorant Garamond` | `Plus Jakarta Sans` | `Noto Serif Devanagari` | `Noto Serif Bengali` |
| `royal-traditional` | `Cinzel` / `Playfair Display` | `Lora` | `Rozha One` / `Tiro Devanagari Hindi` | `Tiro Bangla` |
| `modern-dark` | `Syne` / `Instrument Serif` | `Inter` | `Noto Sans Devanagari` | `Hind Siliguri` |
| `vibrant-playful` | `Fraunces` | `DM Sans` | `Baloo 2` | `Baloo Da 2` |

> **Line-Height Rule:** When `html[lang="hi"]` or `html[lang="bn"]` is active, automatically bump body `line-height` from `1.5` to `1.75` and display heading `line-height` from `1.15` to `1.35` to prevent vertical overlap of Indic diacritics.
