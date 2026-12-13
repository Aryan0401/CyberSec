export interface SpeakerProfile {
  id: string;
  name: string;
  designation: string;
  organization: string;
  topic: string;
  bio: string;
  trackTag: string;
  accentHex: string;
  codename: string;
  isPlaceholder: boolean;
  photoUrl?: string;
}

/**
 * Configurable Speaker Showcase Data
 * Replace placeholder entries with confirmed speaker portraits, names, and bios when finalized.
 */
export const SPEAKERS: SpeakerProfile[] = [
  {
    id: 'spk-01',
    name: 'Speaker Profile 01 [TBA]',
    designation: 'Principal AI & Application Security Architect',
    organization: 'Enterprise Cyber Defense Lab (Placeholder)',
    topic: 'Breaking AI Agents: Prompt Injection, Tool Hijacking & Guardrail Evasion',
    bio: 'Placeholder biography: Seasoned application security researcher specializing in adversarial machine learning, LLM agent red-teaming, and automated threat modeling for cloud-scale systems. Official speaker details will be updated here once announced.',
    trackTag: 'AI SECURITY // RED TEAM',
    accentHex: '#FF2A85',
    codename: 'NODE_ALPHA',
    isPlaceholder: true,
  },
  {
    id: 'spk-02',
    name: 'Speaker Profile 02 [TBA]',
    designation: 'Lead Incident Responder & DFIR Specialist',
    organization: 'Global Threat Operations Center (Placeholder)',
    topic: 'First 60 Minutes Inside a Live Ransomware Containment Operation',
    bio: 'Placeholder biography: Digital forensics and incident response veteran with a decade of experience investigating APT intrusions, memory artifacts, and lateral movement chains across hybrid enterprise networks.',
    trackTag: 'DFIR // BLUE TEAM',
    accentHex: '#00F0FF',
    codename: 'NODE_SPECTRE',
    isPlaceholder: true,
  },
  {
    id: 'spk-03',
    name: 'Speaker Profile 03 [TBA]',
    designation: 'Staff Cloud Security Engineer',
    organization: 'Cloud-Native Infrastructure Co. (Placeholder)',
    topic: 'Zero-Trust Kubernetes: Stopping Container Escapes Before They Happen',
    bio: 'Placeholder biography: Cloud infrastructure defender focused on eBPF runtime telemetry, supply-chain attestation, and least-privilege identity architecture for high-throughput production clusters.',
    trackTag: 'CLOUD // DEVSECOPS',
    accentHex: '#9D4EDD',
    codename: 'NODE_KUBE',
    isPlaceholder: true,
  },
  {
    id: 'spk-04',
    name: 'Speaker Profile 04 [TBA]',
    designation: 'Independent Security Researcher & Bug Bounty Hunter',
    organization: 'Zero-Day Collective (Placeholder)',
    topic: 'Chaining Low-Severity Bugs into Critical Account Takeovers',
    bio: 'Placeholder biography: Hall-of-fame security researcher recognized across major bug bounty programs for discovering subtle authentication bypasses, race conditions, and microservice trust boundary flaws.',
    trackTag: 'BUG BOUNTY // APPSEC',
    accentHex: '#FFB800',
    codename: 'NODE_ZERO',
    isPlaceholder: true,
  },
];
