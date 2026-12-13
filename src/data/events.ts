export type EventId =
  | 'inauguration'
  | 'school-session'
  | 'college-session'
  | 'linux-workshop'
  | 'speaker-session'
  | 'questcon-ctf'
  | 'escape-room'
  | 'owasp-got-talent'
  | 'valedictory';

export type BuildingArchetype =
  | 'monolith-spire'
  | 'academy-dome'
  | 'mainframe-hub'
  | 'terminal-cafe'
  | 'holo-auditorium'
  | 'ctf-arena'
  | 'vault-bunker'
  | 'neon-stage'
  | 'apex-citadel';

export interface ScheduleSlot {
  time: string;
  title: string;
  detail: string;
}

export interface CtfChallenge {
  id: string;
  code: string;
  title: string;
  category: 'Web Exploitation' | 'Cryptography' | 'Reverse Engineering' | 'Binary Pwn' | 'Digital Forensics' | 'OSINT';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD' | 'INSANE';
  points: number;
  brief: string;
}

export interface CyberEvent {
  id: EventId;
  order: string;
  title: string;
  buildingName: string;
  districtTag: string;
  shortDesc: string;
  fullDesc: string;
  date: string;
  time: string;
  venue: string;
  accentHex: string;
  secondaryHex: string;
  archetype: BuildingArchetype;
  streetSide: 'left' | 'right';
  streetZ: number;
  registerable: boolean;
  registrationLabel: string;
  registrationInfo: string;
  audience: string;
  teamSize: string;
  highlights: string[];
  schedule: ScheduleSlot[];
  outcomes?: string[];
  prerequisites?: string[];
  rules?: string[];
  guests?: { name: string; role: string; org: string }[];
  ctfChallenges?: CtfChallenge[];
  talentCategories?: { name: string; desc: string; duration: string }[];
  awards?: { title: string; tier: string; desc: string }[];
}

