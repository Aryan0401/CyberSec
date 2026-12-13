import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Compass, Zap } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { EDGERUNNER_CHARACTERS } from '../data/characters';
import { CountdownTimer } from './CountdownTimer';
import './HeroCity.css';

interface HeroCityProps {
  onExploreCity: () => void;
  onExploreCrew: () => void;
  onOpenRegister: () => void;
  motionPaused: boolean;
  splashVisible?: boolean;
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
  ctx.font = 'italic 900 46px "Barlow Condensed", sans-serif';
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
  onOpenRegister,
  motionPaused,
  splashVisible = false,
}: HeroCityProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(motionPaused);
  const splashRef = useRef(splashVisible);
  const visibleRef = useRef(true);
  const kickLoopRef = useRef<(() => void) | null>(null);
  const [heroCharIdx, setHeroCharIdx] = useState(0);

  const spotlightChars = HERO_SPOTLIGHT_IDS.map(
    (id) => EDGERUNNER_CHARACTERS.find((c) => c.id === id) ?? EDGERUNNER_CHARACTERS[0]
  );
  const activeHeroChar = spotlightChars[heroCharIdx] ?? spotlightChars[0];

  useEffect(() => {
    pausedRef.current = motionPaused;
    if (!motionPaused) kickLoopRef.current?.();
  }, [motionPaused]);

  useEffect(() => {
    splashRef.current = splashVisible;
    if (!splashVisible) kickLoopRef.current?.();
  }, [splashVisible]);

  useEffect(() => {
    const container = mountRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: (window.devicePixelRatio || 1) < 1.5,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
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

    scene.add(new THREE.AmbientLight('#26304d', 1.25));

    const keyLight = new THREE.DirectionalLight('#00F0FF', 1.1);
    keyLight.position.set(-10, 18, 8);
    scene.add(keyLight);

    const magentaLight = new THREE.PointLight('#FF0055', 42, 70);
    magentaLight.position.set(8, 12, -10);
    scene.add(magentaLight);

    const roadGeo = new THREE.PlaneGeometry(34, 150);
    const roadMat = new THREE.MeshLambertMaterial({ color: '#07090f' });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -35);
    scene.add(road);

    const laneMat = new THREE.MeshBasicMaterial({
      color: '#FCEE0A',
      transparent: true,
      opacity: 0.55,
    });
    const laneGeo = new THREE.PlaneGeometry(0.18, 2.6);
    for (let z = 18; z > -85; z -= 6) {
      const strip = new THREE.Mesh(laneGeo, laneMat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(0, 0.02, z);
      scene.add(strip);
    }

    const curbMat = new THREE.MeshLambertMaterial({ color: '#0e111b' });
    const curbGeo = new THREE.BoxGeometry(10, 0.35, 150);
    for (const side of [-1, 1]) {
      const curb = new THREE.Mesh(curbGeo, curbMat);
      curb.position.set(side * 12, 0.17, -35);
      scene.add(curb);
    }

    const disposables: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = [
      roadGeo,
      roadMat,
      laneMat,
      laneGeo,
      curbMat,
      curbGeo,
    ];

    const neonColors = ['#FCEE0A', '#FF0055', '#00F0FF', '#9D4EDD'];
    const buildingMat = new THREE.MeshLambertMaterial({ color: '#0d111c' });
    disposables.push(buildingMat);

    const stripMaterials = neonColors.map((c) => new THREE.MeshBasicMaterial({ color: c }));
    const glowMaterials = neonColors.map(
      (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.24 })
    );
    const glowGeo = new THREE.PlaneGeometry(1.6, 0.4);
    disposables.push(...stripMaterials, ...glowMaterials, glowGeo);

    const billboards: THREE.Mesh[] = [];
    const billboardData = [
      { title: 'CYBERKAVACH', sub: 'OWASP PCCOE 2026', accent: '#FCEE0A', x: -8.6, y: 11, z: -4, ry: 0.45 },
      { title: 'QUESTCON CTF', sub: 'SANDEVISTAN SPRINT', accent: '#FF0055', x: 8.8, y: 12.5, z: -12, ry: -0.45 },
      { title: 'EDGERUNNERS', sub: 'SECTOR-07 HEIST', accent: '#00F0FF', x: -9.2, y: 14, z: -26, ry: 0.35 },
      { title: 'VAULT 404', sub: 'NO BRAKES // ESCAPE', accent: '#FFB800', x: 9.0, y: 10.5, z: -34, ry: -0.35 },
    ];

    for (let i = 0; i < 24; i++) {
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

      const stripGeo = new THREE.BoxGeometry(0.14, h * 0.86, 0.14);
      const strip = new THREE.Mesh(stripGeo, stripMaterials[i % stripMaterials.length]);
      strip.position.set(x - side * (w / 2 + 0.05), h * 0.48, z + d * 0.32);
      scene.add(strip);
      disposables.push(stripGeo);

      const glow = new THREE.Mesh(glowGeo, glowMaterials[i % glowMaterials.length]);
      glow.rotation.x = -Math.PI / 2;
      glow.position.set(side * 6.2, 0.03, z);
      scene.add(glow);
    }

    const billboardGeo = new THREE.PlaneGeometry(6.8, 3.4);
    disposables.push(billboardGeo);
    for (const b of billboardData) {
      const tex = createBillboardTexture(b.title, b.sub, b.accent);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(billboardGeo, mat);
      mesh.position.set(b.x, b.y, b.z);
      mesh.rotation.y = b.ry;
      scene.add(mesh);
      billboards.push(mesh);
      disposables.push(tex, mat);
    }

    const trafficStreaks: { mesh: THREE.Mesh; speed: number; minZ: number; maxZ: number }[] = [];
    const streakGeo = new THREE.BoxGeometry(0.12, 0.08, 3.2);
    const streakYellowMat = new THREE.MeshBasicMaterial({
      color: '#FCEE0A',
      transparent: true,
      opacity: 0.8,
    });
    const streakMagMat = new THREE.MeshBasicMaterial({
      color: '#FF0055',
      transparent: true,
      opacity: 0.8,
    });
    disposables.push(streakGeo, streakYellowMat, streakMagMat);

    for (let i = 0; i < 10; i++) {
      const isYellow = i % 2 === 0;
      const mesh = new THREE.Mesh(streakGeo, isYellow ? streakYellowMat : streakMagMat);
      mesh.position.set((i % 2 === 0 ? -1 : 1) * (2.5 + (i % 4) * 1.4), 7 + (i % 5) * 3.2, -i * 7);
      scene.add(mesh);
      trafficStreaks.push({
        mesh,
        speed: (isYellow ? 1 : -1) * (14 + (i % 4) * 5),
        minZ: -85,
        maxZ: 26,
      });
    }

    const rainCount = 220;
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
      size: 0.16,
      transparent: true,
      opacity: 0.45,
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

    // Render static frame once immediately
    renderer.render(scene, camera);

    let rafId = 0;
    let running = false;
    let lastTime = performance.now();

    const shouldRun = () =>
      visibleRef.current && !splashRef.current && !document.hidden;

    const animate = (now: number) => {
      if (!shouldRun()) {
        running = false;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!prefersReduced && !pausedRef.current) {
        const targetX = pointerX * 1.25;
        const targetY = 4.2 - pointerY * 0.55 + Math.sin(now * 0.0007) * 0.16;
        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (targetY - camera.position.y) * 0.05;
        camera.lookAt(0, 5.2, -25);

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

      if (!pausedRef.current && !prefersReduced) {
        rafId = requestAnimationFrame(animate);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (running || !shouldRun()) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    };

    kickLoopRef.current = startLoop;

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) startLoop();
      },
      { rootMargin: '120px' }
    );
    io.observe(section);

    const onVisChange = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisChange);

    startLoop();

    return () => {
      cancelAnimationFrame(rafId);
      kickLoopRef.current = null;
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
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
    <section
      ref={sectionRef}
      id="hero-sector"
      className="ck-hero"
      aria-label="CyberKavach 2026 Edgerunners Hero"
    >
      <div ref={mountRef} className="ck-hero-canvas" aria-hidden="true" />
      <div className="ck-hero-overlay" aria-hidden="true" />
      <div className="ck-hero-scanlines ck-scanlines" aria-hidden="true" />

      <div className="ck-container ck-hero-grid">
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
              className="ck-btn ck-btn-ghost"
              onClick={onExploreCity}
            >
              <Compass size={16} aria-hidden="true" />
              <span>Explore 3D City</span>
            </button>
          </div>
        </div>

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

          <div className="ck-hero-char-hud ck-chamfer-sm">
            <div className="ck-char-hud-info">
              <span className="ck-mono ck-char-hud-ep">
                {activeHeroChar.epCode} // {activeHeroChar.jpName}
              </span>
              <strong className="ck-heading">{activeHeroChar.name}</strong>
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
    </section>
  );
}
