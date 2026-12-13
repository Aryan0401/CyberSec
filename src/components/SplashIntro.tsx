import { useEffect, useRef, useState } from 'react';
import { Power, Shield, SkipForward, Terminal } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import './SplashIntro.css';

interface SplashIntroProps {
  onEnter: () => void;
  motionPaused: boolean;
}

const BOOT_LINES = [
  '[00.04] MOUNTING KERNEL // OWASP_PCCOE_CORE_v2.6',
  '[00.18] SYNCING NEURAL LINK :: SECTOR-07_NIGHT_GRID',
  '[00.41] ACTIVATING CAM_01..CAM_06 SURVEILLANCE FEEDS',
  '[00.68] DECRYPTING HOLOGRAPHIC INTERFACE... OK',
  '[00.92] STATUS: READY FOR OPERATOR INITIALIZATION',
];

export function SplashIntro({ onEnter, motionPaused }: SplashIntroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [visibleLines, setVisibleLines] = useState(1);
  const [exiting, setExiting] = useState(false);

  // Staggered boot telemetry lines
  useEffect(() => {
    const timers: number[] = [];
    BOOT_LINES.forEach((_, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setVisibleLines((prev) => Math.max(prev, idx + 1));
      }, idx * 550);
      timers.push(t);
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  // Control video playback if motion is paused
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;
    if (motionPaused) {
      vid.pause();
    } else if (!vid.ended) {
      vid.play().catch(() => {
        // Autoplay blocked or unsupported -> fallback to animated canvas/image
        setVideoFailed(true);
      });
    }
  }, [motionPaused, videoFailed]);

  // Procedural animated cyberpunk grid fallback (runs when video is unavailable or as subtle overlay)
  useEffect(() => {
    if (!videoFailed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      t += motionPaused ? 0 : 0.018;
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#050608';
      ctx.fillRect(0, 0, w, h);

      // Perspective cyber grid
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.14)';
      ctx.lineWidth = 1;
      const horizon = h * 0.56;
      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 35, horizon);
        ctx.lineTo(w * 0.5 + i * 240, h);
        ctx.stroke();
      }
      for (let r = 0; r < 12; r++) {
        const p = ((r / 12 + (t * 0.25) % (1 / 12)) % 1);
        const y = horizon + Math.pow(p, 1.8) * (h - horizon);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Holographic glow rings
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.45, w * 0.48);
      grad.addColorStop(0, 'rgba(157, 78, 221, 0.22)');
      grad.addColorStop(0.5, 'rgba(0, 240, 255, 0.08)');
      grad.addColorStop(1, 'rgba(5, 6, 8, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (!motionPaused) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [videoFailed, motionPaused]);

  const handleInitialize = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onEnter();
    }, 520);
  };

  return (
    <div
      className={`ck-splash ${exiting ? 'is-exiting' : ''}`}
      role="region"
      aria-label="CyberKavach System Initialization"
    >
      {/* Background Video or Fallback */}
      <div className="ck-splash-media" aria-hidden="true">
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="ck-splash-video"
            src="/assets/laptop-intro.mp4"
            poster="/assets/desk-fallback.png"
            autoPlay={!motionPaused}
            muted
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <>
            <img
              src="/assets/desk-fallback.png"
              alt=""
              className="ck-splash-fallback-img"
            />
            <canvas ref={canvasRef} className="ck-splash-fallback-canvas" />
          </>
        )}
        <div className="ck-splash-vignette" />
        <div className="ck-splash-scanlines ck-scanlines" />
      </div>

      {/* Top HUD Telemetry Bar */}
      <header className="ck-splash-top">
        <div className="ck-splash-org ck-mono">
          <Shield size={16} aria-hidden="true" />
          <span>{EVENT_CONFIG.organizerFull}</span>
        </div>
        <button
          type="button"
          className="ck-splash-skip ck-mono"
          onClick={handleInitialize}
        >
          <span>SKIP SEQUENCE</span>
          <SkipForward size={14} aria-hidden="true" />
        </button>
      </header>

      {/* Center Glitch Reveal + CTA */}
      <main className="ck-splash-center">
        <div className="ck-splash-bootlog ck-chamfer-sm" aria-live="polite">
          <div className="ck-splash-boothead ck-mono">
            <Terminal size={13} aria-hidden="true" />
            <span>TERMINAL // BOOT_SEQUENCE</span>
          </div>
          <ul className="ck-boot-list ck-mono">
            {BOOT_LINES.slice(0, visibleLines).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="ck-splash-brand">
          <p className="ck-splash-kicker ck-mono">OWASP PCCOE PRESENTS</p>
          <h1
            className="ck-splash-logo ck-display ck-glitch"
            data-text="CYBERKAVACH"
          >
            CYBERKAVACH
          </h1>
          <p className="ck-splash-year ck-display">2026 // SECTOR-07</p>
          <p className="ck-splash-tagline ck-heading">
            &ldquo;{EVENT_CONFIG.taglineSplash}&rdquo;
          </p>
        </div>

        <div className="ck-splash-actions">
          <button
            type="button"
            className="ck-init-btn ck-display"
            onClick={handleInitialize}
            autoFocus
          >
            <Power size={18} aria-hidden="true" />
            <span>INITIALIZE SYSTEM</span>
          </button>
          <p className="ck-splash-hint ck-mono">
            CLICK TO ENTER THE NIGHT CITY GRID
          </p>
        </div>
      </main>
    </div>
  );
}
