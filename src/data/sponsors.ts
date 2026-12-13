export type SponsorTier =
  | 'title'
  | 'gold'
  | 'silver'
  | 'community'
  | 'technical';

export interface SponsorItem {
  id: string;
  name: string;
  tier: SponsorTier;
  tagline: string;
  websiteUrl?: string;
  /** Optional path to real sponsor SVG/PNG logo in /public/assets/sponsors/ */
  logoUrl?: string;
  accentHex: string;
  slotCode: string;
  isPlaceholder: boolean;
}

export interface SponsorTierConfig {
  tier: SponsorTier;
  label: string;
  subtitle: string;
  accentHex: string;
}

export const SPONSOR_TIERS: SponsorTierConfig[] = [
  {
    tier: 'title',
    label: 'Title Sponsor',
    subtitle: 'Primary Flagship Patron of CyberKavach 2026',
    accentHex: '#00F0FF',
  },
  {
    tier: 'gold',
    label: 'Gold Sponsors',
    subtitle: 'Core Infrastructure & Competition Enablers',
    accentHex: '#FFB800',
  },
  {
    tier: 'silver',
    label: 'Silver Sponsors',
    subtitle: 'Track & Workshop Supporters',
    accentHex: '#C9D1D9',
  },
  {
    tier: 'technical',
    label: 'Technical Partners',
    subtitle: 'CTF Platform, Cloud Sandbox & Security Tooling',
    accentHex: '#9D4EDD',
  },
  {
    tier: 'community',
    label: 'Community Partners',
    subtitle: 'Student Chapters, Infosec Collectives & Outreach Allies',
    accentHex: '#FF1744',
  },
];

/**
 * Configurable Sponsors Registry
 * No real companies are invented here. Replace these structured placeholder slots
 * with confirmed sponsor names, logoUrl paths, and websiteUrls when ready.
 */
export const SPONSORS: SponsorItem[] = [
  {
    id: 'title-01',
    name: 'Title Sponsor Slot [Available]',
    tier: 'title',
    tagline: 'Flagship Naming & Main Stage Partner — Configure Logo & Brand Here',
    accentHex: '#00F0FF',
    slotCode: 'TIER_00 // APEX',
    isPlaceholder: true,
  },
  {
    id: 'gold-01',
    name: 'Gold Sponsor 01 [Configurable]',
    tier: 'gold',
    tagline: 'QuestCon CTF & Arena Partner Slot',
    accentHex: '#FFB800',
    slotCode: 'GOLD_01',
    isPlaceholder: true,
  },
  {
    id: 'gold-02',
    name: 'Gold Sponsor 02 [Configurable]',
    tier: 'gold',
    tagline: 'Speaker Summit & Workshop Partner Slot',
    accentHex: '#FFB800',
    slotCode: 'GOLD_02',
    isPlaceholder: true,
  },
  {
    id: 'silver-01',
    name: 'Silver Sponsor 01 [Configurable]',
    tier: 'silver',
    tagline: 'Track Partner Slot',
    accentHex: '#C9D1D9',
    slotCode: 'SLV_01',
    isPlaceholder: true,
  },
  {
    id: 'silver-02',
    name: 'Silver Sponsor 02 [Configurable]',
    tier: 'silver',
    tagline: 'Track Partner Slot',
    accentHex: '#C9D1D9',
    slotCode: 'SLV_02',
    isPlaceholder: true,
  },
  {
    id: 'silver-03',
    name: 'Silver Sponsor 03 [Configurable]',
    tier: 'silver',
    tagline: 'Track Partner Slot',
    accentHex: '#C9D1D9',
    slotCode: 'SLV_03',
    isPlaceholder: true,
  },
  {
    id: 'tech-01',
    name: 'Technical Partner 01 [Configurable]',
    tier: 'technical',
    tagline: 'CTF Infrastructure & Container Hosting Slot',
    accentHex: '#9D4EDD',
    slotCode: 'TECH_01',
    isPlaceholder: true,
  },
  {
    id: 'tech-02',
    name: 'Technical Partner 02 [Configurable]',
    tier: 'technical',
    tagline: 'Labs & Hardware Security Partner Slot',
    accentHex: '#9D4EDD',
    slotCode: 'TECH_02',
    isPlaceholder: true,
  },
  {
    id: 'comm-01',
    name: 'Community Partner 01 [Configurable]',
    tier: 'community',
    tagline: 'Cybersecurity Community & Outreach Ally',
    accentHex: '#FF1744',
    slotCode: 'COMM_01',
    isPlaceholder: true,
  },
  {
    id: 'comm-02',
    name: 'Community Partner 02 [Configurable]',
    tier: 'community',
    tagline: 'Campus & Open-Source Chapter Ally',
    accentHex: '#FF1744',
    slotCode: 'COMM_02',
    isPlaceholder: true,
  },
  {
    id: 'comm-03',
    name: 'Community Partner 03 [Configurable]',
    tier: 'community',
    tagline: 'Regional Security Collective Ally',
    accentHex: '#FF1744',
    slotCode: 'COMM_03',
    isPlaceholder: true,
  },
];
