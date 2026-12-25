import {
  autoFixContrast,
  getContrastRatio,
  hexToRgba,
  pickBestInk,
} from '@/lib/themes/contrast';
import type { InvitationCategory, MasterThemeId, MotifStyle } from '@/types/invitation';
import { FONT_PAIRINGS, FONT_PAIRING_MAP } from './fonts';
import type {
  InvitationTemplate,
  TemplateCollectionId,
  TemplateCollectionMeta,
  TemplateLayoutId,
  TemplateMotifId,
} from './types';

export const TEMPLATE_COLLECTIONS: TemplateCollectionMeta[] = [
  {
    id: 'royal-palace',
    name: 'Royal Indian Palace',
    description: 'Jewel tones, heritage arches, temple gold & heirloom mandalas.',
    category: 'wedding',
  },
  {
    id: 'minimal-luxury',
    name: 'Minimalist & Quiet Luxury',
    description: 'Warm ivory linens, soft taupe stationery & restrained serif poise.',
    category: 'wedding',
  },
  {
    id: 'script-romance',
    name: 'Script & Calligraphy',
    description: 'Flowing handwritten names, soft blush & poetic love-letter frames.',
    category: 'wedding',
  },
  {
    id: 'modern-dark',
    name: 'Modern Dark & Editorial',
    description: 'Obsidian velvet, champagne brass, dramatic magazine typography.',
    category: 'wedding',
  },
  {
    id: 'art-deco-vintage',
    name: 'Art Deco & Vintage',
    description: 'Gatsby geometry, Victorian heirlooms, wax seals & embossed borders.',
    category: 'wedding',
  },
  {
    id: 'floral-coastal',
    name: 'Floral, Garden & Coastal',
    description: 'Botanical blooms, Amalfi lemons, Santorini blues & sunlit villas.',
    category: 'wedding',
  },
  {
    id: 'festive-cultural',
    name: 'Festive & Cultural',
    description: 'Diwali, Durga Puja, Eid, Holi, Onam, Christmas & sacred gatherings.',
    category: 'social_festive',
  },
  {
    id: 'milestones-playful',
    name: 'Milestones & Playful',
    description: 'Birthdays, baby showers, anniversaries, graduations & housewarmings.',
    category: 'milestone',
  },
  {
    id: 'corporate-gala',
    name: 'Corporate, Galas & Launches',
    description: 'Keynotes, black-tie awards, venture summits & gallery openings.',
    category: 'corporate',
  },
];

interface RawSpec {
  name: string;
  tagline: string;
  bgPage: string;
  bgSurface: string;
  accent: string;
  fontId: string;
  layout: TemplateLayoutId;
  motif: TemplateMotifId;
  isDark?: boolean;
  tags: string[];
  sampleTitle?: string;
  sampleEyebrow?: string;
  sampleDate?: string;
}

const LAYOUT_LIST: TemplateLayoutId[] = [
  'arch',
  'double-frame',
  'minimal-card',
  'editorial-split',
  'classic-poster',
  'geometric-grid',
  'ribbon-crest',
  'ticket-pass',
  'circular-seal',
  'scallop-border',
  'diagonal-band',
  'full-border',
];

export const LAYOUT_LABELS: Record<TemplateLayoutId, string> = {
  arch: 'Palace Arch',
  'double-frame': 'Double Frame',
  'minimal-card': 'Minimal Card',
  'editorial-split': 'Editorial Band',
  'classic-poster': 'Classic Poster',
  'geometric-grid': 'Geometric Grid',
  'ribbon-crest': 'Ribbon Crest',
  'ticket-pass': 'Ticket Pass',
  'circular-seal': 'Monogram Seal',
  'scallop-border': 'Scallop Border',
  'diagonal-band': 'Diagonal Accent',
  'full-border': 'Full Border',
};

function mapMotifStyle(m: TemplateMotifId): MotifStyle {
  if (m === 'floral' || m === 'mandala' || m === 'botanical' || m === 'arch-jali') return 'floral';
  if (m === 'geometric' || m === 'art-deco') return 'geometric';
  if (m === 'confetti' || m === 'stars') return 'confetti';
  if (m === 'minimal-frame') return 'minimal-frame';
  return 'none';
}

function buildSample(
  collection: TemplateCollectionId,
  spec: RawSpec
): InvitationTemplate['sample'] {
  if (collection === 'corporate-gala') {
    return {
      eyebrow: spec.sampleEyebrow ?? 'Invitation-Only Forum',
      title: spec.sampleTitle ?? 'Apex Vision 2027',
      subtitle: 'Keynotes, executive dialogue & evening reception',
      dateSummary: spec.sampleDate ?? '18 Nov 2027 • Bengaluru',
      hostLine: 'Presented by Apex Global',
      monogram: (spec.sampleTitle ?? 'AV').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase(),
      events: [
        { event_type: 'keynote', title: 'Opening Keynote', venue: 'Grand Auditorium', dressCode: 'Business Formal', dateOffsetDays: 0 },
        { event_type: 'gala', title: 'Executive Dinner', venue: 'Skyline Ballroom', dressCode: 'Black Tie Optional', dateOffsetDays: 0 },
      ],
    };
  }
  if (collection === 'festive-cultural') {
    return {
      eyebrow: spec.sampleEyebrow ?? 'Warm Festive Greetings',
      title: spec.sampleTitle ?? 'The Kapoor Soirée',
      subtitle: 'Lights, music, delicacies & joyful togetherness',
      dateSummary: spec.sampleDate ?? '08 Nov 2027 • New Delhi',
      hostLine: 'Hosted with warmth by the Family',
      monogram: (spec.sampleTitle ?? 'KS').split(/\s+/).filter((w) => w.toLowerCase() !== 'the').slice(0, 2).map((w) => w[0]).join('').toUpperCase(),
      events: [
        { event_type: 'puja', title: 'Traditional Ceremony', venue: 'Inner Courtyard', dressCode: 'Festive Heritage', dateOffsetDays: 0 },
        { event_type: 'feast', title: 'Royal Dinner & Music', venue: 'Terrace Lawn', dressCode: 'Festive Chic', dateOffsetDays: 0 },
      ],
    };
  }
  if (collection === 'milestones-playful') {
    return {
      eyebrow: spec.sampleEyebrow ?? 'Let’s Celebrate Together',
      title: spec.sampleTitle ?? 'Maya Turns Thirty',
      subtitle: 'Brunch, champagne toasts & dancing under the lights',
      dateSummary: spec.sampleDate ?? '22 Aug 2027 • Mumbai',
      hostLine: 'Hosted by Friends & Family',
      monogram: (spec.sampleTitle ?? 'M3').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase(),
      events: [
        { event_type: 'brunch', title: 'Celebration Brunch', venue: 'Glasshouse Conservatory', dressCode: 'Chic & Festive', dateOffsetDays: 0 },
        { event_type: 'party', title: 'Evening After-Party', venue: 'Rooftop Lounge', dressCode: 'Sparkle & Smart', dateOffsetDays: 0 },
      ],
    };
  }
  const weddingNames = spec.sampleTitle ?? 'Ananya & Kabir';
  const parts = weddingNames.split(/&|\band\b/i).map((s) => s.trim()).filter(Boolean);
  const monogram =
    parts.length >= 2
      ? `${parts[0][0]}&${parts[1][0]}`.toUpperCase()
      : weddingNames.slice(0, 2).toUpperCase();
  return {
    eyebrow: spec.sampleEyebrow ?? 'Together with their families',
    title: weddingNames,
    subtitle: 'Request the honour of your presence at their wedding',
    dateSummary: spec.sampleDate ?? '14 Feb 2027 • Udaipur',
    hostLine: 'Hosted with love by both families',
    monogram,
    events: [
      { event_type: 'haldi', title: 'Haldi & Mehendi', venue: 'Courtyard Lawn', dressCode: 'Festive Colours', dateOffsetDays: 0 },
      { event_type: 'ceremony', title: 'Wedding Ceremony', venue: 'Grand Pavilion', dressCode: 'Traditional Formal', dateOffsetDays: 1 },
      { event_type: 'reception', title: 'Reception Gala', venue: 'Palace Ballroom', dressCode: 'Black Tie / Ethnic', dateOffsetDays: 2 },
    ],
  };
}

