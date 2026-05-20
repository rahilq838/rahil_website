"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Keyframe = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
};

// Indexed by section (hero, about, experience, projects, skills, education, contact).
// Scales bumped ~30% so the phone reads clearly through the IDE chrome + glass.
const KEYFRAMES: Keyframe[] = [
  { position: [1.8, 0.0, 0.2], rotation: [-0.05, -0.35, 0.05], scale: 1.3 },
  { position: [-2.4, 0.2, -0.3], rotation: [0.05, 0.45, -0.08], scale: 1.25 },
  { position: [2.4, -0.2, -0.1], rotation: [-0.1, -0.55, 0.12], scale: 1.25 },
  { position: [0, 0.1, 1.0], rotation: [-0.18, 0.0, 0], scale: 1.35 },
  { position: [-2.0, 0, -0.2], rotation: [0.05, 0.6, -0.1], scale: 1.2 },
  { position: [2.2, 0.3, -0.4], rotation: [0.0, -0.5, 0.1], scale: 1.2 },
  { position: [0, -0.2, 0.6], rotation: [-0.06, 0.0, 0], scale: 1.35 },
];

const SECTION_COUNT = KEYFRAMES.length;

function smooth(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

const tmpPos = new THREE.Vector3();
const tmpEuler = new THREE.Euler();
const tmpQuat = new THREE.Quaternion();
const tmpTargetQuat = new THREE.Quaternion();

export function ScrollChoreographer({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null!);
  const parallax = useRef({ x: 0, y: 0 });
  const parallaxTarget = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      parallaxTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      parallaxTarget.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    // Scroll progress → [0, SECTION_COUNT - 1]
    const max =
      document.documentElement.scrollHeight - window.innerHeight;
    const raw = max > 0 ? window.scrollY / max : 0;
    const p = smooth(raw) * (SECTION_COUNT - 1);
    const i = Math.min(Math.floor(p), SECTION_COUNT - 2);
    const t = p - i;
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];

    tmpPos.set(
      THREE.MathUtils.lerp(a.position[0], b.position[0], t),
      THREE.MathUtils.lerp(a.position[1], b.position[1], t),
      THREE.MathUtils.lerp(a.position[2], b.position[2], t),
    );
    tmpEuler.set(
      THREE.MathUtils.lerp(a.rotation[0], b.rotation[0], t),
      THREE.MathUtils.lerp(a.rotation[1], b.rotation[1], t),
      THREE.MathUtils.lerp(a.rotation[2], b.rotation[2], t),
    );
    const targetScale = THREE.MathUtils.lerp(a.scale, b.scale, t);

    // Smooth parallax follow
    const pk = 1 - Math.pow(0.01, dt);
    parallax.current.x += (parallaxTarget.current.x - parallax.current.x) * pk;
    parallax.current.y += (parallaxTarget.current.y - parallax.current.y) * pk;
    tmpPos.x += parallax.current.x * 0.25;
    tmpPos.y += parallax.current.y * 0.2;
    tmpEuler.y += parallax.current.x * 0.15;
    tmpEuler.x += -parallax.current.y * 0.1;

    // Idle float — gentle bob and yaw on top of the target
    const time = performance.now() / 1000;
    tmpPos.y += Math.sin(time * 0.8) * 0.05;
    tmpEuler.z += Math.sin(time * 0.6) * 0.03;

    // Critically-damped lerp toward target
    const k = 1 - Math.pow(0.0015, dt);
    group.current.position.lerp(tmpPos, k);
    tmpTargetQuat.setFromEuler(tmpEuler);
    group.current.quaternion.copy(
      tmpQuat.copy(group.current.quaternion).slerp(tmpTargetQuat, k),
    );
    const ns = THREE.MathUtils.lerp(group.current.scale.x, targetScale, k);
    group.current.scale.setScalar(ns);

    // Camera drift on scroll for depth (mutate via R3F state — canonical pattern)
    const cam = state.camera;
    const camTargetZ = 8 - smooth(raw) * 0.6;
    cam.position.z += (camTargetZ - cam.position.z) * k;
    cam.lookAt(0, 0, 0);
  });

  return <group ref={group}>{children}</group>;
}
