export interface PhulkariEvent {
  roman: string;
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  where: string;
  wear: string;
  haloColor: string;
  accentHex: string;
  swatchColor: string;
  swatchTextDark: boolean;
  swatchNote: string;
  motif: 'mehndi' | 'maiyan' | 'jaggo' | 'anand' | 'reception';
  mapsUrl: string;
}

export interface PhulkariRitual {
  roman: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface PhulkariStory {
  num: string;
  title: string;
  date: string;
  narrative: string;
  caption: string;
  accentHex: string;
  bgTint: string;
  tiltImage: string;
  tiltCard: string;
  motif: 'met' | 'adventure' | 'proposal';
}

export interface PhulkariThread {
  num: string;
  title: string;
  description: string;
  badge: string;
  accentHex: string;
  patternType: 'bagh' | 'chope' | 'surajmukhi' | 'dhoop' | 'tilpatra' | 'darshan';
}

export interface CitySpot {
  num: string;
  title: string;
  description: string;
  distancePill: string;
  accentHex: string;
  icon: 'temple' | 'border' | 'bazaar' | 'dhaba';
}

export interface GuestGuideItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  pill: string;
  caption1: string;
  caption2: string;
  tint1: string;
  tint2: string;
  icon: 'stay' | 'wear' | 'table' | 'travel';
}

export interface FaqItem {
  q: string;
  a: string;
}