function hydrate(
  collection: TemplateCollectionId,
  category: InvitationCategory,
  masterTheme: MasterThemeId,
  raws: RawSpec[]
): InvitationTemplate[] {
  return raws.map((r, i) => {
    const id = `${collection}-${String(i + 1).padStart(2, '0')}-${r.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}`;

    const isDark = r.isDark ?? getContrastRatio('#FFFFFF', r.bgSurface) >= 5.5;
    const textPrimary = pickBestInk(r.bgSurface, '#1A1614', '#FBF7EE');
    const secondaryBase = isDark ? '#D9CFC0' : '#574B42';
    const textSecondary = autoFixContrast(secondaryBase, r.bgSurface, 4.6);

    // Ensure accent is legible against surface as text when used in eyebrow
    const safeAccent =
      getContrastRatio(r.accent, r.bgSurface) >= 3.2
        ? r.accent
        : autoFixContrast(r.accent, r.bgSurface, 3.5);

    const bestOnAccent = pickBestInk(safeAccent, '#191410', '#FFFFFF');
    const finalAccent =
      getContrastRatio(bestOnAccent, safeAccent) >= 4.5
        ? safeAccent
        : autoFixContrast(safeAccent, bestOnAccent, 4.6);

    const bgElevated = isDark
      ? hexToRgba(textPrimary, 0.08)
      : hexToRgba(finalAccent, 0.09);
    const borderSubtle = isDark
      ? hexToRgba(finalAccent, 0.34)
      : hexToRgba(finalAccent, 0.32);

    const pairing = FONT_PAIRING_MAP.get(r.fontId) ?? FONT_PAIRINGS[i % FONT_PAIRINGS.length];

    return {
      id,
      name: r.name,
      tagline: r.tagline,
      collection,
      category,
      masterTheme,
      layout: r.layout,
      motif: r.motif,
      baseMotifStyle: mapMotifStyle(r.motif),
      isDark,
      fontPairing: pairing,
      fontCategory: pairing.category,
      palette: {
        bgPage: r.bgPage,
        bgSurface: r.bgSurface,
        bgElevated,
        textPrimary,
        textSecondary,
        accentPrimary: finalAccent,
        textOnAccent: pickBestInk(finalAccent, '#191410', '#FFFFFF'),
        borderSubtle,
      },
      contrastRatio: getContrastRatio(textPrimary, r.bgSurface),
      ctaContrastRatio: getContrastRatio(
        pickBestInk(finalAccent, '#191410', '#FFFFFF'),
        finalAccent
      ),
      sample: buildSample(collection, r),
      tags: r.tags,
    };
  });
}

// ---------------------------------------------------------------------------
// 9 Curated Collections × 12 Distinct Designs = 108 Templates
// ---------------------------------------------------------------------------

const ROYAL_PALACE: RawSpec[] = [
  { name: 'Udaipur Lake Palace', tagline: 'Cream marble & vermilion gold', bgPage: '#FBF6EC', bgSurface: '#FFFDF8', accent: '#7B1E2A', fontId: 'cinzel-lora', layout: 'arch', motif: 'arch-jali', tags: ['udaipur', 'palace', 'maroon', 'cream'], sampleTitle: 'Ananya & Vikramaditya' },
  { name: 'Jaipur Hawa Mahal', tagline: 'Rose sandstone & antique brass', bgPage: '#F6E8E4', bgSurface: '#FFF8F5', accent: '#8E3538', fontId: 'cinzel-dec-cormorant', layout: 'double-frame', motif: 'mandala', tags: ['jaipur', 'pink', 'heritage'], sampleTitle: 'Meera & Devraj' },
  { name: 'Jodhpur Royal Indigo', tagline: 'Deep blue city & molten gold', bgPage: '#0C1B33', bgSurface: '#13284A', accent: '#E4BC62', fontId: 'cinzel-lora', layout: 'arch', motif: 'arch-jali', isDark: true, tags: ['jodhpur', 'navy', 'gold', 'dark'], sampleTitle: 'Kavya & Ranveer' },
  { name: 'Mysore Silk Durbar', tagline: 'Regal plum & woven zari', bgPage: '#2B0C20', bgSurface: '#3D132E', accent: '#E9C36B', fontId: 'marcellus-jost', layout: 'full-border', motif: 'mandala', isDark: true, tags: ['mysore', 'purple', 'zari', 'silk'], sampleTitle: 'Divya & Arjun' },
  { name: 'Mughal Emerald Court', tagline: 'Deep emerald & kundan filigree', bgPage: '#0A261E', bgSurface: '#10362B', accent: '#DFBA63', fontId: 'cinzel-dec-cormorant', layout: 'arch', motif: 'floral', isDark: true, tags: ['emerald', 'mughal', 'nikah', 'green'], sampleTitle: 'Zara & Ayaan' },
  { name: 'Banaras Brocade', tagline: 'Sacred sindoor & temple gold', bgPage: '#3D0B12', bgSurface: '#52101A', accent: '#F0C969', fontId: 'prata-jakarta', layout: 'ribbon-crest', motif: 'mandala', isDark: true, tags: ['banaras', 'red', 'sindoor', 'traditional'], sampleTitle: 'Riya & Siddharth' },
  { name: 'Bengal Zamindar', tagline: 'Ivory linen & crimson alta', bgPage: '#FCF6EF', bgSurface: '#FFFFFF', accent: '#8F1926', fontId: 'cormorant-jakarta', layout: 'double-frame', motif: 'floral', tags: ['bengali', 'kolkata', 'alta', 'white'], sampleTitle: 'Sohini & Ritwik' },
  { name: 'Hyderabad Nizam', tagline: 'Onyx velvet & diamond pearl', bgPage: '#111219', bgSurface: '#1B1D29', accent: '#DFBF72', fontId: 'cinzel-lora', layout: 'circular-seal', motif: 'art-deco', isDark: true, tags: ['hyderabad', 'nizam', 'dark', 'pearl'], sampleTitle: 'Sana & Farhan' },
  { name: 'Kashmir Saffron', tagline: 'Warm saffron cream & walnut ink', bgPage: '#FCF5E8', bgSurface: '#FFFDF7', accent: '#9A5B13', fontId: 'playfair-lato', layout: 'scallop-border', motif: 'botanical', tags: ['kashmir', 'saffron', 'warm', 'cream'], sampleTitle: 'Inaya & Kabir' },
  { name: 'Tanjore Temple Gold', tagline: 'Burnished bronze & sandalwood', bgPage: '#26180E', bgSurface: '#362214', accent: '#E8C268', fontId: 'marcellus-jost', layout: 'full-border', motif: 'mandala', isDark: true, tags: ['south-indian', 'tanjore', 'bronze', 'temple'], sampleTitle: 'Lakshmi & Karthik' },
  { name: 'Maratha Peshwa', tagline: 'Warm ivory & saffron-burgundy', bgPage: '#FBF4EA', bgSurface: '#FFFFFF', accent: '#8C3B0E', fontId: 'prata-jakarta', layout: 'classic-poster', motif: 'minimal-frame', tags: ['pune', 'maratha', 'maharashtrian', 'gold'], sampleTitle: 'Aditi & Pranav' },
  { name: 'Peacock Courtyard', tagline: 'Teal majesty & antique brass', bgPage: '#0B2B30', bgSurface: '#113C43', accent: '#E3BE62', fontId: 'cinzel-lora', layout: 'arch', motif: 'floral', isDark: true, tags: ['peacock', 'teal', 'sangeet', 'jewel'], sampleTitle: 'Naina & Aditya' },
];

