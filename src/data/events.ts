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
    districtTag: 'PROTOCOL_01 // LAUNCH CEREMONY',
    shortDesc: 'Official futuristic launch ceremony activating CyberKavach 2026 across Sector-07.',
    fullDesc:
      'The official curtain-raiser of CyberKavach 2026. Experience a synchronized ceremonial lighting of the digital grid, keynote reflections from academic and security leadership, and the official activation of the OWASP PCCOE CyberKavach mission mainframe.',
    date: 'Day 01 • Dec 26, 2026',
    time: '09:00 AM – 10:15 AM IST',
    venue: 'PCCOE Main Auditorium • Sector-A',
    accentHex: '#00F0FF',
    secondaryHex: '#FFB800',
    archetype: 'monolith-spire',
    streetSide: 'left',
    streetZ: 18,
    registerable: false,
    registrationLabel: 'Open To All Pass Holders',
    registrationInfo: 'Included automatically with any CyberKavach 2026 participant or visitor pass. Arrive 20 minutes early for security check-in.',
    audience: 'All Participants, Faculty, Dignitaries & Guests',
    teamSize: 'Open Assembly',
    highlights: [
      'Synchronized CyberKavach 2026 holographic emblem activation',
      'Welcome address by OWASP PCCOE Student Chapter leadership',
      'Chief Guest keynote on securing autonomous digital infrastructure',
      'Official unlocking of QuestCon CTF & Escape Room servers',
    ],
    schedule: [
      { time: '09:00 AM', title: 'Check-In & Grid Synchronization', detail: 'Badge issuance, ambient briefing, and auditorium seating.' },
      { time: '09:20 AM', title: 'Lamp Lighting & Cyber Emblem Reveal', detail: 'Ceremonial opening with leadership and faculty coordinators.' },
      { time: '09:40 AM', title: 'Opening Keynote Address', detail: 'Chief Guest address on adversarial resilience in 2026.' },
      { time: '10:05 AM', title: 'Protocol Activation', detail: 'Live launch sequence declaring CyberKavach 2026 open.' },
    ],
    guests: [
      { name: 'Chief Guest [TBA]', role: 'Principal Security Architect', org: 'Industry Partner (Placeholder)' },
      { name: 'Guest of Honor [TBA]', role: 'Head of Cyber Defense', org: 'Regional CERT / Law Enforcement (Placeholder)' },
      { name: 'Faculty Patron', role: 'Department of Computer Engineering', org: 'PCCOE, Pune' },
    ],
  },
  {
    id: 'school-session',
    order: '02',
    title: 'School Session',
    buildingName: 'SENTINEL ACADEMY',
    districtTag: 'PROTOCOL_02 // DIGITAL SAFETY',
    shortDesc: 'Cybersecurity awareness, phishing defense, and safe digital citizenship for school students.',
    fullDesc:
      'Designed specifically for young digital natives, the School Session transforms cybersecurity fundamentals into high-energy, visual demonstrations. Students learn how social engineering works, how to fortify personal accounts, and how to turn curiosity into ethical cyber defense.',
    date: 'Day 01 • Dec 26, 2026',
    time: '10:30 AM – 12:30 PM IST',
    venue: 'Seminar Hall B-201 • Sentinel Wing',
    accentHex: '#00F0FF',
    secondaryHex: '#00FF9D',
    archetype: 'academy-dome',
    streetSide: 'right',
    streetZ: 12,
    registerable: true,
    registrationLabel: 'Register School Delegation',
    registrationInfo: 'Free entry for registered school students (Grades 8–12) with valid school ID. Individual and school-batch registrations supported.',
    audience: 'School Students (Grades 8 – 12) & Educators',
    teamSize: 'Individual / School Batch',
    highlights: [
      'Live demonstration of fake login pages & QR phishing traps',
      'Interactive password entropy challenge on stage',
      'Digital footprint audit & social media privacy hardening',
      'Cyber hygiene starter kit & participation certificates',
    ],
    outcomes: [
      'Spot phishing emails, deepfake scams, and suspicious links immediately',
      'Configure multi-factor authentication and strong passphrases',
      'Practice safe online gaming, UPI/payment awareness, and cyberbullying reporting',
      'Understand career pathways into ethical hacking and cyber law',
    ],
    schedule: [
      { time: '10:30 AM', title: 'The Anatomy of a Click', detail: 'Interactive visual teardown of real-world scams targeting teens.' },
      { time: '11:10 AM', title: 'Password Forge Challenge', detail: 'Live audience showdown testing password strength against brute-force tools.' },
      { time: '11:45 AM', title: 'Privacy Shield & OSINT Mirror', detail: 'Seeing what public profiles reveal and locking down personal accounts.' },
      { time: '12:15 PM', title: 'Quiz & Cyber Defender Badges', detail: 'Rapid-fire Kahoot-style finale and Q&A.' },
    ],
  },
  {
    id: 'college-session',
    order: '03',
    title: 'College Session',
    buildingName: 'NEXUS MAINFRAME HUB',
    districtTag: 'PROTOCOL_03 // OFFENSIVE & DEFENSIVE TECH',
    shortDesc: 'Deep-dive technical training on OWASP Top 10, API security, and modern threat defense.',
    fullDesc:
      'Built for undergraduate engineers and aspiring security analysts, the College Session bridges textbook theory and live adversarial tradecraft. Walk through real-world vulnerability chains, defensive telemetry, and secure architecture patterns.',
    date: 'Day 01 • Dec 26, 2026',
    time: '11:00 AM – 01:30 PM IST',
    venue: 'Engineering Seminar Complex • Lab 04',
    accentHex: '#9D4EDD',
    secondaryHex: '#00F0FF',
    archetype: 'mainframe-hub',
    streetSide: 'left',
    streetZ: 6,
    registerable: true,
    registrationLabel: 'Reserve College Seat',
    registrationInfo: 'Open to all undergraduate & postgraduate students. Bring a laptop for live sandbox exercises.',
    audience: 'College Students, Developers & Aspiring Red/Blue Teamers',
    teamSize: 'Individual Registration',
    highlights: [
      'OWASP Top 10 (Web & API Security) exploit-to-patch walkthroughs',
      'JWT forging, SSRF pivoting, and broken access control case studies',
      'Container & CI/CD pipeline hardening essentials',
      'Hands-on vulnerable lab environment access during session',
    ],
    outcomes: [
      'Identify and remediate injection, IDOR, and SSRF flaws in modern web apps',
      'Read HTTP attack traces and write actionable security patches',
      'Structure security-first engineering workflows using OWASP standards',
    ],
    schedule: [
      { time: '11:00 AM', title: 'Modern Attack Surface Mapping', detail: 'Reconnaissance, API discovery, and misconfiguration hunting.' },
      { time: '11:50 AM', title: 'Exploit Chain Lab: Web & Auth', detail: 'Guided exploitation of vulnerable microservices.' },
      { time: '12:45 PM', title: 'Blue Team Countermeasures', detail: 'WAF rules, telemetry, and secure code remediation.' },
    ],
  },
  {
    id: 'linux-workshop',
    order: '04',
    title: 'Linux Workshop',
    buildingName: 'ROOT://SHELL CAFE',
    districtTag: 'PROTOCOL_04 // TERMINAL & OPEN SOURCE',
    shortDesc: 'Master the command line, bash scripting, permissions, networking, and open-source security tools.',
    fullDesc:
      'Step inside the neon-lit terminal sanctuary. From filesystem mastery and process forensics to bash automation and packet inspection, this hands-on workshop equips you with the command-line fluency every security operator relies on.',
    date: 'Day 01 • Dec 26, 2026',
    time: '02:30 PM – 05:30 PM IST',
    venue: 'Open-Source Computing Lab • Wing C',
    accentHex: '#00FF9D',
    secondaryHex: '#00F0FF',
    archetype: 'terminal-cafe',
    streetSide: 'right',
    streetZ: 0,
    registerable: true,
    registrationLabel: 'Boot Workshop Slot',
    registrationInfo: 'Laptop required (Ubuntu/Kali VM or WSL2 recommended; bootable USBs provided on-site). Limited to 80 terminals.',
    audience: 'Beginners to Intermediate Linux & Security Enthusiasts',
    teamSize: 'Individual (Bring Your Laptop)',
    prerequisites: [
      'Basic familiarity with computers and curiosity for the command line',
      'Laptop with at least 8 GB RAM (WSL2, VirtualBox, or native Linux)',
      'Pre-installed SSH client and text editor (nano/vim/VS Code)',
    ],
    outcomes: [
      'Navigate the Linux filesystem, users, groups, and chmod/SUID permissions fluently',
      'Chain pipes, grep, awk, sed, and bash scripts for log triage',
      'Inspect sockets, ports, processes, and packet captures with ss, netstat, and tcpdump',
      'Configure SSH hardening, UFW firewall rules, and systemd services',
    ],
    highlights: [
      'Zero-slide live terminal coding format',
      'Mini "OverTheWire"-style privilege escalation challenge at the end',
      'Open-source Linux cheat-sheet deck & dotfiles starter repo',
    ],
    schedule: [
      { time: '02:30 PM', title: 'Shell Mastery & Filesystem Anatomy', detail: 'Navigating /etc, /proc, /var/log and permissions.' },
      { time: '03:30 PM', title: 'Pipes, Text Fu & Bash Automation', detail: 'Parsing 100k auth logs in seconds to catch brute-force IPs.' },
      { time: '04:30 PM', title: 'Network Triage & Final Root Flag', detail: 'Socket inspection, firewall rules, and live terminal challenge.' },
    ],
  },
  {
    id: 'speaker-session',
    order: '05',
    title: 'Speaker Session',
    buildingName: 'SYNAPSE HOLO-FORUM',
    districtTag: 'PROTOCOL_05 // INDUSTRY INTEL',
    shortDesc: 'Insights, war stories, and emerging threat briefings from frontline cybersecurity professionals.',
    fullDesc:
      'Hear directly from security architects, penetration testers, bug bounty hunters, and threat intelligence leads operating on the frontlines. Real incident retrospectives, zero-day research methodologies, and candid career guidance.',
    date: 'Day 02 • Dec 27, 2026',
    time: '10:00 AM – 01:00 PM IST',
    venue: 'PCCOE Main Auditorium • Holo-Stage',
    accentHex: '#FF2A85',
    secondaryHex: '#9D4EDD',
    archetype: 'holo-auditorium',
    streetSide: 'left',
    streetZ: -6,
    registerable: true,
    registrationLabel: 'Claim Summit Pass',
    registrationInfo: 'Open to all registered attendees. Includes live Q&A floor access and post-talk networking lounge.',
    audience: 'Students, Security Practitioners, Builders & Tech Leaders',
    teamSize: 'Individual Pass',
    highlights: [
      '4 back-to-back high-impact industry talks (35 mins + Q&A)',
      'AI-powered offensive tooling vs. autonomous SOC defense',
      'Real-world bug bounty & responsible disclosure case studies',
      'Direct mentorship & AMA panel with visiting speakers',
    ],
    schedule: [
      { time: '10:00 AM', title: 'Talk 01: Breaking AI Agents & Guardrails', detail: 'Prompt injection, tool abuse, and securing LLM pipelines.' },
      { time: '10:45 AM', title: 'Talk 02: Inside a Live Ransomware Response', detail: 'First 60 minutes of containment, forensics, and recovery.' },
      { time: '11:35 AM', title: 'Talk 03: Cloud-Native Zero Trust in Practice', detail: 'Identity-first security across Kubernetes and multi-cloud.' },
      { time: '12:20 PM', title: 'Fireside Panel & Career AMA', detail: 'Breaking into AppSec, Red Teaming, and Security Engineering.' },
    ],
  },
  {
    id: 'questcon-ctf',
    order: '06',
    title: 'QuestCon CTF',
    buildingName: 'BLACK-OPS CTF ARENA',
    districtTag: 'PROTOCOL_06 // CAPTURE THE FLAG',
    shortDesc: 'Flagship Jeopardy-style cybersecurity battleground across Web, Crypto, Pwn, Reversing, Forensics & OSINT.',
    fullDesc:
      'The pulsing core of CyberKavach 2026. Squads enter an intense, multi-domain Jeopardy Capture The Flag arena engineered by OWASP PCCOE challenge authors. Outsmart custom exploits, crack layered ciphers, dissect binaries, and climb the live tactical scoreboard.',
    date: 'Day 02 • Dec 27, 2026',
    time: '09:30 AM – 04:30 PM IST (7-Hour Sprint)',
    venue: 'Central Cyber Arena • Main Computing Hall',
    accentHex: '#FF1744',
    secondaryHex: '#00F0FF',
    archetype: 'ctf-arena',
    streetSide: 'right',
    streetZ: -12,
    registerable: true,
    registrationLabel: 'Deploy CTF Squad',
    registrationInfo: 'Squads of 1–4 players. Dynamic scoring enabled; top teams win cash prizes, swag, and Valedictory honors.',
    audience: 'Beginner to Elite CTF Players & Ethical Hackers',
    teamSize: '1 – 4 Operatives per Squad',
    highlights: [
      '24+ handcrafted challenges across 6 core cybersecurity domains',
      'Dynamic scoring matrix + First-Blood bonus telemetry',
      'Dedicated isolated challenge containers per team',
      'Real-time wallboard leaderboard with neon sector alerts',
    ],
    rules: [
      'Attacking the scoreboard infrastructure or other teams is strictly prohibited',
      'Flag sharing or external collaboration between squads results in immediate disqualification',
      'Automated brute-force scanners against web targets unless required are disallowed',
      'Bring your own laptops, chargers, and preferred security toolkits',
    ],
    schedule: [
      { time: '09:30 AM', title: 'Arena Briefing & Credential Drop', detail: 'Team check-in, VPN/portal onboarding, and rules verification.' },
      { time: '10:00 AM', title: 'CTF Grid Unlock — Round Start', detail: 'Wave 1 & 2 challenges go live across all 6 categories.' },
      { time: '01:30 PM', title: 'Wave 3 High-Value Targets', detail: 'Hard & Insane multi-stage challenges deploy.' },
      { time: '04:30 PM', title: 'Scoreboard Freeze & Writeup Audit', detail: 'Final flag lock and top-squad verification.' },
    ],
    ctfChallenges: [
      {
        id: 'web-neon-jwt',
        code: 'WEB-01',
        title: 'Neon Ledger Override',
        category: 'Web Exploitation',
        difficulty: 'MEDIUM',
        points: 350,
        brief: 'Bypass asymmetric key confusion in Sector-07’s financial microservice to mint an admin token.',
      },
      {
        id: 'crypto-lattice',
        code: 'CRY-02',
        title: 'Broken Lattice Stream',
        category: 'Cryptography',
        difficulty: 'HARD',
        points: 450,
        brief: 'Recover the reused nonce stream cipher key encrypting syndicate communications.',
      },
      {
        id: 'rev-phantom-elf',
        code: 'REV-03',
        title: 'Phantom Daemon ELF',
        category: 'Reverse Engineering',
        difficulty: 'MEDIUM',
        points: 300,
        brief: 'Decompile an obfuscated Linux binary that mutates its check routine at runtime.',
      },
      {
        id: 'pwn-heap-surge',
        code: 'PWN-04',
        title: 'Cyberware Heap Surge',
        category: 'Binary Pwn',
        difficulty: 'INSANE',
        points: 500,
        brief: 'Chain a use-after-free vulnerability in a custom libc allocator to pop a remote shell.',
      },
      {
        id: 'for-pcap-ghost',
        code: 'FOR-05',
        title: 'Ghost in the PCAP',
        category: 'Digital Forensics',
        difficulty: 'EASY',
        points: 150,
        brief: 'Reconstruct exfiltrated credentials hidden inside fragmented DNS & ICMP traffic.',
      },
      {
        id: 'osint-fixer',
        code: 'OSI-06',
        title: 'Trace the Fixer',
        category: 'OSINT',
        difficulty: 'EASY',
        points: 200,
        brief: 'Geolocate a rogue transmission tower using metadata, shadows, and public commit trails.',
      },
    ],
  },
  {
    id: 'escape-room',
    order: '07',
    title: 'Escape Room',
    buildingName: 'VAULT 404 // CONTAINMENT',
    districtTag: 'PROTOCOL_07 // DIGITAL SURVIVAL',
    shortDesc: 'Race against a ticking lockdown clock in a physical-digital cyber survival mission.',
    fullDesc:
      'Airlocks sealed. Rogue AI containment failing. Your squad has 60 minutes to crack physical hardware locks, decode steganographic clues, override security terminals, and disarm the core before Vault 404 purges the sector.',
    date: 'Day 01 & Day 02 • Dec 26 – 27, 2026',
    time: 'Slots every 75 mins • 10:30 AM – 05:00 PM IST',
    venue: 'Sub-Level Vault 404 • Room D-012',
    accentHex: '#FFB800',
    secondaryHex: '#FF1744',
    archetype: 'vault-bunker',
    streetSide: 'left',
    streetZ: -18,
    registerable: true,
    registrationLabel: 'Book Vault Slot',
    registrationInfo: 'Squads of 3–4 players. Book a 60-minute containment slot in advance; limited slots per day.',
    audience: 'Problem Solvers, Puzzle Tacticians & Thrill Seekers',
    teamSize: '3 – 4 Operatives per Squad',
    highlights: [
      'Hybrid physical-cyber puzzles: keypads, RFID clues, cipher wheels & live terminals',
      '60-minute high-tension containment countdown with dynamic audio-visual alerts',
      '3 escalating security layers before final airlock override',
      'Fastest escape leaderboard featured at Valedictory',
    ],
    rules: [
      '60-minute strict countdown per squad; up to 2 tactical hints available with time penalty',
      'No brute-forcing physical locks or damaging room hardware',
      'External phones/internet searches are sealed during the containment run',
      'Arrive 15 minutes before your assigned slot for mission briefing',
    ],
    schedule: [
      { time: 'Stage 01 (00–20m)', title: 'Outer Airlock & Signal Intercept', detail: 'Restore power, decode badge frequencies, and unlock Terminal A.' },
      { time: 'Stage 02 (20–40m)', title: 'Server Rack Forensics', detail: 'Cross-reference corrupted logs with physical schematic plaques.' },
      { time: 'Stage 03 (40–60m)', title: 'Core Override & Extraction', detail: 'Enter the final master sequence before sector lockdown.' },
    ],
  },
  {
    id: 'owasp-got-talent',
    order: '08',
    title: 'OWASP Got Talent',
    buildingName: 'PULSE NEON STAGE',
    districtTag: 'PROTOCOL_08 // CREATIVE SHOWCASE',
    shortDesc: 'Where hackers, builders, artists, and performers light up the futuristic main stage.',
    fullDesc:
      'Cybersecurity culture runs deeper than terminals. OWASP Got Talent turns the spotlight onto creative technologists, live tool builders, musicians, visual artists, and storytellers—celebrating the human spark inside the machine.',
    date: 'Day 02 • Dec 27, 2026',
    time: '02:00 PM – 04:15 PM IST',
    venue: 'PCCOE Amphitheatre • Pulse Neon Stage',
    accentHex: '#FF2A85',
    secondaryHex: '#00F0FF',
    archetype: 'neon-stage',
    streetSide: 'right',
    streetZ: -24,
    registerable: true,
    registrationLabel: 'Audition / Submit Act',
    registrationInfo: 'Open to solo acts and groups (up to 5). Submit your act category and tech requirements during registration.',
    audience: 'Creators, Coders, Musicians, Performers & Crowd',
    teamSize: 'Solo or Duo / Crew (Max 5)',
    highlights: [
      'Live 4-minute spotlight performances with custom stage lighting',
      'Audience pulse-meter + jury scoring system',
      'Open to both technical creative showcases & performing arts',
      'Crowd Favorite & Jury Grand Winner trophies',
    ],
    talentCategories: [
      {
        name: 'Lightning Tech & Hardware Demos',
        desc: '3-minute live showcase of a wild security gadget, AI visualizer, or creative build.',
        duration: '4 Mins Max',
      },
      {
        name: 'Synthwave, Beatbox & Live Music',
        desc: 'Electronic sets, vocals, rap, or instrumental performances under neon spotlights.',
        duration: '5 Mins Max',
      },
      {
        name: 'Cyber Stand-up & Storytelling',
        desc: 'Tech comedy, roast battles, spoken word, or dramatic monologues.',
        duration: '4 Mins Max',
      },
      {
        name: 'Glitch Visuals & Choreography',
        desc: 'LED/neon dance crews, generative shaders, or motion showcases.',
        duration: '5 Mins Max',
      },
    ],
    rules: [
      'All performances must adhere to campus code of conduct and safety guidelines',
      'Backing tracks or HDMI visual decks must be submitted 24 hours prior',
      'Strict stage time limits enforced to keep energy high',
    ],
    schedule: [
      { time: '02:00 PM', title: 'Stage Lighting & Opening Cypher', detail: 'Host welcome and spotlight calibration.' },
      { time: '02:15 PM', title: 'Showcase Acts — Wave I & II', detail: 'Performances across tech, music, comedy, and dance.' },
      { time: '03:50 PM', title: 'Crowd Vote & Finalist Encore', detail: 'Live audience applause/vote tally and top act announcement.' },
    ],
  },
  {
    id: 'valedictory',
    order: '09',
    title: 'Valedictory',
    buildingName: 'APEX CITADEL SPIRE',
    districtTag: 'PROTOCOL_09 // CLOSING & AWARDS',
    shortDesc: 'Grand closing ceremony honoring CyberKavach 2026 champions, contributors, and community.',
    fullDesc:
      'As the two-day mission concludes, the community gathers under the golden-crimson lights of the Apex Citadel Spire. Celebrate QuestCon CTF champions, Escape Room record-breakers, Got Talent stars, and the OWASP PCCOE crew who powered the grid.',
    date: 'Day 02 • Dec 27, 2026',
    time: '04:45 PM – 06:30 PM IST',
    venue: 'PCCOE Main Auditorium • Grand Hall',
    accentHex: '#FFB800',
    secondaryHex: '#9D4EDD',
    archetype: 'apex-citadel',
    streetSide: 'left',
    streetZ: -30,
    registerable: false,
    registrationLabel: 'All-Pass Grand Finale',
    registrationInfo: 'Mandatory for prize winners and open to all CyberKavach 2026 attendees, sponsors, and partners.',
    audience: 'All Participants, Winners, Sponsors, Faculty & Volunteers',
    teamSize: 'Grand Assembly',
    highlights: [
      'QuestCon CTF & Escape Room official winner announcements & trophy presentation',
      'OWASP Got Talent Winner & Sponsor Appreciation awards',
      'CyberKavach 2026 highlights reel & volunteer recognition',
      'Closing vote of thanks & community group photo',
    ],
    awards: [
      { title: 'QuestCon CTF Grand Champions', tier: '1st / 2nd / 3rd Place', desc: 'Top squads on the frozen Jeopardy scoreboard.' },
      { title: 'Vault 404 Fastest Extraction', tier: 'Speed Record', desc: 'Squad with the quickest verified Escape Room breach.' },
      { title: 'OWASP Got Talent Crown', tier: 'Jury + Crowd Award', desc: 'Most electrifying creative performance on the Neon Stage.' },
      { title: 'First-Blood & Rising Defender', tier: 'Special Honors', desc: 'Outstanding beginner/school talent and earliest flag captures.' },
    ],
    schedule: [
      { time: '04:45 PM', title: 'Grand Assembly & Aftermovie Teaser', detail: 'Recap of 48 hours across Sector-07.' },
      { time: '05:05 PM', title: 'Felicitation of Sponsors & Judges', detail: 'Token of gratitude to partners and mentors.' },
      { time: '05:25 PM', title: 'Award Ceremony & Trophy Drop', detail: 'CTF, Escape Room, Got Talent, and special category honors.' },
      { time: '06:10 PM', title: 'Vote of Thanks & Grid Shutdown', detail: 'Closing remarks by OWASP PCCOE and photo session.' },
    ],
  },
];
