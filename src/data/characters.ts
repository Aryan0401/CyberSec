import type { EventId } from './events';

export interface EdgerunnerCharacter {
  id: string;
  epCode: string;
  name: string;
  codename: string;
  jpName: string;
  role: string;
  chapterTitle: string;
  quote: string;
  storyBeat: string;
  imageUrl: string;
  accentHex: string;
  secondaryHex: string;
  stats: { label: string; value: number }[];
  assignedEventIds: EventId[];
}

export const EDGERUNNER_CHARACTERS: EdgerunnerCharacter[] = [
  {
    id: 'david',
    epCode: 'EP.01',
    name: 'David Martinez',
    codename: 'SANDEVISTAN',
    jpName: 'デイビッド // 加速',
    role: 'Lead Runner • Speed & Exploit',
    chapterTitle: 'ACT I // BUILT DIFFERENT',
    quote: '"Whatever it takes. I am taking this crew straight to the top of Arasaka Tower."',
    storyBeat:
      'Chrome-spined rookie turned Night City legend. David opens the CyberKavach grid and leads the 7-hour QuestCon CTF sprint at overclock speed.',
    imageUrl: '/assets/characters/david.png',
    accentHex: '#fcee0a',
    secondaryHex: '#00f0ff',
    stats: [
      { label: 'SANDEVISTAN', value: 98 },
      { label: 'EXPLOIT', value: 89 },
      { label: 'STAMINA', value: 92 },
    ],
    assignedEventIds: ['inauguration', 'questcon-ctf'],
  },
  {
    id: 'lucy',
    epCode: 'EP.02',
    name: 'Lucyna Kushinada',
    codename: 'DEEP DIVE // ICE',
    jpName: 'ルーシー // 月の夢',
    role: 'Netrunner • Shell & API Breach',
    chapterTitle: 'ACT II // GHOST IN THE ICE',
    quote: '"You don’t fight Night City’s walls head-on. You slip between the packets."',
    storyBeat:
      'Former Arasaka netrunner hunting a path beyond the grid. Lucy commands the Root://Shell Linux deck and the OWASP Top 10 mainframe breach.',
    imageUrl: '/assets/characters/lucy.png',
    accentHex: '#00f0ff',
    secondaryHex: '#ff0055',
    stats: [
      { label: 'NETRUN', value: 99 },
      { label: 'STEALTH', value: 95 },
      { label: 'ICE-BREAK', value: 96 },
    ],
    assignedEventIds: ['linux-workshop', 'college-session'],
  },
  {
    id: 'maine',
    epCode: 'EP.03',
    name: 'Maine',
    codename: 'CREW CAPTAIN',
    jpName: 'メイン // 指揮官',
    role: 'Fixer • Strategy & Command',
    chapterTitle: 'ACT III // KEEP RUNNING',
    quote: '"Never run solo in Sector-07. Watch your squad’s back and finish the gig."',
    storyBeat:
      'Veteran mercenary who keeps the crew sharp under fire. Maine runs the Frontline Speaker War Room and honors the survivors at Valedictory.',
    imageUrl: '/assets/characters/maine.png',
    accentHex: '#ff1744',
    secondaryHex: '#ffb800',
    stats: [
      { label: 'COMMAND', value: 96 },
      { label: 'FIREPOWER', value: 94 },
      { label: 'RESOLVE', value: 97 },
    ],
    assignedEventIds: ['speaker-session', 'valedictory'],
  },
  {
    id: 'rebecca',
    epCode: 'EP.04',
    name: 'Rebecca',
    codename: 'WILDCARD // CHAOS',
    jpName: 'レベッカ // 暴走',
    role: 'Breacher • Vault & Stage',
    chapterTitle: 'ACT IV // NO BRAKES',
    quote: '"Subtlety is boring! Blow the vault door off and crank the amps to eleven!"',
    storyBeat:
      'Fearless trigger-happy specialist who thrives in containment lockouts and neon spotlight chaos. Expect high pressure in Vault 404 and Afterlife Stage.',
    imageUrl: '/assets/characters/rebecca.png',
    accentHex: '#ff0055',
    secondaryHex: '#00ff9d',
    stats: [
      { label: 'CHAOS', value: 100 },
      { label: 'BREACH', value: 91 },
      { label: 'STYLE', value: 95 },
    ],
    assignedEventIds: ['escape-room', 'owasp-got-talent'],
  },
  {
    id: 'edgerunner-ii',
    epCode: 'EP.05',
    name: 'Kuro // Zero-Day',
    codename: 'NEXT-GEN INITIATE',
    jpName: 'クロ // 新世代',
    role: 'Recon • Next-Gen Defense',
    chapterTitle: 'PROLOGUE // NEW BLOOD',
    quote: '"Static clears. New signal online. Every legend started at level one."',
    storyBeat:
      'A fresh operative emerging from the Edgerunners II signal. Guides incoming school defenders through their first phishing traps and digital armor.',
    imageUrl: '/assets/characters/edgerunner-ii.png',
    accentHex: '#38bdf8',
    secondaryHex: '#ff0055',
    stats: [
      { label: 'RECON', value: 90 },
      { label: 'POTENTIAL', value: 97 },
      { label: 'ADAPT', value: 93 },
    ],
    assignedEventIds: ['school-session'],
  },
];

export function getCharacterByEventId(eventId: EventId): EdgerunnerCharacter {
  return (
    EDGERUNNER_CHARACTERS.find((c) => c.assignedEventIds.includes(eventId)) ??
    EDGERUNNER_CHARACTERS[0]
  );
}