const MINIMAL_LUXURY: RawSpec[] = [
  { name: 'Alabaster Letterpress', tagline: 'Pure white cotton & bronze serif', bgPage: '#FAF8F5', bgSurface: '#FFFFFF', accent: '#7D5E29', fontId: 'cormorant-jakarta', layout: 'minimal-card', motif: 'minimal-frame', tags: ['minimal', 'ivory', 'white', 'luxury'], sampleTitle: 'Elena & Aarav' },
  { name: 'Warm Linen Press', tagline: 'Soft oatmeal paper & espresso ink', bgPage: '#F3ECE2', bgSurface: '#FCF9F4', accent: '#6B4F35', fontId: 'eb-garamond-inter', layout: 'double-frame', motif: 'none', tags: ['linen', 'beige', 'neutral', 'calm'], sampleTitle: 'Tara & Rohan' },
  { name: 'Sage Whisper', tagline: 'Muted eucalyptus & stone serif', bgPage: '#EEF1EC', bgSurface: '#F9FBF8', accent: '#445C46', fontId: 'libre-baskerville-dm', layout: 'editorial-split', motif: 'botanical', tags: ['sage', 'green', 'soft', 'organic'], sampleTitle: 'Maya & Nikhil' },
  { name: 'Champagne Pearl', tagline: 'Luminous pearl & muted gold', bgPage: '#F9F4EB', bgSurface: '#FFFFFF', accent: '#876938', fontId: 'italiana-montserrat', layout: 'circular-seal', motif: 'minimal-frame', tags: ['champagne', 'pearl', 'bridal'], sampleTitle: 'Isha & Aryan' },
  { name: 'Gallery White', tagline: 'Swiss whitespace & crisp type', bgPage: '#F5F5F4', bgSurface: '#FFFFFF', accent: '#292524', fontId: 'instrument-inter', layout: 'minimal-card', motif: 'none', tags: ['swiss', 'modern', 'monochrome'], sampleTitle: 'Claire & Neel' },
  { name: 'Sand Dune Atelier', tagline: 'Desert warmth & terracotta line', bgPage: '#F4EAE0', bgSurface: '#FCF8F3', accent: '#8C4E32', fontId: 'tenor-work', layout: 'diagonal-band', motif: 'none', tags: ['sand', 'terracotta', 'boho'], sampleTitle: 'Sia & Ishaan' },
  { name: 'Olive Grove', tagline: 'Mediterranean calm & olive ink', bgPage: '#F1F2EA', bgSurface: '#FCFDF9', accent: '#505A2B', fontId: 'crimson-pro-work', layout: 'full-border', motif: 'botanical', tags: ['olive', 'tuscany', 'rustic'], sampleTitle: 'Nora & Rishi' },
  { name: 'Espresso Minimal', tagline: 'Rich cream canvas & cocoa accent', bgPage: '#EFEAE4', bgSurface: '#FDFBF9', accent: '#4E3426', fontId: 'bodoni-montserrat', layout: 'classic-poster', motif: 'none', tags: ['espresso', 'brown', 'editorial'], sampleTitle: 'Diya & Samar' },
  { name: 'Slate Mist', tagline: 'Cool architectural stone & navy', bgPage: '#EDF0F4', bgSurface: '#FFFFFF', accent: '#2F435A', fontId: 'dm-serif-jakarta', layout: 'geometric-grid', motif: 'none', tags: ['slate', 'cool', 'blue-grey'], sampleTitle: 'Rhea & Kabir' },
  { name: 'Parchment Archive', tagline: 'Aged book paper & sepia stamp', bgPage: '#F2E7D3', bgSurface: '#FAF4E8', accent: '#6E4A24', fontId: 'libre-baskerville-dm', layout: 'ribbon-crest', motif: 'minimal-frame', tags: ['parchment', 'vintage', 'sepia'], sampleTitle: 'Anika & Vikram' },
  { name: 'Porcelain Blue', tagline: 'Fine china white & delft ink', bgPage: '#F2F6FA', bgSurface: '#FFFFFF', accent: '#1F4B7A', fontId: 'cormorant-jakarta', layout: 'double-frame', motif: 'floral', tags: ['porcelain', 'blue', 'toile'], sampleTitle: 'Aisha & Dev' },
  { name: 'Muted Blush Linen', tagline: 'Whisper pink & deep rosewood', bgPage: '#F8EFF0', bgSurface: '#FFFCFC', accent: '#7E3F4B', fontId: 'eb-garamond-inter', layout: 'scallop-border', motif: 'none', tags: ['blush', 'subtle', 'romantic'], sampleTitle: 'Kiara & Vihaan' },
];

