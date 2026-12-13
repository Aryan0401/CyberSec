import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronDown, Compass, Users, Zap } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { EDGERUNNER_CHARACTERS } from '../data/characters';
import { CountdownTimer } from './CountdownTimer';
import './HeroCity.css';

interface HeroCityProps {
  onExploreCity: () => void;
  onExploreCrew: () => void;
  onOpenRegister: () => void;
  motionPaused: boolean;
}

const HERO_SPOTLIGHT_IDS = ['david', 'lucy', 'rebecca'];

function createBillboardTexture(
  title: string,
  subtitle: string,
  accentHex: string,
  bgHex = '#07070b'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = accentHex;
  ctx.fillRect(24, 28, 12, 200);

  ctx.fillStyle = '#F7F8FC';
  ctx.font = 'italic 900 48px "Barlow Condensed", sans-serif';
  ctx.fillText(title, 54, 110);

  ctx.fillStyle = accentHex;
  ctx.font = 'bold 21px "IBM Plex Mono", monospace';
  ctx.fillText(subtitle, 54, 162);

  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(54, 192, 390, 6);
  ctx.fillStyle = accentHex;
  ctx.fillRect(54, 192, 240, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroCity({
  onExploreCity,
  onExploreCrew,
  onOpenRegister,
  motionPaused,
}: HeroCityProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(motionPaused);
  const [heroCharIdx, setHeroCharIdx] = useState(0);

  const spotlightChars = HERO_SPOTLIGHT_IDS.map(
    (id) => EDGERUNNER_CHARACTERS.find((c) => c.id === id) ?? EDGERUNNER_CHARACTERS[0]
  );
  const activeHeroChar = spotlightChars[heroCharIdx] ?? spotlightChars[0];

  useEffect(() => {
    pausedRef.current = motionPaused;
  }, [motionPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#07070b');
    scene.fog = new THREE.FogExp2('#080912', 0.022);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 180);
    camera.position.set(0, 4.2, 22);
    camera.lookAt(0, 5.2, -25);

    scene.add(new THREE.AmbientLight('#1f2438', 1.1));

    const yellowLight = new THREE.PointLight('#FCEE0A', 32, 65);
    yellowLight.position.set(-10, 12, 4);
    scene.add(yellowLight);

    const magentaLight = new THREE.PointLight('#FF0055', 38, 65);
    magentaLight.position.set(11, 11, -6);
    scene.add(magentaLight);

    const cyanLight = new THREE.PointLight('#00F0FF', 38, 75);
    cyanLight.position.set(0, 18, -28);
    scene.add(cyanLight);

    const roadGeo = new THREE.PlaneGeometry(34, 150);
    const roadMat = new THREE.MeshStandardMaterial({
      color: '#07090e',
      metalness: 0.85,
      roughness: 0.16,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -35);
    scene.add(road);

    const laneMat = new THREE.MeshBasicMaterial({
      color: '#FCEE0A',
      transparent: true,
      opacity: 0.55,
    });
    for (let z = 18; z > -85; z -= 6) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 2.6), laneMat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(0, 0.02, z);
      scene.add(strip);
    }

    const curbMat = new THREE.MeshStandardMaterial({
      color: '#0e111b',
      metalness: 0.5,
      roughness: 0.4,
    });
    for (const side of [-1, 1]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(10, 0.35, 150), curbMat);
      curb.position.set(side * 12, 0.17, -35);
      scene.add(curb);
    }

    const disposables: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = [
      roadGeo,
      roadMat,
      laneMat,
      curbMat,
    ];

    const neonColors = ['#FCEE0A', '#FF0055', '#00F0FF', '#9D4EDD'];
    const buildingMat = new THREE.MeshStandardMaterial({
      color: '#0b0e17',
      metalness: 0.65,
      roughness: 0.35,
    });
    disposables.push(buildingMat);

    const billboards: THREE.Mesh[] = [];
    const billboardData = [
      { title: 'CYBERKAVACH', sub: 'OWASP PCCOE 2026', accent: '#FCEE0A', x: -8.6, y: 11, z: -4, ry: 0.45 },
      { title: 'QUESTCON CTF', sub: 'SANDEVISTAN SPRINT', accent: '#FF0055', x: 8.8, y: 12.5, z: -12, ry: -0.45 },
      { title: 'EDGERUNNERS', sub: 'SECTOR-07 HEIST', accent: '#00F0FF', x: -9.2, y: 14, z: -26, ry: 0.35 },
      { title: 'VAULT 404', sub: 'NO BRAKES // ESCAPE', accent: '#FFB800', x: 9.0, y: 10.5, z: -34, ry: -0.35 },
    ];

    for (let i = 0; i < 26; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = 14 - Math.floor(i / 2) * 8.2;
      const w = 5.5 + (i % 3) * 1.4;
      const d = 6.2 + ((i * 7) % 4);
      const h = 16 + ((i * 11) % 24);
      const x = side * (11.5 + (i % 2) * 2.2);

      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, buildingMat);
      mesh.position.set(x, h / 2, z);
      scene.add(mesh);
      disposables.push(geo);

      const accent = neonColors[i % neonColors.length];
      const stripMat = new THREE.MeshBasicMaterial({ color: accent });
      const stripGeo = new THREE.BoxGeometry(0.14, h * 0.86, 0.14);
      const strip = new THREE.Mesh(stripGeo, stripMat);
      strip.position.set(x - side * (w / 2 + 0.05), h * 0.48, z + d * 0.32);
      scene.add(strip);
      disposables.push(stripGeo, stripMat);

      const glowGeo = new THREE.PlaneGeometry(1.6, 0.4);
      const glowMat = new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.25 });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.rotation.x = -Math.PI / 2;
      glow.position.set(side * 6.2, 0.03, z);
      scene.add(glow);
      disposables.push(glowGeo, glowMat);
    }

    for (const b of billboardData) {
      const tex = createBillboardTexture(b.title, b.sub, b.accent);
      const geo = new THREE.PlaneGeometry(6.8, 3.4);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(b.x, b.y, b.z);
      mesh.rotation.y = b.ry;
      scene.add(mesh);
      billboards.push(mesh);
      disposables.push(tex, geo, mat);
    }

    const trafficStreaks: { mesh: THREE.Mesh; speed: number; minZ: number; maxZ: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const isYellow = i % 2 === 0;
      const geo = new THREE.BoxGeometry(0.12, 0.08, 3.2);
      const mat = new THREE.MeshBasicMaterial({
        color: isYellow ? '#FCEE0A' : '#FF0055',
        transparent: true,
        opacity: 0.8,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((i % 2 === 0 ? -1 : 1) * (2.5 + (i % 4) * 1.4), 7 + (i % 5) * 3.2, -i * 7);
      scene.add(mesh);
      trafficStreaks.push({
        mesh,
        speed: (isYellow ? 1 : -1) * (14 + (i % 4) * 5),
        minZ: -85,
        maxZ: 26,
      });
      disposables.push(geo, mat);
    }

    const rainCount = 650;
    const rainPositions = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPositions[i * 3] = (Math.random() - 0.5) * 36;
      rainPositions[i * 3 + 1] = Math.random() * 28;
      rainPositions[i * 3 + 2] = 20 - Math.random() * 90;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
    const rainMat = new THREE.PointsMaterial({
      color: '#7eeeff',
      size: 0.13,
      transparent: true,
      opacity: 0.42,
    });
    const rain = new THREE.Points(rainGeo, rainMat);
    scene.add(rain);
    disposables.push(rainGeo, rainMat);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!prefersReduced && !pausedRef.current) {
        const targetX = pointerX * 1.3;
        const targetY = 4.2 - pointerY * 0.6 + Math.sin(now * 0.0007) * 0.18;
        camera.position.x += (targetX - camera.position.x) * 0.04;
        camera.position.y += (targetY - camera.position.y) * 0.04;
        camera.lookAt(0, 5.2, -25);

        billboards.forEach((b, idx) => {
          b.position.y += Math.sin(now * 0.0018 + idx) * 0.004;
        });

        for (const s of trafficStreaks) {
          s.mesh.position.z += s.speed * dt;
          if (s.mesh.position.z > s.maxZ) s.mesh.position.z = s.minZ;
          if (s.mesh.position.z < s.minZ) s.mesh.position.z = s.maxZ;
        }

        const pos = rainGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < rainCount; i++) {
          let y = pos.getY(i) - 18 * dt;
          if (y < 0) y = 28;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
      }

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="hero-sector" className="ck-hero" aria-label="CyberKavach 2026 Edgerunners Hero">
      <div ref={mountRef} className="ck-hero-canvas" aria-hidden="true" />
      <div className="ck-hero-overlay" aria-hidden="true" />
      <div className="ck-hero-scanlines ck-scanlines" aria-hidden="true" />

      <div className="ck-container ck-hero-grid">
        {/* Left Editorial / Story Column */}
        <div className="ck-hero-content">
          <div className="ck-hero-badge ck-mono">
            <span className="ck-badge-dot" aria-hidden="true" />
            <span>サイバーカヴァチ // {EVENT_CONFIG.organizerFull}</span>
          </div>

          <h1 className="ck-hero-title ck-display">
            <span className="ck-glitch" data-text="CYBERKAVACH">
              CYBERKAVACH
            </span>
            <span className="ck-hero-year">2026</span>
          </h1>

          <p className="ck-hero-quote ck-heading">{EVENT_CONFIG.taglineHero}</p>
          <p className="ck-hero-sub">{EVENT_CONFIG.subHeadingHero}</p>

          <CountdownTimer />

          <div className="ck-hero-ctas">
            <button
              type="button"
              className="ck-btn ck-btn-yellow"
              onClick={onOpenRegister}
            >
              <Zap size={16} aria-hidden="true" />
              <span>Jack In // Register</span>
            </button>

            <button
              type="button"
              className="ck-btn ck-btn-cyan"
              onClick={onExploreCrew}
            >
              <Users size={16} aria-hidden="true" />
              <span>Meet The Crew</span>
            </button>

            <button
              type="button"
              className="ck-btn ck-btn-ghost"
              onClick={onExploreCity}
            >
              <Compass size={16} aria-hidden="true" />
              <span>3D Sector-07</span>
            </button>
          </div>

          <div className="ck-hero-meta ck-mono">
            <span>{EVENT_CONFIG.eventDatesLabel}</span>
            <span aria-hidden="true">//</span>
            <span>{EVENT_CONFIG.venue}</span>
            <span aria-hidden="true">//</span>
            <span>9 GIGS</span>
          </div>
        </div>

        {/* Right Interactive Edgerunners Character Key-Art Stage */}
        <div
          className="ck-hero-stage"
          style={{ '--hero-char-accent': activeHeroChar.accentHex } as React.CSSProperties}
        >
          <div className="ck-stage-moon" aria-hidden="true" />
          <div className="ck-stage-grid" aria-hidden="true" />
          <div className="ck-stage-slash" aria-hidden="true" />

          <svg viewBox="0 0 360 360" className="ck-hero-rings" aria-hidden="true">
            <circle
              cx="180"
              cy="180"
              r="164"
              fill="none"
              stroke={activeHeroChar.accentHex}
              strokeWidth="1.5"
              strokeDasharray="24 12 6 12"
              opacity="0.5"
              className="ck-hero-ring-cw"
            />
            <circle
              cx="180"
              cy="180"
              r="134"
              fill="none"
              stroke={activeHeroChar.secondaryHex}
              strokeWidth="2"
              strokeDasharray="50 18 10 24"
              opacity="0.45"
              className="ck-hero-ring-ccw"
            />
          </svg>

          <div className="ck-stage-watermark ck-display" aria-hidden="true">
            {activeHeroChar.codename}
          </div>

          {/* Sandevistan chromatic ghost trail */}
          <img
            src={activeHeroChar.imageUrl}
            alt=""
            aria-hidden="true"
            className="ck-hero-char-ghost ck-ghost-cyan"
          />
          <img
            src={activeHeroChar.imageUrl}
            alt=""
            aria-hidden="true"
            className="ck-hero-char-ghost ck-ghost-magenta"
          />
          <img
            src={activeHeroChar.imageUrl}
            alt={`${activeHeroChar.name} — ${activeHeroChar.role}`}
            className="ck-hero-char-main"
          />

          {/* Compact Character HUD Tag + Switcher */}
          <div className="ck-hero-char-hud ck-chamfer-sm">
            <div className="ck-char-hud-info">
              <span className="ck-mono ck-char-hud-ep">
                {activeHeroChar.epCode} // {activeHeroChar.jpName}
              </span>
              <strong className="ck-heading">{activeHeroChar.name}</strong>
              <small className="ck-mono">{activeHeroChar.role}</small>
            </div>

            <div className="ck-char-hud-tabs" role="tablist" aria-label="Spotlight Edgerunner">
              {spotlightChars.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === heroCharIdx}
                  className={`ck-char-dot-btn ck-mono ${idx === heroCharIdx ? 'is-active' : ''}`}
                  style={{ '--dot-accent': ch.accentHex } as React.CSSProperties}
                  onClick={() => setHeroCharIdx(idx)}
                >
                  {ch.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="ck-scroll-indicator ck-mono"
        onClick={onExploreCrew}
        aria-label="Scroll down to meet the Edgerunners crew"
      >
        <span>NEXT: ASSEMBLE THE CREW</span>
        <ChevronDown size={17} aria-hidden="true" />
      </button>
    </section>
  );
}
