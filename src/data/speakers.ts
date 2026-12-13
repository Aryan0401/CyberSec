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

export const SPEAKERS: SpeakerProfile[] = [
  {
    id: 'spk-01',
    name: 'Operative 01 [TBA]',
    designation: 'Principal AI Security Architect',
    organization: 'Enterprise Cyber Defense Lab',
    topic: 'Breaking AI Agents: Prompt Hijacking & Guardrail Evasion',
    bio: 'Adversarial ML researcher specializing in LLM agent red-teaming and automated threat modeling at cloud scale.',
    trackTag: 'AI SECURITY // RED TEAM',
    accentHex: '#FF0055',
    codename: 'NODE_ALPHA',
    isPlaceholder: true,
  },
  {
    id: 'spk-02',
    name: 'Operative 02 [TBA]',
    designation: 'Lead Incident Responder',
    organization: 'Global Threat Ops Center',
    topic: 'First 60 Minutes Inside a Live Ransomware Breach',
    bio: 'DFIR veteran investigating APT intrusions, volatile memory artifacts, and lateral movement across hybrid grids.',
    trackTag: 'DFIR // BLUE TEAM',
    accentHex: '#00F0FF',
    codename: 'NODE_SPECTRE',
    isPlaceholder: true,
  },
  {
    id: 'spk-03',
    name: 'Operative 03 [TBA]',
    designation: 'Staff Cloud Security Engineer',
    organization: 'Cloud-Native Infra Co.',
    topic: 'Zero-Trust Kubernetes: Stopping Container Escapes',
    bio: 'Cloud defender focused on eBPF runtime telemetry, supply-chain attestation, and least-privilege cluster identity.',
    trackTag: 'CLOUD // DEVSECOPS',
    accentHex: '#FCEE0A',
    codename: 'NODE_KUBE',
    isPlaceholder: true,
  },
  {
    id: 'spk-04',
    name: 'Operative 04 [TBA]',
    designation: 'Bug Bounty Researcher',
    organization: 'Zero-Day Collective',
    topic: 'Chaining Low-Severity Bugs into Critical Account Takeovers',
    bio: 'Hall-of-fame security researcher uncovering auth bypasses, race conditions, and microservice trust flaws.',
    trackTag: 'BUG BOUNTY // APPSEC',
    accentHex: '#9D4EDD',
    codename: 'NODE_ZERO',
    isPlaceholder: true,
  },
];
