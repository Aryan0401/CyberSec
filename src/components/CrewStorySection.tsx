import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Flame, Shield, Sparkles } from 'lucide-react';
import { EDGERUNNER_CHARACTERS } from '../data/characters';
import { CYBER_EVENTS, type EventId } from '../data/events';
import './CrewStorySection.css';

interface CrewStorySectionProps {
  onSelectEvent: (id: EventId) => void;
  motionPaused?: boolean;
}

const KATAKANA_GLYPHS = 'アイウエオカキクケコサシスセソタチツテト0179XZ';

export function CrewStorySection({ onSelectEvent, motionPaused = false }: CrewStorySectionProps) {
  const [selectedId, setSelectedId] = useState(EDGERUNNER_CHARACTERS[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeChar =
    EDGERUNNER_CHARACTERS.find((c) => c.id === selectedId) ?? EDGERUNNER_CHARACTERS[0];

  const assignedEvents = activeChar.assignedEventIds
    .map((id) => CYBER_EVENTS.find((ev) => ev.id === id))
    .filter((ev): ev is NonNullable<typeof ev> => Boolean(ev));

  // Procedural multi-effect backdrop behind the active Edgerunner portrait:
  // Perspective grid floor + rising neon sparks + katakana data rain + diagonal anime streaks
  useEffect(() => {
    const canvas = fxCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const accent = activeChar.accentHex;
    const secondary = activeChar.secondaryHex;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth || 520;
      canvas.height = parent.clientHeight || 440;
    };
    resize();
    window.addEventListener('resize', resize);

    const sparks = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.14 + Math.random() * 0.28,
      size: 1.5 + Math.random() * 2.5,
      useSec: Math.random() > 0.55,
    }));

    const drops = Array.from({ length: 16 }, (_, i) => ({
      x: (i + 0.5) / 16,
      y: Math.random(),
      speed: 0.18 + Math.random() * 0.25,
      glyph: KATAKANA_GLYPHS[i % KATAKANA_GLYPHS.length],
    }));

    const streaks = Array.from({ length: 7 }, (_, i) => ({
      offset: (i / 7) * 1.4,
      yNorm: 0.14 + (i % 5) * 0.16,
      len: 70 + (i % 3) * 45,
      speed: 0.55 + (i % 3) * 0.25,
      useSec: i % 2 === 1,
    }));

    let raf = 0;
    let running = false;
    let visible = false;
    let last = performance.now();
    let gridPhase = 0;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // 1. Perspective cyber-grid floor
      const horizon = h * 0.68;
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.2;
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 24, horizon);
        ctx.lineTo(w * 0.5 + i * 115, h);
        ctx.stroke();
      }

      if (!motionPaused && !prefersReduced) {
        gridPhase = (gridPhase + dt * 0.45) % 1;
      }
      for (let r = 0; r < 7; r++) {
        const p = (r / 7 + gridPhase / 7) % 1;
        const y = horizon + Math.pow(p, 1.7) * (h - horizon);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Vertical katakana data rain columns
      ctx.save();
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        if (!motionPaused && !prefersReduced) {
          d.y += d.speed * dt;
          if (d.y > 1.05) {
            d.y = -0.05;
            d.glyph = KATAKANA_GLYPHS[Math.floor(Math.random() * KATAKANA_GLYPHS.length)];
          }
        }
        ctx.fillStyle = i % 3 === 0 ? secondary : accent;
        ctx.globalAlpha = 0.16;
        ctx.fillText(d.glyph, d.x * w, d.y * h);
      }
      ctx.restore();

      // 3. Diagonal anime speed streaks
      ctx.save();
      ctx.lineWidth = 2;
      for (const st of streaks) {
        if (!motionPaused && !prefersReduced) {
          st.offset = (st.offset + st.speed * dt) % 1.5;
        }
        const sx = (st.offset - 0.25) * w;
        const sy = st.yNorm * h;
        ctx.strokeStyle = st.useSec ? secondary : accent;
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + st.len, sy - st.len * 0.34);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Rising neon ember sparks
      ctx.save();
      for (const sp of sparks) {
        if (!motionPaused && !prefersReduced) {
          sp.y -= sp.speed * dt;
          if (sp.y < -0.05) {
            sp.y = 1.05;
            sp.x = Math.random();
          }
        }
        ctx.fillStyle = sp.useSec ? secondary : accent;
        ctx.globalAlpha = 0.55;
        ctx.fillRect(sp.x * w, sp.y * h, sp.size, sp.size * 2.2);
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      if (!visible || document.hidden || motionPaused || prefersReduced) {
        running = false;
        return;
      }
      drawFrame(now);
      raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (running || !visible || document.hidden || motionPaused || prefersReduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    drawFrame(performance.now());

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) startLoop();
      },
      { rootMargin: '120px' }
    );
    if (sectionRef.current) io.observe(sectionRef.current);

    const onVisChange = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('resize', resize);
    };
  }, [activeChar.accentHex, activeChar.secondaryHex, motionPaused]);

  return (
    <section
      ref={sectionRef}
      id="crew-story"
      className="ck-crew-section"
      aria-label="Edgerunners Crew and Storyline"
    >
      <div className="ck-container">
        <div className="ck-crew-top">
          <div>
            <p className="ck-section-kicker ck-mono">
              <Flame size={14} aria-hidden="true" />
              <span>NIGHT CITY CREW // SELECT OPERATIVE</span>
            </p>
            <h2 className="ck-section-title ck-display">
              THE <span className="ck-accent-yellow">EDGERUNNERS</span>
            </h2>
          </div>
        </div>

        {/* Character Roster Selector */}
        <div className="ck-crew-roster" role="tablist" aria-label="Select Crew Member">
          {EDGERUNNER_CHARACTERS.map((ch) => {
            const isActive = ch.id === activeChar.id;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ck-roster-tab ck-chamfer-sm ${isActive ? 'is-active' : ''}`}
                style={{ '--tab-accent': ch.accentHex } as React.CSSProperties}
                onClick={() => setSelectedId(ch.id)}
              >
                <div className="ck-roster-thumb">
                  <img src={ch.imageUrl} alt="" />
                </div>
                <div className="ck-roster-meta">
                  <span className="ck-mono ck-roster-ep">{ch.epCode}</span>
                  <strong className="ck-heading">{ch.name}</strong>
                  <small className="ck-mono">{ch.codename}</small>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Anime Dossier Stage */}
        <div
          className="ck-crew-stage ck-chamfer"
          style={
            {
              '--char-accent': activeChar.accentHex,
              '--char-secondary': activeChar.secondaryHex,
            } as React.CSSProperties
          }
          aria-live="polite"
        >
          {/* Left Multi-FX Visual Portrait Stage */}
          <div className="ck-crew-visual">
            <canvas ref={fxCanvasRef} className="ck-crew-fx-canvas" aria-hidden="true" />
            <div className="ck-crew-speedlines" aria-hidden="true" />
            <div className="ck-crew-diag-beam" aria-hidden="true" />

            {/* Counter-rotating Kiroshi HUD Reticle Rings */}
            <svg
              viewBox="0 0 320 320"
              className="ck-crew-hud-rings"
              aria-hidden="true"
            >
              <circle
                cx="160"
                cy="160"
                r="142"
                fill="none"
                stroke={activeChar.accentHex}
                strokeWidth="1.5"
                strokeDasharray="18 10 4 10"
                opacity="0.45"
                className="ck-ring-cw"
              />
              <circle
                cx="160"
                cy="160"
                r="116"
                fill="none"
                stroke={activeChar.secondaryHex}
                strokeWidth="2"
                strokeDasharray="42 18 12 24"
                opacity="0.4"
                className="ck-ring-ccw"
              />
              <path
                d="M44 160 H68 M252 160 H276 M160 44 V68 M160 252 V276"
                stroke={activeChar.accentHex}
                strokeWidth="1.5"
                opacity="0.5"
              />
            </svg>

            <div className="ck-crew-codename-bg ck-display" aria-hidden="true">
              {activeChar.codename}
            </div>

            <div className="ck-crew-jp ck-mono" aria-hidden="true">
              {activeChar.jpName}
            </div>

            {/* Sandevistan Chromatic Afterimages + Main Character Portrait */}
            <img
              key={`${activeChar.id}-ga`}
              src={activeChar.imageUrl}
              alt=""
              aria-hidden="true"
              className="ck-crew-portrait-ghost ck-crew-ghost-a"
            />
            <img
              key={`${activeChar.id}-gb`}
              src={activeChar.imageUrl}
              alt=""
              aria-hidden="true"
              className="ck-crew-portrait-ghost ck-crew-ghost-b"
            />
            <img
              key={activeChar.id}
              src={activeChar.imageUrl}
              alt={`${activeChar.name} — ${activeChar.role}`}
              className="ck-crew-portrait"
            />

            {/* Neural Pulse Bars along bottom left */}
            <div className="ck-crew-eq" aria-hidden="true">
              {[0.4, 0.9, 0.55, 1, 0.7, 0.85, 0.45, 0.95].map((h, i) => (
                <i key={i} style={{ '--h': h, '--i': i } as React.CSSProperties} />
              ))}
            </div>

            <span className="ck-crew-ep-stamp ck-display">{activeChar.epCode}</span>
          </div>

          {/* Right Compact Story & Assigned Gigs */}
          <div className="ck-crew-dossier">
            <div className="ck-crew-dossier-head">
              <span className="ck-crew-chapter ck-mono">
                <Sparkles size={13} aria-hidden="true" />
                {activeChar.chapterTitle}
              </span>
              <h3 className="ck-crew-name ck-display">{activeChar.name}</h3>
              <p className="ck-crew-role ck-mono">{activeChar.role}</p>
            </div>

            <blockquote className="ck-crew-quote ck-heading">
              {activeChar.quote}
            </blockquote>

            {/* Direct Assigned Event Launchers */}
            <div className="ck-crew-gigs">
              <span className="ck-crew-gigs-label ck-mono">
                <Shield size={13} aria-hidden="true" />
                ASSIGNED GIGS
              </span>
              <div className="ck-crew-gig-list">
                {assignedEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    className="ck-crew-gig-btn ck-chamfer-sm"
                    onClick={() => onSelectEvent(ev.id)}
                  >
                    <div>
                      <span className="ck-mono ck-gig-code">
                        GIG {ev.order} // {ev.date}
                      </span>
                      <strong className="ck-heading">{ev.title}</strong>
                    </div>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
