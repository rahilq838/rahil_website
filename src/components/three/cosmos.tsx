"use client";

import { useMemo, useRef } from "react";
import { Billboard, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Inline SVG logos for each tech — kept small + recognizable, rendered to a
// canvas texture below. (Stylized representations, not pixel-perfect brand marks.)
const LOGOS: Record<string, string> = {
  Flutter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <polygon points="40,8 92,8 22,78" fill="#02569B"/>
    <polygon points="62,46 30,78 62,78 92,46" fill="#54C5F8"/>
    <polygon points="62,46 92,46 62,78" fill="#0288D1"/>
  </svg>`,
  Android: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80">
    <line x1="22" y1="6" x2="32" y2="22" stroke="#3DDC84" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="6" x2="68" y2="22" stroke="#3DDC84" stroke-width="3" stroke-linecap="round"/>
    <path d="M14,32 Q14,12 50,12 Q86,12 86,32 L86,56 L14,56 Z" fill="#3DDC84"/>
    <circle cx="32" cy="32" r="4" fill="white"/>
    <circle cx="68" cy="32" r="4" fill="white"/>
  </svg>`,
  Firebase: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 100">
    <path d="M14,80 L26,18 L34,38 L46,8 L56,80 Z" fill="#FFA000"/>
    <path d="M14,80 L56,80 L35,98 Z" fill="#F57C00"/>
    <path d="M26,18 L34,38 L40,26 L35,98 L14,80 Z" fill="#FFCA28"/>
  </svg>`,
  Supabase: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <path d="M55,4 Q53,42 80,54 L55,54 L55,96 Q57,58 30,46 L55,46 Z" fill="#3ECF8E"/>
  </svg>`,
  Windows: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect x="6" y="6" width="42" height="42" fill="#00ADEF"/>
    <rect x="52" y="6" width="42" height="42" fill="#00ADEF"/>
    <rect x="6" y="52" width="42" height="42" fill="#00ADEF"/>
    <rect x="52" y="52" width="42" height="42" fill="#00ADEF"/>
  </svg>`,
  Oracle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 90">
    <ellipse cx="100" cy="45" rx="84" ry="28" fill="none" stroke="#F80000" stroke-width="7"/>
    <text x="100" y="60" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="34" font-weight="900" fill="#F80000">ORACLE</text>
  </svg>`,
  WinUI: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <rect x="8" y="8" width="84" height="84" rx="16" fill="#7F4FFF"/>
    <text x="50" y="62" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="800" fill="white">WinUI</text>
  </svg>`,
  Dart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="44" fill="#00B4AB"/>
    <text x="50" y="70" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="60" font-weight="900" fill="white">D</text>
  </svg>`,
};

type TechBadge = {
  name: keyof typeof LOGOS;
  position: [number, number, number];
  radius: number;
  haloColor: string;
};

const BADGES: TechBadge[] = [
  { name: "Flutter", position: [-22, 9, -38], radius: 1.0, haloColor: "#54c5f8" },
  { name: "Android", position: [24, 11, -42], radius: 1.0, haloColor: "#3ddc84" },
  { name: "Firebase", position: [-26, -10, -44], radius: 0.95, haloColor: "#ffca28" },
  { name: "Supabase", position: [28, -6, -46], radius: 0.95, haloColor: "#3ecf8e" },
  { name: "Windows", position: [-30, -16, -52], radius: 1.1, haloColor: "#00adef" },
  { name: "Oracle", position: [32, -14, -50], radius: 1.05, haloColor: "#f80000" },
  { name: "WinUI", position: [-34, 18, -56], radius: 0.85, haloColor: "#7f4fff" },
  { name: "Dart", position: [34, 20, -58], radius: 0.9, haloColor: "#00b4ab" },
];

// One ambient nebula far in the back — no labels, just depth.
type Galaxy = {
  position: [number, number, number];
  scale: number;
  coreColor: string;
  armColor: string;
  rotation: [number, number, number];
};

const GALAXY: Galaxy = {
  position: [0, 22, -70],
  scale: 9,
  coreColor: "#ffe8c8",
  armColor: "#7c5cff",
  rotation: [0.4, 0.2, 0.15],
};

export function Cosmos({ isDark = true }: { isDark?: boolean }) {
  return (
    <group>
      {BADGES.map((b) => (
        <Float
          key={b.name}
          speed={0.7}
          rotationIntensity={0.15}
          floatIntensity={0.35}
        >
          <TechBadgeMesh badge={b} isDark={isDark} />
        </Float>
      ))}
      <GalaxyMesh {...GALAXY} isDark={isDark} />
    </group>
  );
}

// Convert an inline SVG string to a Three.js CanvasTexture. The image loads
// asynchronously and flips `needsUpdate` once the SVG is rasterized.
function useLogoTexture(svg: string): THREE.Texture | null {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;

    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, size, size);
      // Fit the SVG into the canvas, preserving aspect.
      const ar = img.naturalWidth / img.naturalHeight || 1;
      let w = size;
      let h = size;
      if (ar > 1) h = size / ar;
      else w = size * ar;
      const dx = (size - w) / 2;
      const dy = (size - h) / 2;
      ctx.drawImage(img, dx, dy, w, h);
      tex.needsUpdate = true;
    };
    img.src =
      "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

    return tex;
  }, [svg]);
}

