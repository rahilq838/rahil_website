"use client";

import { RoundedBox } from "@react-three/drei";

const W = 2.35;
const H = 5.05;
const D = 0.26;

export function PhoneSamsung() {
  // Show only the back of the phone (Y-rotated 180° from default).
  return (
    <group rotation={[0, Math.PI, 0]}>
      {/* Phantom-Graphite frame */}
      <RoundedBox
        args={[W, H, D]}
        radius={0.18}
        smoothness={6}
        creaseAngle={0.4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#2c2d34" metalness={0.92} roughness={0.32} />
      </RoundedBox>

      {/* Glass back panel */}
      <RoundedBox
        args={[W - 0.03, H - 0.03, D + 0.005]}
        radius={0.16}
        smoothness={6}
        position={[0, 0, -0.001]}
      >
        <meshPhysicalMaterial
          color="#1d1f26"
          metalness={0.55}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </RoundedBox>

      {/* Vertical 3-lens camera island on the back */}
      <RoundedBox
        args={[0.42, 1.4, 0.08]}
        radius={0.18}
        smoothness={4}
        position={[-W / 2 + 0.45, H / 2 - 1.05, -D / 2 - 0.04]}
      >
        <meshStandardMaterial color="#0a0c12" metalness={0.9} roughness={0.3} />
      </RoundedBox>
      {[0.45, 0, -0.45].map((dy, i) => (
        <mesh
          key={i}
          position={[-W / 2 + 0.45, H / 2 - 1.05 + dy, -D / 2 - 0.085]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.13, 0.13, 0.04, 24]} />
          <meshStandardMaterial color="#020208" metalness={0.95} roughness={0.18} />
        </mesh>
      ))}

      {/* Samsung logo strip — subtle horizontal mark near bottom of back */}
      <mesh position={[0, -H / 2 + 0.4, -D / 2 - 0.005]}>
        <planeGeometry args={[0.8, 0.05]} />
        <meshStandardMaterial color="#5e6370" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Side buttons — Samsung style, both on the right edge */}
      <RoundedBox args={[0.05, 0.55, 0.1]} radius={0.018} position={[W / 2 + 0.013, 0.6, 0]}>
        <meshStandardMaterial color="#a8acb3" metalness={0.95} roughness={0.25} />
      </RoundedBox>
      <RoundedBox args={[0.05, 0.42, 0.1]} radius={0.018} position={[W / 2 + 0.013, 1.25, 0]}>
        <meshStandardMaterial color="#a8acb3" metalness={0.95} roughness={0.25} />
      </RoundedBox>
    </group>
  );
}
