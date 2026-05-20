"use client";

import { RoundedBox } from "@react-three/drei";

// Phone dimensions (world units)
const W = 2.4;
const H = 5.0;
const D = 0.28;

export function Phone() {
  // Wrap so the BACK of the phone faces the camera by default — the user wants
  // back-only (no screen UI). Keyframes' rotations apply on top of this.
  return (
    <group rotation={[0, Math.PI, 0]}>
      {/* Frame / body */}
      <RoundedBox
        args={[W, H, D]}
        radius={0.32}
        smoothness={6}
        creaseAngle={0.4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#1a1a1f"
          metalness={0.85}
          roughness={0.28}
        />
      </RoundedBox>

      {/* Glossy back glass — slightly raised */}
      <RoundedBox
        args={[W - 0.04, H - 0.04, D + 0.005]}
        radius={0.3}
        smoothness={6}
        position={[0, 0, -0.001]}
      >
        <meshPhysicalMaterial
          color="#0a0a12"
          metalness={0.5}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </RoundedBox>

      {/* Camera bump — large square island on the back */}
      <RoundedBox
        args={[0.95, 0.95, 0.1]}
        radius={0.18}
        smoothness={4}
        position={[-W / 2 + 0.7, H / 2 - 0.75, -D / 2 - 0.05]}
      >
        <meshStandardMaterial color="#0f0f12" metalness={0.85} roughness={0.35} />
      </RoundedBox>
      {/* Three camera lenses inside the bump */}
      {[
        [-0.22, 0.22],
        [0.22, 0.22],
        [-0.22, -0.22],
      ].map(([dx, dy], i) => (
        <mesh
          key={i}
          position={[-W / 2 + 0.7 + dx, H / 2 - 0.75 + dy, -D / 2 - 0.105]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.13, 0.13, 0.04, 24]} />
          <meshStandardMaterial color="#020208" metalness={0.95} roughness={0.18} />
        </mesh>
      ))}
      {/* Flash dot */}
      <mesh position={[-W / 2 + 0.7 + 0.22, H / 2 - 0.75 - 0.22, -D / 2 - 0.103]}>
        <circleGeometry args={[0.065, 24]} />
        <meshStandardMaterial
          color="#f9f4d2"
          emissive="#fff7c8"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Apple-style logo cutout (subtle) — centered on the back */}
      <mesh position={[0, 0.3, -D / 2 - 0.003]}>
        <circleGeometry args={[0.28, 32]} />
        <meshStandardMaterial
          color="#1f1f24"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* Side buttons (visible from back-perspective on left/right edges) */}
      <RoundedBox args={[0.05, 0.55, 0.12]} radius={0.02} position={[W / 2 + 0.015, 0.5, 0]}>
        <meshStandardMaterial color="#16161a" metalness={0.9} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.05, 0.4, 0.12]} radius={0.02} position={[-W / 2 - 0.015, 0.85, 0]}>
        <meshStandardMaterial color="#16161a" metalness={0.9} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.05, 0.4, 0.12]} radius={0.02} position={[-W / 2 - 0.015, 0.35, 0]}>
        <meshStandardMaterial color="#16161a" metalness={0.9} roughness={0.3} />
      </RoundedBox>
    </group>
  );
}
