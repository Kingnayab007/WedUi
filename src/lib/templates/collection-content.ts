import type { TemplateCollectionId } from './types';

export type SceneKind = 'wedding' | 'festive' | 'milestone' | 'corporate';

export interface HallZone {
  id: string;
  title: string;
  subtitle: string;
  capacity?: string;
  position: 'stage' | 'seating-left' | 'seating-right' | 'center' | 'entrance' | 'dining' | 'lounge';
  icon: 'stage' | 'gate' | 'dining' | 'music' | 'lounge' | 'seating';
}

export interface JourneyStep {
  label: string;
  title: string;
  detail: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
}

export interface CollectionSceneContent {
  kind: SceneKind;
  sectionTitles: {
    showcaseEyebrow: string;
    showcaseTitle: string;
    showcaseSubtitle: string;
    journeyEyebrow: string;
    journeyTitle: string;
    hallEyebrow: string;
    hallTitle: string;
    hallSubtitle: string;
    galleryEyebrow: string;
    galleryTitle: string;
    gallerySubtitle: string;
  };
  journey: JourneyStep[];
  hallZones: HallZone[];
  starterPhotos: GalleryPhoto[];
  ambienceType: 'petals' | 'lanterns' | 'sparkles' | 'nodes';
}

export function getSceneKind(collection: TemplateCollectionId): SceneKind {
  if (collection === 'festive-cultural') return 'festive';
  if (collection === 'milestones-playful') return 'milestone';
  if (collection === 'corporate-gala') return 'corporate';
  return 'wedding';
}

const WEDDING_PHOTOS: GalleryPhoto[] = [
  {
    id: 'wp-1',
    url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
    caption: 'Royal Vows & Heritage Attire',
  },
  {
    id: 'wp-2',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    caption: 'The Palace Mandap & Floral Arch',
  },
  {
    id: 'wp-3',
    url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80',
    caption: 'Golden Hour Together',
  },
  {
    id: 'wp-4',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    caption: 'Candlelit Grand Ballroom',
  },
  {
    id: 'wp-5',
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    caption: 'First Dance Under The Lights',
  },
  {
    id: 'wp-6',
    url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80',
    caption: 'Forever Begins Here',
  },
];

const FESTIVE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'fp-1',
    url: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=900&q=80',
    caption: 'Festival Lights & Glow',
  },
  {
    id: 'fp-2',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
    caption: 'Sparkling Courtyard Evening',
  },
  {
    id: 'fp-3',
    url: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=900&q=80',
    caption: 'Starlit Celebrations',
  },
  {
    id: 'fp-4',
    url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
    caption: 'Warm Hospitality & Feast',
  },
];

const MILESTONE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'mp-1',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
    caption: 'Balloons, Cake & Confetti',
  },
  {
    id: 'mp-2',
    url: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=80',
    caption: 'Toast to New Beginnings',
  },
  {
    id: 'mp-3',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
    caption: 'Golden Hour Celebration',
  },
  {
    id: 'mp-4',
    url: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=80',
    caption: 'Champagne & Laughter',
  },
];

const CORPORATE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'cp-1',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    caption: 'Main Keynote Stage',
  },
  {
    id: 'cp-2',
    url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80',
    caption: 'Executive Forum Auditorium',
  },
  {
    id: 'cp-3',
    url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    caption: 'Networking Gala Ballroom',
  },
  {
    id: 'cp-4',
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
    caption: 'Evening Awards & Lights',
  },
];

