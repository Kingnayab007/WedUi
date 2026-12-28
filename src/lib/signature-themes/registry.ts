import {
  autoFixContrast,
  getContrastRatio,
  hexToRgba,
  pickBestInk,
} from '@/lib/themes/contrast';
import { FONT_PAIRING_MAP, FONT_PAIRINGS, type FontPairing } from '@/lib/templates/fonts';
import {
  type Region,
  type Tradition,
} from '@/lib/catalog/traditions';

export type OpeningType = 'doors' | 'curtains' | 'envelope';
export type ScratchEffect = 'fireworks' | 'pearls' | 'gold-dust';
/** @deprecated Use shared `Tradition` from `@/lib/catalog/traditions`. */
export type CulturalTradition = Tradition;

export interface SignatureEvent {
  name: string;
  tagline: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
  startIso: string;
  endIso: string;
}

export interface RitualStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface EtiquetteItem {
  title: string;
  detail: string;
}

export interface SignatureTheme {
  slug: string;
  name: string;
  subtitle: string;
  tradition: Tradition;
  region?: Region | null;
  traditionLabel: string;
  tierLabel: 'Signature' | 'Grand' | 'Heritage';
  openingType: OpeningType;
  openingLabel: string;
  openingCta: string;
  scratchEffect: ScratchEffect;
  fontPairing: FontPairing;
  isDark: boolean;
  motif: 'mandala' | 'arch-jali' | 'floral' | 'botanical' | 'art-deco' | 'stars' | 'minimal-frame';
  palette: {
    bgPage: string;
    bgSurface: string;
    bgElevated: string;
    textPrimary: string;
    textSecondary: string;
    accentPrimary: string;
    textOnAccent: string;
    borderSubtle: string;
    doorPrimary: string;
    doorAccent: string;
    sealColor: string;
  };
  contrastRatio: number;
  ctaContrastRatio: number;
  blessing: {
    script: string;
    translation: string;
  };
  couple: {
    first: string;
    second: string;
    display: string;
    monogram: string;
    tagline: string;
    city: string;
    weddingDateIso: string;
    dateDisplay: string;
    dayOfWeek: string;
    muhurthamLabel: string;
  };
  families: {
    brideHeading: string;
    brideParents: string;
    brideNote: string;
    groomHeading: string;
    groomParents: string;
    groomNote: string;
  };
  ritualGuide: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: RitualStep[];
  };
  etiquette: {
    title: string;
    items: EtiquetteItem[];
  };
  events: SignatureEvent[];
  venue: {
    name: string;
    address: string;
    note: string;
    mapsUrl: string;
  };
  galleryCaptions: { url: string; caption: string }[];
  tags: string[];
}

interface RawSignatureSpec extends Omit<SignatureTheme, 'fontPairing' | 'palette' | 'contrastRatio' | 'ctaContrastRatio'> {
  fontId: string;
  rawPalette: {
    bgPage: string;
    bgSurface: string;
    accent: string;
    doorPrimary: string;
    doorAccent: string;
    sealColor: string;
  };
}

function hydrateSignature(spec: RawSignatureSpec): SignatureTheme {
  const { fontId, rawPalette, ...rest } = spec;
  const isDark = rest.isDark;
  const textPrimary = pickBestInk(rawPalette.bgSurface, '#1B1512', '#FAF6EE');
  const textSecondary = autoFixContrast(isDark ? '#DCD0BC' : '#57483F', rawPalette.bgSurface, 4.7);

  const safeAccent =
    getContrastRatio(rawPalette.accent, rawPalette.bgSurface) >= 3.2
      ? rawPalette.accent
      : autoFixContrast(rawPalette.accent, rawPalette.bgSurface, 3.6);
  const tentativeOnAccent = pickBestInk(safeAccent, '#1A130F', '#FFFFFF');
  const finalAccent =
    getContrastRatio(tentativeOnAccent, safeAccent) >= 4.5
      ? safeAccent
      : autoFixContrast(safeAccent, tentativeOnAccent, 4.6);
  const textOnAccent = pickBestInk(finalAccent, '#1A130F', '#FFFFFF');

  const bgElevated = isDark
    ? hexToRgba(textPrimary, 0.08)
    : hexToRgba(finalAccent, 0.08);
  const borderSubtle = hexToRgba(finalAccent, isDark ? 0.34 : 0.28);

  return {
    ...rest,
    fontPairing: FONT_PAIRING_MAP.get(fontId) ?? FONT_PAIRINGS[0],
    palette: {
      bgPage: rawPalette.bgPage,
      bgSurface: rawPalette.bgSurface,
      bgElevated,
      textPrimary,
      textSecondary,
      accentPrimary: finalAccent,
      textOnAccent,
      borderSubtle,
      doorPrimary: rawPalette.doorPrimary,
      doorAccent: rawPalette.doorAccent,
      sealColor: rawPalette.sealColor,
    },
    contrastRatio: getContrastRatio(textPrimary, rawPalette.bgSurface),
    ctaContrastRatio: getContrastRatio(textOnAccent, finalAccent),
  };
}

