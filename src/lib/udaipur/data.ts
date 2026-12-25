export interface UdaipurEvent {
  id: string;
  eyebrow: string;
  title: string;
  when: string;
  where: string;
  wear: string;
  swatches: [string, string, string];
  blurb: string;
  cardBg: string;
  borderTint: string;
  accentHex: string;
  tilt: string;
  motif: 'haldi' | 'mehendi' | 'sangeet' | 'wedding';
}

export interface UdaipurStory {
  year: string;
  title: string;
  caption: string;
  tint: string;
  tilt: string;
}

export const UDAIPUR_DATA = {
  bride: 'Meher',
  groom: 'Kabir',
  coupleDisplay: 'Meher & Kabir',
  monogram: 'M · K',
  eyebrow: 'With love and blessings',
  invitationLine: 'AN INVITATION TO CELEBRATE',
  pleasureLine: 'request the pleasure of your company',
  dateDisplay: '14 FEBRUARY 2027',
  city: 'UDAIPUR',
  dateAndCity: '14 FEBRUARY 2027 · UDAIPUR',
  rsvpDeadline: 'KINDLY REPLY BY 10 JANUARY 2027',
  weddingDateIso: '2027-02-14T12:30:00.000Z',
  countdownStartIso: '2026-09-01T00:00:00.000Z',

  images: {
    hero: '/images/udaipur/hero-palace-arch.jpg',
    bookend: '/images/udaipur/bookend-couple-palace.jpg',
  },

  stories: [
    { year: '2019', title: 'First Glance', caption: 'Monsoon tea & an instant spark in Mumbai', tint: '#F5E8E3', tilt: '-rotate-2' },
    { year: '2021', title: 'First Journey', caption: 'Sunrise above the hills of Coonoor', tint: '#E7EFEA', tilt: 'rotate-2' },
    { year: '2025', title: 'The Promise', caption: 'Lanterns & quiet vows by Lake Pichola', tint: '#ECE5EE', tilt: '-rotate-1' },
    { year: '2027', title: 'Forever', caption: 'Returning to Udaipur with all our loved ones', tint: '#FAF1E0', tilt: 'rotate-1' },
  ] satisfies UdaipurStory[],

  events: [
    {
      id: 'haldi',
      eyebrow: 'FRIDAY MORNING · 12 FEB',
      title: 'Haldi',
      when: 'Friday, 12 February 2027 · 10:00 AM',
      where: 'Lotus Fountain Terrace, Lake Haveli',
      wear: 'Marigold yellow, soft cream & sunlit linens',
      swatches: ['#F3C95F', '#F7E7C4', '#E59F4E'],
      blurb: 'Turmeric blessings, jasmine petals, morning sitar melodies, and warm family laughter by the water.',
      cardBg: '#FCF2DC',
      borderTint: '#D8B36A',
      accentHex: '#9E6A1C',
      tilt: '-rotate-3',
      motif: 'haldi',
    },
    {
      id: 'mehendi',
      eyebrow: 'FRIDAY AFTERNOON · 12 FEB',
      title: 'Mehendi',
      when: 'Friday, 12 February 2027 · 3:30 PM',
      where: 'Cypress Courtyard Gardens',
      wear: 'Sage, eucalyptus green & botanical florals',
      swatches: ['#7D9681', '#C8D6C6', '#4E6B53'],
      blurb: 'Delicate henna artistry, rosewater sherbet, and an unhurried afternoon beneath shaded olive trees.',
      cardBg: '#EAF1EB',
      borderTint: '#8FA893',
      accentHex: '#46614A',
      tilt: '-rotate-1',
      motif: 'mehendi',
    },
    {
      id: 'sangeet',
      eyebrow: 'SATURDAY EVENING · 13 FEB',
      title: 'Sangeet',
      when: 'Saturday, 13 February 2027 · 7:30 PM',
      where: 'Mirror Pavilion Ballroom',
      wear: 'Dusty mauve, lavender silk & champagne shimmer',
      swatches: ['#9B81A3', '#E4D8E8', '#5E4566'],
      blurb: 'Candlelit cocktails, choreographed family surprises, and starlit dancing overlooking the glowing lake.',
      cardBg: '#F1EBF4',
      borderTint: '#B29AB8',
      accentHex: '#63486B',
      tilt: 'rotate-1',
      motif: 'sangeet',
    },
    {
      id: 'wedding',
      eyebrow: 'SUNDAY SUNSET · 14 FEB',
      title: 'The Wedding',
      when: 'Sunday, 14 February 2027 · 5:00 PM',
      where: 'Marble Archway Mandap',
      wear: 'Heirloom ivory, blush rose & antique gold',
      swatches: ['#F6EEE4', '#DFB8B4', '#C9AD76'],
      blurb: 'Sacred vows framed by white marble arches, blooming blush roses, and floating diyas across the pool.',
      cardBg: '#FCF8F1',
      borderTint: '#C9AD76',
      accentHex: '#6B4E4E',
      tilt: 'rotate-3',
      motif: 'wedding',
    },
  ] satisfies UdaipurEvent[],

  venue: {
    name: 'Fateh Prakash Lake Haveli',
    address: 'City Palace Complex, Lake Pichola, Udaipur, Rajasthan 313001',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fateh+Prakash+Palace+Udaipur',
    accordions: [
      {
        title: 'Getting there',
        body: 'Maharana Pratap Airport (UDR) is a 40-minute scenic drive from Lake Pichola. Private vintage-style transfers run between the airport and the palace jetty on 12 & 15 February.',
      },
      {
        title: 'Where to stay',
        body: 'Curated lake-facing rooms are reserved at Fateh Prakash Palace and Shiv Niwas Palace. Mention "Meher & Kabir" when confirming with our concierge.',
      },
    ],
  },

  guestNotes: [
    { label: 'Parking', detail: 'Complimentary valet at Bansi Ghat Gate throughout the weekend.' },
    { label: 'Stay', detail: 'Check-in opens 11:00 AM Friday; early arrivals greeted with chai.' },
    { label: 'Transport', detail: 'Private boat shuttles depart every 15 minutes from the jetty.' },
    { label: 'Dining', detail: 'Vegetarian, Jain, vegan & gluten-free menus curated for every meal.' },
  ],

  faqs: [
    { q: 'Are children welcome at the ceremonies?', a: 'Warmly, yes! We have arranged cozy lounge corners and thoughtful kid-friendly menus throughout all four celebrations.' },
    { q: 'What is the weather like in Udaipur in February?', a: 'Pleasant sunlit afternoons around 24°C and crisp lakefront evenings near 11°C — bring a light shawl for the Sangeet.' },
    { q: 'Can we share photos from the weekend?', a: 'Yes! During the ceremony itself we kindly request an unplugged moment so everyone can stay present; snap away at every other celebration.' },
  ],

  contacts: [
    { name: 'Anjali Malhotra', role: "Bride's Family Hospitality", phone: '+91 98200 14207' },
    { name: 'Rohan Sethi', role: "Groom's Family Hospitality", phone: '+91 98110 20270' },
  ],
};