const SCRIPT_ROMANCE: RawSpec[] = [
  { name: 'Parisian Love Letter', tagline: 'Flowing wax-seal calligraphy', bgPage: '#FAF4EE', bgSurface: '#FFFFFF', accent: '#8E3845', fontId: 'pinyon-cormorant', layout: 'double-frame', motif: 'floral', tags: ['paris', 'calligraphy', 'script', 'wax-seal'], sampleTitle: 'Amélie & Arjun' },
  { name: 'Velvet Rose Script', tagline: 'Romantic brush over blush cream', bgPage: '#FCF1F3', bgSurface: '#FFFBFD', accent: '#9B2D52', fontId: 'great-vibes-lora', layout: 'arch', motif: 'floral', tags: ['rose', 'blush', 'script', 'romantic'], sampleTitle: 'Zoya & Vivaan' },
  { name: 'Lavender Mist Vows', tagline: 'Soft lilac paper & plum ink', bgPage: '#F4F0FA', bgSurface: '#FFFFFF', accent: '#5B3A82', fontId: 'alex-brush-raleway', layout: 'scallop-border', motif: 'botanical', tags: ['lavender', 'purple', 'script', 'garden'], sampleTitle: 'Megha & Kunal' },
  { name: 'Golden Ink Suite', tagline: 'Calligraphy bathed in honey gold', bgPage: '#FBF6EB', bgSurface: '#FFFFFF', accent: '#8C621C', fontId: 'great-vibes-lora', layout: 'circular-seal', motif: 'minimal-frame', tags: ['gold', 'script', 'luxury'], sampleTitle: 'Shanaya & Reyansh' },
  { name: 'Tuscan Vineyard', tagline: 'Merlot script & sunlit cream', bgPage: '#F8F1EA', bgSurface: '#FFFDFB', accent: '#6B2230', fontId: 'parisienne-spectral', layout: 'ribbon-crest', motif: 'botanical', tags: ['vineyard', 'wine', 'italy', 'script'], sampleTitle: 'Sofia & Neel' },
  { name: 'Peony Garden', tagline: 'Pastel petals & flowing ink', bgPage: '#FDF0F4', bgSurface: '#FFFFFF', accent: '#A8325A', fontId: 'dancing-nunito', layout: 'full-border', motif: 'floral', tags: ['peony', 'pink', 'floral', 'script'], sampleTitle: 'Navya & Aarush' },
  { name: 'Moonlight Waltz', tagline: 'Midnight ink with silver script', bgPage: '#131729', bgSurface: '#1B2038', accent: '#DFC589', fontId: 'pinyon-cormorant', layout: 'arch', motif: 'stars', isDark: true, tags: ['moonlight', 'navy', 'dark', 'script'], sampleTitle: 'Ishita & Darsh' },
  { name: 'Wildflower Script', tagline: 'Pressed meadow & forest serif', bgPage: '#F4F7F0', bgSurface: '#FFFFFF', accent: '#3D5F3D', fontId: 'sacramento-jost', layout: 'minimal-card', motif: 'botanical', tags: ['wildflower', 'boho', 'green', 'script'], sampleTitle: 'Aanya & Shaurya' },
  { name: 'Dusty Mauve', tagline: 'Muted plum haze & silk script', bgPage: '#F3EDF2', bgSurface: '#FDFBFC', accent: '#6E3B59', fontId: 'alex-brush-raleway', layout: 'editorial-split', motif: 'minimal-frame', tags: ['mauve', 'dusty', 'script'], sampleTitle: 'Vanya & Dhruv' },
  { name: 'Swan Lake Ivory', tagline: 'Delicate pearl & soft charcoal', bgPage: '#F7F6F2', bgSurface: '#FFFFFF', accent: '#4B4843', fontId: 'pinyon-cormorant', layout: 'classic-poster', motif: 'none', tags: ['swan', 'classic', 'white', 'script'], sampleTitle: 'Simran & Kabir' },
  { name: 'Honeyed Whisper', tagline: 'Amber warmth & airy cursive', bgPage: '#FBF3E4', bgSurface: '#FFFDF8', accent: '#8F5A12', fontId: 'sacramento-jost', layout: 'diagonal-band', motif: 'confetti', tags: ['amber', 'warm', 'script'], sampleTitle: 'Pari & Ayaan' },
  { name: 'Pressed Rosewater', tagline: 'Fine botanical ink on vellum', bgPage: '#FBF0EC', bgSurface: '#FFFFFF', accent: '#8F3F34', fontId: 'parisienne-spectral', layout: 'double-frame', motif: 'floral', tags: ['vellum', 'rosewater', 'script'], sampleTitle: 'Mira & Vedant' },
];

const MODERN_DARK: RawSpec[] = [
  { name: 'Obsidian Gold', tagline: 'Pure matte black & amber brass', bgPage: '#0A0A0C', bgSurface: '#141418', accent: '#E5C158', fontId: 'instrument-inter', layout: 'minimal-card', motif: 'geometric', isDark: true, tags: ['obsidian', 'black', 'gold', 'dark'], sampleTitle: 'Aarav & Rhea' },
  { name: 'Midnight Noir', tagline: 'Deep ink cinema & chalk serif', bgPage: '#0E0F12', bgSurface: '#181A20', accent: '#E2E4EC', fontId: 'bodoni-montserrat', layout: 'classic-poster', motif: 'none', isDark: true, tags: ['noir', 'cinema', 'monochrome', 'dark'], sampleTitle: 'Tara & Vikram' },
  { name: 'Velvet Plum Noir', tagline: 'Dark aubergine & champagne', bgPage: '#190C1C', bgSurface: '#26132A', accent: '#E6C37A', fontId: 'italiana-montserrat', layout: 'arch', motif: 'stars', isDark: true, tags: ['plum', 'velvet', 'cocktail', 'dark'], sampleTitle: 'Maya & Kabir' },
  { name: 'Charcoal Brass', tagline: 'Smoked slate & brushed brass', bgPage: '#141516', bgSurface: '#1E2022', accent: '#DEB564', fontId: 'dm-serif-jakarta', layout: 'geometric-grid', motif: 'minimal-frame', isDark: true, tags: ['charcoal', 'brass', 'modern', 'dark'], sampleTitle: 'Anika & Rohan' },
  { name: 'Emerald Noir', tagline: 'Forest black & antique gold', bgPage: '#071813', bgSurface: '#0D261F', accent: '#DFBA62', fontId: 'cinzel-lora', layout: 'double-frame', motif: 'art-deco', isDark: true, tags: ['emerald', 'black', 'luxury', 'dark'], sampleTitle: 'Zara & Nikhil' },
  { name: 'Sapphire Executive', tagline: 'Midnight sapphire & ice silver', bgPage: '#091124', bgSurface: '#111E3B', accent: '#7DB7F2', fontId: 'syne-inter', layout: 'editorial-split', motif: 'geometric', isDark: true, tags: ['sapphire', 'blue', 'sleek', 'dark'], sampleTitle: 'Priya & Arjun' },
  { name: 'Smoked Amber', tagline: 'Dark walnut & warm copper glow', bgPage: '#17110C', bgSurface: '#231911', accent: '#E8A85A', fontId: 'prata-jakarta', layout: 'ribbon-crest', motif: 'none', isDark: true, tags: ['amber', 'copper', 'warm', 'dark'], sampleTitle: 'Sana & Aryan' },
  { name: 'Burgundy Velvet', tagline: 'Blackened wine & rose gold', bgPage: '#1F080D', bgSurface: '#2F0D15', accent: '#E8B5A0', fontId: 'playfair-lato', layout: 'circular-seal', motif: 'floral', isDark: true, tags: ['burgundy', 'rose-gold', 'wine', 'dark'], sampleTitle: 'Naina & Dev' },
  { name: 'Graphite Editorial', tagline: 'Concrete grey & sharp crimson', bgPage: '#17191C', bgSurface: '#212428', accent: '#F26A6A', fontId: 'space-grotesk-dm', layout: 'ticket-pass', motif: 'none', isDark: true, tags: ['graphite', 'red', 'editorial', 'dark'], sampleTitle: 'Kira & Ishaan' },
  { name: 'Art Deco Onyx', tagline: 'Starburst gold over jet black', bgPage: '#080808', bgSurface: '#121212', accent: '#E8C563', fontId: 'poiret-josefin', layout: 'full-border', motif: 'art-deco', isDark: true, tags: ['deco', 'onyx', 'gatsby', 'dark'], sampleTitle: 'Dia & Samar' },
  { name: 'Copper Dusk', tagline: 'Midnight cocoa & sunset bronze', bgPage: '#1B1414', bgSurface: '#281E1E', accent: '#E69F73', fontId: 'fraunces-dm', layout: 'diagonal-band', motif: 'stars', isDark: true, tags: ['copper', 'dusk', 'romantic', 'dark'], sampleTitle: 'Aanya & Vivaan' },
  { name: 'Slate Monochrome', tagline: 'Quiet dark minimalism in silver', bgPage: '#111418', bgSurface: '#1A1F26', accent: '#CBD5E1', fontId: 'outfit-jakarta', layout: 'minimal-card', motif: 'none', isDark: true, tags: ['silver', 'slate', 'minimal', 'dark'], sampleTitle: 'Rhea & Siddharth' },
];

