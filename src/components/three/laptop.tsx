"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

// Laptop dimensions (world units).
const B_W = 4.6;
const B_H = 0.18;
const B_D = 3.2;
const L_W = 4.6;
const L_H = 2.9;
const L_T = 0.14;

// Lid open angle (degrees) scroll bounds.
const LID_OPEN_START = 0.55; // closed at this scroll progress
const LID_OPEN_END = 0.98; // fully open by this scroll progress
const MIN_OPEN_DEG = 0; // closed
const MAX_OPEN_DEG = 110; // fully open

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function Laptop({ variant = "dark" }: { variant?: "dark" | "light" } = {}) {
  const bodyColor = variant === "dark" ? "#2f3138" : "#c8ccd2";
  const bodyRoughness = variant === "dark" ? 0.4 : 0.35;
  const screenColor = "#06070b";
  const keyboardColor = variant === "dark" ? "#16181d" : "#e3e5ea";
  const accent = variant === "dark" ? "#56a8f5" : "#3b82f6";

  const hingeY = B_H / 2;
  const hingeZ = -B_D / 2;

  // Lid hinge group ref — its X rotation is driven each frame from scroll position.
  const lidHingeRef = useRef<THREE.Group>(null!);

  useFrame((_, dt) => {
    if (!lidHingeRef.current) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const raw = max > 0 ? window.scrollY / max : 0;
    const openProgress = smoothstep(LID_OPEN_START, LID_OPEN_END, raw);
    const targetOpenDeg = THREE.MathUtils.lerp(MIN_OPEN_DEG, MAX_OPEN_DEG, openProgress);
    const targetRad = -targetOpenDeg * Math.PI / 180;

    // Smoothly damp toward the target to avoid jitter on rapid scroll.
    const k = 1 - Math.pow(0.001, dt);
    lidHingeRef.current.rotation.x =
      lidHingeRef.current.rotation.x + (targetRad - lidHingeRef.current.rotation.x) * k;
  });

  return (
    <group>
      {/* Base / palmrest */}
      <RoundedBox args={[B_W, B_H, B_D]} radius={0.06} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={bodyColor} metalness={0.78} roughness={bodyRoughness} />
      </RoundedBox>

      {/* Keyboard well */}
      <mesh position={[0, B_H / 2 + 0.001, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[B_W - 0.5, B_D - 1.2]} />
        <meshStandardMaterial color={keyboardColor} metalness={0.2} roughness={0.7} />
      </mesh>

      <KeyGrid variant={variant} />

      {/* Trackpad */}
      <RoundedBox
        args={[1.9, 0.005, 1.0]}
        radius={0.03}
        smoothness={3}
        position={[0, B_H / 2 + 0.003, B_D / 2 - 0.7]}
      >
        <meshStandardMaterial
          color={variant === "dark" ? "#22252c" : "#dde0e6"}
          metalness={0.5}
          roughness={0.45}
        />
      </RoundedBox>

      {/* Hinge mount group at the back-top edge of the base */}
      <group position={[0, hingeY, hingeZ]}>
        {/* Rotation group — animated. Starts at rotation.x = 0 (lid flat-closed). */}
        <group ref={lidHingeRef}>
          {/* Lid sits ABOVE the hinge in the local (closed-state) frame. */}
          <RoundedBox
            args={[L_W, L_H, L_T]}
            radius={0.06}
            smoothness={4}
            position={[0, L_H / 2, L_T / 2]}
            castShadow
          >
            <meshStandardMaterial color={bodyColor} metalness={0.78} roughness={bodyRoughness} />
          </RoundedBox>

          {/* Screen surface — on the inner (user-facing) side of the lid */}
          <mesh position={[0, L_H / 2, L_T + 0.001]}>
            <planeGeometry args={[L_W - 0.25, L_H - 0.25]} />
            <meshBasicMaterial color={screenColor} />
          </mesh>

          {/* Status LED hint */}
          <mesh position={[0, 0.1, L_T + 0.002]}>
            <circleGeometry args={[0.025, 24]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
          </mesh>

          {/* Faux IDE window on the screen */}
          <mesh position={[0, L_H / 2, L_T + 0.002]}>
            <planeGeometry args={[L_W - 0.5, L_H - 0.6]} />
            <meshBasicMaterial color={variant === "dark" ? "#0e0f14" : "#1a1d22"} />
          </mesh>
          <mesh position={[0, L_H - 0.35, L_T + 0.003]}>
            <planeGeometry args={[L_W - 0.5, 0.2]} />
            <meshStandardMaterial color={variant === "dark" ? "#1e1f22" : "#22262d"} emissive="#22262d" emissiveIntensity={0.05} />
          </mesh>
          {[-0.35, -0.2, -0.05].map((dx, i) => (
            <mesh key={i} position={[-L_W / 2 + 0.45 + dx, L_H - 0.35, L_T + 0.004]}>
              <circleGeometry args={[0.045, 18]} />
              <meshStandardMaterial
                color={["#ff5f57", "#febc2e", "#28c840"][i]}
                emissive={["#ff5f57", "#febc2e", "#28c840"][i]}
                emissiveIntensity={0.4}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.15, L_T + 0.003]}>
            <planeGeometry args={[L_W - 0.5, 0.06]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.7} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function KeyGrid({ variant }: { variant: "dark" | "light" }) {
  const keyColor = variant === "dark" ? "#2a2d34" : "#f1f3f7";
  const rows = 4;
  const cols = 14;
  const cellW = 0.27;
  const cellH = 0.22;
  const gapX = 0.04;
  const gapY = 0.04;
  const startX = -((cols - 1) * (cellW + gapX)) / 2;
  const startZ = -0.6;

  const keys = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      keys.push(
        <RoundedBox
          key={`${r}-${c}`}
          args={[cellW, 0.025, cellH]}
          radius={0.025}
          smoothness={3}
          position={[
            startX + c * (cellW + gapX),
            B_H / 2 + 0.015,
            startZ + r * (cellH + gapY),
          ]}
        >
          <meshStandardMaterial color={keyColor} metalness={0.3} roughness={0.6} />
        </RoundedBox>,
      );
    }
  }
  return <group>{keys}</group>;
}
