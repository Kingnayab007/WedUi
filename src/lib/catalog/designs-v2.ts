import type { Region, Tradition } from '@/lib/catalog/traditions';
import type { Tier } from '@/lib/catalog/tiers';
import { FONT_PAIRING_MAP, FONT_PAIRINGS, type FontPairing } from '@/lib/templates/fonts';
import { autoFixContrast, getContrastRatio, hexToRgba, pickBestInk } from '@/lib/themes/contrast';
import type { OpeningType, SignatureTheme } from '@/lib/signature-themes/registry';

export interface DesignV2Spec {
  slug: string;
  name: string;
  subtitle: string;
  tradition: Tradition;
  region?: Region | null;
  tier: Tier;
  openingType: OpeningType;
  openingLabel: string;
  openingCta: string;
  motif: SignatureTheme['motif'];
  isDark: boolean;
  /** Color-blocking section tone for the story/details contrast band */
  blockTone: 'maroon' | 'emerald' | 'marigold' | 'ivory';
  fontId: string;
  rawPalette: {
    bgPage: string;
    bgSurface: string;
    accent: string;
    doorPrimary: string;
    doorAccent: string;
    sealColor: string;
  };
  /** Optional bespoke local watercolor background image path */
  image?: string;
  /** Explicitly flag designs that must avoid deity imagery (Sikh & Muslim). */
  noDeityImagery: boolean;
  blessing: {
    script: string;
    translation: string;
    verifyWithClient: boolean;
  };
  couple: {
    display: string;
    monogram: string;
    tagline: string;
    dateDisplay: string;
    city: string;
    weddingDateIso: string;
  };
  events: {
    name: string;
    date: string;
    time: string;
    venue: string;
    dressCode: string;
  }[];
  venue: {
    name: string;
    address: string;
    mapsUrl: string;
  };
}