const ART_DECO_VINTAGE: RawSpec[] = [
  { name: 'Gatsby Grand', tagline: 'Roaring twenties sunburst frame', bgPage: '#141310', bgSurface: '#1E1C17', accent: '#E5BE5C', fontId: 'poiret-josefin', layout: 'double-frame', motif: 'art-deco', isDark: true, tags: ['gatsby', '1920s', 'gold', 'deco'], sampleTitle: 'Clara & Jay' },
  { name: 'Speakeasy Emerald', tagline: 'Deco fan geometry & brass', bgPage: '#0F2520', bgSurface: '#16352E', accent: '#E4BF64', fontId: 'poiret-josefin', layout: 'geometric-grid', motif: 'art-deco', isDark: true, tags: ['speakeasy', 'deco', 'emerald'], sampleTitle: 'Maya & Rishi' },
  { name: 'Ballroom Ivory', tagline: 'Cream twenties chandelier style', bgPage: '#FAF4E7', bgSurface: '#FFFFFF', accent: '#7E5E24', fontId: 'poiret-josefin', layout: 'full-border', motif: 'art-deco', tags: ['ballroom', 'ivory', 'deco'], sampleTitle: 'Ananya & Kabir' },
  { name: 'Victorian Lace', tagline: 'Antique ivory & garnet crest', bgPage: '#F6EFE6', bgSurface: '#FFFDF9', accent: '#6F212B', fontId: 'cinzel-dec-cormorant', layout: 'scallop-border', motif: 'floral', tags: ['victorian', 'lace', 'antique'], sampleTitle: 'Elena & Vikram' },
  { name: 'Heirloom Sepia', tagline: 'Warm archival portrait print', bgPage: '#EFE3CF', bgSurface: '#FAF3E7', accent: '#5E3D22', fontId: 'eb-garamond-inter', layout: 'classic-poster', motif: 'minimal-frame', tags: ['sepia', 'heirloom', 'vintage'], sampleTitle: 'Meera & Aditya' },
  { name: 'Air-Mail Postcard', tagline: 'Travel destination wedding pass', bgPage: '#F5EFE4', bgSurface: '#FFFFFF', accent: '#1F4B6E', fontId: 'abril-raleway', layout: 'ticket-pass', motif: 'none', tags: ['travel', 'postcard', 'destination'], sampleTitle: 'Tara & Dev' },
  { name: 'Conservatory Glass', tagline: 'Ironwork arch & botanical line', bgPage: '#F0F4F0', bgSurface: '#FFFFFF', accent: '#35543E', fontId: 'italiana-montserrat', layout: 'arch', motif: 'botanical', tags: ['conservatory', 'greenhouse', 'vintage'], sampleTitle: 'Nora & Aryan' },
  { name: 'Baroque Frame', tagline: 'Gilded royal salon border', bgPage: '#2E1117', bgSurface: '#3E1720', accent: '#ECC86E', fontId: 'cinzel-dec-cormorant', layout: 'double-frame', motif: 'mandala', isDark: true, tags: ['baroque', 'gold', 'royal'], sampleTitle: 'Diya & Ranveer' },
  { name: 'Heritage Tartan', tagline: 'Estate green & deep oxblood', bgPage: '#F4F1EB', bgSurface: '#FFFFFF', accent: '#234433', fontId: 'libre-baskerville-dm', layout: 'ribbon-crest', motif: 'geometric', tags: ['estate', 'classic', 'green'], sampleTitle: 'Kiara & Neel' },
  { name: 'Brass Monogram', tagline: 'Engraved circular wax seal', bgPage: '#F7F1E5', bgSurface: '#FFFFFF', accent: '#7D5C22', fontId: 'marcellus-jost', layout: 'circular-seal', motif: 'minimal-frame', tags: ['monogram', 'brass', 'seal'], sampleTitle: 'Riya & Rohan' },
  { name: 'Antique Damask', tagline: 'Navy silk & vintage champagne', bgPage: '#182135', bgSurface: '#222E47', accent: '#E5C375', fontId: 'bodoni-montserrat', layout: 'full-border', motif: 'floral', isDark: true, tags: ['damask', 'navy', 'heritage'], sampleTitle: 'Sana & Arjun' },
  { name: 'Cinema Marquee', tagline: 'Golden age Hollywood glamour', bgPage: '#241114', bgSurface: '#34181D', accent: '#F0CE74', fontId: 'abril-raleway', layout: 'ticket-pass', motif: 'stars', isDark: true, tags: ['hollywood', 'marquee', 'retro'], sampleTitle: 'Isha & Samar' },
];

