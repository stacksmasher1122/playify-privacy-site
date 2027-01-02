export interface SampleSlotItem {
  id: string;
  label: string;
  booked: boolean;
  rate: string;
}

export const SAMPLE_SLOTS_INITIAL: SampleSlotItem[] = [
  { id: '6am', label: '6 AM', booked: false, rate: '₹600' },
  { id: '7am', label: '7 AM', booked: false, rate: '₹600' },
  { id: '8am', label: '8 AM', booked: false, rate: '₹800' },
  { id: '6pm', label: '6 PM', booked: true, rate: '₹1,000' },
  { id: '7pm', label: '7 PM', booked: true, rate: '₹1,200' },
  { id: '8pm', label: '8 PM', booked: false, rate: '₹1,200' },
];

export const PLAY_STORE_URLS = {
  player:
    'https://play.google.com/store/apps/details?id=com.incubators.playifyapp&pcampaignid=web_share',
  partner:
    'https://play.google.com/store/apps/details?id=com.incubators.playifyowner&pcampaignid=web_share',
} as const;

export const SOCIAL_LINKS = {
  playify: {
    instagram: 'https://www.instagram.com/playify.in',
    youtube: 'https://youtube.com/@playify-official?si=V410zxejjGRt6DRp',
    linkedin: 'https://www.linkedin.com/company/yugora-ventures-technologies',
  },
  core2web: {
    instagram: 'https://www.instagram.com/core2web',
    youtube: 'https://youtube.com/@core2web?si=JaPdrMBmeYBTY8z-',
    linkedin: 'https://www.linkedin.com/company/core2webpune',
  },
} as const;

export interface SportArchiveItem {
  id: string;
  name: string;
  format: string;
  surface: string;
  image: string;
  baseImage: string;
  revealImage: string;
  summary: string;
  featuredArena: string;
  hoverMode: 'full' | 'emerald' | 'duotone' | 'warm';
  hoverLabel: string;
}

export const SPORTS_ARCHIVE: SportArchiveItem[] = [
  {
    id: 'box-cricket',
    name: 'Box Cricket',
    format: 'NIGHT TURF',
    surface: 'High-density cage turf with LED trusses',
    image: '/images/sports-hall/box-cricket-reveal.webp',
    baseImage: '/images/sports-hall/box-cricket-base.webp',
    revealImage: '/images/sports-hall/box-cricket-reveal.webp',
    summary:
      'Live ball-by-ball scoring, instant overs, win probability, and one-tap turf bookings built for late-night squad battles.',
    featuredArena: 'Forza Arena 3.0',
    hoverMode: 'full',
    hoverLabel: 'NIGHT TURF',
  },
  {
    id: 'leather-cricket',
    name: 'Leather Cricket',
    format: 'MATCH DAY',
    surface: 'Full-length practice nets & turf wickets',
    image: '/images/sports-hall/leather-cricket-reveal.webp',
    baseImage: '/images/sports-hall/leather-cricket-base.webp',
    revealImage: '/images/sports-hall/leather-cricket-reveal.webp',
    summary:
      'Track every innings, run rate, and knockout bracket from weekend friendlies to full-day corporate cups.',
    featuredArena: 'Elite Complex',
    hoverMode: 'full',
    hoverLabel: 'MATCH DAY',
  },
  {
    id: 'football',
    name: 'Football',
    format: '5V5 · 7V7',
    surface: 'All-weather FIFA-grade shockpad turf',
    image: '/images/sports-hall/football-reveal.webp',
    baseImage: '/images/sports-hall/football-base.webp',
    revealImage: '/images/sports-hall/football-reveal.webp',
    summary:
      'Reserve prime evening kickoffs in seconds, rally your roster in squad chat, and scan straight through the QR gate.',
    featuredArena: 'Skyline Rooftop Turf',
    hoverMode: 'full',
    hoverLabel: '5V5 · 7V7',
  },
  {
    id: 'badminton',
    name: 'Badminton',
    format: 'INDOOR',
    surface: 'Cushioned wooden & synthetic BWF mats',
    image: '/images/sports-hall/badminton-reveal.webp',
    baseImage: '/images/sports-hall/badminton-base.webp',
    revealImage: '/images/sports-hall/badminton-reveal.webp',
    summary:
      'Book individual courts without endless phone calls and split fees seamlessly with your doubles partner.',
    featuredArena: 'Conquer Courts',
    hoverMode: 'full',
    hoverLabel: 'INDOOR',
  },
  {
    id: 'pickleball',
    name: 'Pickleball',
    format: 'GLASS COURT',
    surface: 'Acrylic tournament courts with glare-free lighting',
    image: '/images/sports-hall/pickleball-reveal.webp',
    baseImage: '/images/sports-hall/pickleball-base.webp',
    revealImage: '/images/sports-hall/pickleball-reveal.webp',
    summary:
      'Fast rallies, social ladders, and instant open-play slots across glass-enclosed multi-sport arenas.',
    featuredArena: 'Glasshouse Club',
    hoverMode: 'full',
    hoverLabel: 'GLASS COURT',
  },
  {
    id: 'basketball',
    name: 'Basketball',
    format: '3X3 · FULL',
    surface: 'Grippy outdoor concrete & indoor hardwood',
    image: '/images/sports-hall/basketball-reveal.webp',
    baseImage: '/images/sports-hall/basketball-base.webp',
    revealImage: '/images/sports-hall/basketball-reveal.webp',
    summary:
      'Lock in half-court runs, organize 3x3 knockout nights, and climb seasonal squad XP leaderboards.',
    featuredArena: 'Metro Hoops Yard',
    hoverMode: 'full',
    hoverLabel: '3X3 · FULL',
  },
  {
    id: 'tennis',
    name: 'Tennis',
    format: 'CLAY · HARD',
    surface: 'All-season floodlit championship baselines',
    image: '/images/sports-hall/tennis-reveal.webp',
    baseImage: '/images/sports-hall/tennis-base.webp',
    revealImage: '/images/sports-hall/tennis-reveal.webp',
    summary:
      'Clean hourly court calendars with dynamic peak pricing and zero double-booking headaches.',
    featuredArena: 'Baseline Club',
    hoverMode: 'full',
    hoverLabel: 'CLAY · HARD',
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    format: 'SAND · TURF',
    surface: 'Soft silica courts & outdoor multi-use cages',
    image: '/images/sports-hall/volleyball-reveal.webp',
    baseImage: '/images/sports-hall/volleyball-base.webp',
    revealImage: '/images/sports-hall/volleyball-reveal.webp',
    summary:
      'Rally six-a-side crews, run weekend tournaments, and verify every team pass with a single gate scan.',
    featuredArena: 'Arena South',
    hoverMode: 'full',
    hoverLabel: 'SAND · TURF',
  },
];

