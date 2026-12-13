import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import type { EventId } from '../data/events';

interface AlleyHotspot {
  id: string;
  label: string;
  sublabel: string;
  eventId: EventId;
  accent: string;
  glow: string;
  keyframes: [number, [number, number, number, number]][];
}

const FRAME_COUNT = 147;
const FRAME_DIR = '/assets/alley-frames';
const framePath = (index: number) =>
  `${FRAME_DIR}/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;

const ALLEY_HOTSPOTS: AlleyHotspot[] = [
  {
    id: 'black-market',
    label: 'BLACK MARKET // QUESTCON CTF',
    sublabel: 'Enter CTF Battleground',
    eventId: 'questcon-ctf',
    accent: 'rgba(255, 23, 68, 0.9)',
    glow: 'rgba(255, 23, 68, 0.38)',
    keyframes: [
      [0, [0.25, 0.23, 0.42, 0.63]],
      [15, [0.23, 0.23, 0.43, 0.64]],
      [25, [0.19, 0.19, 0.4, 0.68]],
      [35, [0.11, 0.15, 0.36, 0.72]],
      [50, [0.0, 0.02, 0.25, 0.76]],
      [65, [0.0, 0.0, 0.13, 0.78]],
      [71, [0.0, 0.0, 0.04, 0.78]],
    ],
  },
  {
    id: 'cyberware-clinic',
    label: 'CYBERWARE CLINIC // COLLEGE & LINUX',
    sublabel: 'Enter Linux Workshop',
    eventId: 'linux-workshop',
    accent: 'rgba(157, 78, 221, 0.9)',
    glow: 'rgba(157, 78, 221, 0.38)',
    keyframes: [
      [0, [0.45, 0.34, 0.6, 0.6]],
      [15, [0.46, 0.34, 0.61, 0.6]],
      [25, [0.44, 0.33, 0.59, 0.61]],
      [35, [0.39, 0.32, 0.56, 0.62]],
      [50, [0.32, 0.27, 0.49, 0.65]],
      [65, [0.23, 0.23, 0.43, 0.67]],
      [75, [0.16, 0.18, 0.4, 0.69]],
      [85, [0.15, 0.18, 0.4, 0.69]],
      [95, [0.08, 0.12, 0.38, 0.71]],
      [105, [0.01, 0.04, 0.34, 0.73]],
      [115, [0.0, 0.01, 0.31, 0.74]],
      [146, [0.0, 0.01, 0.31, 0.74]],
    ],
  },
  {
    id: 'netrunner-den',
    label: 'NETRUNNER DEN // SPEAKER SUMMIT',
    sublabel: 'Enter Speaker Session',
    eventId: 'speaker-session',
    accent: 'rgba(0, 240, 255, 0.9)',
    glow: 'rgba(0, 240, 255, 0.38)',
    keyframes: [
      [0, [0.6, 0.36, 0.69, 0.6]],
      [15, [0.61, 0.36, 0.7, 0.6]],
      [25, [0.6, 0.35, 0.68, 0.6]],
      [35, [0.56, 0.34, 0.65, 0.61]],
      [50, [0.5, 0.32, 0.6, 0.63]],
      [65, [0.45, 0.31, 0.56, 0.64]],
      [75, [0.42, 0.28, 0.56, 0.66]],
      [85, [0.42, 0.28, 0.56, 0.66]],
      [95, [0.41, 0.24, 0.56, 0.68]],
      [105, [0.38, 0.2, 0.56, 0.69]],
      [115, [0.36, 0.18, 0.56, 0.7]],
      [146, [0.36, 0.18, 0.56, 0.7]],
    ],
  },
  {
    id: 'fixers-hideout',
    label: "FIXER'S HIDEOUT // VAULT 404",
    sublabel: 'Enter Escape Room',
    eventId: 'escape-room',
    accent: 'rgba(255, 184, 0, 0.9)',
    glow: 'rgba(255, 184, 0, 0.38)',
    keyframes: [
      [90, [0.61, 0.22, 0.64, 0.67]],
      [95, [0.62, 0.19, 0.69, 0.7]],
      [100, [0.63, 0.13, 0.77, 0.73]],
      [105, [0.64, 0.08, 0.87, 0.75]],
      [115, [0.64, 0.04, 0.9, 0.77]],
      [146, [0.64, 0.04, 0.9, 0.77]],
    ],
  },
];

function interpolateBox(
  keyframes: [number, [number, number, number, number]][],
  exactFrame: number
) {
  if (exactFrame < keyframes[0][0] || exactFrame > keyframes[keyframes.length - 1][0]) {
    return null;
  }
  for (let i = 0; i < keyframes.length - 1; i++) {
    const [f0, b0] = keyframes[i];
    const [f1, b1] = keyframes[i + 1];
    if (exactFrame >= f0 && exactFrame <= f1) {
      const t = f1 === f0 ? 0 : (exactFrame - f0) / (f1 - f0);
      return [
        b0[0] + (b1[0] - b0[0]) * t,
        b0[1] + (b1[1] - b0[1]) * t,
        b0[2] + (b1[2] - b0[2]) * t,
        b0[3] + (b1[3] - b0[3]) * t,
      ];
    }
  }
  return keyframes[keyframes.length - 1][1];
}

interface AlleyWalkExplorerProps {
  onSelectEvent: (id: EventId) => void;
  motionPaused: boolean;
}

export function AlleyWalkExplorer({ onSelectEvent, motionPaused }: AlleyWalkExplorerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hotspotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const framesRef = useRef<(ImageBitmap | HTMLImageElement | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const [sliderVal, setSliderVal] = useState(0);
  const [autoWalking, setAutoWalking] = useState(false);
  const autoWalkRef = useRef(false);

  useEffect(() => {
    autoWalkRef.current = autoWalking && !motionPaused;
  }, [autoWalking, motionPaused]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let viewportW = container.clientWidth || 960;
    let viewportH = container.clientHeight || 540;
    let imgW = 1280;
    let imgH = 720;
    let lastDrawnKey = '';
    let rafId = 0;
    let lastTime = performance.now();
    let cancelled = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewportW = container.clientWidth || 960;
      viewportH = container.clientHeight || 540;
      canvas.width = Math.round(viewportW * dpr);
      canvas.height = Math.round(viewportH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnKey = '';
    };
    resize();
    window.addEventListener('resize', resize);

    const getCoverMetrics = () => {
      const scale = Math.max(viewportW / imgW, viewportH / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const offsetX = (viewportW - drawW) * 0.5;
      const offsetY = (viewportH - drawH) * 0.5;
      return { drawW, drawH, offsetX, offsetY };
    };

    const findNearestLoaded = (idx: number) => {
      const frames = framesRef.current;
      if (frames[idx]) return frames[idx];
      for (let off = 1; off < FRAME_COUNT; off++) {
        if (idx - off >= 0 && frames[idx - off]) return frames[idx - off];
        if (idx + off < FRAME_COUNT && frames[idx + off]) return frames[idx + off];
      }
      return null;
    };

    const drawCover = (img: ImageBitmap | HTMLImageElement, alpha: number) => {
      imgW = img.width || 1280;
      imgH = img.height || 720;
      const { drawW, drawH, offsetX, offsetY } = getCoverMetrics();
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const updateHotspots = (exactFrame: number) => {
      const { drawW, drawH, offsetX, offsetY } = getCoverMetrics();
      ALLEY_HOTSPOTS.forEach((spot, i) => {
        const el = hotspotRefs.current[i];
        if (!el) return;
        const box = interpolateBox(spot.keyframes, exactFrame);
        if (!box) {
          el.style.display = 'none';
          return;
        }
        el.style.display = 'flex';
        el.style.left = `${(offsetX + box[0] * drawW).toFixed(1)}px`;
        el.style.top = `${(offsetY + box[1] * drawH).toFixed(1)}px`;
        el.style.width = `${Math.max(40, (box[2] - box[0]) * drawW).toFixed(1)}px`;
        el.style.height = `${Math.max(40, (box[3] - box[1]) * drawH).toFixed(1)}px`;
      });
    };

    const renderFrame = (progress: number) => {
      const exactFrame = progress * (FRAME_COUNT - 1);
      const indexA = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(exactFrame)));
      const indexB = Math.min(FRAME_COUNT - 1, indexA + 1);
      const blend = exactFrame - indexA;
      const key = `${indexA}:${blend.toFixed(3)}:${viewportW}x${viewportH}`;
      if (key === lastDrawnKey) return;

      const frameA = findNearestLoaded(indexA);
      if (frameA) {
        const frameB = framesRef.current[indexB];
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#050608';
        ctx.fillRect(0, 0, viewportW, viewportH);
        if (!frameB || indexA === indexB || blend < 0.01) {
          drawCover(frameA, 1);
        } else if (blend > 0.99) {
          drawCover(frameB, 1);
        } else {
          drawCover(frameA, 1);
          drawCover(frameB, blend);
        }
        ctx.globalAlpha = 1;
      }
      updateHotspots(exactFrame);
      lastDrawnKey = key;
    };

    const loadFrame = async (idx: number) => {
      if (cancelled || framesRef.current[idx]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = framePath(idx);
      try {
        await img.decode();
      } catch {
        return;
      }
      if (cancelled) return;
      if (typeof createImageBitmap === 'function') {
        try {
          framesRef.current[idx] = await createImageBitmap(img);
        } catch {
          framesRef.current[idx] = img;
        }
      } else {
        framesRef.current[idx] = img;
      }
      if (idx === 0) {
        lastDrawnKey = '';
        renderFrame(progressRef.current);
      }
    };

    const preload = async () => {
      await loadFrame(0);
      let next = 1;
      const workers = Array.from({ length: 6 }, async () => {
        while (next < FRAME_COUNT && !cancelled) {
          const idx = next++;
          await loadFrame(idx);
        }
      });
      await Promise.all(workers);
    };
    preload();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (autoWalkRef.current) {
        targetProgressRef.current += dt * 0.095;
        if (targetProgressRef.current >= 1) {
          targetProgressRef.current = 1;
          setAutoWalking(false);
        }
        setSliderVal(Math.round(targetProgressRef.current * 1000));
      }

      const diff = targetProgressRef.current - progressRef.current;
      if (Math.abs(diff) < 0.0002) {
        progressRef.current = targetProgressRef.current;
      } else {
        progressRef.current += diff * (1 - Math.exp(-12 * dt));
      }

      renderFrame(progressRef.current);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleScrub = (val: number) => {
    setAutoWalking(false);
    setSliderVal(val);
    targetProgressRef.current = val / 1000;
  };

  return (
    <div className="ck-alley-wrap">
      <div ref={containerRef} className="ck-alley-stage">
        <canvas ref={canvasRef} className="ck-alley-canvas" />
        <div className="ck-alley-hotspots">
          {ALLEY_HOTSPOTS.map((spot, i) => (
            <button
              key={spot.id}
              type="button"
              ref={(el) => {
                hotspotRefs.current[i] = el;
              }}
              className="ck-alley-hotspot"
              style={
                {
                  '--spot-accent': spot.accent,
                  '--spot-glow': spot.glow,
                } as React.CSSProperties
              }
              onClick={() => onSelectEvent(spot.eventId)}
            >
              <span className="ck-alley-tag ck-mono">
                <strong>{spot.label}</strong>
                <small>
                  {spot.sublabel} <ArrowRight size={12} aria-hidden="true" />
                </small>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="ck-alley-controls">
        <button
          type="button"
          className="ck-btn ck-btn-cyan ck-alley-play"
          onClick={() => {
            if (targetProgressRef.current >= 0.99) {
              targetProgressRef.current = 0;
              setSliderVal(0);
            }
            setAutoWalking((v) => !v);
          }}
        >
          {autoWalking ? <Pause size={15} /> : <Play size={15} />}
          <span>{autoWalking ? 'Pause Walk' : 'Auto-Walk Alley'}</span>
        </button>

        <label className="ck-alley-slider-label ck-mono">
          <span>ALLEY DEPTH ({Math.round((sliderVal / 1000) * 100)}%)</span>
          <input
            type="range"
            min={0}
            max={1000}
            value={sliderVal}
            onChange={(e) => handleScrub(Number(e.target.value))}
            aria-label="Walk down the cyberpunk alley"
          />
        </label>
      </div>
    </div>
  );
}