const FLORAL_COASTAL: RawSpec[] = [
  { name: 'Cherry Blossom', tagline: 'Soft sakura pink & plum ink', bgPage: '#FDF0F2', bgSurface: '#FFFFFF', accent: '#A63A58', fontId: 'cormorant-jakarta', layout: 'arch', motif: 'floral', tags: ['sakura', 'spring', 'pink', 'floral'], sampleTitle: 'Hana & Aarav' },
  { name: 'Wisteria Arch', tagline: 'Cascading lilac garden vines', bgPage: '#F3EFFA', bgSurface: '#FFFFFF', accent: '#5D4085', fontId: 'alex-brush-raleway', layout: 'arch', motif: 'botanical', tags: ['wisteria', 'purple', 'garden'], sampleTitle: 'Rhea & Vihaan' },
  { name: 'Amalfi Lemon', tagline: 'Coastal citrus & Mediterranean blue', bgPage: '#FFFBE8', bgSurface: '#FFFFFF', accent: '#1D5685', fontId: 'playfair-lato', layout: 'scallop-border', motif: 'botanical', tags: ['amalfi', 'lemon', 'italy', 'coastal'], sampleTitle: 'Elena & Kabir' },
  { name: 'Santorini Azure', tagline: 'Whitewashed stone & Aegean blue', bgPage: '#EFF6FC', bgSurface: '#FFFFFF', accent: '#14588F', fontId: 'italiana-montserrat', layout: 'minimal-card', motif: 'geometric', tags: ['santorini', 'greece', 'blue', 'beach'], sampleTitle: 'Maya & Aryan' },
  { name: 'Terracotta Villa', tagline: 'Sun-baked clay & olive cream', bgPage: '#F9EFE9', bgSurface: '#FFFBF8', accent: '#9A3F23', fontId: 'fraunces-dm', layout: 'editorial-split', motif: 'botanical', tags: ['terracotta', 'villa', 'rustic'], sampleTitle: 'Anika & Dev' },
  { name: 'Sunflower Meadow', tagline: 'Golden petals & warm earth', bgPage: '#FDF7E3', bgSurface: '#FFFFFF', accent: '#8F5E0A', fontId: 'yeseva-dm', layout: 'full-border', motif: 'floral', tags: ['sunflower', 'yellow', 'summer'], sampleTitle: 'Pari & Rohan' },
  { name: 'Eucalyptus Sprig', tagline: 'Crisp sage leaves & linen', bgPage: '#EDF3EF', bgSurface: '#FFFFFF', accent: '#2D604A', fontId: 'eb-garamond-inter', layout: 'double-frame', motif: 'botanical', tags: ['eucalyptus', 'sage', 'minimal'], sampleTitle: 'Tara & Nikhil' },
  { name: 'Hydrangea Rain', tagline: 'Periwinkle blooms & slate serif', bgPage: '#EEF3FA', bgSurface: '#FFFFFF', accent: '#36588A', fontId: 'great-vibes-lora', layout: 'circular-seal', motif: 'floral', tags: ['hydrangea', 'blue', 'spring'], sampleTitle: 'Naina & Siddharth' },
  { name: 'Lotus Pond', tagline: 'Waterlily pink & deep teal', bgPage: '#EFF6F5', bgSurface: '#FFFFFF', accent: '#1A5E63', fontId: 'marcellus-jost', layout: 'ribbon-crest', motif: 'mandala', tags: ['lotus', 'teal', 'serene'], sampleTitle: 'Meera & Ishaan' },
  { name: 'Marigold Courtyard', tagline: 'Haldi warmth & spiced rust', bgPage: '#FFF4D8', bgSurface: '#FFFDF5', accent: '#9E4B00', fontId: 'prata-jakarta', layout: 'classic-poster', motif: 'floral', tags: ['marigold', 'haldi', 'yellow', 'indian'], sampleTitle: 'Kavya & Pranav' },
  { name: 'Tropical Palm', tagline: 'Resort emerald & breezy sand', bgPage: '#EEF5F0', bgSurface: '#FFFFFF', accent: '#1E5438', fontId: 'tenor-work', layout: 'diagonal-band', motif: 'botanical', tags: ['tropical', 'goa', 'beach', 'palm'], sampleTitle: 'Sia & Vivaan' },
  { name: 'Bougainvillea Dusk', tagline: 'Magenta blossoms & warm stone', bgPage: '#FBF0F5', bgSurface: '#FFFFFF', accent: '#9E1F5C', fontId: 'dancing-nunito', layout: 'ticket-pass', motif: 'floral', tags: ['bougainvillea', 'magenta', 'vibrant'], sampleTitle: 'Zoya & Shaurya' },
];

const FESTIVE_CULTURAL: RawSpec[] = [
  { name: 'Diwali Diya Glow', tagline: 'Royal maroon & glowing gold diyas', bgPage: '#2B0A10', bgSurface: '#3E0F18', accent: '#F0C55A', fontId: 'cinzel-lora', layout: 'arch', motif: 'mandala', isDark: true, tags: ['diwali', 'lights', 'festive'], sampleTitle: 'Kapoor Diwali Soirée', sampleEyebrow: 'Festival of Lights', sampleDate: '08 Nov 2027 • New Delhi' },
  { name: 'Durga Puja Vermilion', tagline: 'Traditional white & sindoor lal', bgPage: '#FCF5EC', bgSurface: '#FFFFFF', accent: '#9B1B20', fontId: 'cinzel-dec-cormorant', layout: 'double-frame', motif: 'floral', tags: ['durga-puja', 'bengali', 'sindoor'], sampleTitle: 'Sharadiya Utsav', sampleEyebrow: 'Subho Bijoya & Puja', sampleDate: '16 Oct 2027 • Kolkata' },
  { name: 'Eid Crescent', tagline: 'Deep emerald & starlit crescent', bgPage: '#0B2821', bgSurface: '#113A30', accent: '#E8C568', fontId: 'prata-jakarta', layout: 'arch', motif: 'stars', isDark: true, tags: ['eid', 'islamic', 'crescent', 'emerald'], sampleTitle: 'Eid Mubarak Gathering', sampleEyebrow: 'With Peace & Blessings', sampleDate: '21 Mar 2027 • Hyderabad' },
  { name: 'Christmas Pine', tagline: 'Evergreen fir & berry crimson', bgPage: '#13261E', bgSurface: '#1B352A', accent: '#E9C46A', fontId: 'libre-baskerville-dm', layout: 'full-border', motif: 'stars', isDark: true, tags: ['christmas', 'winter', 'holiday'], sampleTitle: 'Noel Gala Dinner', sampleEyebrow: 'Season’s Greetings', sampleDate: '24 Dec 2027 • Goa' },
  { name: 'Holi Gulal Splash', tagline: 'Joyful berry, rose & marigold', bgPage: '#FFF5F8', bgSurface: '#FFFFFF', accent: '#B81D66', fontId: 'yeseva-dm', layout: 'diagonal-band', motif: 'confetti', tags: ['holi', 'colors', 'spring'], sampleTitle: 'Rang Barse Brunch', sampleEyebrow: 'Festival of Colours', sampleDate: '22 Mar 2027 • Jaipur' },
  { name: 'Navratri Garba', tagline: 'Vibrant indigo & mirror-work gold', bgPage: '#1B1940', bgSurface: '#262357', accent: '#F2C14E', fontId: 'abril-raleway', layout: 'circular-seal', motif: 'mandala', isDark: true, tags: ['navratri', 'garba', 'gujarati'], sampleTitle: 'Dandiya Raas Night', sampleEyebrow: 'Nine Nights of Rhythm', sampleDate: '09 Oct 2027 • Ahmedabad' },
  { name: 'Onam Kasavu', tagline: 'Pure ivory cotton & gold border', bgPage: '#FCF9F0', bgSurface: '#FFFFFF', accent: '#8F6A16', fontId: 'marcellus-jost', layout: 'full-border', motif: 'minimal-frame', tags: ['onam', 'kerala', 'kasavu', 'gold'], sampleTitle: 'Onam Sadhya Feast', sampleEyebrow: 'Prosperity & Harvest', sampleDate: '12 Sep 2027 • Kochi' },
  { name: 'Pongal Harvest', tagline: 'Warm turmeric & temple clay', bgPage: '#FCF3DE', bgSurface: '#FFFDF7', accent: '#8F3F0E', fontId: 'prata-jakarta', layout: 'ribbon-crest', motif: 'floral', tags: ['pongal', 'tamil', 'harvest'], sampleTitle: 'Thai Pongal Celebration', sampleEyebrow: 'Gratitude & Abundance', sampleDate: '15 Jan 2027 • Chennai' },
  { name: 'Lohri Bonfire', tagline: 'Ember crimson & toasted amber', bgPage: '#2B110D', bgSurface: '#3D1913', accent: '#F2B55A', fontId: 'fraunces-dm', layout: 'classic-poster', motif: 'stars', isDark: true, tags: ['lohri', 'punjabi', 'bonfire'], sampleTitle: 'Lohri Night & Bhangra', sampleEyebrow: 'Warmth & Folk Songs', sampleDate: '13 Jan 2027 • Chandigarh' },
  { name: 'Baisakhi Gold', tagline: 'Mustard fields & regal royal blue', bgPage: '#FFF7DF', bgSurface: '#FFFFFF', accent: '#1F3A6D', fontId: 'yeseva-dm', layout: 'editorial-split', motif: 'geometric', tags: ['baisakhi', 'punjabi', 'harvest'], sampleTitle: 'Baisakhi Mela 2027', sampleEyebrow: 'Joy & Prosperity', sampleDate: '14 Apr 2027 • Amritsar' },
  { name: 'Ganesh Chaturthi', tagline: 'Auspicious kumkum & sandalwood', bgPage: '#FBF1E6', bgSurface: '#FFFFFF', accent: '#9E2A1C', fontId: 'cinzel-lora', layout: 'arch', motif: 'mandala', tags: ['ganpati', 'ganesh', 'puja'], sampleTitle: 'Bappa Aagman Puja', sampleEyebrow: 'Ganpati Bappa Morya', sampleDate: '04 Sep 2027 • Mumbai' },
  { name: 'New Year Champagne', tagline: 'Midnight sparkle & gold foil', bgPage: '#0B0B10', bgSurface: '#15151E', accent: '#F0CF73', fontId: 'poiret-josefin', layout: 'ticket-pass', motif: 'confetti', isDark: true, tags: ['new-year', 'nye', 'champagne'], sampleTitle: 'Midnight Soirée 2028', sampleEyebrow: 'Ring In The New Year', sampleDate: '31 Dec 2027 • Mumbai' },
];

