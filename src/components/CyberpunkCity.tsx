import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  MapPin,
  MousePointerClick,
  Sparkles,
} from 'lucide-react';
import { CYBER_EVENTS, type CyberEvent, type EventId } from '../data/events';
import { getCharacterByEventId } from '../data/characters';
import './CyberpunkCity.css';

interface CyberpunkCityProps {
  selectedEventId: EventId | null;
  onEnterEvent: (id: EventId) => void;
  motionPaused: boolean;
}

const KANJI_BLADES = [
  'サイバー',
  '新世代',
  '電脳網',
  '攻殻',
  '夜都市',
  '限界突破',
  '脱出区',
  '光速舞台',
  '伝説',
];

function makeNeonSignTexture(ev: CyberEvent, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#07070c';
  ctx.fillRect(0, 0, 1024, 384);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
  for (let y = 0; y < 384; y += 8) {
    ctx.fillRect(0, y, 1024, 2);
  }

  ctx.save();
  ctx.shadowColor = ev.accentHex;
  ctx.shadowBlur = 24;
  ctx.strokeStyle = ev.accentHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, 988, 348);
  ctx.restore();

  // Diagonal caution corner accent
  ctx.fillStyle = ev.accentHex;
  ctx.fillRect(46, 42, 186, 54);
  ctx.fillStyle = '#07070b';
  ctx.font = 'bold 32px "IBM Plex Mono", monospace';
  ctx.fillText(`GIG-${ev.order}`, 64, 80);

  ctx.fillStyle = '#00FF9D';
  ctx.beginPath();
  ctx.arc(926, 70, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#C8CEDB';
  ctx.font = 'bold 23px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('LIVE_NODE', 904, 78);
  ctx.textAlign = 'left';

  ctx.save();
  ctx.shadowColor = ev.accentHex;
  ctx.shadowBlur = 16;
  ctx.fillStyle = '#F7F8FC';
  ctx.font = 'italic 900 78px "Barlow Condensed", sans-serif';
  ctx.fillText(ev.title.toUpperCase(), 46, 210, 932);
  ctx.restore();

  ctx.fillStyle = ev.accentHex;
  ctx.font = 'bold 32px "IBM Plex Mono", monospace';
  ctx.fillText(ev.buildingName, 46, 276, 932);

  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(46, 314, 932, 10);
  ctx.fillStyle = ev.secondaryHex;
  ctx.fillRect(46, 314, 380, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function makeVerticalBladeTexture(
  kanji: string,
  accentHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#08090f';
  ctx.fillRect(0, 0, 192, 768);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 176, 752);

  ctx.fillStyle = accentHex;
  ctx.fillRect(24, 24, 144, 18);
  ctx.fillRect(24, 726, 144, 18);

  ctx.save();
  ctx.shadowColor = accentHex;
  ctx.shadowBlur = 22;
  ctx.fillStyle = '#F7F8FC';
  ctx.font = 'bold 74px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const chars = Array.from(kanji);
  const startY = 140;
  const step = Math.min(130, 500 / Math.max(1, chars.length));
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, 96, startY + idx * step);
  });
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function makeBuildingFacadeTexture(accentHex: string, secondaryHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0a0d16';
  ctx.fillRect(0, 0, 256, 512);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  for (let row = 1; row < 14; row++) {
    for (let col = 0; col < 5; col++) {
      const lit = (row * 7 + col * 13) % 5 !== 0;
      if (!lit) continue;
      const mod = (row + col) % 9;
      ctx.fillStyle =
        mod === 0
          ? accentHex
          : mod === 4
          ? secondaryHex
          : 'rgba(130, 220, 255, 0.2)';
      ctx.fillRect(22 + col * 44, 18 + row * 34, 26, 13);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGantryTexture(text: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#07070c';
  ctx.fillRect(0, 0, 1024, 128);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 1012, 116);

  ctx.fillStyle = '#F7F8FC';
  ctx.font = 'italic 900 52px "Barlow Condensed", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 66, 960);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function CyberpunkCity({
  selectedEventId,
  onEnterEvent,
  motionPaused,
}: CyberpunkCityProps) {
  const [focusedIndex, setFocusedIndex] = useState<number>(() => {
    if (!selectedEventId) return 0;
    const idx = CYBER_EVENTS.findIndex((e) => e.id === selectedEventId);
    return idx >= 0 ? idx : 0;
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredId, setHoveredId] = useState<EventId | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const focusedIdxRef = useRef(focusedIndex);
  const scrollProgressRef = useRef(0);
  const hoveredIdRef = useRef<EventId | null>(null);
  const pausedRef = useRef(motionPaused);
  const dragYawRef = useRef(0);
  const onEnterRef = useRef(onEnterEvent);

  useEffect(() => {
    focusedIdxRef.current = focusedIndex;
  }, [focusedIndex]);

  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

  useEffect(() => {
    pausedRef.current = motionPaused;
  }, [motionPaused]);

  useEffect(() => {
    onEnterRef.current = onEnterEvent;
  }, [onEnterEvent]);

  const scrollToZone = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(CYBER_EVENTS.length - 1, index));
      dragYawRef.current = 0;
      setFocusedIndex(clamped);

      const section = sectionRef.current;
      if (!section) return;
      const navOffset = 72;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const ratio = clamped / (CYBER_EVENTS.length - 1);
      const targetY = sectionTop - navOffset + ratio * scrollable;

      window.scrollTo({
        top: targetY,
        behavior: motionPaused ? 'auto' : 'smooth',
      });
    },
    [motionPaused]
  );

  // Sync page scroll position -> 3D avenue camera progress
  useEffect(() => {
    let raf = 0;
    const updateFromScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const navOffset = 72;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(scrollable, navOffset - rect.top));
      const progress = scrolled / scrollable;

      scrollProgressRef.current = progress;
      setScrollProgress(progress);

      const nearest = Math.round(progress * (CYBER_EVENTS.length - 1));
      if (nearest !== focusedIdxRef.current) {
        focusedIdxRef.current = nearest;
        setFocusedIndex(nearest);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Sync external event selection
  useEffect(() => {
    if (!selectedEventId) return;
    const idx = CYBER_EVENTS.findIndex((e) => e.id === selectedEventId);
    if (idx >= 0) setFocusedIndex(idx);
  }, [selectedEventId]);

  // Build enhanced 3D Night City WebGL scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 1024;
    const height = container.clientHeight || 580;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#06070c');
    scene.fog = new THREE.FogExp2('#070912', 0.0185);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 220);
    camera.position.set(2.1, 3.8, 28.4);

    scene.add(new THREE.AmbientLight('#26304d', 1.35));
    const dirLight = new THREE.DirectionalLight('#90e8ff', 0.95);
    dirLight.position.set(6, 26, 20);
    scene.add(dirLight);

    const magentaFill = new THREE.DirectionalLight('#ff0055', 0.45);
    magentaFill.position.set(-14, 14, -10);
    scene.add(magentaFill);

    const disposables: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = [];

    // Wet reflective asphalt avenue
    const roadGeo = new THREE.PlaneGeometry(15, 110);
    const roadMat = new THREE.MeshStandardMaterial({
      color: '#06080e',
      metalness: 0.92,
      roughness: 0.12,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -10);
    scene.add(road);
    disposables.push(roadGeo, roadMat);

    // Dual Edgerunners neon lane tracks (Yellow & Cyan)
    const centerYellowMat = new THREE.MeshBasicMaterial({
      color: '#FCEE0A',
      transparent: true,
      opacity: 0.65,
    });
    const centerCyanMat = new THREE.MeshBasicMaterial({
      color: '#00F0FF',
      transparent: true,
      opacity: 0.45,
    });
    const centerStripGeo = new THREE.PlaneGeometry(0.14, 2.5);
    disposables.push(centerYellowMat, centerCyanMat, centerStripGeo);
    for (let z = 26; z >= -46; z -= 5) {
      const dashL = new THREE.Mesh(centerStripGeo, centerYellowMat);
      dashL.rotation.x = -Math.PI / 2;
      dashL.position.set(-0.22, 0.02, z);
      scene.add(dashL);

      const dashR = new THREE.Mesh(centerStripGeo, centerCyanMat);
      dashR.rotation.x = -Math.PI / 2;
      dashR.position.set(0.22, 0.02, z);
      scene.add(dashR);
    }

    // Sidewalks, glowing curb rails & cyberpunk bollards
    const walkMat = new THREE.MeshStandardMaterial({
      color: '#0c101b',
      metalness: 0.55,
      roughness: 0.35,
    });
    const curbGlowGeo = new THREE.BoxGeometry(0.15, 0.14, 110);
    const curbGlowYellow = new THREE.MeshBasicMaterial({
      color: '#FCEE0A',
      transparent: true,
      opacity: 0.65,
    });
    const curbGlowMagenta = new THREE.MeshBasicMaterial({
      color: '#FF0055',
      transparent: true,
      opacity: 0.65,
    });
    const bollardGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.95, 8);
    const bollardCapGeo = new THREE.BoxGeometry(0.18, 0.14, 0.18);
    disposables.push(
      walkMat,
      curbGlowGeo,
      curbGlowYellow,
      curbGlowMagenta,
      bollardGeo,
      bollardCapGeo
    );

    for (const side of [-1, 1]) {
      const swGeo = new THREE.BoxGeometry(11, 0.32, 110);
      const sw = new THREE.Mesh(swGeo, walkMat);
      sw.position.set(side * 11.8, 0.16, -10);
      scene.add(sw);
      disposables.push(swGeo);

      const curbGlow = new THREE.Mesh(
        curbGlowGeo,
        side === -1 ? curbGlowYellow : curbGlowMagenta
      );
      curbGlow.position.set(side * 6.4, 0.32, -10);
      scene.add(curbGlow);

      for (let z = 24; z >= -42; z -= 8) {
        const post = new THREE.Mesh(bollardGeo, walkMat);
        post.position.set(side * 6.75, 0.78, z);
        scene.add(post);

        const cap = new THREE.Mesh(
          bollardCapGeo,
          side === -1 ? curbGlowYellow : curbGlowMagenta
        );
        cap.position.set(side * 6.75, 1.28, z);
        scene.add(cap);
      }
    }

    // Overhead Neon Cyber Gantries
    const gantryMeta = [
      { z: 15, text: 'SECTOR-07 // NIGHT CITY GRID', color: '#FCEE0A' },
      { z: -3, text: 'CYBERKAVACH 2026 // OWASP PCCOE', color: '#FF0055' },
      { z: -21, text: 'NO BRAKES • BREACH THE ICE', color: '#00F0FF' },
    ];
    const pillarGeo = new THREE.BoxGeometry(0.36, 10.2, 0.36);
    const beamGeo = new THREE.BoxGeometry(14.8, 0.42, 0.5);
    const gantryMat = new THREE.MeshStandardMaterial({
      color: '#101420',
      metalness: 0.78,
      roughness: 0.28,
    });
    disposables.push(pillarGeo, beamGeo, gantryMat);

    for (const g of gantryMeta) {
      for (const side of [-1, 1]) {
        const pillar = new THREE.Mesh(pillarGeo, gantryMat);
        pillar.position.set(side * 7.0, 5.1, g.z);
        scene.add(pillar);
      }
      const beam = new THREE.Mesh(beamGeo, gantryMat);
      beam.position.set(0, 10.1, g.z);
      scene.add(beam);

      const gTex = makeGantryTexture(g.text, g.color);
      const gBannerGeo = new THREE.PlaneGeometry(9.2, 1.15);
      const gBannerMat = new THREE.MeshBasicMaterial({ map: gTex, side: THREE.DoubleSide });
      const gBanner = new THREE.Mesh(gBannerGeo, gBannerMat);
      gBanner.position.set(0, 9.25, g.z);
      scene.add(gBanner);
      disposables.push(gTex, gBannerGeo, gBannerMat);
    }

    // Elevated NCART Monorail Track + Animated Cyber-Train at z = -14
    const railTrackGeo = new THREE.BoxGeometry(68, 0.75, 1.8);
    const railTrackMat = new THREE.MeshStandardMaterial({
      color: '#121624',
      metalness: 0.7,
      roughness: 0.35,
    });
    const railTrack = new THREE.Mesh(railTrackGeo, railTrackMat);
    railTrack.position.set(0, 14.5, -14);
    scene.add(railTrack);

    const railNeonGeo = new THREE.BoxGeometry(68, 0.14, 0.14);
    const railNeonMat = new THREE.MeshBasicMaterial({ color: '#00F0FF' });
    const railNeon = new THREE.Mesh(railNeonGeo, railNeonMat);
    railNeon.position.set(0, 14.2, -13.05);
    scene.add(railNeon);

    const trainGroup = new THREE.Group();
    const trainBodyGeo = new THREE.BoxGeometry(10.5, 1.35, 1.3);
    const trainBodyMat = new THREE.MeshStandardMaterial({
      color: '#1b2234',
      metalness: 0.85,
      roughness: 0.2,
    });
    const trainBody = new THREE.Mesh(trainBodyGeo, trainBodyMat);
    trainGroup.add(trainBody);
    const trainStripGeo = new THREE.BoxGeometry(9.8, 0.28, 1.36);
    const trainStripMat = new THREE.MeshBasicMaterial({ color: '#FCEE0A' });
    const trainStrip = new THREE.Mesh(trainStripGeo, trainStripMat);
    trainStrip.position.y = 0.15;
    trainGroup.add(trainStrip);
    trainGroup.position.set(-28, 15.6, -14);
    scene.add(trainGroup);
    disposables.push(
      railTrackGeo,
      railTrackMat,
      railNeonGeo,
      railNeonMat,
      trainBodyGeo,
      trainBodyMat,
      trainStripGeo,
      trainStripMat
    );

    // 9 Interactive Cyberpunk Event Buildings + Kanji Neon Blades
    interface BuildingNode {
      event: CyberEvent;
      index: number;
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      beacon: THREE.Mesh;
      holoRing: THREE.Mesh;
      auraMat: THREE.MeshBasicMaterial;
      spotLight: THREE.PointLight;
      focusX: number;
      focusZ: number;
      lookX: number;
      lookZ: number;
    }

    const buildingNodes: BuildingNode[] = [];
    const hitMeshes: THREE.Mesh[] = [];

    CYBER_EVENTS.forEach((ev, index) => {
      const sideSign = ev.streetSide === 'left' ? -1 : 1;
      const xPos = sideSign * 10.6;
      const zPos = ev.streetZ;

      const group = new THREE.Group();
      group.position.set(xPos, 0, zPos);

      const facadeTex = makeBuildingFacadeTexture(ev.accentHex, ev.secondaryHex);
      const baseMat = new THREE.MeshStandardMaterial({
        color: '#101624',
        map: facadeTex,
        metalness: 0.58,
        roughness: 0.36,
      });
      const darkTrimMat = new THREE.MeshStandardMaterial({
        color: '#080b12',
        metalness: 0.78,
        roughness: 0.28,
      });
      const accentMat = new THREE.MeshBasicMaterial({ color: ev.accentHex });
      const secMat = new THREE.MeshBasicMaterial({ color: ev.secondaryHex });
      const auraMat = new THREE.MeshBasicMaterial({
        color: ev.accentHex,
        transparent: true,
        opacity: 0.24,
      });
      disposables.push(facadeTex, baseMat, darkTrimMat, accentMat, secMat, auraMat);

      const mainH =
        ev.archetype === 'monolith-spire' || ev.archetype === 'apex-citadel'
          ? 13.4
          : ev.archetype === 'ctf-arena' || ev.archetype === 'holo-auditorium'
          ? 10.2
          : 8.6;

      const bodyGeo = new THREE.BoxGeometry(5.8, mainH, 5.4);
      const body = new THREE.Mesh(bodyGeo, baseMat);
      body.position.set(0, mainH / 2 + 0.32, 0);
      group.add(body);
      disposables.push(bodyGeo);

      // Upper tier / rooftop architectural silhouette
      if (ev.archetype === 'monolith-spire' || ev.archetype === 'apex-citadel') {
        const spireGeo = new THREE.ConeGeometry(1.6, 5.2, 4);
        const spire = new THREE.Mesh(spireGeo, darkTrimMat);
        spire.position.set(0, mainH + 2.9, 0);
        spire.rotation.y = Math.PI / 4;
        group.add(spire);
        disposables.push(spireGeo);
      } else if (ev.archetype === 'academy-dome' || ev.archetype === 'holo-auditorium') {
        const domeGeo = new THREE.CylinderGeometry(2.1, 2.5, 1.9, 12);
        const dome = new THREE.Mesh(domeGeo, darkTrimMat);
        dome.position.set(0, mainH + 1.25, 0);
        group.add(dome);
        const ringGeo = new THREE.TorusGeometry(2.3, 0.09, 8, 32);
        const ring = new THREE.Mesh(ringGeo, accentMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, mainH + 2.2, 0);
        group.add(ring);
        disposables.push(domeGeo, ringGeo);
      } else if (ev.archetype === 'vault-bunker') {
        const doorGeo = new THREE.CylinderGeometry(1.7, 1.7, 0.5, 16);
        const door = new THREE.Mesh(doorGeo, secMat);
        door.rotation.z = Math.PI / 2;
        door.position.set(-sideSign * 2.85, 2.3, 0);
        group.add(door);
        disposables.push(doorGeo);
      } else if (ev.archetype === 'neon-stage') {
        const archGeo = new THREE.TorusGeometry(2.5, 0.15, 8, 24, Math.PI);
        const arch = new THREE.Mesh(archGeo, accentMat);
        arch.rotation.y = Math.PI / 2;
        arch.position.set(-sideSign * 2.9, 2.6, 0);
        group.add(arch);
        disposables.push(archGeo);
      } else {
        const roofGeo = new THREE.BoxGeometry(4.0, 1.6, 3.8);
        const roof = new THREE.Mesh(roofGeo, darkTrimMat);
        roof.position.set(0, mainH + 1.1, 0);
        group.add(roof);
        disposables.push(roofGeo);
      }

      // Neon vertical corner ribs
      for (const zOff of [-2.55, 2.55]) {
        const ribGeo = new THREE.BoxGeometry(0.15, mainH, 0.15);
        const rib = new THREE.Mesh(ribGeo, accentMat);
        rib.position.set(-sideSign * 2.92, mainH / 2 + 0.32, zOff);
        group.add(rib);
        disposables.push(ribGeo);
      }

      // Vertical Kanji Neon Blade Sign projecting outward
      const bladeTex = makeVerticalBladeTexture(
        KANJI_BLADES[index % KANJI_BLADES.length],
        ev.secondaryHex,
        maxAnisotropy
      );
      const bladeGeo = new THREE.PlaneGeometry(1.05, 4.2);
      const bladeMat = new THREE.MeshBasicMaterial({ map: bladeTex, side: THREE.DoubleSide });
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.set(-sideSign * 3.55, mainH * 0.72, 2.25);
      blade.rotation.y = sideSign * 0.18;
      group.add(blade);
      disposables.push(bladeTex, bladeGeo, bladeMat);

      // Glowing Storefront Portal
      const portalGeo = new THREE.PlaneGeometry(3.4, 2.7);
      const portalMat = new THREE.MeshBasicMaterial({
        color: ev.accentHex,
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
      });
      const portal = new THREE.Mesh(portalGeo, portalMat);
      portal.position.set(-sideSign * 2.94, 1.85, 0);
      portal.rotation.y = (-sideSign * Math.PI) / 2;
      group.add(portal);
      disposables.push(portalGeo, portalMat);

      // Cantilevered Primary Event Sign
      const signGroup = new THREE.Group();
      signGroup.position.set(-sideSign * 4.0, 5.15, 0);
      signGroup.rotation.y = sideSign * (-Math.PI / 2 + 0.25);

      const signTex = makeNeonSignTexture(ev, maxAnisotropy);
      const signGeo = new THREE.PlaneGeometry(4.7, 1.76);
      const signMat = new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide });
      const sign = new THREE.Mesh(signGeo, signMat);
      sign.position.set(0, 0, 0.08);
      signGroup.add(sign);

      const backingGeo = new THREE.BoxGeometry(4.86, 1.92, 0.14);
      const backing = new THREE.Mesh(backingGeo, darkTrimMat);
      backing.position.set(0, 0, -0.02);
      signGroup.add(backing);

      group.add(signGroup);
      disposables.push(signTex, signGeo, signMat, backingGeo);

      const strutGeo = new THREE.BoxGeometry(1.2, 0.12, 0.12);
      for (const zOff of [-1.2, 1.2]) {
        const strut = new THREE.Mesh(strutGeo, darkTrimMat);
        strut.position.set(-sideSign * 3.4, 5.15, zOff);
        group.add(strut);
      }
      disposables.push(strutGeo);

      // Street neon reflection puddle
      const puddleGeo = new THREE.PlaneGeometry(4.8, 4.4);
      const puddle = new THREE.Mesh(puddleGeo, auraMat);
      puddle.rotation.x = -Math.PI / 2;
      puddle.position.set(-sideSign * 5.8, 0.03, 0);
      group.add(puddle);
      disposables.push(puddleGeo);

      // Floating diamond beacon + rotating holo ring above building
      const beaconGeo = new THREE.OctahedronGeometry(0.46, 0);
      const beacon = new THREE.Mesh(beaconGeo, accentMat);
      beacon.position.set(-sideSign * 1.4, mainH + 3.0, 0);
      group.add(beacon);

      const holoRingGeo = new THREE.TorusGeometry(0.95, 0.05, 8, 28);
      const holoRing = new THREE.Mesh(holoRingGeo, secMat);
      holoRing.rotation.x = Math.PI / 2;
      holoRing.position.set(-sideSign * 1.4, mainH + 3.0, 0);
      group.add(holoRing);
      disposables.push(beaconGeo, holoRingGeo);

      const hitGeo = new THREE.BoxGeometry(7.6, mainH + 3.5, 6.4);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.set(-sideSign * 0.6, (mainH + 2) / 2, 0);
      hitMesh.userData = { eventId: ev.id, index };
      group.add(hitMesh);
      hitMeshes.push(hitMesh);
      disposables.push(hitGeo, hitMat);

      const spotLight = new THREE.PointLight(ev.accentHex, 20, 22);
      spotLight.position.set(-sideSign * 5.0, 4.8, 0.6);
      group.add(spotLight);

      scene.add(group);

      buildingNodes.push({
        event: ev,
        index,
        group,
        hitMesh,
        beacon,
        holoRing,
        auraMat,
        spotLight,
        focusX: -sideSign * 2.1,
        focusZ: zPos + 10.6,
        lookX: sideSign * 6.5,
        lookZ: zPos - 0.3,
      });
    });

    // Dense Night City Mega-Towers flanking both sides & towering end skyline
    const megaMat = new THREE.MeshStandardMaterial({
      color: '#080b13',
      metalness: 0.6,
      roughness: 0.45,
    });
    const megaStripColors = ['#FCEE0A', '#FF0055', '#00F0FF', '#9D4EDD'];
    const aviationLights: THREE.Mesh[] = [];
    const aviationGeo = new THREE.SphereGeometry(0.22, 8, 8);
    const aviationMat = new THREE.MeshBasicMaterial({ color: '#FF1744' });
    disposables.push(megaMat, aviationGeo, aviationMat);

    for (let i = 0; i < 22; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (22 + (i % 3) * 5.5);
      const z = 20 - Math.floor(i / 2) * 7.2;
      const h = 24 + ((i * 13) % 24);
      const w = 7 + (i % 3) * 2.5;
      const d = 7 + ((i * 5) % 4);

      const geo = new THREE.BoxGeometry(w, h, d);
      const tower = new THREE.Mesh(geo, megaMat);
      tower.position.set(x, h / 2, z);
      scene.add(tower);
      disposables.push(geo);

      // Horizontal corporate neon crown band
      const bandColor = megaStripColors[i % megaStripColors.length];
      const bandGeo = new THREE.BoxGeometry(w + 0.2, 0.35, d + 0.2);
      const bandMat = new THREE.MeshBasicMaterial({ color: bandColor });
      const band = new THREE.Mesh(bandGeo, bandMat);
      band.position.set(x, h - 2.2, z);
      scene.add(band);
      disposables.push(bandGeo, bandMat);

      const avLight = new THREE.Mesh(aviationGeo, aviationMat);
      avLight.position.set(x, h + 0.4, z);
      scene.add(avLight);
      aviationLights.push(avLight);
    }

    // Arasaka-inspired monolithic end-of-street citadel towers
    for (let i = 0; i < 11; i++) {
      const isCenter = i === 5;
      const h = isCenter ? 54 : 24 + (i % 4) * 8;
      const w = isCenter ? 11 : 6.5;
      const geo = new THREE.BoxGeometry(w, h, 8);
      const mesh = new THREE.Mesh(geo, megaMat);
      mesh.position.set(-32 + i * 6.4, h / 2, -56 - (i % 3) * 5);
      scene.add(mesh);
      disposables.push(geo);

      if (isCenter) {
        const logoGeo = new THREE.BoxGeometry(6.8, 1.2, 0.3);
        const logoMat = new THREE.MeshBasicMaterial({ color: '#FF0055' });
        const logo = new THREE.Mesh(logoGeo, logoMat);
        logo.position.set(0, 34, -51.8);
        scene.add(logo);
        disposables.push(logoGeo, logoMat);
      }
    }

    // Flying Spinners (Aerial Vehicles) cruising overhead
    const spinners: { group: THREE.Group; speed: number; minZ: number; maxZ: number }[] = [];
    const hullGeo = new THREE.BoxGeometry(0.95, 0.36, 2.3);
    const hullMat = new THREE.MeshStandardMaterial({
      color: '#181d2c',
      metalness: 0.85,
      roughness: 0.2,
    });
    const tailGeo = new THREE.BoxGeometry(0.75, 0.14, 0.2);
    disposables.push(hullGeo, hullMat, tailGeo);

    for (let i = 0; i < 10; i++) {
      const spGroup = new THREE.Group();
      const hull = new THREE.Mesh(hullGeo, hullMat);
      spGroup.add(hull);

      const dir = i % 2 === 0 ? 1 : -1;
      const thrusterColor = dir > 0 ? '#00F0FF' : '#FF0055';
      const tailMat = new THREE.MeshBasicMaterial({ color: thrusterColor });
      const tail = new THREE.Mesh(tailGeo, tailMat);
      tail.position.set(0, 0, -dir * 1.18);
      spGroup.add(tail);

      const headMat = new THREE.MeshBasicMaterial({ color: '#FCEE0A' });
      const head = new THREE.Mesh(tailGeo, headMat);
      head.position.set(0, -0.04, dir * 1.16);
      spGroup.add(head);
      disposables.push(tailMat, headMat);

      spGroup.position.set(
        (i % 2 === 0 ? -1 : 1) * (2.2 + (i % 3) * 1.5),
        8.2 + (i % 4) * 2.4,
        24 - i * 8
      );
      scene.add(spGroup);
      spinners.push({
        group: spGroup,
        speed: dir * (11 + (i % 4) * 4),
        minZ: -55,
        maxZ: 34,
      });
    }

    // Falling neon rain
    const rainCount = 850;
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (Math.random() - 0.5) * 32;
      rainPos[i * 3 + 1] = Math.random() * 26;
      rainPos[i * 3 + 2] = 34 - Math.random() * 92;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    const rainMat = new THREE.PointsMaterial({
      color: '#7ef3ff',
      size: 0.12,
      transparent: true,
      opacity: 0.44,
    });
    const rain = new THREE.Points(rainGeo, rainMat);
    scene.add(rain);
    disposables.push(rainGeo, rainMat);

    // Raycaster & pointer interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let movedDist = 0;

    const getHit = (clientX: number, clientY: number) => {
      const rect = renderer!.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      return hits[0]?.object?.userData as { eventId: EventId; index: number } | undefined;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedDist = 0;
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - pointerDownPos.x;
        movedDist += Math.abs(dx) + Math.abs(e.clientY - pointerDownPos.y);
        dragYawRef.current = Math.max(-2.8, Math.min(2.8, dragYawRef.current - dx * 0.008));
        pointerDownPos = { x: e.clientX, y: e.clientY };
      }
      const hit = getHit(e.clientX, e.clientY);
      setHoveredId(hit ? hit.eventId : null);
      renderer!.domElement.style.cursor = hit ? 'pointer' : isDragging ? 'grabbing' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && movedDist < 8) {
        const hit = getHit(e.clientX, e.clientY);
        if (hit) {
          if (focusedIdxRef.current === hit.index) {
            onEnterRef.current(hit.eventId);
          } else {
            scrollToZone(hit.index);
          }
        }
      }
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 1024;
      const h = container.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const currentCamPos = new THREE.Vector3(2.1, 3.8, 28.6);
    const currentLookAt = new THREE.Vector3(-6.5, 3.9, 17.7);
    let lastTime = performance.now();
    let rafId = 0;

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Continuous interpolation along the 9-building avenue driven by scrollProgressRef
      const posFloat = scrollProgressRef.current * (buildingNodes.length - 1);
      const idx0 = Math.floor(posFloat);
      const idx1 = Math.min(buildingNodes.length - 1, idx0 + 1);
      const alpha = smoothstep(posFloat - idx0);

      const n0 = buildingNodes[idx0] || buildingNodes[0];
      const n1 = buildingNodes[idx1] || buildingNodes[0];

      const targetX = THREE.MathUtils.lerp(n0.focusX, n1.focusX, alpha) + dragYawRef.current;
      const targetZ = THREE.MathUtils.lerp(n0.focusZ, n1.focusZ, alpha);
      const lookX = THREE.MathUtils.lerp(n0.lookX, n1.lookX, alpha) + dragYawRef.current * 0.65;
      const lookZ = THREE.MathUtils.lerp(n0.lookZ, n1.lookZ, alpha);

      const lerpAlpha = 1 - Math.exp(-7 * dt);
      currentCamPos.lerp(new THREE.Vector3(targetX, 3.85, targetZ), lerpAlpha);
      currentLookAt.lerp(new THREE.Vector3(lookX, 3.95, lookZ), lerpAlpha);
      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      buildingNodes.forEach((node) => {
        const isActive = node.index === focusedIdxRef.current;
        const isHover = hoveredIdRef.current === node.event.id;

        if (!pausedRef.current) {
          node.beacon.rotation.y += dt * (isActive || isHover ? 2.8 : 1.1);
          node.holoRing.rotation.z += dt * 1.4;
          node.beacon.position.y += Math.sin(now * 0.003 + node.index) * 0.003;
        }

        node.spotLight.intensity = isActive ? 34 : isHover ? 26 : 14;
        node.auraMat.opacity = isActive ? 0.48 : isHover ? 0.36 : 0.16;
      });

      if (!pausedRef.current) {
        // Monorail glide
        trainGroup.position.x += 12 * dt;
        if (trainGroup.position.x > 36) trainGroup.position.x = -36;

        // Aerial spinners
        for (const sp of spinners) {
          sp.group.position.z += sp.speed * dt;
          if (sp.group.position.z > sp.maxZ) sp.group.position.z = sp.minZ;
          if (sp.group.position.z < sp.minZ) sp.group.position.z = sp.maxZ;
        }

        // Aviation rooftop strobes (slow gentle pulse)
        const pulseScale = 0.75 + 0.5 * Math.sin(now * 0.004);
        aviationLights.forEach((l) => l.scale.setScalar(pulseScale));

        // Rain
        const pos = rainGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < rainCount; i++) {
          let y = pos.getY(i) - 18 * dt;
          if (y < 0) y = 26;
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
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer?.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [scrollToZone]);

  const activeEvent = CYBER_EVENTS[focusedIndex] || CYBER_EVENTS[0];
  const activeOperative = getCharacterByEventId(activeEvent.id);
  const hoveredEvent = hoveredId
    ? CYBER_EVENTS.find((e) => e.id === hoveredId) ?? null
    : null;

  return (
    <section
      ref={sectionRef}
      id="cyber-city"
      className="ck-city-section"
      aria-label="Scrollable 3D Night City"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          scrollToZone((focusedIndex + 1) % CYBER_EVENTS.length);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          scrollToZone((focusedIndex - 1 + CYBER_EVENTS.length) % CYBER_EVENTS.length);
        }
      }}
    >
      <div className="ck-city-sticky">
        <div className="ck-container ck-city-sticky-inner">
          <div className="ck-city-header">
            <div>
              <p className="ck-section-kicker ck-mono">
                <Compass size={14} aria-hidden="true" />
                <span>SCROLLABLE 3D AVENUE // SECTOR-07</span>
              </p>
              <h2 className="ck-section-title ck-display">
                CRUISE <span className="ck-accent-yellow">NIGHT CITY</span>
              </h2>
            </div>

            <div className="ck-scroll-gauge ck-mono" aria-label="Avenue scroll progress">
              <span>AVENUE DEPTH</span>
              <div className="ck-scroll-bar">
                <div
                  className="ck-scroll-bar-fill"
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>
              <strong>{activeEvent.order}/09</strong>
            </div>
          </div>

          <div className="ck-city-viewport-wrap">
            {!webglFailed ? (
              <div ref={mountRef} className="ck-city-canvas-mount" />
            ) : (
              <div className="ck-city-fallback">
                <img src="/assets/alley-poster.jpg" alt="Cyberpunk District" />
              </div>
            )}

            <div className="ck-city-hud-top">
              <div className="ck-hud-pill ck-mono">
                <Sparkles size={13} aria-hidden="true" />
                <span>
                  {hoveredEvent
                    ? `TARGET LOCKED: ${hoveredEvent.buildingName}`
                    : `ZONE ${activeEvent.order}/09 // ${activeEvent.buildingName}`}
                </span>
              </div>
              <div className="ck-hud-hint ck-mono">
                <MousePointerClick size={13} aria-hidden="true" />
                <span>SCROLL TO GLIDE • DRAG TO LOOK • CLICK TO ENTER</span>
              </div>
            </div>

            <aside
              className={`ck-city-focus-card ck-chamfer ${
                activeEvent.streetSide === 'left' ? 'ck-dock-right' : 'ck-dock-left'
              }`}
              style={{ '--zone-accent': activeEvent.accentHex } as React.CSSProperties}
              aria-live="polite"
            >
              <div className="ck-focus-meta ck-mono">
                <span>{activeEvent.districtTag}</span>
                <span>{activeEvent.date}</span>
              </div>
              <div className="ck-focus-operative">
                <img src={activeOperative.imageUrl} alt="" />
                <div className="ck-mono">
                  <span>LEAD: {activeOperative.name.toUpperCase()}</span>
                  <small>{activeOperative.codename}</small>
                </div>
              </div>
              <h3 className="ck-focus-title ck-display">{activeEvent.title}</h3>
              <p className="ck-focus-building ck-mono">{activeEvent.buildingName}</p>
              <p className="ck-focus-desc">{activeEvent.shortDesc}</p>
              <div className="ck-focus-venue ck-mono">
                <MapPin size={14} aria-hidden="true" />
                <span>
                  {activeEvent.venue} • {activeEvent.time}
                </span>
              </div>
              <div className="ck-focus-actions">
                <button
                  type="button"
                  className="ck-btn ck-btn-yellow"
                  onClick={() => onEnterEvent(activeEvent.id)}
                >
                  <span>Enter Location</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <div className="ck-step-btns">
                  <button
                    type="button"
                    className="ck-step-btn"
                    onClick={() =>
                      scrollToZone((focusedIndex - 1 + CYBER_EVENTS.length) % CYBER_EVENTS.length)
                    }
                    aria-label="Previous location"
                  >
                    <ArrowLeft size={17} />
                  </button>
                  <button
                    type="button"
                    className="ck-step-btn"
                    onClick={() => scrollToZone((focusedIndex + 1) % CYBER_EVENTS.length)}
                    aria-label="Next location"
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </aside>

            <div className="ck-sector-dock" role="navigation" aria-label="City district buildings">
              {CYBER_EVENTS.map((ev, idx) => {
                const active = idx === focusedIndex;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    className={`ck-dock-chip ck-mono ${active ? 'is-active' : ''}`}
                    style={{ '--chip-accent': ev.accentHex } as React.CSSProperties}
                    onClick={() => scrollToZone(idx)}
                  >
                    <span className="ck-dock-num">{ev.order}</span>
                    <span className="ck-dock-name">{ev.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