export const PHULKARI_DATA = {
  monogram: 'H & J',
  bride: 'Harleen',
  groom: 'Jasraj',
  coupleDisplay: 'Harleen & Jasraj',
  tagline: 'Celebrating love, family & forever',
  weddingDateDisplay: '20 February 2027',
  weddingDateCompact: '20 · 02 · 2027',
  weddingDayLabel: 'SATURDAY, 20 FEBRUARY 2027',
  weddingDateIso: '2027-02-20T04:00:00.000Z',
  rsvpBy: 'Kindly reply by 15 January 2027',
  city: 'AMRITSAR · PUNJAB',
  venueName: 'Haveli Sarson Bagh',
  venueFull: 'Haveli Sarson Bagh, Amritsar, Punjab',

  images: {
    hero: '/images/phulkari/hero-haveli.jpg',
    venue: '/images/phulkari/golden-temple-venue.jpg',
    mustardRsvp: '/images/phulkari/mustard-fields-rsvp.jpg',
    footerTwilight: '/images/phulkari/twilight-courtyard-footer.jpg',
  },

  families: {
    bride: {
      eyebrow: "THE BRIDE'S FAMILY",
      parents: 'Sardar Harpreet & Sardarni Manjit Kaur Gill',
      grandparents: 'Granddaughter of Late Sardar Darshan Singh & Sardarni Gurdeep Kaur Gill',
      highlight: 'Harleen',
    },
    groom: {
      eyebrow: "THE GROOM'S FAMILY",
      parents: 'Sardar Kuldeep & Sardarni Parminder Kaur Sandhu',
      grandparents: 'Grandson of Sardar Gurbachan Singh & Sardarni Surinder Kaur Sandhu',
      highlight: 'Jasraj',
    },
    closingLine: 'Together with their families, request the honour of your presence and blessings',
  },

  events: [
    {
      roman: 'I',
      id: 'mehndi',
      title: 'Mehndi',
      date: 'Thu, 18 February 2027',
      time: '4:00 PM – 8:00 PM',
      description:
        'An afternoon of intricate henna artistry, brass dholki beats, marigold swings, and warm masala chai in the sunlit garden.',
      where: 'Rose Courtyard, Haveli Sarson Bagh',
      wear: 'Parrot green, sage & playful florals',
      haloColor: 'radial-gradient(circle, rgba(67,150,91,0.22) 0%, rgba(251,242,223,0) 70%)',
      accentHex: '#43965B',
      swatchColor: '#43965B',
      swatchTextDark: false,
      swatchNote: 'Parrot greens, fresh mehndi & botanical silks',
      motif: 'mehndi',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amritsar+Punjab',
    },
    {
      roman: 'II',
      id: 'maiyan',
      title: 'Maiyan',
      date: 'Fri, 19 February 2027',
      time: '10:00 AM – 1:00 PM',
      description:
        'Sacred haldi-vatna blessings, traditional Punjabi folk songs, yellow dupattas, and sunlit family laughter before the wedding eve.',
      where: 'Mustard Verandah, Haveli Sarson Bagh',
      wear: 'Marigold yellow, mustard & soft ivory',
      haloColor: 'radial-gradient(circle, rgba(246,200,47,0.26) 0%, rgba(251,242,223,0) 70%)',
      accentHex: '#C98A00',
      swatchColor: '#F6C82F',
      swatchTextDark: true,
      swatchNote: 'Turmeric, mustard fields & sunlit cottons',
      motif: 'maiyan',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amritsar+Punjab',
    },
    {
      roman: 'III',
      id: 'jaggo',
      title: 'Jaggo',
      date: 'Fri, 19 February 2027',
      time: '8:00 PM Onwards',
      description:
        'Lit brass pots, vibrant boliyan, non-stop gidda and bhangra, and sparkling night lanterns keeping the haveli glowing till midnight.',
      where: 'Main Haveli Chowk',
      wear: 'Rani pink, mirror-work & festive velvet',
      haloColor: 'radial-gradient(circle, rgba(224,81,127,0.22) 0%, rgba(251,242,223,0) 70%)',
      accentHex: '#C43866',
      swatchColor: '#E0517F',
      swatchTextDark: false,
      swatchNote: 'Rani magenta, gota-patti & jewel sparkles',
      motif: 'jaggo',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amritsar+Punjab',
    },
    {
      roman: 'IV',
      id: 'anand-karaj',
      title: 'Anand Karaj',
      date: 'Sat, 20 February 2027',
      time: '9:30 AM – 1:00 PM',
      description:
        'Morning Milni, soul-stirring Kirtan, and the four sacred Laavan binding Harleen and Jasraj in eternal harmony, followed by Langar.',
      where: 'Gurdwara Sahib, Amritsar',
      wear: 'Warm ivory, champagne & pastel gold (head covered)',
      haloColor: 'radial-gradient(circle, rgba(217,140,33,0.20) 0%, rgba(251,242,223,0) 70%)',
      accentHex: '#A66F12',
      swatchColor: '#F7E9C8',
      swatchTextDark: true,
      swatchNote: 'Heirloom ivory, raw silk & antique gold',
      motif: 'anand',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Harmandir+Sahib+Amritsar',
    },
    {
      roman: 'V',
      id: 'reception',
      title: 'Reception',
      date: 'Sun, 21 February 2027',
      time: '8:00 PM Onwards',
      description:
        'Champagne toasts, live Sufi-jazz fusion, candlelit long tables, and a grand royal Amritsari banquet closing our four-day celebration.',
      where: 'Sarson Ballroom, Haveli Sarson Bagh',
      wear: 'Deep plum wine, black tie & regal silks',
      haloColor: 'radial-gradient(circle, rgba(157,33,91,0.22) 0%, rgba(251,242,223,0) 70%)',
      accentHex: '#9D215B',
      swatchColor: '#9D215B',
      swatchTextDark: false,
      swatchNote: 'Deep plum wine, velvet & evening shimmer',
      motif: 'reception',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amritsar+Punjab',
    },
  ] satisfies PhulkariEvent[],

  rituals: [
    {
      roman: 'I',
      title: 'Milni',
      subtitle: 'THE MEETING OF FAMILIES',
      description:
        'Both families greet each other with floral garlands, warm hugs, and lighthearted lifting before stepping into the Darbar Hall.',
    },
    {
      roman: 'II',
      title: 'Ardas',
      subtitle: 'SACRED PRAYER',
      description:
        'The congregation stands together in quiet humility, asking Waheguru for grace, gratitude, and lifelong harmony for the couple.',
    },
    {
      roman: 'III',
      title: 'Palla',
      subtitle: 'BINDING THE SHAWL',
      description:
        'The bride’s father places one end of the groom’s saffron scarf into her hands — symbolising trust, partnership, and loving unity.',
    },
    {
      roman: 'IV',
      title: 'Laavan',
      subtitle: 'FOUR SACRED ROUNDS',
      description:
        'As four hymns composed by Guru Ram Das Ji are sung, Harleen and Jasraj circle the Sri Guru Granth Sahib Ji four times as one soul.',
    },
    {
      roman: 'V',
      title: 'Karah Parshad',
      subtitle: 'SWEET BLESSING',
      description:
        'Warm sacred halva is shared equally with every guest in the congregation, symbolising sweetness, equality, and shared grace.',
    },
    {
      roman: 'VI',
      title: 'Doli',
      subtitle: 'TEARFUL & JOYFUL FAREWELL',
      description:
        'Surrounded by petals, blessings, and family songs, Harleen steps toward her new home carrying every cherished memory.',
    },
  ] satisfies PhulkariRitual[],

  stories: [
    {
      num: '01',
      title: 'The Day We Met',
      date: 'October 2022 · Chandigarh',
      narrative:
        'It started with a borrowed charger at a rainy Sector 17 café and a debate over the best Amritsari kulcha. Three hours later, neither of us had touched our laptops — and both knew something quiet and extraordinary had begun.',
      caption: 'Two kulchas & one rainy afternoon',
      accentHex: '#43965B',
      bgTint: '#F2F7F3',
      tiltImage: '-rotate-2',
      tiltCard: 'rotate-1',
      motif: 'met',
    },
    {
      num: '02',
      title: 'Our First Adventure',
      date: 'April 2024 · Spiti Valley',
      narrative:
        'Missed buses, roadside Maggi in freezing wind, and a thousand stars over Key Monastery. Somewhere between flat tyres and terrible car karaoke, we realized home wasn’t a pin on the map — it was each other.',
      caption: 'Chasing mountain light together',
      accentHex: '#C9781A',
      bgTint: '#FDF5E7',
      tiltImage: 'rotate-2',
      tiltCard: '-rotate-1',
      motif: 'adventure',
    },
    {
      num: '03',
      title: 'The Proposal',
      date: 'February 2026 · Amritsar',
      narrative:
        'At dawn by the quiet glow of golden mustard fields, Jasraj fumbled for the ring box inside his kurta pocket while Harleen’s grandmother watched smiling from the verandah. She said yes before he even finished asking.',
      caption: 'Beneath a sky full of sarson gold',
      accentHex: '#C43866',
      bgTint: '#FBF0F3',
      tiltImage: '-rotate-1',
      tiltCard: 'rotate-2',
      motif: 'proposal',
    },
  ] satisfies PhulkariStory[],

  threads: [
    {
      num: '01',
      title: 'Bagh',
      description: 'The “garden” weave — silk stitches so dense the khaddar cloth vanishes beneath geometry.',
      badge: 'Draped at the Anand Karaj',
      accentHex: '#C43866',
      patternType: 'bagh',
    },
    {
      num: '02',
      title: 'Chope',
      description: 'Gifted by Nani to her granddaughter with double-sided stitches woven identically on both faces.',
      badge: 'Heirloom ceremony wrap',
      accentHex: '#7B112D',
      patternType: 'chope',
    },
    {
      num: '03',
      title: 'Surajmukhi',
      description: 'Radiant sunflower medallions in golden turmeric and saffron evoking Punjab’s summer harvests.',
      badge: 'Hung for the Maiyan',
      accentHex: '#C98A00',
      patternType: 'surajmukhi',
    },
    {
      num: '04',
      title: 'Dhoop Chhaon',
      description: 'Sunlight and shadow captured in alternating emerald, apricot, and magenta diamond bands.',
      badge: 'Worn for the Mehndi',
      accentHex: '#43965B',
      patternType: 'dhoop',
    },
    {
      num: '05',
      title: 'Til Patra',
      description: 'Delicate sesame-seed dot motifs embroidered with quiet restraint on deep plum and indigo.',
      badge: 'Celebrated at Jaggo',
      accentHex: '#6E2E5E',
      patternType: 'tilpatra',
    },
    {
      num: '06',
      title: 'Darshan Dwar',
      description: 'The “view of the gate” archways framed across silk panels offered at sacred occasions.',
      badge: 'Framing the Welcome Gate',
      accentHex: '#A66F12',
      patternType: 'darshan',
    },
  ] satisfies PhulkariThread[],

  citySpots: [
    {
      num: '01',
      title: 'Sri Harmandir Sahib',
      description: 'Visit at dawn or twilight when the marble reflects gold across the serene sarovar.',
      distancePill: '25 min from the haveli',
      accentHex: '#C98A00',
      icon: 'temple',
    },
    {
      num: '02',
      title: 'Attari–Wagah Border',
      description: 'Experience the stirring sunset lowering-of-the-flags ceremony steeped in passion.',
      distancePill: '45 min by car',
      accentHex: '#7B112D',
      icon: 'border',
    },
    {
      num: '03',
      title: 'Hall Bazaar & Old City',
      description: 'Hand-embroidered juttis, vintage phulkari dupattas, brassware, and sweet lassi stalls.',
      distancePill: '20 min auto ride',
      accentHex: '#43965B',
      icon: 'bazaar',
    },
    {
      num: '04',
      title: 'Kesar Da Dhaba',
      description: 'Century-old dal makhani, crisp lachha parathas, and phirni served in earthen bowls.',
      distancePill: '22 min from the haveli',
      accentHex: '#C43866',
      icon: 'dhaba',
    },
  ] satisfies CitySpot[],

  guestGuide: [
    {
      id: 'stay',
      eyebrow: 'ACCOMMODATIONS',
      title: 'Where to stay',
      description:
        'We have reserved warm heritage suites and boutique rooms at Haveli Sarson Bagh and Taj Swarna for all out-of-town guests.',
      pill: 'Book by 15 December 2026',
      caption1: 'A room with a view',
      caption2: 'Morning chai on the terrace',
      tint1: '#F7E7CE',
      tint2: '#F2ECE2',
      icon: 'stay',
    },
    {
      id: 'wear',
      eyebrow: 'WARDROBE NOTES',
      title: 'What to wear',
      description:
        'Bring colour, comfortable juttis, and a soft dupatta or rumal for covering your head respectfully at the Gurdwara Sahib.',
      pill: 'Head coverings provided',
      caption1: 'Wear the colour',
      caption2: 'Phulkari & antique gold',
      tint1: '#F8E3EB',
      tint2: '#E9F4EC',
      icon: 'wear',
    },
    {
      id: 'table',
      eyebrow: 'FEAST & FLAVOURS',
      title: 'At the table',
      description:
        'Every celebration features generous vegetarian and traditional Amritsari spreads, fresh jalebis, pinni, and hot kesar milk.',
      pill: 'Second helpings encouraged',
      caption1: 'Second helpings',
      caption2: 'Midnight kesar doodh',
      tint1: '#FCEFD4',
      tint2: '#F5E4DC',
      icon: 'table',
    },
    {
      id: 'travel',
      eyebrow: 'ARRIVAL & SHUTTLES',
      title: 'Getting here',
      description:
        'Sri Guru Ram Dass Jee International Airport (ATQ) is 25 minutes away. Dedicated welcome shuttles run between hotels and every venue.',
      pill: 'Shuttles run all four days',
      caption1: 'See you in Amritsar',
      caption2: 'Airport pickup included',
      tint1: '#EBF2F7',
      tint2: '#F8ECDF',
      icon: 'travel',
    },
  ] satisfies GuestGuideItem[],

  faqs: [
    {
      q: 'How do I know which colour to wear for each event?',
      a: 'Scroll to the "A Colour for Every Day" band above — green for Mehndi, yellow for Maiyan, rani pink for Jaggo, ivory for Anand Karaj, and deep plum for Reception. That said, your joy matters far more than matching a swatch!',
    },
    {
      q: 'What should I keep in mind inside the Gurdwara Sahib?',
      a: 'Please cover your head (scarves and rumals are provided at the entrance), remove footwear at the joda ghar, and dress modestly for comfortable floor seating. Chairs are thoughtfully arranged for elders.',
    },
    {
      q: 'Will shuttle transport be arranged between venues?',
      a: 'Yes! Complimentary heritage shuttles run continuously between partner hotels, Haveli Sarson Bagh, and the Gurdwara Sahib across all four days. If in doubt, ask any aunty at the haveli — she will know, and she will also feed you.',
    },
    {
      q: 'Can I attend just one or two ceremonies?',
      a: 'Of course! Use the RSVP page to tick whichever individual celebrations you can join so we can save you the best seat and plan hospitality accordingly.',
    },
    {
      q: 'Are children warmly welcomed?',
      a: 'Absolutely — a Punjabi wedding is incomplete without little ones dancing beside the dhol! Kids’ meal stations and quiet rest lounges are available during every evening celebration.',
    },
    {
      q: 'What will the Amritsar weather be like in February?',
      a: 'Glorious! Expect crisp sunny mornings around 20–22°C and cool evenings dropping to 9–11°C. A pashmina shawl or embroidered velvet jacket will be your best friend for Jaggo and Reception.',
    },
    {
      q: 'Are vegetarian, vegan, or Jain meal options available?',
      a: 'Yes! Our culinary teams are preparing clearly labelled vegetarian, Jain, vegan, and allergy-friendly menus. Simply note your preference on the RSVP form.',
    },
    {
      q: 'Who can I call if I need help with directions or travel?',
      a: 'Our dedicated hospitality desk is reachable 24/7 throughout the wedding week at +91 98140 00207 or via concierge@harleenjasraj.wedding.',
    },
  ] satisfies FaqItem[],
};