const RAW_SIGNATURE_THEMES: RawSignatureSpec[] = [
  // 1. Temple Doors (Hindu / Vivah)
  {
    slug: 'shubh-dwar',
    name: 'Shubh Dwar',
    subtitle: 'Carved teak temple doors parting to marigold garlands & lotus motifs',
    tradition: 'hindu',
    traditionLabel: 'Hindu / Vivah',
    tierLabel: 'Heritage',
    openingType: 'doors',
    openingLabel: 'Carved Temple Doors',
    openingCta: 'Tap Seal to Open Doors',
    scratchEffect: 'gold-dust',
    fontId: 'cinzel-dec-cormorant',
    isDark: false,
    motif: 'mandala',
    rawPalette: {
      bgPage: '#FBF3E4',
      bgSurface: '#FFFDF8',
      accent: '#7D1B22',
      doorPrimary: '#4A1F14',
      doorAccent: '#DFB354',
      sealColor: '#8B1E24',
    },
    blessing: {
      script: 'ॐ श्री गणेशाय नमः',
      translation: 'With the divine blessings of Lord Ganesha',
    },
    couple: {
      first: 'Aarav',
      second: 'Meera',
      display: 'Aarav & Meera',
      monogram: 'A&M',
      tagline: 'Invite you to witness the sacred bond of their Vivah Sanskar',
      city: 'Jaipur, Rajasthan',
      weddingDateIso: '2027-02-19T13:30:00.000Z',
      dateDisplay: '19 February 2027',
      dayOfWeek: 'Friday',
      muhurthamLabel: 'Shubh Muhurat • 7:00 PM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Shri Rajesh & Smt. Sunita Verma',
      brideNote: 'With blessings of grandparents Late Shri Harish & Smt. Kamala Verma',
      groomHeading: "Groom's Family",
      groomParents: 'Shri Arvind & Smt. Kavita Sharma',
      groomNote: 'Cordially welcoming you with warmth and gratitude',
    },
    ritualGuide: {
      eyebrow: 'Sacred Vivah Traditions',
      title: 'The Seven Vows (Sapta Padi)',
      intro: 'Seven sacred promises taken around the holy Agni binding two souls for lifetimes.',
      steps: [
        { number: '01', title: 'Nourishment', subtitle: 'First Step', description: 'Vowing to nourish and care for one another in body, mind, and spirit.' },
        { number: '02', title: 'Strength', subtitle: 'Second Step', description: 'Walking together with courage and grace through every season of life.' },
        { number: '03', title: 'Prosperity', subtitle: 'Third Step', description: 'Building an abundant, generous home rooted in honest effort and gratitude.' },
        { number: '04', title: 'Harmony', subtitle: 'Fourth Step', description: 'Honouring both families with deep respect, laughter, and lifelong unity.' },
      ],
    },
    etiquette: {
      title: 'Guest Notes & Dress Guide',
      items: [
        { title: 'Traditional Attire', detail: 'Heritage silks, kurtas, sarees, or lehengas in warm festive shades.' },
        { title: 'Mandap Seating', detail: 'Footwear is respectfully removed inside the sacred Mandap platform.' },
        { title: 'Muhurat Timing', detail: 'Kindly arrive 30 minutes prior to enjoy the Baraat welcome & shehnai.' },
      ],
    },
    events: [
      { name: 'Ganesh Puja & Haldi', tagline: 'Turmeric blessings & marigold showers', date: 'Thu, 18 Feb 2027', time: '9:30 AM – 12:30 PM', venue: 'Surya Courtyard', dressCode: 'Yellow & Ivory', startIso: '2027-02-18T04:00:00.000Z', endIso: '2027-02-18T07:00:00.000Z' },
      { name: 'Mehendi & Folk Evening', tagline: 'Henna artistry & live Rajasthani music', date: 'Thu, 18 Feb 2027', time: '4:00 PM – 8:00 PM', venue: 'Peacock Lawn', dressCode: 'Emerald & Jewel Florals', startIso: '2027-02-18T10:30:00.000Z', endIso: '2027-02-18T14:30:00.000Z' },
      { name: 'Baraat, Varmala & Pheras', tagline: 'The sacred Vivah ceremony beneath the mandap', date: 'Fri, 19 Feb 2027', time: '5:30 PM – 10:00 PM', venue: 'Main Heritage Courtyard', dressCode: 'Royal Traditional Silk', startIso: '2027-02-19T12:00:00.000Z', endIso: '2027-02-19T16:30:00.000Z' },
    ],
    venue: {
      name: 'Rambagh Palace, Jaipur',
      address: 'Bhawani Singh Road, Rambagh, Jaipur, Rajasthan 302005',
      note: 'Valet service and golf cart shuttles are available at the Main Gate.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rambagh+Palace+Jaipur',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80', caption: 'Royal Vivah Moments' },
      { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80', caption: 'Marigold Mandap' },
      { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80', caption: 'Golden Hour Portrait' },
    ],
    tags: ['hindu', 'vivah', 'temple-doors', 'marigold', 'jaipur'],
  },

  // 2. Velvet Curtains (Islamic / Nikah)
  {
    slug: 'mukhmal-nikah',
    name: 'Mukhmal',
    subtitle: 'Deep burgundy velvet drapes, chandelier glow & fireworks scratch-reveal',
    tradition: 'muslim',
    traditionLabel: 'Muslim / Nikah',
    tierLabel: 'Heritage',
    openingType: 'curtains',
    openingLabel: 'Velvet Drape Curtains',
    openingCta: 'Part the Velvet Curtains',
    scratchEffect: 'fireworks',
    fontId: 'cinzel-lora',
    isDark: true,
    motif: 'arch-jali',
    rawPalette: {
      bgPage: '#1D060B',
      bgSurface: '#2C0A12',
      accent: '#E9C46A',
      doorPrimary: '#4A0C18',
      doorAccent: '#E7C164',
      sealColor: '#C59A38',
    },
    blessing: {
      script: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      translation: 'In the name of Allah, the Most Gracious, the Most Merciful',
    },
    couple: {
      first: 'Zara',
      second: 'Ayaan',
      display: 'Zara & Ayaan',
      monogram: 'Z&A',
      tagline: 'And We created you in pairs — honouring our Nikah & Walima',
      city: 'Hyderabad, Telangana',
      weddingDateIso: '2027-03-06T12:30:00.000Z',
      dateDisplay: '06 March 2027',
      dayOfWeek: 'Saturday',
      muhurthamLabel: 'Nikah • 6:00 PM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Mr. Farooq & Mrs. Nasreen Siddiqui',
      brideNote: 'With heartfelt duas from grandparents & loved ones',
      groomHeading: "Groom's Family",
      groomParents: 'Mr. Imran & Mrs. Ayesha Qureshi',
      groomNote: 'Seeking your gracious presence and blessings',
    },
    ritualGuide: {
      eyebrow: 'Nikah & Walima',
      title: 'Moments of the Union',
      intro: 'A graceful evening honouring faith, poetry, family duas, and shared joy.',
      steps: [
        { number: '01', title: 'Baraat Welcome', subtitle: 'Arrival', description: 'Warm rosewater reception, lantern walkway & traditional qawwali melodies.' },
        { number: '02', title: 'Khutbah & Ijab-e-Qubool', subtitle: 'The Nikah', description: 'Sacred sermon and mutual consent spoken before family and witnesses.' },
        { number: '03', title: 'Dua-e-Khair', subtitle: 'Blessings', description: 'Collective prayers for love, mercy, barakah, and a serene home.' },
        { number: '04', title: 'Royal Dastarkhwan', subtitle: 'Feast', description: 'Celebratory Hyderabadi feast, shahi tukda & fragrant kahwa.' },
      ],
    },
    etiquette: {
      title: 'Guest Courtesy & Notes',
      items: [
        { title: 'Modest Festive Dress', detail: 'Sherwanis, lehengas, anarkalis, or formal eveningwear in jewel tones.' },
        { title: 'Prayer Area', detail: 'A quiet, dedicated Wudu and prayer lounge is available in the East Pavilion.' },
        { title: 'Family Seating', detail: 'Thoughtfully arranged family seating with dedicated zones for elders.' },
      ],
    },
    events: [
      { name: 'Mehfil-e-Sama & Mehendi', tagline: 'Sufi melodies, henna & saffron tea', date: 'Fri, 05 Mar 2027', time: '6:30 PM – 10:30 PM', venue: 'Chandelier Courtyard', dressCode: 'Emerald & Antique Gold', startIso: '2027-03-05T13:00:00.000Z', endIso: '2027-03-05T17:00:00.000Z' },
      { name: 'The Nikah Ceremony', tagline: 'Sacred vows & family duas under warm lights', date: 'Sat, 06 Mar 2027', time: '6:00 PM – 9:30 PM', venue: 'Nizam Durbar Hall', dressCode: 'Ivory, Maroon & Gold', startIso: '2027-03-06T12:30:00.000Z', endIso: '2027-03-06T16:00:00.000Z' },
      { name: 'Grand Walima Reception', tagline: 'Celebratory dinner & candlelit toasts', date: 'Sun, 07 Mar 2027', time: '7:30 PM – 11:30 PM', venue: 'Grand Ballroom', dressCode: 'Black Tie / Royal Ethnic', startIso: '2027-03-07T14:00:00.000Z', endIso: '2027-03-07T18:00:00.000Z' },
    ],
    venue: {
      name: 'Taj Falaknuma Palace',
      address: 'Engine Bowli, Falaknuma, Hyderabad, Telangana 500053',
      note: 'Horse-drawn carriage & vintage shuttle transfers from the main foyer.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+Falaknuma+Palace+Hyderabad',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80', caption: 'Candlelit Grand Hall' },
      { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80', caption: 'Eternal Promise' },
      { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80', caption: 'Evening Glow' },
    ],
    tags: ['islamic', 'nikah', 'velvet-curtains', 'fireworks', 'burgundy'],
  },

  // 3. Blush Rose Envelope (Baat Pakki / Intimate)
  {
    slug: 'gulnaar-rose',
    name: 'Gulnaar',
    subtitle: 'Soft blush-rose wax-sealed envelope with pearl-sparkle date reveal',
    tradition: 'muslim',
    traditionLabel: 'Muslim / Baat Pakki',
    tierLabel: 'Grand',
    openingType: 'envelope',
    openingLabel: 'Wax-Sealed Envelope',
    openingCta: 'Break Wax Seal to Open',
    scratchEffect: 'pearls',
    fontId: 'pinyon-cormorant',
    isDark: false,
    motif: 'floral',
    rawPalette: {
      bgPage: '#FAF0F2',
      bgSurface: '#FFFDFD',
      accent: '#9B3A54',
      doorPrimary: '#EED3D9',
      doorAccent: '#9B3A54',
      sealColor: '#9B3A54',
    },
    blessing: {
      script: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      translation: 'Two families unite in affection, poetry & grace',
    },
    couple: {
      first: 'Inaya',
      second: 'Rehan',
      display: 'Inaya & Rehan',
      monogram: 'I&R',
      tagline: 'Warmly invite you to their intimate Baat Pakki & Ring Ceremony',
      city: 'Lucknow, Uttar Pradesh',
      weddingDateIso: '2027-01-30T11:30:00.000Z',
      dateDisplay: '30 January 2027',
      dayOfWeek: 'Saturday',
      muhurthamLabel: 'Evening Mehfil • 5:00 PM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Mr. Tariq & Mrs. Shabana Mirza',
      brideNote: 'With affectionate blessings from all elders',
      groomHeading: "Groom's Family",
      groomParents: 'Mr. Salman & Mrs. Rubina Khan',
      groomNote: 'Looking forward to sharing sweets, tea & joy',
    },
    ritualGuide: {
      eyebrow: 'Poetry & Traditions',
      title: 'Baat Pakki Evening Flow',
      intro: 'An intimate afternoon of sweet exchanges, verses, and heartfelt blessings.',
      steps: [
        { number: '01', title: 'Mithai & Welcome', subtitle: 'Hospitality', description: 'Rose sharbat, cardamom tea & bespoke floral keepsakes.' },
        { number: '02', title: 'Dua & Formal Blessing', subtitle: 'Baat Pakki', description: 'Families exchange words of promise and warm blessings.' },
        { number: '03', title: 'Ring Exchange', subtitle: 'Engagement', description: 'Exchanging rings amidst pearl garlands and soft applause.' },
        { number: '04', title: 'Awadhi High Tea', subtitle: 'Mehfil', description: 'Shayari, ghazals & delicate Lucknowi savouries.' },
      ],
    },
    etiquette: {
      title: 'Intimate Gathering Notes',
      items: [
        { title: 'Pastel Dress Palette', detail: 'Blush rose, pearl ivory, pistachio, or muted gold chikankari.' },
        { title: 'Photography', detail: 'Candid polaroid guestbook station awaits at the garden conservatory.' },
      ],
    },
    events: [
      { name: 'Baat Pakki & Ring Ceremony', tagline: 'Promises sealed with roses & pearls', date: 'Sat, 30 Jan 2027', time: '5:00 PM – 8:30 PM', venue: 'Gulab Glasshouse', dressCode: 'Blush, Ivory & Chikankari', startIso: '2027-01-30T11:30:00.000Z', endIso: '2027-01-30T15:00:00.000Z' },
      { name: 'Candlelit Family Dinner', tagline: 'Awadhi dastarkhwan & soft sitar', date: 'Sat, 30 Jan 2027', time: '8:30 PM – 10:30 PM', venue: 'Heritage Courtyard', dressCode: 'Festive Elegant', startIso: '2027-01-30T15:00:00.000Z', endIso: '2027-01-30T17:00:00.000Z' },
    ],
    venue: {
      name: 'Taj Mahal Lucknow',
      address: 'Vipin Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
      note: 'Complimentary valet available directly outside the Rose Lawn.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+Mahal+Lucknow',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80', caption: 'Rose Garden Portrait' },
      { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80', caption: 'Soft Evening Glow' },
    ],
    tags: ['islamic', 'baat-pakki', 'envelope', 'blush', 'pearls'],
  },

  // 4. Cream, Olive & Gold Wax-Seal Envelope (Nikah)
  {
    slug: 'zaytoon-olive',
    name: 'Zaytoon',
    subtitle: 'Cream, olive & antique gold envelope with botanical wax seal',
    tradition: 'muslim',
    traditionLabel: 'Muslim / Nikah',
    tierLabel: 'Grand',
    openingType: 'envelope',
    openingLabel: 'Olive Wax-Seal Envelope',
    openingCta: 'Open Wax-Sealed Letter',
    scratchEffect: 'gold-dust',
    fontId: 'eb-garamond-inter',
    isDark: false,
    motif: 'botanical',
    rawPalette: {
      bgPage: '#F4F3EC',
      bgSurface: '#FFFDF8',
      accent: '#4A5734',
      doorPrimary: '#DFE2D2',
      doorAccent: '#8F712E',
      sealColor: '#4A5734',
    },
    blessing: {
      script: 'بَارَكَ اللَّهُ لَكُمَا',
      translation: 'May Allah shower blessings upon both of you and unite you in goodness',
    },
    couple: {
      first: 'Amna',
      second: 'Bilal',
      display: 'Amna & Bilal',
      monogram: 'A&B',
      tagline: 'Invite you to join their serene botanical Nikah celebration',
      city: 'Bengaluru, Karnataka',
      weddingDateIso: '2027-04-11T05:30:00.000Z',
      dateDisplay: '11 April 2027',
      dayOfWeek: 'Sunday',
      muhurthamLabel: 'Nikah • 11:00 AM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Dr. Irfan & Mrs. Samina Hussain',
      brideNote: 'With prayers for peace, kindness & lifelong companionship',
      groomHeading: "Groom's Family",
      groomParents: 'Mr. Yusuf & Mrs. Farah Rahman',
      groomNote: 'Honoured to welcome your family to this celebration',
    },
    ritualGuide: {
      eyebrow: 'Serene Procession',
      title: 'Order of the Day',
      intro: 'Olive branches, linen drapery, and quiet elegance from morning Nikah to garden brunch.',
      steps: [
        { number: '01', title: 'Morning Arrivals', subtitle: '10:30 AM', description: 'Fresh mint lemonade & olive-leaf welcome ribbons.' },
        { number: '02', title: 'Nikah Sermon', subtitle: '11:00 AM', description: 'Recitation, vows of trust & joyful family acceptance.' },
        { number: '03', title: 'Garden Brunch', subtitle: '12:30 PM', description: 'Mediterranean mezze, artisanal breads & spiced kahwa.' },
      ],
    },
    etiquette: {
      title: 'Venue Notes',
      items: [
        { title: 'Dress Palette', detail: 'Sage, cream, olive, champagne, or soft earthy neutrals.' },
        { title: 'Outdoor Garden', detail: 'Lawn-friendly footwear is recommended for the sunlit terrace.' },
      ],
    },
    events: [
      { name: 'The Nikah Ceremony', tagline: 'Under the shaded olive pergola', date: 'Sun, 11 Apr 2027', time: '11:00 AM – 12:30 PM', venue: 'The Olive Pavilion', dressCode: 'Cream, Olive & Gold', startIso: '2027-04-11T05:30:00.000Z', endIso: '2027-04-11T07:00:00.000Z' },
      { name: 'Celebration Brunch', tagline: 'Artisanal dining & heartfelt toasts', date: 'Sun, 11 Apr 2027', time: '12:30 PM – 3:30 PM', venue: 'Conservatory Lawn', dressCode: 'Daytime Formal', startIso: '2027-04-11T07:00:00.000Z', endIso: '2027-04-11T10:00:00.000Z' },
    ],
    venue: {
      name: 'The Leela Palace Gardens',
      address: '23, Old Airport Road, Bengaluru, Karnataka 560008',
      note: 'Shaded pathways & wheelchair-accessible garden ramps throughout.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Leela+Palace+Bengaluru',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80', caption: 'Botanical Arch' },
      { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80', caption: 'Under the Olive Tree' },
    ],
    tags: ['islamic', 'olive', 'envelope', 'minimal', 'botanical'],
  },

  // 5. Sikh Anand Karaj (+ Interactive Four Laavan & Gurdwara Etiquette!)
  {
    slug: 'anand-karaj',
    name: 'Anand Karaj',
    subtitle: 'Interactive Four Laavan guide, Gurdwara etiquette & saffron-gold doors',
    tradition: 'sikh',
    region: 'punjabi',
    traditionLabel: 'Sikh / Anand Karaj',
    tierLabel: 'Heritage',
    openingType: 'doors',
    openingLabel: 'Royal Gurdwara Doors',
    openingCta: 'Tap to Enter With Blessings',
    scratchEffect: 'gold-dust',
    fontId: 'marcellus-jost',
    isDark: false,
    motif: 'arch-jali',
    rawPalette: {
      bgPage: '#FBF5E8',
      bgSurface: '#FFFDF8',
      accent: '#1E3A63',
      doorPrimary: '#5B1822',
      doorAccent: '#E4B853',
      sealColor: '#C58A1E',
    },
    blessing: {
      script: 'ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ',
      translation: 'Ik Onkar — One Universal Creator, by the Grace of the True Guru',
    },
    couple: {
      first: 'Simran',
      second: 'Harpreet',
      display: 'Simran & Harpreet',
      monogram: 'S&H',
      tagline: 'Invite you to seek blessings at their sacred Anand Karaj',
      city: 'Amritsar, Punjab',
      weddingDateIso: '2027-02-27T04:30:00.000Z',
      dateDisplay: '27 February 2027',
      dayOfWeek: 'Saturday',
      muhurthamLabel: 'Laavan • 10:00 AM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Sardar Gurmeet & Sardarni Manjit Kaur Gill',
      brideNote: 'With blessings of the entire Gill & Sandhu Parivar',
      groomHeading: "Groom's Family",
      groomParents: 'Sardar Kuldeep & Sardarni Sukhwinder Singh Arora',
      groomNote: 'Warmly welcoming you for Kirtan, Laavan & Langar',
    },
    ritualGuide: {
      eyebrow: 'Four Sacred Hymns',
      title: 'The Four Laavan Explained',
      intro: 'Composed by Guru Ram Das Ji, the four Laavan describe the spiritual journey of two souls becoming one.',
      steps: [
        { number: '01', title: 'First Laav', subtitle: 'Duty & Foundation', description: 'Leaving behind old doubts to walk in righteous commitment and shared purpose.' },
        { number: '02', title: 'Second Laav', subtitle: 'Love & Humility', description: 'Meeting the Guru and nurturing pure devotion, humility, and mutual respect.' },
        { number: '03', title: 'Third Laav', subtitle: 'Detachment & Joy', description: 'A blossoming inner joy that rises above worldly noise in serene harmony.' },
        { number: '04', title: 'Fourth Laav', subtitle: 'Eternal Union', description: 'Two hearts merging as one soul in divine peace — Ek Jot Do Moorti.' },
      ],
    },
    etiquette: {
      title: 'Gurdwara Etiquette Guide',
      items: [
        { title: 'Cover Your Head', detail: 'Scarves / rumals are kindly provided at the entrance for all guests.' },
        { title: 'Remove Footwear', detail: 'Please leave shoes at the dedicated joda ghar before entering the Darbar Hall.' },
        { title: 'Floor Seating', detail: 'Guests sit cross-legged facing the Sri Guru Granth Sahib Ji; chairs are arranged for elders.' },
        { title: 'Langar Prasad', detail: 'Please join the warm community vegetarian meal following the ceremony.' },
      ],
    },
    events: [
      { name: 'Milni & Morning Tea', tagline: 'Joyful union of both families & garlands', date: 'Sat, 27 Feb 2027', time: '8:30 AM – 9:30 AM', venue: 'Courtyard Entrance', dressCode: 'Pastels, Ivory & Gold', startIso: '2027-02-27T03:00:00.000Z', endIso: '2027-02-27T04:00:00.000Z' },
      { name: 'Anand Karaj & Ardaas', tagline: 'Four sacred Laavan hymns & blessings', date: 'Sat, 27 Feb 2027', time: '10:00 AM – 12:00 PM', venue: 'Main Darbar Hall', dressCode: 'Modest Traditional (Head Covered)', startIso: '2027-02-27T04:30:00.000Z', endIso: '2027-02-27T06:30:00.000Z' },
      { name: 'Royal Reception & Bhangra', tagline: 'Evening celebration, dhol & dinner', date: 'Sat, 27 Feb 2027', time: '7:30 PM – 11:30 PM', venue: 'Maharaja Lawn', dressCode: 'Black Tie / Royal Punjabi', startIso: '2027-02-27T14:00:00.000Z', endIso: '2027-02-27T18:00:00.000Z' },
    ],
    venue: {
      name: 'Taj Swarna, Amritsar',
      address: 'Plot C-3, Outer Circular Road, Basant Avenue, Amritsar 143001',
      note: 'Dedicated shuttle service runs directly to the Gurdwara Darbar Hall.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+Swarna+Amritsar',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80', caption: 'Sacred Union' },
      { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80', caption: 'Together in Grace' },
    ],
    tags: ['sikh', 'anand-karaj', 'four-laavan', 'gurdwara', 'punjabi'],
  },

  // 6. Ivory Swan (Old-Money Classic Envelope)
  {
    slug: 'ivory-swan',
    name: 'Ivory Swan',
    subtitle: 'Pearl-ivory wax-sealed old-money aesthetic with lace serif grace',
    tradition: 'interfaith',
    traditionLabel: 'Interfaith / Classic',
    tierLabel: 'Signature',
    openingType: 'envelope',
    openingLabel: 'Pearl Stationery Envelope',
    openingCta: 'Unseal the Invitation',
    scratchEffect: 'pearls',
    fontId: 'cormorant-jakarta',
    isDark: false,
    motif: 'minimal-frame',
    rawPalette: {
      bgPage: '#F8F6F1',
      bgSurface: '#FFFFFF',
      accent: '#6F5834',
      doorPrimary: '#EDE7DC',
      doorAccent: '#8C6F3F',
      sealColor: '#6F5834',
    },
    blessing: {
      script: 'Forever & Always',
      translation: 'Two hearts choosing each other, every single day',
    },
    couple: {
      first: 'Elena',
      second: 'Rohan',
      display: 'Elena & Rohan',
      monogram: 'E&R',
      tagline: 'Invite you to celebrate an understated weekend of love & laughter',
      city: 'Goa, India',
      weddingDateIso: '2027-01-23T11:30:00.000Z',
      dateDisplay: '23 January 2027',
      dayOfWeek: 'Saturday',
      muhurthamLabel: 'Sunset Vows • 5:00 PM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Mr. Thomas & Mrs. Clara Fernandes',
      brideNote: 'With love and joy from Lisbon & Goa',
      groomHeading: "Groom's Family",
      groomParents: 'Mr. Vikram & Mrs. Anjali Mehta',
      groomNote: 'Warmly welcoming friends from near and far',
    },
    ritualGuide: {
      eyebrow: 'Wedding Weekend',
      title: 'Signature Moments',
      intro: 'Minimalist poetry, soft candlelight, and champagne by the sea.',
      steps: [
        { number: '01', title: 'Welcome Aperitivo', subtitle: 'Friday Dusk', description: 'Chilled prosecco, acoustic strings & coastal sunset.' },
        { number: '02', title: 'Exchange of Vows', subtitle: 'Saturday 5 PM', description: 'Personal vows framed by white roses & sea breeze.' },
        { number: '03', title: 'Al Fresco Supper', subtitle: 'Saturday Night', description: 'Long candlelit tables beneath twinkling fairy lights.' },
      ],
    },
    etiquette: {
      title: 'Dress & Travel',
      items: [
        { title: 'Attire', detail: 'Ivory, champagne, black tie optional, or breezy coastal formal.' },
        { title: 'Heels Note', detail: 'Block heels or flats are ideal for the cliffside lawn.' },
      ],
    },
    events: [
      { name: 'Coastal Vows', tagline: 'Promises spoken at golden hour', date: 'Sat, 23 Jan 2027', time: '5:00 PM – 6:30 PM', venue: 'The White Terrace', dressCode: 'Champagne & Neutral Formal', startIso: '2027-01-23T11:30:00.000Z', endIso: '2027-01-23T13:00:00.000Z' },
      { name: 'Candlelit Supper', tagline: 'Long tables, jazz trio & champagne tower', date: 'Sat, 23 Jan 2027', time: '7:30 PM – 11:30 PM', venue: 'Grand Verandah', dressCode: 'Black Tie Optional', startIso: '2027-01-23T14:00:00.000Z', endIso: '2027-01-23T18:00:00.000Z' },
    ],
    venue: {
      name: 'Taj Exotica Resort, Goa',
      address: 'Calwaddo, Benaulim, South Goa 403716',
      note: 'Airport shuttle transfers available on prior RSVP confirmation.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+Exotica+Goa',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80', caption: 'By the Coast' },
      { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80', caption: 'Candlelit Tables' },
    ],
    tags: ['classic', 'old-money', 'ivory', 'envelope', 'minimal'],
  },

  // 7. Christian / Botanical Chapel Arch (Garden Vows)
  {
    slug: 'garden-vows',
    name: 'Garden Vows',
    subtitle: 'Botanical white-floral chapel arch & olive greenery envelope',
    tradition: 'christian',
    traditionLabel: 'Christian / Vows',
    tierLabel: 'Signature',
    openingType: 'envelope',
    openingLabel: 'Botanical Chapel Envelope',
    openingCta: 'Open Our Vows',
    scratchEffect: 'pearls',
    fontId: 'alex-brush-raleway',
    isDark: false,
    motif: 'botanical',
    rawPalette: {
      bgPage: '#F0F5F1',
      bgSurface: '#FFFFFF',
      accent: '#2D5A44',
      doorPrimary: '#DDE8E0',
      doorAccent: '#2D5A44',
      sealColor: '#2D5A44',
    },
    blessing: {
      script: '1 Corinthians 13:13',
      translation: 'And now these three remain: faith, hope and love. But the greatest of these is love.',
    },
    couple: {
      first: 'Hannah',
      second: 'Daniel',
      display: 'Hannah & Daniel',
      monogram: 'H&D',
      tagline: 'Together with their families, invite you to their wedding mass & reception',
      city: 'Kochi, Kerala',
      weddingDateIso: '2027-05-08T09:30:00.000Z',
      dateDisplay: '08 May 2027',
      dayOfWeek: 'Saturday',
      muhurthamLabel: 'Holy Matrimony • 3:00 PM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Mr. Joseph & Mrs. Mary Mathew',
      brideNote: 'Giving thanks for family, faith & joyful beginnings',
      groomHeading: "Groom's Family",
      groomParents: 'Mr. David & Mrs. Grace Abraham',
      groomNote: 'Looking forward to celebrating together in Kochi',
    },
    ritualGuide: {
      eyebrow: 'Service Order',
      title: 'Holy Matrimony & Reception',
      intro: 'A timeless ceremony of hymns, Scripture, rings & warm celebration.',
      steps: [
        { number: '01', title: 'Processional & Hymns', subtitle: '3:00 PM', description: 'Choir prelude welcoming the bride down the flower-lined aisle.' },
        { number: '02', title: 'Vows & Blessing of Rings', subtitle: '3:30 PM', description: 'Sacred promises exchanged before God, family, and friends.' },
        { number: '03', title: 'Garden Reception', subtitle: '6:00 PM', description: 'First dance, cake cutting, heartfelt speeches & live band.' },
      ],
    },
    etiquette: {
      title: 'Chapel & Reception Notes',
      items: [
        { title: 'Unplugged Ceremony', detail: 'Kindly silence phones during the ceremony so everyone stays present.' },
        { title: 'Garden Attire', detail: 'Soft sage, floral pastels, linen suits, or classic formalwear.' },
      ],
    },
    events: [
      { name: 'Wedding Mass & Vows', tagline: 'Hymns, Scripture & exchange of rings', date: 'Sat, 08 May 2027', time: '3:00 PM – 4:30 PM', venue: 'St. Francis Chapel', dressCode: 'Church Formal / Pastel', startIso: '2027-05-08T09:30:00.000Z', endIso: '2027-05-08T11:00:00.000Z' },
      { name: 'Evening Garden Reception', tagline: 'Dinner, toasts & first dance under lights', date: 'Sat, 08 May 2027', time: '6:00 PM – 10:30 PM', venue: 'Heritage Courtyard Lawn', dressCode: 'Cocktail / Formal', startIso: '2027-05-08T12:30:00.000Z', endIso: '2027-05-08T17:00:00.000Z' },
    ],
    venue: {
      name: 'Taj Malabar Resort & Spa',
      address: 'Willingdon Island, Kochi, Kerala 682009',
      note: 'Harbour ferry & valet parking available from the main jetty.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+Malabar+Resort+Kochi',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80', caption: 'White Floral Aisle' },
      { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80', caption: 'Garden Promise' },
    ],
    tags: ['christian', 'garden', 'botanical', 'envelope', 'chapel'],
  },

  // 8. South Indian Kanjivaram Kalyanam
  {
    slug: 'kanjivaram-kalyanam',
    name: 'Kalyanam',
    subtitle: 'Temple-border Kanjivaram crimson & mango-gold doors for South Indian weddings',
    tradition: 'hindu',
    region: 'south-indian',
    traditionLabel: 'South Indian',
    tierLabel: 'Heritage',
    openingType: 'doors',
    openingLabel: 'Carved Temple Gopuram Doors',
    openingCta: 'Open Kalyanam Doors',
    scratchEffect: 'gold-dust',
    fontId: 'prata-jakarta',
    isDark: true,
    motif: 'mandala',
    rawPalette: {
      bgPage: '#2B0C10',
      bgSurface: '#3E1117',
      accent: '#EFC963',
      doorPrimary: '#52151B',
      doorAccent: '#F0C85D',
      sealColor: '#D49E2A',
    },
    blessing: {
      script: 'శుభమస్తు • சுபமஸ்து',
      translation: 'May auspiciousness, harmony & prosperity grace this sacred union',
    },
    couple: {
      first: 'Lakshmi',
      second: 'Karthik',
      display: 'Lakshmi & Karthik',
      monogram: 'L&K',
      tagline: 'Solicit your gracious presence at the auspicious Muhurtham',
      city: 'Chennai, Tamil Nadu',
      weddingDateIso: '2027-02-21T03:30:00.000Z',
      dateDisplay: '21 February 2027',
      dayOfWeek: 'Sunday',
      muhurthamLabel: 'Muhurtham • 9:00 AM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Shri Sundaram & Smt. Meenakshi Iyer',
      brideNote: 'With blessings of grandparents & extended family',
      groomHeading: "Groom's Family",
      groomParents: 'Shri Venkat & Smt. Padma Subramanian',
      groomNote: 'Warmly inviting you for Muhurtham & Banana Leaf Sadya',
    },
    ritualGuide: {
      eyebrow: 'Sacred Traditions',
      title: 'Kalyanam Ritual Highlights',
      intro: 'Timeless Vedic chants, jasmine garlands & Nadaswaram melodies.',
      steps: [
        { number: '01', title: 'Kashi Yatra & Oonjal', subtitle: 'Playful Traditions', description: 'Blessings, swing songs & joyous teasing between families.' },
        { number: '02', title: 'Kanyadaanam', subtitle: 'Sacred Gift', description: 'Parents lovingly entrust the bride amidst Vedic chanting.' },
        { number: '03', title: 'Mangalya Dharanam', subtitle: 'Muhurtham', description: 'Tying the sacred Thaali as guests shower turmeric rice (Akshata).' },
        { number: '04', title: 'Kalyana Sadya', subtitle: 'Feast', description: 'Traditional 24-course feast served on fresh banana leaves.' },
      ],
    },
    etiquette: {
      title: 'Cultural Notes',
      items: [
        { title: 'Silk Attire', detail: 'Kanjivaram sarees, veshtis, angavastrams, or festive traditional wear.' },
        { title: 'Morning Muhurtham', detail: 'Hot filter coffee & tiffin breakfast served from 7:30 AM onward.' },
      ],
    },
    events: [
      { name: 'Nalangu & Music Evening', tagline: 'Classical vocal concert & warm welcome', date: 'Sat, 20 Feb 2027', time: '6:00 PM – 9:00 PM', venue: 'Temple Mandapam', dressCode: 'Silk & Jasmine Florals', startIso: '2027-02-20T12:30:00.000Z', endIso: '2027-02-20T15:30:00.000Z' },
      { name: 'Muhurtham & Sadya Feast', tagline: 'Sacred Mangalya Dharanam & banana leaf lunch', date: 'Sun, 21 Feb 2027', time: '9:00 AM – 1:30 PM', venue: 'Grand Kalyana Hall', dressCode: 'Kanjivaram / Veshti', startIso: '2027-02-21T03:30:00.000Z', endIso: '2027-02-21T08:00:00.000Z' },
    ],
    venue: {
      name: 'ITC Grand Chola, Chennai',
      address: '63, Mount Road, Guindy, Chennai, Tamil Nadu 600032',
      note: 'Dedicated Sadya dining wing located beside the Rajendra Hall.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ITC+Grand+Chola+Chennai',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80', caption: 'Silk & Gold Heritage' },
      { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80', caption: 'Temple Mandapam' },
    ],
    tags: ['south-indian', 'tamil', 'telugu', 'kanjivaram', 'doors'],
  },

  // 9. Bengali Sindoor & Alpana
  {
    slug: 'bengal-alpana',
    name: 'Sindoor & Alpana',
    subtitle: 'Ivory linen, alta-red Alpana motifs & grand velvet curtains',
    tradition: 'hindu',
    region: 'bengali',
    traditionLabel: 'Bengali Biye',
    tierLabel: 'Grand',
    openingType: 'curtains',
    openingLabel: 'Alta-Red Velvet Curtains',
    openingCta: 'Part the Curtains',
    scratchEffect: 'fireworks',
    fontId: 'cormorant-jakarta',
    isDark: false,
    motif: 'floral',
    rawPalette: {
      bgPage: '#FCF5EF',
      bgSurface: '#FFFFFF',
      accent: '#8E1621',
      doorPrimary: '#6D0F18',
      doorAccent: '#EBC369',
      sealColor: '#8E1621',
    },
    blessing: {
      script: 'শুভ বিবাহ • প্রজাপতয়ে নমঃ',
      translation: 'Seeking blessings for a joyful, lifelong Bengali union',
    },
    couple: {
      first: 'Sohini',
      second: 'Ritwik',
      display: 'Sohini & Ritwik',
      monogram: 'S&R',
      tagline: 'Cordially invite you to bless their Subho Bibaho & Bou Bhaat',
      city: 'Kolkata, West Bengal',
      weddingDateIso: '2027-02-12T13:00:00.000Z',
      dateDisplay: '12 February 2027',
      dayOfWeek: 'Friday',
      muhurthamLabel: 'Lagno • 6:30 PM IST',
    },
    families: {
      brideHeading: 'Kanyapaksha',
      brideParents: 'Shri Subrata & Smt. Arpita Chatterjee',
      brideNote: 'With blessings from Ballygunge, Kolkata',
      groomHeading: 'Barapaksha',
      groomParents: 'Shri Debashish & Smt. Madhumita Sen',
      groomNote: 'Warmly welcoming you for Biye & Bou Bhaat',
    },
    ritualGuide: {
      eyebrow: 'Bengali Heritage',
      title: 'Timeless Biye Rituals',
      intro: 'Shankh dhwani, ulu-dhwani, sweet paan leaves & unforgettable joy.',
      steps: [
        { number: '01', title: 'Gaye Holud', subtitle: 'Morning Ritual', description: 'Sacred turmeric paste, marigold warmth & conch shell calls.' },
        { number: '02', title: 'Subho Drishti', subtitle: 'First Glance', description: 'Lowering the betel leaves to meet each other’s gaze with laughter.' },
        { number: '03', title: 'Mala Badal', subtitle: 'Garlands', description: 'Exchanging fragrant flower garlands three times in joy.' },
        { number: '04', title: 'Sindoor Daan', subtitle: 'Forever', description: 'A sacred vermilion blessing marking the beginning of a shared life.' },
      ],
    },
    etiquette: {
      title: 'Celebration Notes',
      items: [
        { title: 'Dress Code', detail: 'Red-and-white Jamdani, Benarasi silk, kurta-punjabi, or festive ethnic.' },
        { title: 'Sweet Welcome', detail: 'Traditional Sandesh, Mishti Doi & evening snacks served continuously.' },
      ],
    },
    events: [
      { name: 'Gaye Holud', tagline: 'Turmeric, marigolds & folk songs', date: 'Fri, 12 Feb 2027', time: '9:30 AM – 12:30 PM', venue: 'Courtyard Lawn', dressCode: 'Yellow & Red Border', startIso: '2027-02-12T04:00:00.000Z', endIso: '2027-02-12T07:00:00.000Z' },
      { name: 'Subho Bibaho', tagline: 'Subho Drishti, Mala Badal & Sindoor Daan', date: 'Fri, 12 Feb 2027', time: '6:30 PM – 11:00 PM', venue: 'Rajbari Ballroom', dressCode: 'Benarasi / Silk Punjabi', startIso: '2027-02-12T13:00:00.000Z', endIso: '2027-02-12T17:30:00.000Z' },
      { name: 'Bou Bhaat Reception', tagline: 'Grand Bengali feast & classical music', date: 'Sun, 14 Feb 2027', time: '7:00 PM – 11:00 PM', venue: 'Victoria Pavilion', dressCode: 'Formal Ethnic', startIso: '2027-02-14T13:30:00.000Z', endIso: '2027-02-14T17:30:00.000Z' },
    ],
    venue: {
      name: 'Taj Bengal, Kolkata',
      address: '34B, Belvedere Road, Alipore, Kolkata 700027',
      note: 'Valet parking available at Gate 2 throughout all ceremonies.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+Bengal+Kolkata',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80', caption: 'Benarasi Heritage' },
      { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80', caption: 'Rajbari Lights' },
    ],
    tags: ['bengali', 'kolkata', 'alpana', 'curtains', 'sindoor'],
  },

  // 10. Marathi Paithani Rajwada
  {
    slug: 'paithani-rajwada',
    name: 'Paithani Rajwada',
    subtitle: 'Peacock-plum Paithani gold drapes with Mangalashtak guide',
    tradition: 'hindu',
    region: 'marathi',
    traditionLabel: 'Marathi Lagna',
    tierLabel: 'Heritage',
    openingType: 'curtains',
    openingLabel: 'Paithani Silk Drapes',
    openingCta: 'Part the Antarpat',
    scratchEffect: 'fireworks',
    fontId: 'playfair-lato',
    isDark: true,
    motif: 'mandala',
    rawPalette: {
      bgPage: '#210C22',
      bgSurface: '#311233',
      accent: '#EDC45E',
      doorPrimary: '#47184A',
      doorAccent: '#F0CA65',
      sealColor: '#C59A38',
    },
    blessing: {
      script: 'शुभमंगल सावधान',
      translation: 'With heartfelt joy, seeking your auspicious blessings for the bride and groom',
    },
    couple: {
      first: 'Aditi',
      second: 'Pranav',
      display: 'Aditi & Pranav',
      monogram: 'A&P',
      tagline: 'Invite you to witness the sacred Mangalashtak & Saptapadi',
      city: 'Pune, Maharashtra',
      weddingDateIso: '2027-03-14T06:00:00.000Z',
      dateDisplay: '14 March 2027',
      dayOfWeek: 'Sunday',
      muhurthamLabel: 'Shubh Muhurat • 11:30 AM IST',
    },
    families: {
      brideHeading: "Bride's Family",
      brideParents: 'Shri Milind & Smt. Madhuri Kulkarni',
      brideNote: 'With blessings from the Kulkarni & Joshi families',
      groomHeading: "Groom's Family",
      groomParents: 'Shri Sameer & Smt. Sneha Deshpande',
      groomNote: 'Warmly welcoming you to celebrate in Pune',
    },
    ritualGuide: {
      eyebrow: 'Marathi Traditions',
      title: 'The Sacred Lagna Moments',
      intro: 'Traditional Mangalashtak verses, silk Antarpat reveal & joyous shower of Akshata.',
      steps: [
        { number: '01', title: 'Halad & Sangeet', subtitle: 'Festive Eve', description: 'Warm turmeric blessings, lavani beats & family performances.' },
        { number: '02', title: 'Antarpat & Mangalashtak', subtitle: 'Sacred Moment', description: 'Eight auspicious verses sung as the silk curtain parts between the couple.' },
        { number: '03', title: 'Varmala & Saptapadi', subtitle: 'Seven Vows', description: 'Exchanging garlands and promises around the sacred fire.' },
        { number: '04', title: 'Pangat Feast', subtitle: 'Hospitality', description: 'Traditional Maharashtrian wedding feast with puran poli & shrikhand.' },
      ],
    },
    etiquette: {
      title: 'Guest Notes',
      items: [
        { title: 'Attire', detail: 'Nauvari or Paithani sarees, phetas, kurtas & festive jewel tones.' },
        { title: 'Akshata Bowls', detail: 'Provided to every seated guest just before the Mangalashtak begins.' },
      ],
    },
    events: [
      { name: 'Halad & Music Night', tagline: 'Marigold warmth & vibrant folk dance', date: 'Sat, 13 Mar 2027', time: '5:30 PM – 9:30 PM', venue: 'Peacock Terrace', dressCode: 'Yellow, Purple & Gold', startIso: '2027-03-13T12:00:00.000Z', endIso: '2027-03-13T16:00:00.000Z' },
      { name: 'Lagna Sohala & Pangat', tagline: 'Mangalashtak, Saptapadi & royal lunch', date: 'Sun, 14 Mar 2027', time: '11:30 AM – 3:00 PM', venue: 'Rajwada Hall', dressCode: 'Paithani / Pheta Traditional', startIso: '2027-03-14T06:00:00.000Z', endIso: '2027-03-14T09:30:00.000Z' },
    ],
    venue: {
      name: 'The Ritz-Carlton, Pune',
      address: 'Golf Course Square, Airport Road, Yerwada, Pune 411006',
      note: 'Complimentary traditional phete tying counter available near the lobby.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Ritz-Carlton+Pune',
    },
    galleryCaptions: [
      { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80', caption: 'Royal Paithani Glow' },
      { url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80', caption: 'Together in Pune' },
    ],
    tags: ['marathi', 'paithani', 'antarpat', 'curtains', 'pune'],
  },
];

export const SIGNATURE_THEMES: SignatureTheme[] = RAW_SIGNATURE_THEMES.map(hydrateSignature);

export function getSignatureThemeBySlug(slug: string): SignatureTheme | undefined {
  return SIGNATURE_THEMES.find((t) => t.slug === slug);
}

export const TRADITION_FILTERS: { id: 'all' | Tradition; label: string }[] = [
  { id: 'all', label: 'All Religions' },
  { id: 'hindu', label: 'Hindu' },
  { id: 'muslim', label: 'Muslim' },
  { id: 'sikh', label: 'Sikh' },
  { id: 'christian', label: 'Christian' },
  { id: 'interfaith', label: 'Interfaith / Classic' },
];
