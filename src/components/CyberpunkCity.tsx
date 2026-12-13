import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Eye,
  Footprints,
  MapPin,
  MousePointerClick,
  Sparkles,
} from 'lucide-react';
import { CYBER_EVENTS, type CyberEvent, type EventId } from '../data/events';
import { AlleyWalkExplorer } from './AlleyWalkExplorer';
import './CyberpunkCity.css';

interface CyberpunkCityProps {
  selectedEventId: EventId | null;
  onEnterEvent: (id: EventId) => void;
  motionPaused: boolean;
}

function makeNeonSignTexture(ev: CyberEvent, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#06090f';
  ctx.fillRect(0, 0, 1024, 384);

  // Subtle scanline & grid texture
  ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
  for (let y = 0; y < 384; y += 8) {
    ctx.fillRect(0, y, 1024, 2);
  }

  // Outer neon frame + inner glow stroke
  ctx.save();
  ctx.shadowColor = ev.accentHex;
  ctx.shadowBlur = 22;
  ctx.strokeStyle = ev.accentHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, 988, 348);
  ctx.restore();

  // Sector badge pill
  ctx.fillStyle = ev.accentHex;
  ctx.fillRect(46, 42, 176, 56);
  ctx.fillStyle = '#050608';
  ctx.font = 'bold 34px monospace';
  ctx.fillText(`SEC-${ev.order}`, 66, 82);

  // Status indicator
  ctx.fillStyle = '#00FF9D';
  ctx.beginPath();
  ctx.arc(926, 70, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8B949E';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('ONLINE', 906, 78);
  ctx.textAlign = 'left';

  // Main Event Title — safely constrained with maxWidth so it never clips
  ctx.save();
  ctx.shadowColor = ev.accentHex;
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#F5F5F5';
  ctx.font = 'bold 68px Orbitron, sans-serif';
  ctx.fillText(ev.title.toUpperCase(), 46, 206, 932);
  ctx.restore();

  // Building / Zone Subtitle
  ctx.fillStyle = ev.accentHex;
  ctx.font = 'bold 34px monospace';
  ctx.fillText(ev.buildingName, 46, 276, 932);

  // Bottom cyber accent bar
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(46, 314, 932, 10);
  ctx.fillStyle = ev.secondaryHex;
  ctx.fillRect(46, 314, 340, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function makeBuildingFacadeTexture(accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0a0f18';
  ctx.fillRect(0, 0, 256, 512);

  // Architectural panel seams
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  // Lit cyberpunk window grid
  for (let row = 1; row < 14; row++) {
    for (let col = 0; col < 5; col++) {
      const lit = (row * 7 + col * 13) % 5 !== 0;
      if (!lit) continue;
      const isAccent = (row + col) % 7 === 0;
      ctx.fillStyle = isAccent ? accentHex : 'rgba(130, 220, 255, 0.22)';
      ctx.fillRect(22 + col * 44, 18 + row * 34, 26, 14);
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

  ctx.fillStyle = '#05080f';
  ctx.fillRect(0, 0, 1024, 128);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 1012, 116);

  ctx.fillStyle = '#F5F5F5';
  ctx.font = 'bold 46px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 512, 66, 960);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function CyberpunkCity({
  selectedEventId,
  onEnterEvent,
  motionPaused,
}: CyberpunkCityProps) {
  const [cityMode, setCityMode] = useState<'3d-city' | 'alley-walk'>('3d-city');
  const [focusedIndex, setFocusedIndex] = useState<number>(() => {
    if (!selectedEventId) return 0;
    const idx = CYBER_EVENTS.findIndex((e) => e.id === selectedEventId);
    return idx >= 0 ? idx : 0;
  });
  const [hoveredId, setHoveredId] = useState<EventId | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const focusedIdxRef = useRef(focusedIndex);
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

  // Keep synced if external navigation highlights an event
  useEffect(() => {
    if (!selectedEventId) return;
    const idx = CYBER_EVENTS.findIndex((e) => e.id === selectedEventId);
    if (idx >= 0) setFocusedIndex(idx);
  }, [selectedEventId]);

  useEffect(() => {
    if (cityMode !== '3d-city') return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 1024;
    const height = container.clientHeight || 580;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050608');
    scene.fog = new THREE.FogExp2('#060911', 0.022);

    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 170);
    camera.position.set(0, 3.8, 28);

    scene.add(new THREE.AmbientLight('#25314f', 1.35));
    const dirLight = new THREE.DirectionalLight('#7ce7ff', 0.9);
    dirLight.position.set(4, 24, 18);
    scene.add(dirLight);

    const disposables: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = [];

    // Wet Neon Avenue Road
    const roadGeo = new THREE.PlaneGeometry(14, 92);
    const roadMat = new THREE.MeshStandardMaterial({
      color: '#06090e',
      metalness: 0.9,
      roughness: 0.14,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -6);
    scene.add(road);
    disposables.push(roadGeo, roadMat);

    // Road center holographic dashed track
    const centerStripMat = new THREE.MeshBasicMaterial({
      color: '#00F0FF',
      transparent: true,
      opacity: 0.45,
    });
    const centerStripGeo = new THREE.PlaneGeometry(0.16, 2.4);
    disposables.push(centerStripMat, centerStripGeo);
    for (let z = 24; z >= -36; z -= 5) {
      const dash = new THREE.Mesh(centerStripGeo, centerStripMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.02, z);
      scene.add(dash);
    }

    // Left and Right Sidewalks + Neon Curb Strips + Glowing Bollards
    const walkMat = new THREE.MeshStandardMaterial({
      color: '#0d131d',
      metalness: 0.55,
      roughness: 0.35,
    });
    const curbGlowGeo = new THREE.BoxGeometry(0.14, 0.12, 92);
    const curbGlowCyan = new THREE.MeshBasicMaterial({ color: '#00F0FF', transparent: true, opacity: 0.55 });
    const curbGlowRed = new THREE.MeshBasicMaterial({ color: '#FF1744', transparent: true, opacity: 0.55 });
    const bollardGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.9, 8);
    const bollardCapGeo = new THREE.BoxGeometry(0.18, 0.12, 0.18);
    disposables.push(walkMat, curbGlowGeo, curbGlowCyan, curbGlowRed, bollardGeo, bollardCapGeo);

    for (const side of [-1, 1]) {
      const swGeo = new THREE.BoxGeometry(10.5, 0.32, 92);
      const sw = new THREE.Mesh(swGeo, walkMat);
      sw.position.set(side * 11.4, 0.16, -6);
      scene.add(sw);
      disposables.push(swGeo);

      const curbGlow = new THREE.Mesh(curbGlowGeo, side === -1 ? curbGlowCyan : curbGlowRed);
      curbGlow.position.set(side * 6.2, 0.32, -6);
      scene.add(curbGlow);

      for (let z = 22; z >= -34; z -= 8) {
        const post = new THREE.Mesh(bollardGeo, walkMat);
        post.position.set(side * 6.5, 0.75, z);
        scene.add(post);

        const cap = new THREE.Mesh(bollardCapGeo, side === -1 ? curbGlowCyan : curbGlowRed);
        cap.position.set(side * 6.5, 1.24, z);
        scene.add(cap);
      }
    }

    // Overhead Neon Cyber Gantries spanning the street
    const gantryMeta = [
      { z: 15, text: 'SECTOR-07 // ENTER THE NETWORK', color: '#00F0FF' },
      { z: -3, text: 'CYBERKAVACH 2026 // OWASP PCCOE', color: '#FF1744' },
      { z: -21, text: 'EXPLOIT • DEFEND • SURVIVE', color: '#9D4EDD' },
    ];
    const pillarGeo = new THREE.BoxGeometry(0.32, 9.6, 0.32);
    const beamGeo = new THREE.BoxGeometry(14.2, 0.38, 0.45);
    const gantryMat = new THREE.MeshStandardMaterial({ color: '#111824', metalness: 0.75, roughness: 0.3 });
    disposables.push(pillarGeo, beamGeo, gantryMat);

    for (const g of gantryMeta) {
      for (const side of [-1, 1]) {
        const pillar = new THREE.Mesh(pillarGeo, gantryMat);
        pillar.position.set(side * 6.7, 4.8, g.z);
        scene.add(pillar);
      }
      const beam = new THREE.Mesh(beamGeo, gantryMat);
      beam.position.set(0, 9.5, g.z);
      scene.add(beam);

      const gTex = makeGantryTexture(g.text, g.color);
      const gBannerGeo = new THREE.PlaneGeometry(8.8, 1.1);
      const gBannerMat = new THREE.MeshBasicMaterial({ map: gTex, side: THREE.DoubleSide });
      const gBanner = new THREE.Mesh(gBannerGeo, gBannerMat);
      gBanner.position.set(0, 8.75, g.z);
      scene.add(gBanner);
      disposables.push(gTex, gBannerGeo, gBannerMat);
    }

    // Build all 9 Distinct Cyberpunk Event Buildings
    interface BuildingNode {
      event: CyberEvent;
      index: number;
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      beacon: THREE.Mesh;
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
      const xPos = sideSign * 10.2;
      const zPos = ev.streetZ;

      const group = new THREE.Group();
      group.position.set(xPos, 0, zPos);

      const facadeTex = makeBuildingFacadeTexture(ev.accentHex);
      const baseMat = new THREE.MeshStandardMaterial({
        color: '#101826',
        map: facadeTex,
        metalness: 0.55,
        roughness: 0.38,
      });
      const darkTrimMat = new THREE.MeshStandardMaterial({
        color: '#080c14',
        metalness: 0.75,
        roughness: 0.3,
      });
      const accentMat = new THREE.MeshBasicMaterial({ color: ev.accentHex });
      const secMat = new THREE.MeshBasicMaterial({ color: ev.secondaryHex });
      const auraMat = new THREE.MeshBasicMaterial({
        color: ev.accentHex,
        transparent: true,
        opacity: 0.22,
      });
      disposables.push(facadeTex, baseMat, darkTrimMat, accentMat, secMat, auraMat);

      // Unique architecture per event archetype
      const mainH =
        ev.archetype === 'monolith-spire' || ev.archetype === 'apex-citadel'
          ? 12.6
          : ev.archetype === 'ctf-arena' || ev.archetype === 'holo-auditorium'
          ? 9.4
          : 7.8;

      const bodyGeo = new THREE.BoxGeometry(5.6, mainH, 5.2);
      const body = new THREE.Mesh(bodyGeo, baseMat);
      body.position.set(0, mainH / 2 + 0.32, 0);
      group.add(body);
      disposables.push(bodyGeo);

      // Archetype-specific upper structure
      if (ev.archetype === 'monolith-spire' || ev.archetype === 'apex-citadel') {
        const spireGeo = new THREE.ConeGeometry(1.5, 4.8, 4);
        const spire = new THREE.Mesh(spireGeo, darkTrimMat);
        spire.position.set(0, mainH + 2.7, 0);
        spire.rotation.y = Math.PI / 4;
        group.add(spire);
        disposables.push(spireGeo);
      } else if (ev.archetype === 'academy-dome' || ev.archetype === 'holo-auditorium') {
        const domeGeo = new THREE.CylinderGeometry(2.1, 2.5, 1.8, 12);
        const dome = new THREE.Mesh(domeGeo, darkTrimMat);
        dome.position.set(0, mainH + 1.2, 0);
        group.add(dome);
        const ringGeo = new THREE.TorusGeometry(2.2, 0.08, 8, 32);
        const ring = new THREE.Mesh(ringGeo, accentMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, mainH + 2.1, 0);
        group.add(ring);
        disposables.push(domeGeo, ringGeo);
      } else if (ev.archetype === 'vault-bunker') {
        const doorGeo = new THREE.CylinderGeometry(1.7, 1.7, 0.5, 16);
        const door = new THREE.Mesh(doorGeo, secMat);
        door.rotation.z = Math.PI / 2;
        door.position.set(-sideSign * 2.75, 2.3, 0);
        group.add(door);
        disposables.push(doorGeo);
      } else if (ev.archetype === 'neon-stage') {
        const archGeo = new THREE.TorusGeometry(2.4, 0.14, 8, 24, Math.PI);
        const arch = new THREE.Mesh(archGeo, accentMat);
        arch.rotation.y = Math.PI / 2;
        arch.position.set(-sideSign * 2.8, 2.5, 0);
        group.add(arch);
        disposables.push(archGeo);
      } else {
        const roofGeo = new THREE.BoxGeometry(3.8, 1.4, 3.6);
        const roof = new THREE.Mesh(roofGeo, darkTrimMat);
        roof.position.set(0, mainH + 1.0, 0);
        group.add(roof);
        disposables.push(roofGeo);
      }

      // Neon vertical corner ribs facing the street
      for (const zOff of [-2.45, 2.45]) {
        const ribGeo = new THREE.BoxGeometry(0.14, mainH, 0.14);
        const rib = new THREE.Mesh(ribGeo, accentMat);
        rib.position.set(-sideSign * 2.82, mainH / 2 + 0.32, zOff);
        group.add(rib);
        disposables.push(ribGeo);
      }

      // Glowing Storefront Portal facing the street
      const portalGeo = new THREE.PlaneGeometry(3.4, 2.7);
      const portalMat = new THREE.MeshBasicMaterial({
        color: ev.accentHex,
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
      });
      const portal = new THREE.Mesh(portalGeo, portalMat);
      portal.position.set(-sideSign * 2.84, 1.85, 0);
      portal.rotation.y = (-sideSign * Math.PI) / 2;
      group.add(portal);
      disposables.push(portalGeo, portalMat);

      // Cantilevered Neon Sign Assembly — placed completely clear of the building wall (x = -sideSign * 3.85)
      // so neither left-side nor right-side titles ever clip into the facade!
      const signGroup = new THREE.Group();
      signGroup.position.set(-sideSign * 3.85, 5.15, 0);
      signGroup.rotation.y = sideSign * (-Math.PI / 2 + 0.26);

      const signTex = makeNeonSignTexture(ev, maxAnisotropy);
      const signGeo = new THREE.PlaneGeometry(4.6, 1.72);
      const signMat = new THREE.MeshBasicMaterial({
        map: signTex,
        side: THREE.DoubleSide,
      });
      const sign = new THREE.Mesh(signGeo, signMat);
      sign.position.set(0, 0, 0.08);
      signGroup.add(sign);

      // Sleek 3D backing housing behind the sign face
      const backingGeo = new THREE.BoxGeometry(4.76, 1.88, 0.14);
      const backing = new THREE.Mesh(backingGeo, darkTrimMat);
      backing.position.set(0, 0, -0.02);
      signGroup.add(backing);

      group.add(signGroup);
      disposables.push(signTex, signGeo, signMat, backingGeo);

      // Steel support struts connecting sign back to the building facade
      const strutGeo = new THREE.BoxGeometry(1.15, 0.12, 0.12);
      for (const zOff of [-1.2, 1.2]) {
        const strut = new THREE.Mesh(strutGeo, darkTrimMat);
        strut.position.set(-sideSign * 3.3, 5.15, zOff);
        group.add(strut);
      }
      disposables.push(strutGeo);

      // Wet street neon reflection puddle in front of building
      const puddleGeo = new THREE.PlaneGeometry(4.6, 4.4);
      const puddle = new THREE.Mesh(puddleGeo, auraMat);
      puddle.rotation.x = -Math.PI / 2;
      puddle.position.set(-sideSign * 5.6, 0.03, 0);
      group.add(puddle);
      disposables.push(puddleGeo);

      // Floating holographic diamond interaction indicator above building
      const beaconGeo = new THREE.OctahedronGeometry(0.45, 0);
      const beacon = new THREE.Mesh(beaconGeo, accentMat);
      beacon.position.set(-sideSign * 1.4, mainH + 2.8, 0);
      group.add(beacon);
      disposables.push(beaconGeo);

      // Invisible generous raycast hit target (includes cantilevered sign)
      const hitGeo = new THREE.BoxGeometry(7.2, mainH + 3, 6.2);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.set(-sideSign * 0.6, (mainH + 2) / 2, 0);
      hitMesh.userData = { eventId: ev.id, index };
      group.add(hitMesh);
      hitMeshes.push(hitMesh);
      disposables.push(hitGeo, hitMat);

      // Point light illuminating street & sign
      const spotLight = new THREE.PointLight(ev.accentHex, 18, 20);
      spotLight.position.set(-sideSign * 4.8, 4.6, 0.6);
      group.add(spotLight);

      scene.add(group);

      buildingNodes.push({
        event: ev,
        index,
        group,
        hitMesh,
        beacon,
        auraMat,
        spotLight,
        focusX: -sideSign * 2.1,
        focusZ: zPos + 10.4,
        lookX: sideSign * 6.4,
        lookZ: zPos - 0.3,
      });
    });

    // Distant skyline silhouettes at street end
    const backdropMat = new THREE.MeshStandardMaterial({ color: '#070b12', roughness: 0.7 });
    disposables.push(backdropMat);
    for (let i = 0; i < 9; i++) {
      const h = 18 + (i % 4) * 7;
      const geo = new THREE.BoxGeometry(6, h, 6);
      const mesh = new THREE.Mesh(geo, backdropMat);
      mesh.position.set(-24 + i * 6, h / 2, -48 - (i % 3) * 4);
      scene.add(mesh);
      disposables.push(geo);
    }

    // Rain particles
    const rainCount = 700;
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (Math.random() - 0.5) * 30;
      rainPos[i * 3 + 1] = Math.random() * 24;
      rainPos[i * 3 + 2] = 32 - Math.random() * 82;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    const rainMat = new THREE.PointsMaterial({
      color: '#7ef3ff',
      size: 0.12,
      transparent: true,
      opacity: 0.45,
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
        dragYawRef.current = Math.max(-2.6, Math.min(2.6, dragYawRef.current - dx * 0.008));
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
            dragYawRef.current = 0;
            setFocusedIndex(hit.index);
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

    // Smooth camera state
    const currentCamPos = new THREE.Vector3(2.1, 3.8, 28.4);
    const currentLookAt = new THREE.Vector3(-6.4, 3.9, 17.7);
    let lastTime = performance.now();
    let rafId = 0;

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const targetNode = buildingNodes[focusedIdxRef.current] || buildingNodes[0];
      const desiredPos = new THREE.Vector3(
        targetNode.focusX + dragYawRef.current,
        3.8,
        targetNode.focusZ
      );
      const desiredLook = new THREE.Vector3(
        targetNode.lookX + dragYawRef.current * 0.65,
        3.9,
        targetNode.lookZ
      );

      const lerpAlpha = 1 - Math.exp(-5.5 * dt);
      currentCamPos.lerp(desiredPos, lerpAlpha);
      currentLookAt.lerp(desiredLook, lerpAlpha);
      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      buildingNodes.forEach((node) => {
        const isActive = node.index === focusedIdxRef.current;
        const isHover = hoveredIdRef.current === node.event.id;

        if (!pausedRef.current) {
          node.beacon.rotation.y += dt * (isActive || isHover ? 2.8 : 1.1);
          node.beacon.position.y += Math.sin(now * 0.003 + node.index) * 0.004;
        }

        node.spotLight.intensity = isActive ? 30 : isHover ? 24 : 14;
        node.auraMat.opacity = isActive ? 0.45 : isHover ? 0.35 : 0.16;
      });

      if (!pausedRef.current) {
        const pos = rainGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < rainCount; i++) {
          let y = pos.getY(i) - 16 * dt;
          if (y < 0) y = 24;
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
  }, [cityMode]);

  const activeEvent = CYBER_EVENTS[focusedIndex] || CYBER_EVENTS[0];
  const hoveredEvent = hoveredId
    ? CYBER_EVENTS.find((e) => e.id === hoveredId) ?? null
    : null;

  const stepFocus = (delta: number) => {
    dragYawRef.current = 0;
    setFocusedIndex((prev) => (prev + delta + CYBER_EVENTS.length) % CYBER_EVENTS.length);
  };

  return (
    <section
      id="cyber-city"
      className="ck-city-section"
      aria-label="Interactive Cyberpunk City"
      onKeyDown={(e) => {
        if (cityMode !== '3d-city') return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepFocus(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepFocus(-1);
        }
      }}
    >
      <div className="ck-container">
        <div className="ck-city-header">
          <div>
            <p className="ck-section-kicker ck-mono">
              <Compass size={14} aria-hidden="true" />
              <span>INTERACTIVE SECTOR-07 NAVIGATION</span>
            </p>
            <h2 className="ck-section-title ck-display">
              EXPLORE THE CYBERPUNK CITY
            </h2>
            <p className="ck-section-lead">
              Navigate the rain-soaked neon district. Focus any of the 9 event buildings to inspect its mission dossier, or click directly to enter.
            </p>
          </div>

          <div className="ck-city-mode-switch" role="tablist" aria-label="City exploration mode">
            <button
              type="button"
              role="tab"
              aria-selected={cityMode === '3d-city'}
              className={`ck-mode-btn ck-mono ${cityMode === '3d-city' ? 'is-active' : ''}`}
              onClick={() => setCityMode('3d-city')}
            >
              <Eye size={15} aria-hidden="true" />
              <span>3D Neon District (9 Zones)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={cityMode === 'alley-walk'}
              className={`ck-mode-btn ck-mono ${cityMode === 'alley-walk' ? 'is-active' : ''}`}
              onClick={() => setCityMode('alley-walk')}
            >
              <Footprints size={15} aria-hidden="true" />
              <span>Underground Alley Walk</span>
            </button>
          </div>
        </div>

        {cityMode === 'alley-walk' ? (
          <AlleyWalkExplorer onSelectEvent={onEnterEvent} motionPaused={motionPaused} />
        ) : (
          <div className="ck-city-viewport-wrap">
            {!webglFailed ? (
              <div ref={mountRef} className="ck-city-canvas-mount" />
            ) : (
              <div className="ck-city-fallback">
                <img src="/assets/alley-poster.jpg" alt="Cyberpunk District" />
              </div>
            )}

            {/* Top HUD Info Strip */}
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
                <span>DRAG TO LOOK • ARROWS / CLICK BUILDING TO ENTER</span>
              </div>
            </div>

            {/* Active Building HUD Overlay Card — docks opposite the building so signs stay 100% clear */}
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
              <h3 className="ck-focus-title ck-display">{activeEvent.title}</h3>
              <p className="ck-focus-building ck-mono">{activeEvent.buildingName}</p>
              <p className="ck-focus-desc">{activeEvent.shortDesc}</p>
              <div className="ck-focus-venue ck-mono">
                <MapPin size={14} aria-hidden="true" />
                <span>{activeEvent.venue} • {activeEvent.time}</span>
              </div>
              <div className="ck-focus-actions">
                <button
                  type="button"
                  className="ck-btn ck-btn-cyan"
                  onClick={() => onEnterEvent(activeEvent.id)}
                >
                  <span>Enter Location</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <div className="ck-step-btns">
                  <button
                    type="button"
                    className="ck-step-btn"
                    onClick={() => stepFocus(-1)}
                    aria-label="Previous location"
                  >
                    <ArrowLeft size={17} />
                  </button>
                  <button
                    type="button"
                    className="ck-step-btn"
                    onClick={() => stepFocus(1)}
                    aria-label="Next location"
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </aside>

            {/* Bottom Interactive Sector Dock */}
            <div className="ck-sector-dock" role="navigation" aria-label="City district buildings">
              {CYBER_EVENTS.map((ev, idx) => {
                const active = idx === focusedIndex;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    className={`ck-dock-chip ck-mono ${active ? 'is-active' : ''}`}
                    style={{ '--chip-accent': ev.accentHex } as React.CSSProperties}
                    onClick={() => {
                      dragYawRef.current = 0;
                      setFocusedIndex(idx);
                    }}
                  >
                    <span className="ck-dock-num">{ev.order}</span>
                    <span className="ck-dock-name">{ev.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