const MILESTONES_PLAYFUL: RawSpec[] = [
  { name: 'Dirty Thirty Disco', tagline: 'Berry pink confetti & modern serif', bgPage: '#FFF5F8', bgSurface: '#FFFFFF', accent: '#B91D5D', fontId: 'fraunces-dm', layout: 'diagonal-band', motif: 'confetti', tags: ['birthday', '30th', 'pink'], sampleTitle: 'Maya’s Dirty Thirty', sampleEyebrow: 'Cheers to Thirty Years' },
  { name: 'Baby Cloud Blue', tagline: 'Soft sky pastel & rounded warmth', bgPage: '#EEF6FC', bgSurface: '#FFFFFF', accent: '#1B5E94', fontId: 'dancing-nunito', layout: 'scallop-border', motif: 'stars', tags: ['baby-shower', 'blue', 'boy'], sampleTitle: 'Baby Arjun Shower', sampleEyebrow: 'Oh Boy, Oh Joy' },
  { name: 'Rose Baby Shower', tagline: 'Sweet blush & gentle script', bgPage: '#FDF0F4', bgSurface: '#FFFFFF', accent: '#9E2F5E', fontId: 'alex-brush-raleway', layout: 'circular-seal', motif: 'floral', tags: ['baby-shower', 'pink', 'girl'], sampleTitle: 'Welcoming Baby Siya', sampleEyebrow: 'A Sweet Little Arrival' },
  { name: 'Golden 50th Jubilee', tagline: 'Fifty years in burnished gold', bgPage: '#FBF5E6', bgSurface: '#FFFFFF', accent: '#876018', fontId: 'cinzel-lora', layout: 'double-frame', motif: 'minimal-frame', tags: ['anniversary', '50th', 'golden'], sampleTitle: '50 Years Together', sampleEyebrow: 'Golden Jubilee Celebration' },
  { name: 'Silver 25th Anniversary', tagline: 'Crisp navy & luminous silver', bgPage: '#F0F3F8', bgSurface: '#FFFFFF', accent: '#23385C', fontId: 'bodoni-montserrat', layout: 'classic-poster', motif: 'geometric', tags: ['anniversary', '25th', 'silver'], sampleTitle: 'Silver Milestone', sampleEyebrow: '25 Years of Love' },
  { name: 'Pastel Macaron', tagline: 'Mint cream & berry playful pop', bgPage: '#F1FAF6', bgSurface: '#FFFFFF', accent: '#8F2D6B', fontId: 'fraunces-dm', layout: 'minimal-card', motif: 'confetti', tags: ['birthday', 'pastel', 'brunch'], sampleTitle: 'Brunch With Riya', sampleEyebrow: 'Sweet Celebration' },
  { name: 'Confetti Pop Party', tagline: 'Crisp white & energetic cobalt', bgPage: '#F3F4FF', bgSurface: '#FFFFFF', accent: '#3338B0', fontId: 'yeseva-dm', layout: 'ticket-pass', motif: 'confetti', tags: ['party', 'birthday', 'bold'], sampleTitle: 'Arjun Turns 21', sampleEyebrow: 'You’re On The List' },
  { name: 'Retro 70s Groove', tagline: 'Burnt orange & mustard cream', bgPage: '#FCF2E4', bgSurface: '#FFFFFF', accent: '#9B3D12', fontId: 'abril-raleway', layout: 'editorial-split', motif: 'stars', tags: ['retro', '70s', 'groovy'], sampleTitle: 'Disco Night 2027', sampleEyebrow: 'Peace, Love & Vinyl' },
  { name: 'Picnic Check Garden', tagline: 'Cheerful sage & cherry red', bgPage: '#F5F8F2', bgSurface: '#FFFFFF', accent: '#9C2630', fontId: 'dancing-nunito', layout: 'full-border', motif: 'botanical', tags: ['picnic', 'garden', 'casual'], sampleTitle: 'Sunday Garden Picnic', sampleEyebrow: 'Sun, Games & Lemonade' },
  { name: 'Graduation Laurel', tagline: 'Deep forest crest & brass serif', bgPage: '#F4F6F3', bgSurface: '#FFFFFF', accent: '#1F4D36', fontId: 'marcellus-jost', layout: 'ribbon-crest', motif: 'minimal-frame', tags: ['graduation', 'academic', 'laurel'], sampleTitle: 'Class of 2027', sampleEyebrow: 'Cheers to the Graduate' },
  { name: 'Housewarming Key', tagline: 'Warm terracotta & inviting cream', bgPage: '#FBF3EC', bgSurface: '#FFFFFF', accent: '#8E4323', fontId: 'libre-baskerville-dm', layout: 'arch', motif: 'minimal-frame', tags: ['housewarming', 'griha-pravesh', 'home'], sampleTitle: 'Our New Nest', sampleEyebrow: 'Griha Pravesh Invitation' },
  { name: 'Naming Ceremony Star', tagline: 'Dreamy indigo & gold starlight', bgPage: '#161D38', bgSurface: '#1F294D', accent: '#F0CA6C', fontId: 'sacramento-jost', layout: 'arch', motif: 'stars', isDark: true, tags: ['naming', 'baby', 'namkaran'], sampleTitle: 'Little Aarav’s Day', sampleEyebrow: 'Blessing & Naming Ceremony' },
];

