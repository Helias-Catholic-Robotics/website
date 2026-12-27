// Site-wide details. Edit these values to update them everywhere on the site.

export const site = {
  name: 'Helias Catholic Robotics',
  // Our FIRST Tech Challenge teams. Add or remove a line to change them everywhere.
  teams: [
    { name: 'Robo Crusaders', number: '6889' },
    { name: 'Crusader Bots', number: '27304' },
  ],
  school: 'Helias Catholic High School',
  city: 'Jefferson City, Missouri',
  url: 'https://www.heliasrobotics.org',
  description:
    'Helias Catholic Robotics is the FIRST Tech Challenge program at Helias Catholic High School in Jefferson City, Missouri, home to teams 6889 Robo Crusaders and 27304 Crusader Bots. Students build metal robots, learn to program and grow into leaders.',

  email: {
    team: 'robotics@heliascatholic.com',
    coach: 'mrockers@heliascatholic.com',
  },

  address: {
    name: 'Helias Catholic High School',
    street: '1305 Swifts Hwy',
    cityStateZip: 'Jefferson City, MO 65109',
  },

  schoolWebsite: 'https://heliascatholic.com',

  social: [
    { label: 'Facebook', url: 'https://www.facebook.com/heliasrobotics' },
    { label: 'Instagram', url: 'https://www.instagram.com/heliasrobotics/' },
    { label: 'X (Twitter)', url: 'https://twitter.com/HeliasRobotics' },
  ],

  // Robotics-only donation page on Helias Catholic's online giving site.
  // Gifts here go straight to the robotics account. The QR code image
  // (src/assets/qr-donate-robotics.png) points to this same page.
  donate: {
    roboticsUrl: 'https://secure.affinipay.com/pages/helias-catholic-school/roboticsprogram',
  },
};

// Update this block at the start of each season. See the README checklist.
export const season = {
  name: '2026–2027',
  // Shown as "FIRST® CANOPY™ season" on the home page.
  theme: 'CANOPY',
  game: 'BIOBUZZ',
  gameSponsor: 'RTX',
  summary:
    'This season\'s game is all about pollinators and the natural world. Two alliances of two robots collect yellow pollen and red and blue nectar, launch them into the hive to tip it, and place them in flowers and their garden. Each match starts with 30 seconds of autonomous play, with robots running on their own code, followed by two minutes of driver control.',
  // YouTube ID of the official game animation.
  videoId: 'sUH3z5a5S9I',
  league: {
    name: 'Southwest League',
    region: 'Missouri/Kansas',
    url: 'https://ftc-events.firstinspires.org/2026/region/USMOKS/league/SW',
  },
  links: [
    { label: 'League rankings', url: 'https://ftc-events.firstinspires.org/2026/region/USMOKS/league/SW' },
    { label: 'Game overview', url: 'https://www.firstinspires.org/programs/ftc/game-and-season' },
    { label: 'Competition manual', url: 'https://ftc-resources.firstinspires.org/ftc/game/manual' },
    { label: 'Rule updates', url: 'https://ftc-resources.firstinspires.org/ftc/game/tu-combined' },
    { label: 'Gameplay card (PDF)', url: 'https://www.firstinspires.org/hubfs/web/program/ftc/biobuzz-gamepostcard.pdf' },
  ],
  // Both teams' events. Codes come from ftc-events.firstinspires.org.
  // Dates are YYYY-MM-DD.
  events: [
    { date: '2026-11-14', name: 'Camdenton Meet #1', place: 'Camdenton, MO', code: 'USMOKSSWM1' },
    { date: '2026-12-05', name: 'Lebanon Meet', place: 'Lebanon, MO', code: 'USMOKSSWM6' },
    { date: '2027-01-23', name: 'Camdenton Meet #2', place: 'Camdenton, MO', code: 'USMOKSSWM5' },
    { date: '2027-02-27', name: 'Southwest League Tournament', place: 'Springfield, MO', code: 'USMOKSSWLT' },
    {
      date: '2027-03-20',
      name: 'Missouri/Kansas Championship',
      place: 'Rolla, MO',
      code: 'USMOKSCMP',
      note: 'For teams that qualify',
    },
  ],
  // Year used in ftc-events.firstinspires.org links (the season's starting year).
  eventsYear: 2026,
};

export const nav = [
  { label: 'Learn Robotics', href: '/learn-robotics' },
  { label: 'About', href: '/about' },
  { label: 'Join the Team', href: '/join-the-team' },
  { label: 'Sponsors', href: '/our-sponsors' },
  { label: 'Donate', href: '/donate' },
  { label: 'Contact', href: '/contact' },
];