export interface GalleryCard {
  id: string;
  label: string;
  meta: string;
  image: string;
  widthClass: string;
  aspectClass: string;
  offsetClass: string;
  monochrome?: boolean;
  trophyPill?: string;
}

export const HORIZONTAL_GALLERY_ITEMS: GalleryCard[] = [
  {
    id: 'rooftop',
    label: 'ROOFTOP TURF',
    meta: '07 PM',
    image: '/images/rooftop-turf.webp',
    widthClass: 'w-[280px] sm:w-[360px] lg:w-[400px]',
    aspectClass: 'aspect-[4/3]',
    offsetClass: 'self-end mb-12',
    monochrome: true,
  },
  {
    id: 'batter',
    label: 'NIGHT INNINGS',
    meta: 'LIVE',
    image: '/images/batter-night.webp',
    widthClass: 'w-[300px] sm:w-[400px] lg:w-[460px]',
    aspectClass: 'aspect-[16/10]',
    offsetClass: 'self-start mt-16',
  },
  {
    id: 'courts',
    label: 'GLASS COURTS',
    meta: 'MULTI-SPORT',
    image: '/images/multisport-courts.webp',
    widthClass: 'w-[260px] sm:w-[330px] lg:w-[370px]',
    aspectClass: 'aspect-[4/3]',
    offsetClass: 'self-end mb-6',
    monochrome: true,
  },
  {
    id: 'squad',
    label: 'SQUAD NIGHT',
    meta: 'WINNER',
    image: '/images/squad-celebration.webp',
    widthClass: 'w-[320px] sm:w-[430px] lg:w-[480px]',
    aspectClass: 'aspect-[4/3]',
    offsetClass: 'self-center',
    trophyPill: '1',
  },
  {
    id: 'qr',
    label: 'QR GATE',
    meta: '1-SCAN',
    image: '/images/qr-gate.webp',
    widthClass: 'w-[270px] sm:w-[340px] lg:w-[380px]',
    aspectClass: 'aspect-[4/3]',
    offsetClass: 'self-start mt-20',
  },
  {
    id: 'cleats',
    label: 'WET TURF',
    meta: 'RAIN OR SHINE',
    image: '/images/cleats-macro.webp',
    widthClass: 'w-[280px] sm:w-[360px] lg:w-[410px]',
    aspectClass: 'aspect-[16/10]',
    offsetClass: 'self-end mb-14',
    monochrome: true,
  },
  {
    id: 'trophy',
    label: 'CUP FINALS',
    meta: '2026',
    image: '/images/trophy-turf.webp',
    widthClass: 'w-[290px] sm:w-[370px] lg:w-[420px]',
    aspectClass: 'aspect-[4/3]',
    offsetClass: 'self-center',
  },
];

export const SOCIAL_DECK_CARDS = [
  { id: 's1', image: '/images/cleats-macro.webp', label: 'Matchday prep' },
  { id: 's2', image: '/images/multisport-courts.webp', label: 'Glass courts' },
  { id: 's3', image: '/images/football-action.webp', label: '5v5 rain clash' },
  { id: 's4', image: '/images/batter-night.webp', label: 'Night innings' },
  { id: 's5', image: '/images/squad-celebration.webp', label: 'Squad win' },
  { id: 's6', image: '/images/rooftop-turf.webp', label: 'Rooftop arena' },
  { id: 's7', image: '/images/trophy-turf.webp', label: 'Weekend cup' },
];

export const ECOSYSTEM_PARTNERS = [
  'PLAYIFY APP',
  'PLAYIFY PARTNER',
  'CORE2WEB',
  'YUGORA VENTURES',
  'LIVE SCORECARD',
  'QR GATE PASS',
  'PEAK PRICING',
  'SQUAD TOURNEYS',
];