export function getCollectionScene(collection: TemplateCollectionId): CollectionSceneContent {
  const kind = getSceneKind(collection);

  if (kind === 'festive') {
    return {
      kind,
      ambienceType: 'lanterns',
      sectionTitles: {
        showcaseEyebrow: 'Spirit of Celebration',
        showcaseTitle: 'Lights, Blessings & Togetherness',
        showcaseSubtitle: 'Gather beneath glowing lanterns and heritage motifs for an unforgettable festive evening.',
        journeyEyebrow: 'Evening Flow',
        journeyTitle: 'How the Night Unfolds',
        hallEyebrow: 'Venue & Hall Setup',
        hallTitle: 'Courtyard & Festive Layout',
        hallSubtitle: 'Explore every curated zone designed for warmth, rituals, and joyful feasting.',
        galleryEyebrow: 'Visual Preview',
        galleryTitle: 'Festive Moments Gallery',
        gallerySubtitle: 'Upload your own photos or explore our curated festive inspiration.',
      },
      journey: [
        { label: '6:00 PM', title: 'Traditional Welcome', detail: 'Floral garlands, glowing diyas & spiced welcome drinks.' },
        { label: '6:45 PM', title: 'Sacred Ritual & Prayer', detail: 'Blessings, lamp lighting & live devotional melodies.' },
        { label: '8:00 PM', title: 'Cultural Performances', detail: 'Classical music, dance & festive photography corner.' },
        { label: '9:00 PM', title: 'Grand Festive Feast', detail: 'Artisan sweets, regional delicacies & starlit dessert bar.' },
      ],
      hallZones: [
        { id: 'stage', title: 'Sacred Altar & Main Stage', subtitle: 'Marigold backdrop & live music dais', capacity: 'Focal Point', position: 'stage', icon: 'stage' },
        { id: 'seating-l', title: 'Family Lounge Seating', subtitle: 'Cushioned low divans & brass side tables', capacity: '80 Guests', position: 'seating-left', icon: 'seating' },
        { id: 'seating-r', title: 'Friends & Guests Wing', subtitle: 'Lantern-lit round tables with floral runners', capacity: '100 Guests', position: 'seating-right', icon: 'seating' },
        { id: 'center', title: 'Rangoli & Courtyard Circle', subtitle: 'Floral centerpiece & photo memory zone', capacity: 'Open Lawn', position: 'center', icon: 'music' },
        { id: 'dining', title: 'Royal Dining Pavilion', subtitle: 'Live chaat, heritage buffet & mithai bar', capacity: 'All Guests', position: 'dining', icon: 'dining' },
        { id: 'lounge', title: 'Chai & Refreshment Nook', subtitle: 'Masala chai, mocktails & warm conversation', capacity: 'Terrace', position: 'lounge', icon: 'lounge' },
        { id: 'gate', title: 'Grand Welcome Entrance', subtitle: 'Toran arch, diya walkway & valet desk', capacity: 'Gate 1', position: 'entrance', icon: 'gate' },
      ],
      starterPhotos: FESTIVE_PHOTOS,
    };
  }

  if (kind === 'milestone') {
    return {
      kind,
      ambienceType: 'sparkles',
      sectionTitles: {
        showcaseEyebrow: 'A Special Milestone',
        showcaseTitle: 'Raising a Toast Together',
        showcaseSubtitle: 'Celebrating unforgettable memories, laughter, and the exciting chapters still ahead.',
        journeyEyebrow: 'Party Highlights',
        journeyTitle: 'What Awaits You',
        hallEyebrow: 'Party Hall Setup',
        hallTitle: 'Celebration Floor Layout',
        hallSubtitle: 'Every corner thoughtfully arranged for great music, bites, and candid photos.',
        galleryEyebrow: 'Memories & Photos',
        galleryTitle: 'Celebration Photo Wall',
        gallerySubtitle: 'Add your favourite memories right here or switch gallery styles.',
      },
      journey: [
        { label: 'Chapter I', title: 'Warm Arrivals & Drinks', detail: 'Signature cocktails, polaroid guestbook & acoustic vibe.' },
        { label: 'Chapter II', title: 'Toasts & Cake Cutting', detail: 'Heartfelt speeches, sparkles & celebratory dessert bar.' },
        { label: 'Chapter III', title: 'Gourmet Grazing Table', detail: 'Curated small plates, wood-fired bites & artisan treats.' },
        { label: 'Chapter IV', title: 'Dance Floor Takeover', detail: 'Live DJ set, mirrorball energy & late-night memories.' },
      ],
      hallZones: [
        { id: 'stage', title: 'Cake & Toast Stage', subtitle: 'Floral balloon arch & spotlight backdrop', capacity: 'Main Focus', position: 'stage', icon: 'stage' },
        { id: 'seating-l', title: 'VIP Booth Seating', subtitle: 'Plush banquettes for family & close crew', capacity: '40 Guests', position: 'seating-left', icon: 'seating' },
        { id: 'seating-r', title: 'Bistro Table Lounge', subtitle: 'High-top tables & candlelit glassware', capacity: '60 Guests', position: 'seating-right', icon: 'seating' },
        { id: 'center', title: 'Dance Floor & DJ Console', subtitle: 'Open floor with warm overhead string lights', capacity: 'Open Space', position: 'center', icon: 'music' },
        { id: 'dining', title: 'Grazing & Dessert Bar', subtitle: 'Gourmet bites, artisan cake & mocktail tower', capacity: 'East Wing', position: 'dining', icon: 'dining' },
        { id: 'lounge', title: 'Polaroid Photo Booth', subtitle: 'Instant print wall & fun props corner', capacity: 'West Wing', position: 'lounge', icon: 'lounge' },
        { id: 'gate', title: 'Red Carpet Welcome', subtitle: 'Check-in easel & welcome spritz station', capacity: 'Main Entry', position: 'entrance', icon: 'gate' },
      ],
      starterPhotos: MILESTONE_PHOTOS,
    };
  }

  if (kind === 'corporate') {
    return {
      kind,
      ambienceType: 'nodes',
      sectionTitles: {
        showcaseEyebrow: 'Executive Experience',
        showcaseTitle: 'Curated Summit & Gala Architecture',
        showcaseSubtitle: 'Precision hospitality, keynote clarity, and effortless venue navigation for every attendee.',
        journeyEyebrow: 'Agenda Overview',
        journeyTitle: 'Program Sequence',
        hallEyebrow: 'Convention Hall Setup',
        hallTitle: 'Auditorium & Floor Plan',
        hallSubtitle: 'Preview registration, keynote seating, demo pavilions, and executive dining zones.',
        galleryEyebrow: 'Venue & Highlights',
        galleryTitle: 'Event Photography & Spaces',
        gallerySubtitle: 'Swap in brand photography, speaker portraits, or past summit moments.',
      },
      journey: [
        { label: '09:00 AM', title: 'Registration & Espresso', detail: 'Badge pickup, welcome kits & morning networking.' },
        { label: '10:00 AM', title: 'Opening Keynote', detail: 'Vision address, live product reveal & fireside chat.' },
        { label: '02:00 PM', title: 'Breakout Labs & Demos', detail: 'Interactive roundtables across engineering & design.' },
        { label: '07:30 PM', title: 'Awards & Gala Dinner', detail: 'Black-tie reception, honours & executive dinner.' },
      ],
      hallZones: [
        { id: 'stage', title: 'Main Keynote Stage', subtitle: 'LED panoramic screen, podium & dual mics', capacity: '350 Seats', position: 'stage', icon: 'stage' },
        { id: 'seating-l', title: 'Executive Front Wing', subtitle: 'Reserved seats for speakers & VIP partners', capacity: '120 Seats', position: 'seating-left', icon: 'seating' },
        { id: 'seating-r', title: 'Delegate Seating Wing', subtitle: 'Tiered sightlines with power outlets', capacity: '230 Seats', position: 'seating-right', icon: 'seating' },
        { id: 'center', title: 'Center Aisle & AV Desk', subtitle: 'Broadcast cameras, sound & lighting control', capacity: 'Center', position: 'center', icon: 'music' },
        { id: 'dining', title: 'Banquet & Gala Hall', subtitle: 'Plated dinner tables & curated wine service', capacity: 'Ballroom B', position: 'dining', icon: 'dining' },
        { id: 'lounge', title: 'Networking & Press Lounge', subtitle: 'Coffee bar, quiet pods & media backdrop', capacity: 'Foyer North', position: 'lounge', icon: 'lounge' },
        { id: 'gate', title: 'Check-In & Concierge Desk', subtitle: 'QR pass scanning & valet assistance', capacity: 'Main Lobby', position: 'entrance', icon: 'gate' },
      ],
      starterPhotos: CORPORATE_PHOTOS,
    };
  }

  // WEDDING (default across all 6 wedding collections)
  return {
    kind: 'wedding',
    ambienceType: 'petals',
    sectionTitles: {
      showcaseEyebrow: 'The Happy Couple',
      showcaseTitle: 'Bride & Groom',
      showcaseSubtitle: 'Two souls, one sacred promise — celebrating love framed in timeless architecture and floral grace.',
      journeyEyebrow: 'Our Story',
      journeyTitle: 'A Journey to Forever',
      hallEyebrow: 'Venue & Hall Setup',
      hallTitle: 'The Wedding Hall Layout',
      hallSubtitle: 'Every sanctuary of our celebration — from the royal welcome gate to the sacred mandap and grand dining hall.',
      galleryEyebrow: 'Cherished Moments',
      galleryTitle: 'Couple & Venue Gallery',
      gallerySubtitle: 'Upload your own engagement or pre-wedding photos, paste image URLs, and switch between 3 curated layouts.',
    },
    journey: [
      { label: 'First Chapter', title: 'When Paths Crossed', detail: 'An effortless conversation over coffee that turned hours into minutes.' },
      { label: 'Second Chapter', title: 'Under the Autumn Sky', detail: 'Shared travels, family dinners & discovering home in one another.' },
      { label: 'The Proposal', title: 'She Said Yes', detail: 'A candlelit promise surrounded by stars, roses & happy tears.' },
      { label: 'Forever Begins', title: 'The Royal Wedding', detail: 'Inviting our dearest family & friends to bless our new beginning.' },
    ],
    hallZones: [
      { id: 'stage', title: 'Grand Mandap & Couple Stage', subtitle: 'Carved floral arch, velvet seating & warm chandelier glow', capacity: 'Centerpiece', position: 'stage', icon: 'stage' },
      { id: 'seating-l', title: 'Bride’s Family Wing', subtitle: 'Silk-draped seating with marigold & ivory aisle florals', capacity: '120 Guests', position: 'seating-left', icon: 'seating' },
      { id: 'seating-r', title: 'Groom’s Family Wing', subtitle: 'Symmetrical heritage seating facing the sacred mandap', capacity: '120 Guests', position: 'seating-right', icon: 'seating' },
      { id: 'center', title: 'Royal Aisle & Dance Floor', subtitle: 'Petal-lined walkway transforming into the evening dance floor', capacity: 'Open Hall', position: 'center', icon: 'music' },
      { id: 'dining', title: 'Grand Banquet & Dining Hall', subtitle: 'Multi-cuisine live counters, royal thalis & dessert court', capacity: '250 Guests', position: 'dining', icon: 'dining' },
      { id: 'lounge', title: 'Cocktail & Photo Lounge', subtitle: 'Signature mocktail bar, couple backdrop & polaroid corner', capacity: 'Courtyard', position: 'lounge', icon: 'lounge' },
      { id: 'gate', title: 'Palace Welcome Archway', subtitle: 'Floral toran, dhol welcome, valet parking & guest concierge', capacity: 'Main Gate', position: 'entrance', icon: 'gate' },
    ],
    starterPhotos: WEDDING_PHOTOS,
  };
}
