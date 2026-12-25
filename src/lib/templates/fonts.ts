export type FontCategory =
  | 'serif'
  | 'script'
  | 'display'
  | 'editorial'
  | 'sans'
  | 'heritage';

export interface FontPairing {
  id: string;
  label: string;
  category: FontCategory;
  displayFamily: string;
  displayFallback: string;
  displayWeight?: string;
  displayItalic?: boolean;
  bodyFamily: string;
  bodyFallback: string;
  displayCss: string;
  bodyCss: string;
  googleSpecs: string[];
  vibe: string;
}

export const FONT_PAIRINGS: FontPairing[] = [
  // --- SERIF (6) ---
  {
    id: 'cormorant-jakarta',
    label: 'Cormorant Garamond + Plus Jakarta Sans',
    category: 'serif',
    displayFamily: 'Cormorant Garamond',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Plus Jakarta Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Cormorant Garamond", Georgia, serif',
    bodyCss: '"Plus Jakarta Sans", system-ui, sans-serif',
    googleSpecs: ['Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400', 'Plus+Jakarta+Sans:wght@400;500;600;700'],
    vibe: 'Timeless Luxury',
  },
  {
    id: 'playfair-lato',
    label: 'Playfair Display + Lato',
    category: 'serif',
    displayFamily: 'Playfair Display',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Lato',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Playfair Display", Georgia, serif',
    bodyCss: '"Lato", system-ui, sans-serif',
    googleSpecs: ['Playfair+Display:ital,wght@0,500;0,700;1,400', 'Lato:wght@400;700'],
    vibe: 'Classic Editorial',
  },
  {
    id: 'bodoni-montserrat',
    label: 'Bodoni Moda + Montserrat',
    category: 'serif',
    displayFamily: 'Bodoni Moda',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Montserrat',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Bodoni Moda", Georgia, serif',
    bodyCss: '"Montserrat", system-ui, sans-serif',
    googleSpecs: ['Bodoni+Moda:ital,wght@0,500;0,700;1,400', 'Montserrat:wght@400;500;600'],
    vibe: 'Vogue High-Contrast',
  },
  {
    id: 'libre-baskerville-dm',
    label: 'Libre Baskerville + DM Sans',
    category: 'serif',
    displayFamily: 'Libre Baskerville',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'DM Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Libre Baskerville", Georgia, serif',
    bodyCss: '"DM Sans", system-ui, sans-serif',
    googleSpecs: ['Libre+Baskerville:ital,wght@0,400;0,700;1,400', 'DM+Sans:wght@400;500;700'],
    vibe: 'Heirloom Literary',
  },
  {
    id: 'eb-garamond-inter',
    label: 'EB Garamond + Inter',
    category: 'serif',
    displayFamily: 'EB Garamond',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Inter',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"EB Garamond", Georgia, serif',
    bodyCss: '"Inter", system-ui, sans-serif',
    googleSpecs: ['EB+Garamond:ital,wght@0,400;0,600;1,400', 'Inter:wght@400;500;600'],
    vibe: 'Refined Stationery',
  },
  {
    id: 'crimson-pro-work',
    label: 'Crimson Pro + Work Sans',
    category: 'serif',
    displayFamily: 'Crimson Pro',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Work Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Crimson Pro", Georgia, serif',
    bodyCss: '"Work Sans", system-ui, sans-serif',
    googleSpecs: ['Crimson+Pro:ital,wght@0,500;0,700;1,400', 'Work+Sans:wght@400;500;600'],
    vibe: 'Bookish Warmth',
  },

  // --- SCRIPT / CALLIGRAPHY (6) ---
  {
    id: 'great-vibes-lora',
    label: 'Great Vibes + Lora',
    category: 'script',
    displayFamily: 'Great Vibes',
    displayFallback: 'cursive',
    bodyFamily: 'Lora',
    bodyFallback: 'Georgia, serif',
    displayCss: '"Great Vibes", cursive',
    bodyCss: '"Lora", Georgia, serif',
    googleSpecs: ['Great+Vibes', 'Lora:wght@400;500;600'],
    vibe: 'Grand Calligraphy',
  },
  {
    id: 'alex-brush-raleway',
    label: 'Alex Brush + Raleway',
    category: 'script',
    displayFamily: 'Alex Brush',
    displayFallback: 'cursive',
    bodyFamily: 'Raleway',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Alex Brush", cursive',
    bodyCss: '"Raleway", system-ui, sans-serif',
    googleSpecs: ['Alex+Brush', 'Raleway:wght@400;500;600'],
    vibe: 'Romantic Brush',
  },
  {
    id: 'pinyon-cormorant',
    label: 'Pinyon Script + Cormorant Garamond',
    category: 'script',
    displayFamily: 'Pinyon Script',
    displayFallback: 'cursive',
    bodyFamily: 'Cormorant Garamond',
    bodyFallback: 'Georgia, serif',
    displayCss: '"Pinyon Script", cursive',
    bodyCss: '"Cormorant Garamond", Georgia, serif',
    googleSpecs: ['Pinyon+Script', 'Cormorant+Garamond:wght@400;500;600'],
    vibe: 'Parisian Wax Seal',
  },
  {
    id: 'sacramento-jost',
    label: 'Sacramento + Jost',
    category: 'script',
    displayFamily: 'Sacramento',
    displayFallback: 'cursive',
    bodyFamily: 'Jost',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Sacramento", cursive',
    bodyCss: '"Jost", system-ui, sans-serif',
    googleSpecs: ['Sacramento', 'Jost:wght@400;500;600'],
    vibe: 'Breezy Minimal Script',
  },
  {
    id: 'parisienne-spectral',
    label: 'Parisienne + Spectral',
    category: 'script',
    displayFamily: 'Parisienne',
    displayFallback: 'cursive',
    bodyFamily: 'Spectral',
    bodyFallback: 'Georgia, serif',
    displayCss: '"Parisienne", cursive',
    bodyCss: '"Spectral", Georgia, serif',
    googleSpecs: ['Parisienne', 'Spectral:wght@400;500;600'],
    vibe: 'Vintage Love Letter',
  },
  {
    id: 'dancing-nunito',
    label: 'Dancing Script + Nunito Sans',
    category: 'script',
    displayFamily: 'Dancing Script',
    displayFallback: 'cursive',
    bodyFamily: 'Nunito Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Dancing Script", cursive',
    bodyCss: '"Nunito Sans", system-ui, sans-serif',
    googleSpecs: ['Dancing+Script:wght@500;700', 'Nunito+Sans:wght@400;600;700'],
    vibe: 'Joyful Handwritten',
  },

  // --- HERITAGE / ROYAL INDIAN (4) ---
  {
    id: 'cinzel-lora',
    label: 'Cinzel + Lora',
    category: 'heritage',
    displayFamily: 'Cinzel',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Lora',
    bodyFallback: 'Georgia, serif',
    displayCss: '"Cinzel", Georgia, serif',
    bodyCss: '"Lora", Georgia, serif',
    googleSpecs: ['Cinzel:wght@500;600;700', 'Lora:wght@400;500;600'],
    vibe: 'Imperial Palace',
  },
  {
    id: 'cinzel-dec-cormorant',
    label: 'Cinzel Decorative + Cormorant Garamond',
    category: 'heritage',
    displayFamily: 'Cinzel Decorative',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Cormorant Garamond',
    bodyFallback: 'Georgia, serif',
    displayCss: '"Cinzel Decorative", Georgia, serif',
    bodyCss: '"Cormorant Garamond", Georgia, serif',
    googleSpecs: ['Cinzel+Decorative:wght@400;700', 'Cormorant+Garamond:wght@400;500;600'],
    vibe: 'Maharaja Crest',
  },
  {
    id: 'marcellus-jost',
    label: 'Marcellus + Jost',
    category: 'heritage',
    displayFamily: 'Marcellus',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Jost',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Marcellus", Georgia, serif',
    bodyCss: '"Jost", system-ui, sans-serif',
    googleSpecs: ['Marcellus', 'Jost:wght@400;500;600'],
    vibe: 'Temple Carved',
  },
  {
    id: 'prata-jakarta',
    label: 'Prata + Plus Jakarta Sans',
    category: 'heritage',
    displayFamily: 'Prata',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Plus Jakarta Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Prata", Georgia, serif',
    bodyCss: '"Plus Jakarta Sans", system-ui, sans-serif',
    googleSpecs: ['Prata', 'Plus+Jakarta+Sans:wght@400;500;600'],
    vibe: 'Jewel Inlaid',
  },

  // --- DISPLAY / ART DECO (4) ---
  {
    id: 'poiret-josefin',
    label: 'Poiret One + Josefin Sans',
    category: 'display',
    displayFamily: 'Poiret One',
    displayFallback: 'sans-serif',
    bodyFamily: 'Josefin Sans',
    bodyFallback: 'sans-serif',
    displayCss: '"Poiret One", sans-serif',
    bodyCss: '"Josefin Sans", sans-serif',
    googleSpecs: ['Poiret+One', 'Josefin+Sans:wght@400;500;600'],
    vibe: 'Gatsby Art Deco',
  },
  {
    id: 'yeseva-dm',
    label: 'Yeseva One + DM Sans',
    category: 'display',
    displayFamily: 'Yeseva One',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'DM Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Yeseva One", Georgia, serif',
    bodyCss: '"DM Sans", system-ui, sans-serif',
    googleSpecs: ['Yeseva+One', 'DM+Sans:wght@400;500;700'],
    vibe: 'Bold Festive Poster',
  },
  {
    id: 'abril-raleway',
    label: 'Abril Fatface + Raleway',
    category: 'display',
    displayFamily: 'Abril Fatface',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Raleway',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Abril Fatface", Georgia, serif',
    bodyCss: '"Raleway", system-ui, sans-serif',
    googleSpecs: ['Abril+Fatface', 'Raleway:wght@400;500;600'],
    vibe: 'Retro Glam',
  },
  {
    id: 'fraunces-dm',
    label: 'Fraunces + DM Sans',
    category: 'display',
    displayFamily: 'Fraunces',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'DM Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Fraunces", Georgia, serif',
    bodyCss: '"DM Sans", system-ui, sans-serif',
    googleSpecs: ['Fraunces:ital,wght@0,400;0,600;0,700;1,400', 'DM+Sans:wght@400;500;700'],
    vibe: 'Playful Soft Serif',
  },

  // --- EDITORIAL (4) ---
  {
    id: 'italiana-montserrat',
    label: 'Italiana + Montserrat',
    category: 'editorial',
    displayFamily: 'Italiana',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Montserrat',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Italiana", Georgia, serif',
    bodyCss: '"Montserrat", system-ui, sans-serif',
    googleSpecs: ['Italiana', 'Montserrat:wght@400;500;600'],
    vibe: 'Milan Fashion',
  },
  {
    id: 'instrument-inter',
    label: 'Instrument Serif + Inter',
    category: 'editorial',
    displayFamily: 'Instrument Serif',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Inter',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Instrument Serif", Georgia, serif',
    bodyCss: '"Inter", system-ui, sans-serif',
    googleSpecs: ['Instrument+Serif:ital@0;1', 'Inter:wght@400;500;600'],
    vibe: 'Modern Editorial',
  },
  {
    id: 'tenor-work',
    label: 'Tenor Sans + Work Sans',
    category: 'editorial',
    displayFamily: 'Tenor Sans',
    displayFallback: 'system-ui, sans-serif',
    bodyFamily: 'Work Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Tenor Sans", system-ui, sans-serif',
    bodyCss: '"Work Sans", system-ui, sans-serif',
    googleSpecs: ['Tenor+Sans', 'Work+Sans:wght@400;500;600'],
    vibe: 'Gallery Poster',
  },
  {
    id: 'dm-serif-jakarta',
    label: 'DM Serif Display + Plus Jakarta Sans',
    category: 'editorial',
    displayFamily: 'DM Serif Display',
    displayFallback: 'Georgia, serif',
    bodyFamily: 'Plus Jakarta Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"DM Serif Display", Georgia, serif',
    bodyCss: '"Plus Jakarta Sans", system-ui, sans-serif',
    googleSpecs: ['DM+Serif+Display:ital@0;1', 'Plus+Jakarta+Sans:wght@400;500;600'],
    vibe: 'Magazine Cover',
  },

  // --- SANS / MODERN (4) ---
  {
    id: 'syne-inter',
    label: 'Syne + Inter',
    category: 'sans',
    displayFamily: 'Syne',
    displayFallback: 'system-ui, sans-serif',
    bodyFamily: 'Inter',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Syne", system-ui, sans-serif',
    bodyCss: '"Inter", system-ui, sans-serif',
    googleSpecs: ['Syne:wght@500;700;800', 'Inter:wght@400;500;600'],
    vibe: 'Avant-Garde Summit',
  },
  {
    id: 'space-grotesk-dm',
    label: 'Space Grotesk + DM Sans',
    category: 'sans',
    displayFamily: 'Space Grotesk',
    displayFallback: 'system-ui, sans-serif',
    bodyFamily: 'DM Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Space Grotesk", system-ui, sans-serif',
    bodyCss: '"DM Sans", system-ui, sans-serif',
    googleSpecs: ['Space+Grotesk:wght@500;700', 'DM+Sans:wght@400;500;700'],
    vibe: 'Tech Minimal',
  },
  {
    id: 'outfit-jakarta',
    label: 'Outfit + Plus Jakarta Sans',
    category: 'sans',
    displayFamily: 'Outfit',
    displayFallback: 'system-ui, sans-serif',
    bodyFamily: 'Plus Jakarta Sans',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Outfit", system-ui, sans-serif',
    bodyCss: '"Plus Jakarta Sans", system-ui, sans-serif',
    googleSpecs: ['Outfit:wght@500;600;700', 'Plus+Jakarta+Sans:wght@400;500;600'],
    vibe: 'Crisp Geometric',
  },
  {
    id: 'josefin-montserrat',
    label: 'Josefin Sans + Montserrat',
    category: 'sans',
    displayFamily: 'Josefin Sans',
    displayFallback: 'system-ui, sans-serif',
    bodyFamily: 'Montserrat',
    bodyFallback: 'system-ui, sans-serif',
    displayCss: '"Josefin Sans", system-ui, sans-serif',
    bodyCss: '"Montserrat", system-ui, sans-serif',
    googleSpecs: ['Josefin+Sans:wght@400;600;700', 'Montserrat:wght@400;500;600'],
    vibe: 'Airy Contemporary',
  },
];

export const FONT_PAIRING_MAP = new Map(FONT_PAIRINGS.map((p) => [p.id, p]));

export const FONT_CATEGORY_LABELS: Record<FontCategory, string> = {
  serif: 'Serif',
  script: 'Script / Calligraphy',
  heritage: 'Royal Heritage',
  display: 'Display / Deco',
  editorial: 'Editorial',
  sans: 'Modern Sans',
};

/**
 * Builds a deduplicated Google Fonts CSS2 stylesheet URL for a list of pairing IDs.
 */
export function buildGoogleFontsUrl(pairings: FontPairing[]): string | null {
  const unique = new Set<string>();
  for (const p of pairings) {
    for (const s of p.googleSpecs) {
      unique.add(s);
    }
  }
  if (unique.size === 0) return null;
  const query = Array.from(unique)
    .map((s) => `family=${s}`)
    .join('&');
  return `https://fonts.googleapis.com/css2?${query}&display=swap`;
}