export const DESIGNS_V2_SPECS: DesignV2Spec[] = [
  {
    slug: 'kashi-ghat',
    name: 'Kashi Ghat',
    subtitle: 'Sandstone river steps, marigold glow & carved royal doors at dusk',
    image: '/images/previews/kashi-ghat.jpg',
    tradition: 'hindu',
    region: 'pan-indian',
    tier: 'royal',
    openingType: 'doors',
    openingLabel: 'Carved Sandstone Doors',
    openingCta: 'Open Ghat Doors',
    motif: 'mandala',
    isDark: false,
    blockTone: 'marigold',
    fontId: 'cinzel-dec-cormorant',
    rawPalette: {
      bgPage: '#FBF6EC',
      bgSurface: '#FFFDF8',
      accent: '#7B112D',
      doorPrimary: '#5A1E1C',
      doorAccent: '#D98C21',
      sealColor: '#7B112D',
    },
    noDeityImagery: false,
    blessing: {
      script: 'Client-supplied invocation',
      translation: 'Replace with family-approved Sanskrit or Hindi blessing before publishing',
      verifyWithClient: true,
    },
    couple: {
      display: 'Devika & Raghav',
      monogram: 'D · R',
      tagline: 'By the timeless lanterns of Varanasi',
      dateDisplay: '12 November 2027',
      city: 'Varanasi',
      weddingDateIso: '2027-11-12T12:30:00.000Z',
    },
    events: [
      { name: 'Haldi & Ghat Morning', date: 'Thu, 11 Nov 2027', time: '9:30 AM', venue: 'River Terrace', dressCode: 'Marigold & Ivory' },
      { name: 'Varmala & Pheras', date: 'Fri, 12 Nov 2027', time: '5:30 PM', venue: 'Sandstone Mandap', dressCode: 'Heritage Banarasi Silk' },
    ],
    venue: {
      name: 'BrijRama Palace Ghat',
      address: 'Darbhanga Ghat, Varanasi, Uttar Pradesh 221001',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Darbhanga+Ghat+Varanasi',
    },
  },
  {
    slug: 'sarovar-dawn',
    name: 'Sarovar Dawn',
    subtitle: 'Quiet morning gold over still water, pearl ivory & scalloped darbar doors',
    image: '/images/previews/sarovar-dawn.jpg',
    tradition: 'sikh',
    region: 'punjabi',
    tier: 'royal',
    openingType: 'doors',
    openingLabel: 'Scalloped Dawn Doors',
    openingCta: 'Open Sarovar Doors',
    motif: 'arch-jali',
    isDark: false,
    blockTone: 'ivory',
    fontId: 'cormorant-jakarta',
    rawPalette: {
      bgPage: '#FAF6EE',
      bgSurface: '#FFFFFF',
      accent: '#9E6A1C',
      doorPrimary: '#5D4018',
      doorAccent: '#E2C17A',
      sealColor: '#B57B1C',
    },
    noDeityImagery: true,
    blessing: {
      script: 'Client-supplied blessing',
      translation: 'Have Gurmukhi / English wedding text checked by the family before publishing',
      verifyWithClient: true,
    },
    couple: {
      display: 'Gurpreet & Armaan',
      monogram: 'G · A',
      tagline: 'In gratitude, warmth, and serene morning light',
      dateDisplay: '27 February 2027',
      city: 'Amritsar',
      weddingDateIso: '2027-02-27T04:00:00.000Z',
    },
    events: [
      { name: 'Milni & Anand Karaj', date: 'Sat, 27 Feb 2027', time: '9:30 AM', venue: 'Main Darbar Hall', dressCode: 'Warm Ivory & Gold (head covered)' },
      { name: 'Langar & Reception', date: 'Sat, 27 Feb 2027', time: '7:30 PM', venue: 'Sarovar Lawn', dressCode: 'Formal Punjabi Silk' },
    ],
    venue: {
      name: 'Heritage Sarovar Grounds',
      address: 'Amritsar, Punjab',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amritsar+Punjab',
    },
  },
  {
    slug: 'noor-mahal',
    name: 'Noor Mahal',
    subtitle: 'Emerald velvet curtains, Lucknawi jali geometry & candlelit antique gold',
    image: '/images/previews/noor-mahal.jpg',
    tradition: 'muslim',
    region: 'lucknowi',
    tier: 'royal',
    openingType: 'curtains',
    openingLabel: 'Emerald Velvet Curtains',
    openingCta: 'Part the Curtains',
    motif: 'arch-jali',
    isDark: true,
    blockTone: 'emerald',
    fontId: 'prata-jakarta',
    rawPalette: {
      bgPage: '#0B2E29',
      bgSurface: '#0F4C45',
      accent: '#E2C17A',
      doorPrimary: '#082521',
      doorAccent: '#D9B462',
      sealColor: '#9E7722',
    },
    noDeityImagery: true,
    blessing: {
      script: 'Client-supplied greeting',
      translation: 'Have Arabic / Urdu / English Nikah wording checked by the family before publishing',
      verifyWithClient: true,
    },
    couple: {
      display: 'Zoya & Farhan',
      monogram: 'Z · F',
      tagline: 'An evening of grace, lanterns, and heartfelt duas',
      dateDisplay: '19 March 2027',
      city: 'Lucknow',
      weddingDateIso: '2027-03-19T13:30:00.000Z',
    },
    events: [
      { name: 'Nikah Ceremony', date: 'Fri, 19 Mar 2027', time: '6:30 PM', venue: 'Emerald Courtyard', dressCode: 'Ivory, Emerald & Gold' },
      { name: 'Walima Banquet', date: 'Sat, 20 Mar 2027', time: '8:00 PM', venue: 'Noor Pavilion', dressCode: 'Formal Evening Attire' },
    ],
    venue: {
      name: 'Noor Mahal Courtyard',
      address: 'Hazratganj, Lucknow, Uttar Pradesh',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hazratganj+Lucknow',
    },
  },
  {
    slug: 'stained-glass',
    name: 'Stained Glass',
    subtitle: 'Cathedral sapphire light, rose-window geometry & leaded amber accents',
    image: '/images/previews/stained-glass.jpg',
    tradition: 'christian',
    region: 'international',
    tier: 'signature',
    openingType: 'doors',
    openingLabel: 'Cathedral Oak Doors',
    openingCta: 'Enter the Chapel',
    motif: 'art-deco',
    isDark: true,
    blockTone: 'maroon',
    fontId: 'playfair-lato',
    rawPalette: {
      bgPage: '#111C33',
      bgSurface: '#182848',
      accent: '#E8C568',
      doorPrimary: '#241812',
      doorAccent: '#D9A13B',
      sealColor: '#7B112D',
    },
    noDeityImagery: false,
    blessing: {
      script: 'Client-supplied verse',
      translation: 'Replace with the couple’s chosen reading or scripture before publishing',
      verifyWithClient: true,
    },
    couple: {
      display: 'Clara & Daniel',
      monogram: 'C · D',
      tagline: 'Beneath amber light and sacred vows',
      dateDisplay: '22 May 2027',
      city: 'Bengaluru',
      weddingDateIso: '2027-05-22T10:30:00.000Z',
    },
    events: [
      { name: 'Wedding Mass', date: 'Sat, 22 May 2027', time: '4:00 PM', venue: 'St. Mark’s Nave', dressCode: 'Church Formal' },
      { name: 'Evening Reception', date: 'Sat, 22 May 2027', time: '7:30 PM', venue: 'Glasshouse Lawn', dressCode: 'Black Tie Optional' },
    ],
    venue: {
      name: 'St. Mark’s Cathedral Grounds',
      address: 'MG Road, Bengaluru, Karnataka',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=St+Marks+Cathedral+Bengaluru',
    },
  },
  {
    slug: 'white-chapel',
    name: 'White Chapel',
    subtitle: 'Sun-bleached Goan limewash, coastal olive sage & calm paper envelope',
    image: '/images/previews/white-chapel.jpg',
    tradition: 'christian',
    region: 'goan',
    tier: 'essential',
    openingType: 'envelope',
    openingLabel: 'Linen Envelope',
    openingCta: 'Open Invitation',
    motif: 'minimal-frame',
    isDark: false,
    blockTone: 'ivory',
    fontId: 'cormorant-jakarta',
    rawPalette: {
      bgPage: '#FBFBF8',
      bgSurface: '#FFFFFF',
      accent: '#4F6652',
      doorPrimary: '#ECEEE8',
      doorAccent: '#8DA390',
      sealColor: '#4F6652',
    },
    noDeityImagery: false,
    blessing: {
      script: 'With love and gratitude',
      translation: 'Customize with family-approved chapel blessing before publishing',
      verifyWithClient: true,
    },
    couple: {
      display: 'Rebecca & Julian',
      monogram: 'R · J',
      tagline: 'Salt air, bells, and a quiet coastal promise',
      dateDisplay: '11 December 2027',
      city: 'Goa',
      weddingDateIso: '2027-12-11T10:30:00.000Z',
    },
    events: [
      { name: 'Chapel Vows & Brunch', date: 'Sat, 11 Dec 2027', time: '11:00 AM', venue: 'Our Lady Courtyard', dressCode: 'Coastal Linen & White' },
    ],
    venue: {
      name: 'Assagao White Chapel',
      address: 'Assagao, North Goa 403507',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Assagao+Goa',
    },
  },
  {
    slug: 'chuppah-grove',
    name: 'Chuppah Grove',
    subtitle: 'Olive-branch curtains, twilight navy & warm champagne candlelight',
    image: '/images/previews/chuppah-grove.jpg',
    tradition: 'jewish',
    region: 'international',
    tier: 'signature',
    openingType: 'curtains',
    openingLabel: 'Linen Canopy Curtains',
    openingCta: 'Part the Canopy',
    motif: 'botanical',
    isDark: false,
    blockTone: 'emerald',
    fontId: 'playfair-lato',
    rawPalette: {
      bgPage: '#F5F6F1',
      bgSurface: '#FFFFFF',
      accent: '#3E5242',
      doorPrimary: '#24352A',
      doorAccent: '#C9AD76',
      sealColor: '#3E5242',
    },
    noDeityImagery: false,
    blessing: {
      script: 'Client-supplied blessing',
      translation: 'Have Hebrew / English Chuppah blessing checked by the family before publishing',
      verifyWithClient: true,
    },
    couple: {
      display: 'Noa & Ethan',
      monogram: 'N · E',
      tagline: 'Beneath the olive trees and seven blessings',
      dateDisplay: '05 September 2027',
      city: 'Mumbai',
      weddingDateIso: '2027-09-05T12:00:00.000Z',
    },
    events: [
      { name: 'Ketubah & Chuppah', date: 'Sun, 05 Sep 2027', time: '5:00 PM', venue: 'Olive Grove Terrace', dressCode: 'Garden Formal' },
      { name: 'Hora & Dinner', date: 'Sun, 05 Sep 2027', time: '7:00 PM', venue: 'Cedar Pavilion', dressCode: 'Festive Formal' },
    ],
    venue: {
      name: 'Olive Grove Pavilion',
      address: 'Alibaug, Maharashtra',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alibaug+Maharashtra',
    },
  },
  {
    slug: 'bodhi-courtyard',
    name: 'Bodhi Courtyard',
    subtitle: 'Tranquil lotus linen, warm sandstone & gentle paper envelope reveal',
    image: '/images/previews/bodhi-courtyard.jpg',
    tradition: 'buddhist',
    region: 'pan-indian',
    tier: 'essential',
    openingType: 'envelope',
    openingLabel: 'Lotus Paper Envelope',
    openingCta: 'Unseal the Note',
    motif: 'floral',
    isDark: false,
    blockTone: 'ivory',
    fontId: 'cormorant-jakarta',
    rawPalette: {
      bgPage: '#FBF6EC',
      bgSurface: '#FFFDF9',
      accent: '#8B4A2F',
      doorPrimary: '#EDE0CE',
      doorAccent: '#C9986E',
      sealColor: '#8B4A2F',
    },
    noDeityImagery: false,
    blessing: {
      script: 'With mindfulness and metta',
      translation: 'Customize with family-approved Buddhist vows or verse before publishing',
      verifyWithClient: true,
    },
    couple: {
      display: 'Tenzin & Maya',
      monogram: 'T · M',
      tagline: 'Walking gently together toward a quiet dawn',
      dateDisplay: '14 October 2027',
      city: 'Dharamshala',
      weddingDateIso: '2027-10-14T05:30:00.000Z',
    },
    events: [
      { name: 'Morning Blessing & Tea', date: 'Thu, 14 Oct 2027', time: '10:30 AM', venue: 'Lotus Courtyard', dressCode: 'Warm Earth Tones & Linen' },
    ],
    venue: {
      name: 'Bodhi Garden Sanctuary',
      address: 'McLeod Ganj, Dharamshala, Himachal Pradesh',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dharamshala+Himachal+Pradesh',
    },
  },
  {
    slug: 'jain-toran',
    name: 'Jain Toran',
    subtitle: 'Antique-gold toran doors, maroon silk blocking & serene pearl ivory cards',
    image: '/images/previews/jain-toran.jpg',
    tradition: 'jain',
    region: 'pan-indian',
    tier: 'royal',
    openingType: 'doors',
    openingLabel: 'Carved Toran Doors',
    openingCta: 'Open Toran Doors',
    motif: 'minimal-frame',
    isDark: false,
    blockTone: 'maroon',
    fontId: 'cinzel-dec-cormorant',
    rawPalette: {
      bgPage: '#FBF6EC',
      bgSurface: '#FFFFFF',
      accent: '#7B112D',
      doorPrimary: '#5C111E',
      doorAccent: '#D98C21',
      sealColor: '#7B112D',
    },
    noDeityImagery: false,
    blessing: {
      script: 'Client-supplied Mangalacharan',
      translation: 'Replace with family-approved Jain invocation before publishing',
      verifyWithClient: true,
    },
    couple: {
      display: 'Diya & Siddharth',
      monogram: 'D · S',
      tagline: 'Grace, simplicity, and lifelong harmony',
      dateDisplay: '04 February 2028',
      city: 'Ahmedabad',
      weddingDateIso: '2028-02-04T06:00:00.000Z',
    },
    events: [
      { name: 'Haldi & Toran Welcome', date: 'Thu, 03 Feb 2028', time: '10:00 AM', venue: 'Ivory Courtyard', dressCode: 'Soft Yellow & Pearl' },
      { name: 'Varmala & Pheras', date: 'Fri, 04 Feb 2028', time: '11:30 AM', venue: 'Pearl Toran Mandap', dressCode: 'Heirloom Ivory & Crimson' },
      { name: 'Evening Reception', date: 'Fri, 04 Feb 2028', time: '7:30 PM', venue: 'Grand Verandah', dressCode: 'Formal Ethnic (Pure Jain menu)' },
    ],
    venue: {
      name: 'House of Heritage Toran',
      address: 'CG Road, Ahmedabad, Gujarat 380009',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ahmedabad+Gujarat',
    },
  },
];