function TechBadgeMesh({ badge, isDark }: { badge: TechBadge; isDark: boolean }) {
  const tex = useLogoTexture(LOGOS[badge.name]);

  return (
    <Billboard follow position={badge.position}>
      {/* Outer soft halo — wider, very transparent */}
      <mesh>
        <circleGeometry args={[badge.radius * 1.7, 48]} />
        <meshBasicMaterial
          color={badge.haloColor}
          transparent
          opacity={isDark ? 0.18 : 0.1}
          depthWrite={false}
        />
      </mesh>
      {/* Inner glow disk */}
      <mesh position={[0, 0, 0.01]}>
        <circleGeometry args={[badge.radius * 1.15, 48]} />
        <meshBasicMaterial
          color={badge.haloColor}
          transparent
          opacity={isDark ? 0.3 : 0.18}
          depthWrite={false}
        />
      </mesh>
      {/* Logo plane on top */}
      {tex && (
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[badge.radius * 1.9, badge.radius * 1.9]} />
          <meshBasicMaterial
            map={tex}
            transparent
            opacity={isDark ? 0.95 : 0.7}
            depthWrite={false}
          />
        </mesh>
      )}
    </Billboard>
  );
}

function GalaxyMesh({
  position,
  scale,
  coreColor,
  armColor,
  rotation,
  isDark,
}: Galaxy & { isDark: boolean }) {
  const ref = useRef<THREE.Group>(null!);
  const opacityScale = isDark ? 0.7 : 0.35;

  const arms = useMemo(() => {
    let s = 0x9e3779b9;
    const rand = () => {
      s |= 0;
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const arr: Array<{ x: number; y: number; z: number; size: number; alpha: number }> = [];
    const count = 90;
    const turns = 2.0;
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 2 * turns;
      const r = t * 1.0;
      arr.push({
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r,
        z: (rand() - 0.5) * 0.05,
        size: THREE.MathUtils.lerp(0.08, 0.02, t),
        alpha: THREE.MathUtils.lerp(0.7, 0.05, t),
      });
      arr.push({
        x: Math.cos(angle + Math.PI) * r,
        y: Math.sin(angle + Math.PI) * r,
        z: (rand() - 0.5) * 0.05,
        size: THREE.MathUtils.lerp(0.08, 0.02, t),
        alpha: THREE.MathUtils.lerp(0.7, 0.05, t),
      });
    }
    return arr;
  }, []);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += 0.025 * dt;
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group ref={ref}>
        <mesh>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshBasicMaterial color={coreColor} transparent opacity={0.9 * opacityScale} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshBasicMaterial color={coreColor} transparent opacity={0.3 * opacityScale} />
        </mesh>
        {arms.map((a, i) => (
          <mesh key={i} position={[a.x, a.y, a.z]}>
            <circleGeometry args={[a.size, 12]} />
            <meshBasicMaterial color={armColor} transparent opacity={a.alpha * opacityScale} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