export const CYBER_EVENTS: CyberEvent[] = [
  {
    id: 'inauguration',
    order: '01',
    title: 'Inauguration',
    buildingName: 'AEGIS PLAZA TOWER',
    districtTag: 'GIG_01 // GRID IGNITION',
    shortDesc: 'David sparks Sector-07 awake. Ceremonial grid drop, keynote & live server unlock.',
    fullDesc:
      'The heist begins here. Ceremonial lighting of Sector-07, opening keynote, and the live activation of QuestCon CTF & Vault 404.',
    date: 'Dec 26 • Day 01',
    time: '09:00 – 10:15 IST',
    venue: 'PCCOE Main Auditorium',
    accentHex: '#FCEE0A',
    secondaryHex: '#00F0FF',
    archetype: 'monolith-spire',
    streetSide: 'left',
    streetZ: 18,
    registerable: false,
    registrationLabel: 'All-Pass Entry',
    registrationInfo: 'Included with any CyberKavach 2026 pass. Arrive 20 mins early.',
    audience: 'All Runners, Faculty & Guests',
    teamSize: 'Open Assembly',
    highlights: [
      'Holographic Sector-07 emblem ignition',
      'OWASP PCCOE Chapter briefing',
      'Chief Guest keynote on cyber resilience',
      'Live unlock of CTF & Vault 404 servers',
    ],
    schedule: [
      { time: '09:00 AM', title: 'Badge Sync & Seating', detail: 'Check-in & holocall warm-up.' },
      { time: '09:20 AM', title: 'Grid Ignition', detail: 'Ceremonial launch with faculty & chapter leads.' },
      { time: '09:40 AM', title: 'Opening Keynote', detail: 'Adversarial defense in 2026.' },
      { time: '10:05 AM', title: 'Servers Online', detail: 'CyberKavach 2026 declared live.' },
    ],
    guests: [
      { name: 'Chief Guest [TBA]', role: 'Principal Security Architect', org: 'Industry Partner' },
      { name: 'Guest of Honor [TBA]', role: 'Head of Cyber Defense', org: 'Regional CERT' },
      { name: 'Faculty Patron', role: 'Computer Engineering', org: 'PCCOE, Pune' },
    ],
  },
  {
    id: 'school-session',
    order: '02',
    title: 'School Session',
    buildingName: 'SENTINEL ACADEMY',
    districtTag: 'GIG_02 // NEW BLOOD',
    shortDesc: 'Kuro trains Grades 8–12 to spot QR traps, crack weak passwords & armor accounts.',
    fullDesc:
      'High-energy visual demos built for young digital natives—live phishing teardowns, password-cracking battles, and instant privacy hardening.',
    date: 'Dec 26 • Day 01',
    time: '10:30 – 12:30 IST',
    venue: 'Seminar Hall B-201',
    accentHex: '#38BDF8',
    secondaryHex: '#FF0055',
    archetype: 'academy-dome',
    streetSide: 'right',
    streetZ: 12,
    registerable: true,
    registrationLabel: 'Register School Squad',
    registrationInfo: 'Free entry for Grades 8–12 with school ID. Individual or school-batch.',
    audience: 'School Students (Grades 8–12)',
    teamSize: 'Solo / School Batch',
    highlights: [
      'Live fake-login & QR phishing teardown',
      'On-stage password entropy showdown',
      'Social media OSINT & privacy lock',
      'Cyber Defender badges & certificates',
    ],
    outcomes: [
      'Spot phishing & deepfake scams fast',
      'Configure MFA & unbreakable passphrases',
      'Safe gaming & UPI payment hygiene',
    ],
    schedule: [
      { time: '10:30 AM', title: 'Anatomy of a Trap', detail: 'Visual teardown of real teen scams.' },
      { time: '11:10 AM', title: 'Password Forge', detail: 'Live brute-force entropy duel.' },
      { time: '11:45 AM', title: 'OSINT Mirror', detail: 'Auditing & locking public profiles.' },
      { time: '12:15 PM', title: 'Rapid Quiz Finale', detail: 'Defender badges & Q&A.' },
    ],
  },
  {
    id: 'college-session',
    order: '03',
    title: 'College Session',
    buildingName: 'NEXUS MAINFRAME HUB',
    districtTag: 'GIG_03 // ICE BREACH',
    shortDesc: 'Lucy dissects OWASP Top 10, forged JWTs & live SSRF pivots in vulnerable APIs.',
    fullDesc:
      'Hands-on offensive & defensive tradecraft for college engineers. Chain real API exploits, inspect HTTP traces, and patch production flaws.',
    date: 'Dec 26 • Day 01',
    time: '11:00 – 13:30 IST',
    venue: 'Engineering Lab 04',
    accentHex: '#00F0FF',
    secondaryHex: '#9D4EDD',
    archetype: 'mainframe-hub',
    streetSide: 'left',
    streetZ: 6,
    registerable: true,
    registrationLabel: 'Reserve Netrun Seat',
    registrationInfo: 'Open to UG/PG students. Bring a laptop for live vulnerable sandbox labs.',
    audience: 'College Devs & Red/Blue Learners',
    teamSize: 'Individual',
    highlights: [
      'OWASP Top 10 exploit-to-patch demos',
      'JWT forgery, SSRF & IDOR chaining',
      'Container & CI/CD pipeline hardening',
      'Live vulnerable lab sandbox',
    ],
    outcomes: [
      'Spot & patch IDOR, SSRF & injection flaws',
      'Read raw HTTP attack telemetry',
      'Ship OWASP-grade secure code',
    ],
    schedule: [
      { time: '11:00 AM', title: 'Attack Surface Recon', detail: 'API discovery & misconfig hunting.' },
      { time: '11:50 AM', title: 'Exploit Chain Lab', detail: 'Guided microservice compromise.' },
      { time: '12:45 PM', title: 'Blue Team Patching', detail: 'WAF rules & secure remediation.' },
    ],
  },
  {
    id: 'linux-workshop',
    order: '04',
    title: 'Linux Workshop',
    buildingName: 'ROOT://SHELL CAFE',
    districtTag: 'GIG_04 // CYBERDECK SHELL',
    shortDesc: 'Zero slides. Lucy’s live cyberdeck lab on bash pipes, SUID audits & packet triage.',
    fullDesc:
      'Master the terminal every netrunner relies on—filesystem permissions, bash log forensics, socket inspection, and a final root-flag rush.',
    date: 'Dec 26 • Day 01',
    time: '14:30 – 17:30 IST',
    venue: 'Open-Source Lab • Wing C',
    accentHex: '#00FF9D',
    secondaryHex: '#00F0FF',
    archetype: 'terminal-cafe',
    streetSide: 'right',
    streetZ: 0,
    registerable: true,
    registrationLabel: 'Jack Into Shell Lab',
    registrationInfo: 'Bring a laptop (Ubuntu/Kali VM or WSL2; live USBs on-site). 80 seats max.',
    audience: 'Beginners & Aspiring Operators',
    teamSize: 'Individual (Laptop Req.)',
    prerequisites: [
      'Laptop with 8 GB RAM (WSL2 / VM / Linux)',
      'SSH client & terminal editor ready',
      'Curiosity for pure command-line speed',
    ],
    outcomes: [
      'Audit Linux permissions & SUID binaries',
      'Triage 100k logs with grep/awk/sed',
      'Inspect live sockets via ss & tcpdump',
      'Harden SSH & UFW firewall rules',
    ],
    highlights: [
      '100% live terminal coding — zero slides',
      'Mini privilege-escalation root flag',
      'Custom dotfiles & cheat-sheet drop',
    ],
    schedule: [
      { time: '02:30 PM', title: 'Shell Anatomy', detail: '/etc, /proc, /var/log & SUID permissions.' },
      { time: '03:30 PM', title: 'Bash Log Forensics', detail: 'Catching brute-force IPs in seconds.' },
      { time: '04:30 PM', title: 'Final Root Flag', detail: 'Socket triage & live privesc race.' },
    ],
  },
  {
    id: 'speaker-session',
    order: '05',
    title: 'Speaker Session',
    buildingName: 'SYNAPSE HOLO-FORUM',
    districtTag: 'GIG_05 // FIXER WAR ROOM',
    shortDesc: 'Maine brings frontline security architects & bug bounty hunters for raw war stories.',
    fullDesc:
      'Zero fluff. Four frontline practitioners break down AI agent hijacks, live ransomware containment, Kubernetes escapes, and bug bounty chains.',
    date: 'Dec 27 • Day 02',
    time: '10:00 – 13:00 IST',
    venue: 'Main Auditorium • Holo-Stage',
    accentHex: '#FF2A85',
    secondaryHex: '#FCEE0A',
    archetype: 'holo-auditorium',
    streetSide: 'left',
    streetZ: -6,
    registerable: true,
    registrationLabel: 'Claim Summit Pass',
    registrationInfo: 'Open to registered attendees. Includes live AMA & networking lounge.',
    audience: 'Students, Builders & Infosec Crews',
    teamSize: 'Individual Pass',
    highlights: [
      '4 rapid-fire frontline talks (35m + Q&A)',
      'AI offensive tooling vs. autonomous SOC',
      'Live zero-day & bounty retrospectives',
      'Candid career AMA with visiting speakers',
    ],
    schedule: [
      { time: '10:00 AM', title: 'Breaking AI Guardrails', detail: 'Prompt injection & tool abuse.' },
      { time: '10:45 AM', title: 'Ransomware: First 60 Mins', detail: 'Containment & memory forensics.' },
      { time: '11:35 AM', title: 'Zero-Trust K8s', detail: 'Stopping container escapes.' },
      { time: '12:20 PM', title: 'Crew Career AMA', detail: 'Breaking into AppSec & Red Teaming.' },
    ],
  },
  {
    id: 'questcon-ctf',
    order: '06',
    title: 'QuestCon CTF',
    buildingName: 'BLACK-OPS CTF ARENA',
    districtTag: 'GIG_06 // SANDEVISTAN SPRINT',
    shortDesc: 'David’s flagship 7-hour Jeopardy battleground: Web, Crypto, Pwn, Reversing & OSINT.',
    fullDesc:
      'Overclock your crew in a 7-hour dynamic-scoring Jeopardy CTF. Break custom binaries, crack syndicate ciphers, and claim First-Blood bounties.',
    date: 'Dec 27 • Day 02',
    time: '09:30 – 16:30 IST (7 Hrs)',
    venue: 'Central Cyber Arena',
    accentHex: '#FF1744',
    secondaryHex: '#FCEE0A',
    archetype: 'ctf-arena',
    streetSide: 'right',
    streetZ: -12,
    registerable: true,
    registrationLabel: 'Deploy CTF Squad',
    registrationInfo: 'Squads of 1–4 players. Dynamic scoring + isolated per-team containers.',
    audience: 'Beginner to Elite CTF Runners',
    teamSize: '1 – 4 Operatives',
    highlights: [
      '24+ custom challenges across 6 domains',
      'Dynamic scoring + First-Blood bonuses',
      'Isolated per-squad challenge pods',
      'Live Night City wallboard leaderboard',
    ],
    rules: [
      'No attacks on scoreboard infra or rival squads',
      'Zero flag sharing between crews',
      'No blind automated brute-force floods',
      'Bring laptops, chargers & local toolkits',
    ],
    schedule: [
      { time: '09:30 AM', title: 'Credential Drop', detail: 'VPN onboarding & rules check.' },
      { time: '10:00 AM', title: 'Wave 1 & 2 Live', detail: 'All 6 Jeopardy categories unlock.' },
      { time: '01:30 PM', title: 'Wave 3 Overclock', detail: 'Hard & Insane targets deploy.' },
      { time: '04:30 PM', title: 'Scoreboard Freeze', detail: 'Writeup audit & final lock.' },
    ],
    ctfChallenges: [
      {
        id: 'web-neon-jwt',
        code: 'WEB-01',
        title: 'Neon Ledger Override',
        category: 'Web Exploitation',
        difficulty: 'MEDIUM',
        points: 350,
        brief: 'Exploit asymmetric JWT key confusion to mint an Arasaka treasury admin token.',
      },
      {
        id: 'crypto-lattice',
        code: 'CRY-02',
        title: 'Broken Lattice Stream',
        category: 'Cryptography',
        difficulty: 'HARD',
        points: 450,
        brief: 'Recover a reused stream-cipher nonce encrypting Maelstrom comms.',
      },
      {
        id: 'rev-phantom-elf',
        code: 'REV-03',
        title: 'Phantom Daemon ELF',
        category: 'Reverse Engineering',
        difficulty: 'MEDIUM',
        points: 300,
        brief: 'Unpack a self-mutating Linux binary hiding the ICE override key.',
      },
      {
        id: 'pwn-heap-surge',
        code: 'PWN-04',
        title: 'Cyberware Heap Surge',
        category: 'Binary Pwn',
        difficulty: 'INSANE',
        points: 500,
        brief: 'Weaponize a use-after-free in a custom allocator to pop a root shell.',
      },
      {
        id: 'for-pcap-ghost',
        code: 'FOR-05',
        title: 'Ghost in the PCAP',
        category: 'Digital Forensics',
        difficulty: 'EASY',
        points: 150,
        brief: 'Reconstruct stolen keys exfiltrated across fragmented DNS packets.',
      },
      {
        id: 'osint-fixer',
        code: 'OSI-06',
        title: 'Trace the Fixer',
        category: 'OSINT',
        difficulty: 'EASY',
        points: 200,
        brief: 'Geolocate a rogue relay tower via EXIF trails and public git commits.',
      },
    ],
  },
  {
    id: 'escape-room',
    order: '07',
    title: 'Escape Room',
    buildingName: 'VAULT 404 // CONTAINMENT',
    districtTag: 'GIG_07 // CHAOS EXTRACTION',
    shortDesc: 'Rebecca kicks the airlock open. 60 minutes to crack hardware locks & purge timers.',
    fullDesc:
      'Airlocks sealed. Rogue AI melting down. Decode RFID badges, wire server racks, and punch the override sequence before Vault 404 purges.',
    date: 'Dec 26–27 • Both Days',
    time: '75-Min Slots • 10:30 – 17:00',
    venue: 'Sub-Level Vault 404 • D-012',
    accentHex: '#FFB800',
    secondaryHex: '#FF0055',
    archetype: 'vault-bunker',
    streetSide: 'left',
    streetZ: -18,
    registerable: true,
    registrationLabel: 'Book Vault Run',
    registrationInfo: 'Squads of 3–4 players. Limited 60-min containment slots across both days.',
    audience: 'Tacticians & Thrill Seekers',
    teamSize: '3 – 4 Operatives',
    highlights: [
      'Physical-digital RFID, cipher & keypad puzzles',
      '60-min live lockdown countdown',
      '3 escalating containment airlocks',
      'Speed-extraction leaderboard',
    ],
    rules: [
      'Strict 60-min clock; max 2 hints (time penalty)',
      'Zero force on physical locks or props',
      'Phones sealed during containment run',
      'Arrive 15 mins early for crew briefing',
    ],
    schedule: [
      { time: '00–20m', title: 'Outer Airlock', detail: 'Restore power & crack RFID signal.' },
      { time: '20–40m', title: 'Server Rack Forensics', detail: 'Decode corrupted logs & schematics.' },
      { time: '40–60m', title: 'Core Override', detail: 'Punch the master code before purge.' },
    ],
  },
  {
    id: 'owasp-got-talent',
    order: '08',
    title: 'OWASP Got Talent',
    buildingName: 'PULSE NEON STAGE',
    districtTag: 'GIG_08 // AFTERLIFE STAGE',
    shortDesc: 'Rebecca cranks the neon amps. Live hardware hacks, synthwave, comedy & glitch art.',
    fullDesc:
      'No terminals required—just raw energy. Hackers, musicians, hardware builders, and performers take over the Afterlife Neon Stage.',
    date: 'Dec 27 • Day 02',
    time: '14:00 – 16:15 IST',
    venue: 'PCCOE Amphitheatre',
    accentHex: '#FF0055',
    secondaryHex: '#00F0FF',
    archetype: 'neon-stage',
    streetSide: 'right',
    streetZ: -24,
    registerable: true,
    registrationLabel: 'Submit Stage Act',
    registrationInfo: 'Solo or crews up to 5. Declare audio/HDMI needs on registration.',
    audience: 'Creators, Musicians & Crowd',
    teamSize: 'Solo or Crew (Max 5)',
    highlights: [
      '4-minute spotlight sets with neon rig',
      'Live crowd pulse-meter + jury score',
      'Tech demos, music, stand-up & dance',
      'Afterlife Crown & Crowd Choice awards',
    ],
    talentCategories: [
      {
        name: 'Lightning Tech & Hardware',
        desc: 'Live 4-min demo of a wild gadget, shader, or security build.',
        duration: '4 Mins Max',
      },
      {
        name: 'Synthwave, Vocals & Beats',
        desc: 'Electronic sets, rap, beatbox, or live vocals under neon.',
        duration: '5 Mins Max',
      },
      {
        name: 'Cyber Stand-Up & Spoken Word',
        desc: 'Tech comedy, roast battles, or dramatic storytelling.',
        duration: '4 Mins Max',
      },
      {
        name: 'LED Dance & Glitch Visuals',
        desc: 'Neon choreography or generative audio-reactive art.',
        duration: '5 Mins Max',
      },
    ],
    rules: [
      'Keep sets campus-safe and respectful',
      'Submit backing tracks / decks 24h prior',
      'Strict stage clock enforced',
    ],
    schedule: [
      { time: '02:00 PM', title: 'Stage Ignition', detail: 'Spotlight check & host cypher.' },
      { time: '02:15 PM', title: 'Live Acts Wave I–II', detail: 'Tech, music, comedy & visual sets.' },
      { time: '03:50 PM', title: 'Crowd Vote & Encore', detail: 'Live meter tally & crown drop.' },
    ],
  },
  {
    id: 'valedictory',
    order: '09',
    title: 'Valedictory',
    buildingName: 'APEX CITADEL SPIRE',
    districtTag: 'GIG_09 // NIGHT CITY LEGENDS',
    shortDesc: 'Maine raises a glass at the Afterlife. Trophies, speed records & final grid shutdown.',
    fullDesc:
      'Every gig ends in legend. Celebrate QuestCon CTF champions, Vault 404 speedrunners, and Got Talent stars as Sector-07 powers down.',
    date: 'Dec 27 • Day 02',
    time: '16:45 – 18:30 IST',
    venue: 'PCCOE Main Auditorium',
    accentHex: '#FFB800',
    secondaryHex: '#9D4EDD',
    archetype: 'apex-citadel',
    streetSide: 'left',
    streetZ: -30,
    registerable: false,
    registrationLabel: 'Grand Finale Access',
    registrationInfo: 'Mandatory for finalists; open to all CyberKavach 2026 crews & partners.',
    audience: 'All Crews, Winners & Sponsors',
    teamSize: 'Grand Assembly',
    highlights: [
      'QuestCon CTF & Vault 404 trophy drops',
      'OWASP Got Talent & Rising Defender honors',
      '48-hour aftermovie reel',
      'Crew photo & Sector-07 shutdown',
    ],
    awards: [
      { title: 'QuestCon CTF Champions', tier: 'Top 3 Squads', desc: 'Highest dynamic Jeopardy score.' },
      { title: 'Vault 404 Speed Record', tier: 'Fastest Breach', desc: 'Quickest verified airlock extraction.' },
      { title: 'Afterlife Stage Crown', tier: 'Jury + Crowd', desc: 'Top creative act of CyberKavach.' },
      { title: 'First-Blood & Rookie Star', tier: 'Special Honors', desc: 'Earliest flags & standout newcomers.' },
    ],
    schedule: [
      { time: '04:45 PM', title: '48-Hour Recap Reel', detail: 'Highlights across all 9 gigs.' },
      { time: '05:05 PM', title: 'Backer Felicitation', detail: 'Honoring sponsors & mentors.' },
      { time: '05:25 PM', title: 'Trophy Drop', detail: 'CTF, Escape Room & Stage awards.' },
      { time: '06:10 PM', title: 'Grid Shutdown', detail: 'Closing remarks & crew photo.' },
    ],
  },
];