const CORPORATE_GALA: RawSpec[] = [
  { name: 'Apex Keynote', tagline: 'Obsidian stage & electric cyan', bgPage: '#0B111E', bgSurface: '#111A2E', accent: '#38BDF8', fontId: 'space-grotesk-dm', layout: 'geometric-grid', motif: 'geometric', isDark: true, tags: ['keynote', 'tech', 'summit'], sampleTitle: 'Apex Summit 2027' },
  { name: 'Venture Forum', tagline: 'Crisp white & executive navy', bgPage: '#F4F6FA', bgSurface: '#FFFFFF', accent: '#162F5E', fontId: 'syne-inter', layout: 'editorial-split', motif: 'none', tags: ['venture', 'finance', 'conference'], sampleTitle: 'Founders Forum 2027' },
  { name: 'Tech Launch Neon', tagline: 'Matte slate & luminous mint', bgPage: '#0A1014', bgSurface: '#121B22', accent: '#4ADE80', fontId: 'space-grotesk-dm', layout: 'ticket-pass', motif: 'geometric', isDark: true, tags: ['launch', 'product', 'startup'], sampleTitle: 'Vortex 4.0 Reveal' },
  { name: 'Architectural Brutal', tagline: 'Stark concrete & vermilion dot', bgPage: '#EFEFEF', bgSurface: '#FFFFFF', accent: '#B82016', fontId: 'syne-inter', layout: 'full-border', motif: 'none', tags: ['architecture', 'brutalist', 'design'], sampleTitle: 'Form & Space 2027' },
  { name: 'FinTech Prestige', tagline: 'Midnight steel & champagne gold', bgPage: '#0E131B', bgSurface: '#161E2B', accent: '#E0B85C', fontId: 'outfit-jakarta', layout: 'minimal-card', motif: 'minimal-frame', isDark: true, tags: ['fintech', 'banking', 'executive'], sampleTitle: 'Global Capital Gala' },
  { name: 'Charity Black-Tie', tagline: 'Pure ivory & classic tuxedo ink', bgPage: '#F7F5F0', bgSurface: '#FFFFFF', accent: '#1C1917', fontId: 'bodoni-montserrat', layout: 'double-frame', motif: 'minimal-frame', tags: ['charity', 'black-tie', 'gala'], sampleTitle: 'Annual Benefit Gala' },
  { name: 'Design Biennale', tagline: 'Warm gallery paper & ultramarine', bgPage: '#F6F4EF', bgSurface: '#FFFFFF', accent: '#1F3AC9', fontId: 'italiana-montserrat', layout: 'classic-poster', motif: 'none', tags: ['biennale', 'art', 'exhibition'], sampleTitle: 'Design Biennale 2027' },
  { name: 'Film Festival Gold', tagline: 'Red-carpet noir & laurel gold', bgPage: '#0C0B0E', bgSurface: '#17151C', accent: '#EBC660', fontId: 'cinzel-lora', layout: 'ribbon-crest', motif: 'stars', isDark: true, tags: ['film', 'festival', 'awards'], sampleTitle: 'Lumiere Film Awards' },
  { name: 'Award Night Crimson', tagline: 'Deep theater red & gilded serif', bgPage: '#26080E', bgSurface: '#360D15', accent: '#ECC86E', fontId: 'dm-serif-jakarta', layout: 'circular-seal', motif: 'art-deco', isDark: true, tags: ['awards', 'crimson', 'ceremony'], sampleTitle: 'Excellence Honours' },
  { name: 'Executive Retreat', tagline: 'Alpine pine & calm stone', bgPage: '#EEF3F0', bgSurface: '#FFFFFF', accent: '#1E4A3B', fontId: 'tenor-work', layout: 'diagonal-band', motif: 'botanical', tags: ['retreat', 'offsite', 'leadership'], sampleTitle: 'Leadership Offsite' },
  { name: 'Gallery Opening', tagline: 'Pure monochrome exhibition card', bgPage: '#FAFAFA', bgSurface: '#FFFFFF', accent: '#18181B', fontId: 'instrument-inter', layout: 'minimal-card', motif: 'none', tags: ['gallery', 'art', 'opening'], sampleTitle: 'Autumn Exhibition' },
  { name: 'Founders Dinner', tagline: 'Intimate espresso & antique gold', bgPage: '#191411', bgSurface: '#241C18', accent: '#DFBA62', fontId: 'cormorant-jakarta', layout: 'double-frame', motif: 'minimal-frame', isDark: true, tags: ['dinner', 'founders', 'vip'], sampleTitle: 'Private Founders Table' },
];

export const INVITATION_TEMPLATES: InvitationTemplate[] = [
  ...hydrate('royal-palace', 'wedding', 'royal-traditional', ROYAL_PALACE),
  ...hydrate('minimal-luxury', 'wedding', 'minimalist-luxury', MINIMAL_LUXURY),
  ...hydrate('script-romance', 'wedding', 'minimalist-luxury', SCRIPT_ROMANCE),
  ...hydrate('modern-dark', 'wedding', 'modern-dark', MODERN_DARK),
  ...hydrate('art-deco-vintage', 'wedding', 'royal-traditional', ART_DECO_VINTAGE),
  ...hydrate('floral-coastal', 'wedding', 'vibrant-playful', FLORAL_COASTAL),
  ...hydrate('festive-cultural', 'social_festive', 'royal-traditional', FESTIVE_CULTURAL),
  ...hydrate('milestones-playful', 'milestone', 'vibrant-playful', MILESTONES_PLAYFUL),
  ...hydrate('corporate-gala', 'corporate', 'modern-dark', CORPORATE_GALA),
];

export const TEMPLATE_COUNT = INVITATION_TEMPLATES.length;

export function getTemplateById(id: string): InvitationTemplate | undefined {
  return INVITATION_TEMPLATES.find((t) => t.id === id);
}

export { LAYOUT_LIST };
