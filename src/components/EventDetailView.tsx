import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Flag,
  Lock,
  MapPin,
  Mic2,
  Radio,
  ShieldAlert,
  Sparkles,
  Terminal,
  Unlock,
  Users,
  Zap,
} from 'lucide-react';
import { CYBER_EVENTS, type CtfChallenge, type CyberEvent, type EventId } from '../data/events';
import { getCharacterByEventId } from '../data/characters';
import { SPEAKERS } from '../data/speakers';
import { LinuxTerminalSim } from './LinuxTerminalSim';
import './Events.css';

interface EventDetailViewProps {
  eventId: EventId;
  onBackToCity: () => void;
  onSelectEvent: (id: EventId) => void;
  onOpenRegister: (eventId: EventId) => void;
}

function SpeakerAvatarPlaceholder({ codename, accent }: { codename: string; accent: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="ck-speaker-svg"
      role="img"
      aria-label={`${codename} placeholder portrait`}
    >
      <defs>
        <linearGradient id={`grad-${codename}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor="#050608" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="10" fill={`url(#grad-${codename})`} />
      <circle cx="60" cy="46" r="21" fill="none" stroke={accent} strokeWidth="2.5" />
      <path
        d="M24 106 C24 80, 96 80, 96 106"
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
      />
      <line x1="12" y1="22" x2="36" y2="22" stroke={accent} strokeWidth="1.5" opacity="0.7" />
      <text
        x="60"
        y="113"
        textAnchor="middle"
        fill={accent}
        fontSize="8.5"
        fontFamily="monospace"
      >
        {codename}
      </text>
    </svg>
  );
}

function EscapeRoomModule() {
  const [code, setCode] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  const pressDigit = (d: string) => {
    if (unlocked) return;
    const next = (code + d).slice(0, 4);
    setCode(next);
    if (next === '0404') {
      setUnlocked(true);
    }
  };

  return (
    <div className="ck-escape-module ck-chamfer">
      <div className="ck-escape-door">
        <div className="ck-escape-status ck-mono">
          {unlocked ? (
            <span className="ck-status-unlocked">
              <Unlock size={16} aria-hidden="true" /> AIRLOCK OVERRIDE ACCEPTED
            </span>
          ) : (
            <span className="ck-status-locked">
              <Lock size={16} aria-hidden="true" /> CONTAINMENT LOCKED // LAYER 03
            </span>
          )}
        </div>

        <div className="ck-escape-clock ck-display">
          <span>60:00</span>
          <small className="ck-mono">SURVIVAL WINDOW</small>
        </div>

        <div className="ck-escape-objectives ck-mono">
          <div>[01] DECRYPT RFID FREQUENCY</div>
          <div>[02] BYPASS SERVER RACK MATRIX</div>
          <div>[03] ENTER VAULT MASTER CODE (HINT: 0404)</div>
        </div>
      </div>

      <div className="ck-escape-keypad">
        <div className="ck-keypad-screen ck-mono">
          <span>PIN:</span>
          <strong>{code.padEnd(4, '_')}</strong>
        </div>
        <div className="ck-keypad-grid">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'RST'].map((key) => (
            <button
              key={key}
              type="button"
              className="ck-key-btn ck-mono"
              onClick={() => {
                if (key === 'CLR') setCode((c) => c.slice(0, -1));
                else if (key === 'RST') {
                  setCode('');
                  setUnlocked(false);
                } else pressDigit(key);
              }}
            >
              {key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuestConCtfModule({ challenges }: { challenges: CtfChallenge[] }) {
  const [filter, setFilter] = useState<string>('ALL');
  const [activeChallenge, setActiveChallenge] = useState<CtfChallenge>(challenges[0]);

  const categories = ['ALL', ...Array.from(new Set(challenges.map((c) => c.category)))];
  const filtered =
    filter === 'ALL' ? challenges : challenges.filter((c) => c.category === filter);

  return (
    <div className="ck-ctf-module">
      <div className="ck-ctf-top">
        <div className="ck-ctf-filters" role="group" aria-label="Filter CTF categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`ck-ctf-filter ck-mono ${filter === cat ? 'is-active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="ck-ctf-layout">
        <div className="ck-ctf-grid">
          {filtered.map((ch) => {
            const isSelected = ch.id === activeChallenge.id;
            return (
              <button
                key={ch.id}
                type="button"
                className={`ck-ctf-card ck-chamfer-sm ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveChallenge(ch)}
              >
                <div className="ck-ctf-card-head ck-mono">
                  <span>{ch.code}</span>
                  <span className={`ck-diff ck-diff-${ch.difficulty.toLowerCase()}`}>
                    {ch.difficulty}
                  </span>
                </div>
                <h4 className="ck-ctf-card-title ck-heading">{ch.title}</h4>
                <div className="ck-ctf-card-foot ck-mono">
                  <span>{ch.category}</span>
                  <strong>{ch.points} PTS</strong>
                </div>
              </button>
            );
          })}
        </div>

        <div className="ck-ctf-terminal ck-chamfer">
          <div className="ck-ctf-term-head ck-mono">
            <Flag size={14} aria-hidden="true" />
            <span>TARGET BRIEFING // {activeChallenge.code}</span>
          </div>
          <h4 className="ck-display ck-ctf-brief-title">{activeChallenge.title}</h4>
          <div className="ck-ctf-brief-tags ck-mono">
            <span>CATEGORY: {activeChallenge.category}</span>
            <span>DIFFICULTY: {activeChallenge.difficulty}</span>
            <span>BOUNTY: {activeChallenge.points} PTS</span>
          </div>
          <p className="ck-ctf-brief-desc">{activeChallenge.brief}</p>
          <div className="ck-ctf-console ck-mono">
            <div>$ nc questcon.owasppccoe.in 1337</div>
            <div>[+] Connected to isolated challenge container...</div>
            <div>[+] Submit flag format: CYBERKAVACH{'{...}'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventDetailView({
  eventId,
  onBackToCity,
  onSelectEvent,
  onOpenRegister,
}: EventDetailViewProps) {
  const event: CyberEvent =
    CYBER_EVENTS.find((e) => e.id === eventId) ?? CYBER_EVENTS[0];
  const operative = getCharacterByEventId(event.id);

  const [expandedSpeakerId, setExpandedSpeakerId] = useState<string | null>(
    SPEAKERS[0]?.id ?? null
  );

  // Move keyboard/screen-reader focus to heading when opening a building
  useEffect(() => {
    const el = document.getElementById('event-detail-heading');
    el?.focus({ preventScroll: true });
  }, [event.id]);

  return (
    <section
      id="event-detail-view"
      className={`ck-detail-section ck-theme-${event.id}`}
      style={
        {
          '--ev-accent': event.accentHex,
          '--ev-secondary': event.secondaryHex,
        } as React.CSSProperties
      }
      aria-labelledby="event-detail-heading"
    >
      <div className="ck-container">
        {/* Top Back-to-City & Neighboring Buildings Bar */}
        <div className="ck-detail-nav">
          <button
            type="button"
            className="ck-btn ck-btn-ghost"
            onClick={onBackToCity}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to 3D City</span>
          </button>

          <div className="ck-detail-switcher" aria-label="Switch building">
            {CYBER_EVENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ck-switch-pill ck-mono ${item.id === event.id ? 'is-active' : ''}`}
                style={{ '--pill-accent': item.accentHex } as React.CSSProperties}
                onClick={() => onSelectEvent(item.id)}
              >
                {item.order}
              </button>
            ))}
          </div>
        </div>

        {/* Hero Banner of the Event */}
        <div className="ck-detail-hero ck-chamfer">
          <div className="ck-detail-hero-glow" aria-hidden="true" />
          <div className="ck-detail-hero-grid">
            <div>
              <p className="ck-detail-kicker ck-mono">
                <span>{event.districtTag}</span>
                <span>•</span>
                <span>{event.buildingName}</span>
              </p>
              <h2
                id="event-detail-heading"
                tabIndex={-1}
                className="ck-detail-title ck-display"
              >
                {event.title}
              </h2>
              <p className="ck-detail-desc">{event.fullDesc}</p>

              <div className="ck-detail-pills ck-mono">
                <span>
                  <Calendar size={14} aria-hidden="true" />
                  {event.date}
                </span>
                <span>
                  <Clock size={14} aria-hidden="true" />
                  {event.time}
                </span>
                <span>
                  <MapPin size={14} aria-hidden="true" />
                  {event.venue}
                </span>
                <span>
                  <Users size={14} aria-hidden="true" />
                  {event.teamSize}
                </span>
              </div>
            </div>

            <div className="ck-detail-reg-box ck-chamfer-sm">
              <div className="ck-detail-operative-row">
                <img
                  src={operative.imageUrl}
                  alt={operative.name}
                  className="ck-detail-op-img"
                />
                <div>
                  <span className="ck-mono ck-reg-box-tag">
                    {operative.epCode} // CREW LEAD
                  </span>
                  <strong className="ck-heading ck-detail-op-name">
                    {operative.name}
                  </strong>
                  <small className="ck-mono ck-detail-op-role">
                    {operative.role}
                  </small>
                </div>
              </div>
              <p className="ck-reg-audience">
                <strong>Crew Fit:</strong> {event.audience}
              </p>
              <p className="ck-reg-note">{event.registrationInfo}</p>
              {event.registerable ? (
                <button
                  type="button"
                  className="ck-btn ck-btn-red"
                  onClick={() => onOpenRegister(event.id)}
                >
                  <Zap size={16} aria-hidden="true" />
                  <span>{event.registrationLabel}</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="ck-btn ck-btn-cyan"
                  onClick={() => onOpenRegister(event.id)}
                >
                  <Sparkles size={16} aria-hidden="true" />
                  <span>{event.registrationLabel}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Event-Specific Immersive Modules */}
        {event.id === 'linux-workshop' && (
          <div className="ck-special-block">
            <h3 className="ck-subhead ck-display">
              <Terminal size={18} aria-hidden="true" /> INTERACTIVE LINUX SANDBOX
            </h3>
            <LinuxTerminalSim />
          </div>
        )}

        {event.id === 'questcon-ctf' && event.ctfChallenges && (
          <div className="ck-special-block">
            <h3 className="ck-subhead ck-display">
              <Cpu size={18} aria-hidden="true" /> TACTICAL CHALLENGE MATRIX
            </h3>
            <QuestConCtfModule challenges={event.ctfChallenges} />
          </div>
        )}

        {event.id === 'escape-room' && (
          <div className="ck-special-block">
            <h3 className="ck-subhead ck-display">
              <ShieldAlert size={18} aria-hidden="true" /> VAULT 404 CONTAINMENT TERMINAL
            </h3>
            <EscapeRoomModule />
          </div>
        )}

        {event.id === 'speaker-session' && (
          <div className="ck-special-block">
            <div className="ck-subhead-row">
              <h3 className="ck-subhead ck-display">
                <Mic2 size={18} aria-hidden="true" /> INDUSTRY SPEAKER SHOWCASE
              </h3>
              <span className="ck-placeholder-badge ck-mono">
                CLASSIFIED LINEUP // TBA
              </span>
            </div>
            <div className="ck-speakers-grid">
              {SPEAKERS.map((spk) => {
                const expanded = expandedSpeakerId === spk.id;
                return (
                  <article
                    key={spk.id}
                    className="ck-speaker-card ck-chamfer-sm"
                    style={{ '--spk-accent': spk.accentHex } as React.CSSProperties}
                  >
                    <div className="ck-speaker-top">
                      <SpeakerAvatarPlaceholder
                        codename={spk.codename}
                        accent={spk.accentHex}
                      />
                      <div>
                        <span className="ck-speaker-track ck-mono">{spk.trackTag}</span>
                        <h4 className="ck-speaker-name ck-heading">{spk.name}</h4>
                        <p className="ck-speaker-role">{spk.designation}</p>
                        <p className="ck-speaker-org ck-mono">{spk.organization}</p>
                      </div>
                    </div>
                    <p className="ck-speaker-topic">
                      <strong>Session:</strong> {spk.topic}
                    </p>
                    {expanded && <p className="ck-speaker-bio">{spk.bio}</p>}
                    <button
                      type="button"
                      className="ck-bio-toggle ck-mono"
                      onClick={() => setExpandedSpeakerId(expanded ? null : spk.id)}
                    >
                      {expanded ? 'Hide Biography ▲' : 'Read Biography ▼'}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {event.id === 'owasp-got-talent' && event.talentCategories && (
          <div className="ck-special-block">
            <h3 className="ck-subhead ck-display">
              <Radio size={18} aria-hidden="true" /> FUTURISTIC STAGE &amp; CATEGORIES
            </h3>
            <div className="ck-stage-banner ck-chamfer">
              <div className="ck-spotlights" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="ck-eq-bars" aria-hidden="true">
                {Array.from({ length: 14 }).map((_, i) => (
                  <i key={i} style={{ '--i': i } as React.CSSProperties} />
                ))}
              </div>
              <p className="ck-mono ck-stage-caption">
                PULSE NEON STAGE // SPOTLIGHTS ARMED • LIVE AUDIENCE METER READY
              </p>
            </div>
            <div className="ck-cards-2col">
              {event.talentCategories.map((cat) => (
                <div key={cat.name} className="ck-info-card ck-chamfer-sm">
                  <div className="ck-info-card-head">
                    <h4 className="ck-heading">{cat.name}</h4>
                    <span className="ck-mono ck-tag-pill">{cat.duration}</span>
                  </div>
                  <p>{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {event.id === 'inauguration' && event.guests && (
          <div className="ck-special-block">
            <h3 className="ck-subhead ck-display">
              <Sparkles size={18} aria-hidden="true" /> DIGNITARIES &amp; LAUNCH PROTOCOL
            </h3>
            <div className="ck-cards-3col">
              {event.guests.map((g) => (
                <div key={g.name} className="ck-info-card ck-chamfer-sm">
                  <span className="ck-mono ck-tag-pill">CEREMONIAL GUEST</span>
                  <h4 className="ck-heading" style={{ marginTop: '0.5rem' }}>
                    {g.name}
                  </h4>
                  <p>{g.role}</p>
                  <small className="ck-mono" style={{ color: 'var(--text-muted)' }}>
                    {g.org}
                  </small>
                </div>
              ))}
            </div>
          </div>
        )}

        {event.id === 'valedictory' && event.awards && (
          <div className="ck-special-block">
            <h3 className="ck-subhead ck-display">
              <Award size={18} aria-hidden="true" /> CHAMPIONSHIP HONORS &amp; AWARDS
            </h3>
            <div className="ck-cards-2col">
              {event.awards.map((aw) => (
                <div key={aw.title} className="ck-info-card ck-chamfer-sm">
                  <div className="ck-info-card-head">
                    <h4 className="ck-heading">{aw.title}</h4>
                    <span className="ck-mono ck-tag-pill">{aw.tier}</span>
                  </div>
                  <p>{aw.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Standard Highlights, Outcomes / Prerequisites / Rules & Schedule */}
        <div className="ck-detail-columns">
          <div className="ck-detail-panel ck-chamfer-sm">
            <h3 className="ck-panel-title ck-display">MISSION HIGHLIGHTS</h3>
            <ul className="ck-check-list">
              {event.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {event.outcomes && (
              <>
                <h4 className="ck-panel-sub ck-display">LEARNING OUTCOMES</h4>
                <ul className="ck-check-list">
                  {event.outcomes.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {event.prerequisites && (
              <>
                <h4 className="ck-panel-sub ck-display">PREREQUISITES</h4>
                <ul className="ck-check-list">
                  {event.prerequisites.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {event.rules && (
              <>
                <h4 className="ck-panel-sub ck-display">RULES &amp; ENGAGEMENT</h4>
                <ul className="ck-check-list">
                  {event.rules.map((item) => (
                    <li key={item}>
                      <ShieldAlert size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="ck-detail-panel ck-chamfer-sm">
            <h3 className="ck-panel-title ck-display">TIMELINE &amp; SCHEDULE</h3>
            <div className="ck-timeline">
              {event.schedule.map((slot) => (
                <div key={slot.time + slot.title} className="ck-timeline-item">
                  <span className="ck-timeline-time ck-mono">{slot.time}</span>
                  <div>
                    <h4 className="ck-heading">{slot.title}</h4>
                    <p>{slot.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
