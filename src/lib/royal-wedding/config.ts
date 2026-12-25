export interface RoyalEvent {
  id: string;
  name: string;
  tagline: string;
  date: string;
  time: string;
  dressCode: string;
  venueLine: string;
  accentHex: string;
  badgeBgHex: string;
  icon: 'mehendi' | 'haldi' | 'sangeet' | 'wedding' | 'reception';
  startIso: string;
  endIso: string;
}

export const ROYAL_WEDDING_CONFIG = {
  // --- Media Assets ---
  // Drop your attached files into public/media/ with these exact names:
  //   public/media/palace-doors.mp4
  //   public/media/instrumental.mp3
  // If either file isn't added yet, the site uses an animated 3D royal palace doors
  // fallback and a gentle Web Audio ambient tanpura/sitar pad automatically.
  videoUrl: '/media/palace-doors.mp4',
  musicUrl: '/media/instrumental.mp3',

  // --- Couple & Families ---
  eyebrow: 'Together with their families',
  brideName: 'Ananya',
  groomName: 'Vikramaditya',
  coupleDisplay: 'Ananya & Vikramaditya',
  monogram: 'A & V',
  subtitle: 'Request the honour of your presence as they unite in sacred matrimony',
  hostLine: 'Hosted with love by the Rathore & Deshmukh Families',
  blessingLine: 'With the blessings of Lord Ganesha',
  shloka: 'ॐ श्री गणेशाय नमः',

  // --- Main Wedding Date (used by Save the Date Scratch Card & Live Countdown) ---
  weddingDateIso: '2027-02-14T13:00:00.000Z', // 6:30 PM IST
  saveTheDate: {
    dayOfWeek: 'Sunday',
    dateDisplay: '14 February 2027',
    timeDisplay: 'Muhurat • 6:30 PM IST',
    city: 'Udaipur, Rajasthan',
  },

  // --- Celebrations Schedule (5 Events) ---
  events: [
    {
      id: 'mehendi',
      name: 'Mehendi',
      tagline: 'Intricate henna artistry, folk melodies & afternoon chai in the courtyard',
      date: 'Friday, 12 February 2027',
      time: '3:00 PM – 6:30 PM',
      dressCode: 'Emerald, Sage & Botanical Florals',
      venueLine: 'Zenana Courtyard',
      accentHex: '#1B5E47',
      badgeBgHex: '#E9F4EF',
      icon: 'mehendi',
      startIso: '2027-02-12T09:30:00.000Z',
      endIso: '2027-02-12T13:00:00.000Z',
    },
    {
      id: 'haldi',
      name: 'Haldi',
      tagline: 'A sunlit morning of sacred turmeric, marigold petals & joyous laughter',
      date: 'Saturday, 13 February 2027',
      time: '9:30 AM – 12:30 PM',
      dressCode: 'Shades of Marigold, Mustard & Ivory',
      venueLine: 'Lotus Poolside Lawn',
      accentHex: '#A35A00',
      badgeBgHex: '#FFF5DA',
      icon: 'haldi',
      startIso: '2027-02-13T04:00:00.000Z',
      endIso: '2027-02-13T07:00:00.000Z',
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      tagline: 'An enchanted evening of music, dance performances & starlit cocktails',
      date: 'Saturday, 13 February 2027',
      time: '7:30 PM Onwards',
      dressCode: 'Royal Velvet, Sequins & Jewel Tones',
      venueLine: 'Durbar Amphitheatre',
      accentHex: '#23295E',
      badgeBgHex: '#ECEDF7',
      icon: 'sangeet',
      startIso: '2027-02-13T14:00:00.000Z',
      endIso: '2027-02-13T18:30:00.000Z',
    },
    {
      id: 'wedding',
      name: 'Wedding Ceremony',
      tagline: 'Royal Baraat procession followed by the sacred Varmala & Pheras',
      date: 'Sunday, 14 February 2027',
      time: '5:30 PM Baraat • 6:30 PM Pheras',
      dressCode: 'Traditional Heritage Silk & Sherwani / Lehenga',
      venueLine: 'Grand Mandap Terrace',
      accentHex: '#5C111E',
      badgeBgHex: '#F9ECEF',
      icon: 'wedding',
      startIso: '2027-02-14T12:00:00.000Z',
      endIso: '2027-02-14T16:30:00.000Z',
    },
    {
      id: 'reception',
      name: 'Royal Reception',
      tagline: 'Champagne toasts, live classical ensemble & grand Rajasthani banquet',
      date: 'Monday, 15 February 2027',
      time: '7:30 PM – 11:30 PM',
      dressCode: 'Black Tie or Formal Royal Ethnic',
      venueLine: 'Chandra Mahal Ballroom',
      accentHex: '#8C6828',
      badgeBgHex: '#F8F1E1',
      icon: 'reception',
      startIso: '2027-02-15T14:00:00.000Z',
      endIso: '2027-02-15T18:00:00.000Z',
    },
  ] satisfies RoyalEvent[],

  // --- Venue Details ---
  venue: {
    name: 'Taj Lake Palace, Udaipur',
    addressLine1: 'Pichola Lake, Near City Palace',
    addressLine2: 'Udaipur, Rajasthan 313001, India',
    fullAddress: 'Taj Lake Palace, Pichola Lake, Near City Palace, Udaipur, Rajasthan 313001, India',
    note: 'Private royal boat transfers depart from Bansi Ghat Jetty every 15 minutes.',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Taj+Lake+Palace+Udaipur+Rajasthan',
  },
};
