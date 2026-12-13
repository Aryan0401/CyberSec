import { useEffect, useRef, useState } from 'react';
import { Shield, SkipForward, Zap } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import './SplashIntro.css';

interface SplashIntroProps {
  onEnter: () => void;
  motionPaused: boolean;
}

export function SplashIntro({ onEnter, motionPaused }: SplashIntroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;
    if (motionPaused) {
      vid.pause();
    } else if (!vid.ended) {
      vid.play().catch(() => {
        setVideoFailed(true);
      });
    }
  }, [motionPaused, videoFailed]);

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
      ctx.fillStyle = '#07070b';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(252, 238, 10, 0.12)';
      ctx.lineWidth = 1;
      const horizon = h * 0.56;
      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 35, horizon);
        ctx.lineTo(w * 0.5 + i * 240, h);
        ctx.stroke();
      }
      for (let r = 0; r < 12; r++) {
        const p = (r / 12 + ((t * 0.25) % (1 / 12))) % 1;
        const y = horizon + Math.pow(p, 1.8) * (h - horizon);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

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
    }, 440);
  };

  return (
    <div
      className={`ck-splash ${exiting ? 'is-exiting' : ''}`}
      role="region"
      aria-label="CyberKavach System Initialization"
    >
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

      <header className="ck-splash-top">
        <div className="ck-splash-org ck-mono">
          <Shield size={15} aria-hidden="true" />
          <span>{EVENT_CONFIG.organizerFull}</span>
        </div>
        <button
          type="button"
          className="ck-splash-skip ck-mono"
          onClick={handleInitialize}
        >
          <span>SKIP INTRO</span>
          <SkipForward size={14} aria-hidden="true" />
        </button>
      </header>

      <main className="ck-splash-center">
        <div className="ck-splash-brand">
          <p className="ck-splash-kicker ck-mono">
            サイバーカヴァチ // OWASP PCCOE PRESENTS
          </p>
          <h1
            className="ck-splash-logo ck-display ck-glitch"
            data-text="CYBERKAVACH"
          >
            CYBERKAVACH
          </h1>
          <div className="ck-splash-subrow">
            <span className="ck-splash-year">2026</span>
            <span className="ck-splash-sep" aria-hidden="true">//</span>
            <span className="ck-splash-tagline ck-heading">
              {EVENT_CONFIG.taglineSplash}
            </span>
          </div>
        </div>

        <div className="ck-splash-actions">
          <button
            type="button"
            className="ck-init-btn ck-heading"
            onClick={handleInitialize}
            autoFocus
          >
            <Zap size={18} aria-hidden="true" />
            <span>JACK IN // ENTER NIGHT CITY</span>
          </button>
          <p className="ck-splash-hint ck-mono">
            48H HEIST • DEC 26–27 • 9 INTERACTIVE SECTORS
          </p>
        </div>
      </main>
    </div>
  );
}
