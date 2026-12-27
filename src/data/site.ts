// Site-wide details. Edit these values to update them everywhere on the site.

export const site = {
  name: 'Helias Catholic Robotics',
  teamName: 'Robo Crusaders',
  teamNumber: '6889',
  school: 'Helias Catholic High School',
  city: 'Jefferson City, Missouri',
  url: 'https://www.heliasrobotics.org',
  description:
    'Helias Catholic Robotics is the FIRST Tech Challenge team at Helias Catholic High School in Jefferson City, Missouri. Students build metal robots, learn to program and grow into leaders.',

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

// Update this block at the start of each season.
export const season = {
  name: '2025–2026',
  game: 'DECODE',
  league: 'Missouri/Kansas Central League',
  links: [
    {
      label: 'League rankings',
      url: 'https://ftc-events.firstinspires.org/2025/region/USMOKS/league/CNT#rankings',
    },
    { label: 'MO/KS league info', url: 'https://subscribepage.io/73Ty1v' },
    { label: 'Rule updates', url: 'https://ftc-resources.firstinspires.org/ftc/game/tu-combined' },
  ],
  gameSummaryPdf: '/files/decode-game-summary-2025-2026.pdf',
};

export const nav = [
  { label: 'Learn Robotics', href: '/learn-robotics' },
  { label: 'About', href: '/about' },
  { label: 'Join the Team', href: '/join-the-team' },
  { label: 'Sponsors', href: '/our-sponsors' },
  { label: 'Donate', href: '/donate' },
  { label: 'Contact', href: '/contact' },
];
