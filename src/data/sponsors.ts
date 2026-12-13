export type SponsorTier = 'title' | 'gold' | 'partner';

export interface SponsorItem {
  id: string;
  name: string;
  tier: SponsorTier;
  tagline: string;
  websiteUrl?: string;
  logoUrl?: string;
  accentHex: string;
  slotCode: string;
}

export const SPONSORS: SponsorItem[] = [
  {
    id: 'title-01',
    name: 'Title Partner',
    tier: 'title',
    tagline: 'Main Stage & CyberKavach Patron',
    accentHex: '#FCEE0A',
    slotCode: 'APEX // 01',
  },
  {
    id: 'gold-01',
    name: 'CTF Arena Partner',
    tier: 'gold',
    tagline: 'QuestCon Infrastructure Backer',
    accentHex: '#FF0055',
    slotCode: 'GOLD // 01',
  },
  {
    id: 'gold-02',
    name: 'Summit Partner',
    tier: 'gold',
    tagline: 'Speaker & Workshop Enabler',
    accentHex: '#00F0FF',
    slotCode: 'GOLD // 02',
  },
  {
    id: 'tech-01',
    name: 'Cloud Sandbox Ally',
    tier: 'partner',
    tagline: 'Container & Lab Hosting',
    accentHex: '#9D4EDD',
    slotCode: 'TECH // 01',
  },
  {
    id: 'comm-01',
    name: 'Infosec Community',
    tier: 'partner',
    tagline: 'Student Chapter Network',
    accentHex: '#00FF9D',
    slotCode: 'ALLY // 01',
  },
  {
    id: 'comm-02',
    name: 'Security Collective',
    tier: 'partner',
    tagline: 'Regional Outreach Partner',
    accentHex: '#FFB800',
    slotCode: 'ALLY // 02',
  },
];
