"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type RebarService = "detailing" | "takeoff" | "estimation" | "boq";

const SERVICE_COLOR: Record<RebarService, number> = {
  detailing: 0xff5a36,
  takeoff: 0x38bdf8,
  estimation: 0xfacc15,
  boq: 0x34d399,
};

function roundedRectPoints(width: number, depth: number, radius: number) {
  const hw = width / 2;
  const hd = depth / 2;
  const r = Math.min(radius, hw, hd);
  const points: THREE.Vector3[] = [];
  const edge = (x0: number, z0: number, x1: number, z1: number) => {
    const steps = 5;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      points.push(new THREE.Vector3(x0 + (x1 - x0) * t, 0, z0 + (z1 - z0) * t));
    }
  };
  const arc = (cx: number, cz: number, a0: number, a1: number) => {
    const steps = 6;
    for (let i = 1; i <= steps; i += 1) {
      const t = a0 + ((a1 - a0) * i) / steps;
      points.push(new THREE.Vector3(cx + Math.cos(t) * r, 0, cz + Math.sin(t) * r));
    }
  };

  edge(-hw + r, -hd, hw - r, -hd);
  arc(hw - r, -hd + r, -Math.PI / 2, 0);
  edge(hw, -hd + r, hw, hd - r);
  arc(hw - r, hd - r, 0, Math.PI / 2);
  edge(hw - r, hd, -hw + r, hd);
  arc(-hw + r, hd - r, Math.PI / 2, Math.PI);
  edge(-hw, hd - r, -hw, -hd + r);
  arc(-hw + r, -hd + r, Math.PI, Math.PI * 1.5);
  return points;
}

type CageProps = {
  activeService: RebarService;
};

export function RebarCageCanvas({ activeService }: CageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const serviceRef = useRef(activeService);

  useEffect(() => {
    serviceRef.current = activeService;
  }, [activeService]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(2.15, 1.55, 2.85);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const cage = new THREE.Group();
    scene.add(cage);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const steel = new THREE.MeshStandardMaterial({
      color: 0x9aa6b2,
      metalness: 0.82,
      roughness: 0.32,
    });
    const highlight = new THREE.MeshStandardMaterial({
      color: SERVICE_COLOR[serviceRef.current],
      emissive: SERVICE_COLOR[serviceRef.current],
      emissiveIntensity: 0.55,
      metalness: 0.45,
      roughness: 0.28,
    });
    materials.push(steel, highlight);

    const verticals: Array<[number, number]> = [
      [-0.3, -0.18],
      [-0.1, -0.18],
      [0.1, -0.18],
      [0.3, -0.18],
      [-0.3, 0.18],
      [-0.1, 0.18],
      [0.1, 0.18],
      [0.3, 0.18],
    ];
    const barGeo = new THREE.CylinderGeometry(0.036, 0.036, 2.2, 12);
    geometries.push(barGeo);
    verticals.forEach(([x, z]) => {
      const bar = new THREE.Mesh(barGeo, steel);
      bar.position.set(x, 1.16, z);
      cage.add(bar);
    });

    const stirrupGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(roundedRectPoints(0.8, 0.54, 0.08), true, "catmullrom", 0.08),
      80,
      0.02,
      8,
      true,
    );
    geometries.push(stirrupGeo);
    for (let i = 0; i < 9; i += 1) {
      const tie = new THREE.Mesh(stirrupGeo, highlight);
      tie.position.y = 0.18 + i * 0.24;
      cage.add(tie);
    }

    const alongX = new THREE.CylinderGeometry(0.028, 0.028, 1.75, 8);
    const alongZ = new THREE.CylinderGeometry(0.028, 0.028, 1.28, 8);
    geometries.push(alongX, alongZ);
    for (let i = 0; i < 6; i += 1) {
      const bar = new THREE.Mesh(alongX, highlight);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, 0.03, -0.52 + i * 0.208);
      cage.add(bar);
    }
    for (let i = 0; i < 7; i += 1) {
      const bar = new THREE.Mesh(alongZ, highlight);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(-0.72 + i * 0.24, 0.086, 0);
      cage.add(bar);
    }

    const slabGeo = new THREE.BoxGeometry(1.95, 0.1, 1.45);
    geometries.push(slabGeo);
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x152033,
      transparent: true,
      opacity: 0.35,
      roughness: 0.92,
      metalness: 0.04,
    });
    materials.push(slabMat);
    const slab = new THREE.Mesh(slabGeo, slabMat);
    slab.position.y = -0.06;
    cage.add(slab);

    scene.add(new THREE.HemisphereLight(0xe7f2ff, 0x102033, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.55);
    key.position.set(4, 6, 3);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fd8ff, 0.7);
    rim.position.set(-4, 2, -3);
    scene.add(rim);
    const glow = new THREE.PointLight(SERVICE_COLOR[serviceRef.current], 8, 7);
    glow.position.set(0.2, 1.2, 1.4);
    scene.add(glow);

    const target = new THREE.Color(SERVICE_COLOR[serviceRef.current]);
    let tiltX = 0;
    let tiltY = 0;
    let aimX = 0;
    let aimY = 0;
    let spin = 0.4;
    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      const inside = Math.abs(nx) <= 1 && Math.abs(ny) <= 1;
      aimY = inside ? nx * 0.42 : 0;
      aimX = inside ? ny * 0.22 : 0;
    };
    const onPointerLeave = () => {
      aimX = 0;
      aimY = 0;
    };

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);
    resize();

    const tick = () => {
      frame = window.requestAnimationFrame(tick);
      target.setHex(SERVICE_COLOR[serviceRef.current]);
      highlight.color.lerp(target, 0.08);
      highlight.emissive.lerp(target, 0.08);
      glow.color.lerp(target, 0.08);
      tiltX += (aimX - tiltX) * 0.07;
      tiltY += (aimY - tiltY) * 0.07;
      spin += 0.0045;
      cage.rotation.x = tiltX;
      cage.rotation.y = spin + tiltY;
      camera.lookAt(0, 0.95, 0);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      host.replaceChildren();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  return <div ref={hostRef} className="krh-canvas" aria-hidden="true" />;
}