export function hydrateDesignV2(spec: DesignV2Spec): {
  spec: DesignV2Spec;
  fontPairing: FontPairing;
  themeAdapter: SignatureTheme;
} {
  const fontPairing = FONT_PAIRING_MAP.get(spec.fontId) ?? FONT_PAIRINGS[0];
  const { bgPage, bgSurface, accent, doorPrimary, doorAccent, sealColor } = spec.rawPalette;
  const textPrimary = pickBestInk(bgSurface, '#1B1512', '#FBF6EC');
  const textSecondary = autoFixContrast(spec.isDark ? '#E3D7C3' : '#57483F', bgSurface, 4.6);
  const safeAccent =
    getContrastRatio(accent, bgSurface) >= 3.2
      ? accent
      : autoFixContrast(accent, bgSurface, 3.6);
  const tentativeOn = pickBestInk(safeAccent, '#1A130F', '#FFFFFF');
  const finalAccent =
    getContrastRatio(tentativeOn, safeAccent) >= 4.5
      ? safeAccent
      : autoFixContrast(safeAccent, tentativeOn, 4.6);
  const textOnAccent = pickBestInk(finalAccent, '#1A130F', '#FFFFFF');

  const themeAdapter: SignatureTheme = {
    slug: spec.slug,
    name: spec.name,
    subtitle: spec.subtitle,
    tradition: spec.tradition,
    region: spec.region ?? null,
    traditionLabel: spec.tradition,
    tierLabel: spec.tier === 'royal' ? 'Heritage' : spec.tier === 'signature' ? 'Grand' : 'Signature',
    openingType: spec.openingType,
    openingLabel: spec.openingLabel,
    openingCta: spec.openingCta,
    scratchEffect: 'gold-dust',
    fontPairing,
    isDark: spec.isDark,
    motif: spec.motif,
    palette: {
      bgPage,
      bgSurface,
      bgElevated: spec.isDark ? hexToRgba(textPrimary, 0.08) : hexToRgba(finalAccent, 0.08),
      textPrimary,
      textSecondary,
      accentPrimary: finalAccent,
      textOnAccent,
      borderSubtle: hexToRgba(finalAccent, spec.isDark ? 0.34 : 0.28),
      doorPrimary,
      doorAccent,
      sealColor,
    },
    contrastRatio: getContrastRatio(textPrimary, bgSurface),
    ctaContrastRatio: getContrastRatio(textOnAccent, finalAccent),
    blessing: {
      script: spec.blessing.script,
      translation: spec.blessing.translation,
    },
    couple: {
      first: spec.couple.display.split('&')[0]?.trim() ?? spec.couple.display,
      second: spec.couple.display.split('&')[1]?.trim() ?? '',
      display: spec.couple.display,
      monogram: spec.couple.monogram,
      tagline: spec.couple.tagline,
      city: spec.couple.city,
      weddingDateIso: spec.couple.weddingDateIso,
      dateDisplay: spec.couple.dateDisplay,
      dayOfWeek: '',
      muhurthamLabel: '',
    },
    families: {
      brideHeading: '',
      brideParents: '',
      brideNote: '',
      groomHeading: '',
      groomParents: '',
      groomNote: '',
    },
    ritualGuide: { eyebrow: '', title: '', intro: '', steps: [] },
    etiquette: { title: '', items: [] },
    events: spec.events.map((ev) => ({
      name: ev.name,
      tagline: '',
      date: ev.date,
      time: ev.time,
      venue: ev.venue,
      dressCode: ev.dressCode,
      startIso: spec.couple.weddingDateIso,
      endIso: spec.couple.weddingDateIso,
    })),
    venue: {
      name: spec.venue.name,
      address: spec.venue.address,
      note: '',
      mapsUrl: spec.venue.mapsUrl,
    },
    galleryCaptions: [],
    tags: [],
  };

  return { spec, fontPairing, themeAdapter };
}

export function getDesignV2BySlug(slug: string) {
  const found = DESIGNS_V2_SPECS.find((d) => d.slug === slug);
  return found ? hydrateDesignV2(found) : null;
}
