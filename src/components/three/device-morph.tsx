"use client";

import { type ReactNode, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Laptop is canted forward slightly so the user sees the keyboard + open screen
// instead of an edge-on profile.
const LAPTOP_TILT = new THREE.Euler(-0.32, 0, 0);
const LAPTOP_TILT_QUAT = new THREE.Quaternion().setFromEuler(LAPTOP_TILT);

// When the laptop first appears it's rotated 90° around Y (pure side profile),
// and rotates to face the camera by the bottom of the page.
const LAPTOP_ENTRY_START = 0.55;
const LAPTOP_ENTRY_END = 0.95;
const LAPTOP_Y_FROM = Math.PI / 2; // sideways
const LAPTOP_Y_TO = 0; // face-on

// Re-usable scratch objects (avoid per-frame allocations).
const scratchInv = new THREE.Quaternion();
const scratchYaw = new THREE.Quaternion();
const scratchTarget = new THREE.Quaternion();
const scratchYawEuler = new THREE.Euler();

/**
 * DeviceMorph renders two children (phone, laptop) side-by-side and crossfades
 * between them by scaling each. Also:
 *  - Cancels parent rotation on the laptop so it doesn't inherit the choreographer's
 *    playful per-keyframe tilts (which look great on a phone but slanted on a laptop).
 *  - Rotates the laptop from a pure side profile to face-on as scroll progresses,
 *    so it "enters sideways and opens up" to face the user.
 */
export function DeviceMorph({
  phone,
  laptop,
  morphStart = 0.35,
  morphEnd = 0.6,
}: {
  phone: ReactNode;
  laptop: ReactNode;
  morphStart?: number;
  morphEnd?: number;
}) {
  const phoneRef = useRef<THREE.Group>(null!);
  const laptopRef = useRef<THREE.Group>(null!);

  useFrame((_, dt) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const raw = max > 0 ? window.scrollY / max : 0;
    const t = smoothstep(morphStart, morphEnd, raw);

    const targetPhone = 1 - t;
    const targetLaptop = t;

    const k = 1 - Math.pow(0.001, dt);

    if (phoneRef.current) {
      const s = THREE.MathUtils.lerp(phoneRef.current.scale.x, targetPhone, k);
      phoneRef.current.scale.setScalar(s);
      phoneRef.current.visible = s > 0.01;
    }

    if (laptopRef.current) {
      const s = THREE.MathUtils.lerp(laptopRef.current.scale.x, targetLaptop, k);
      laptopRef.current.scale.setScalar(s);
      laptopRef.current.visible = s > 0.01;

      // Cancel parent rotation, apply base tilt, then add scroll-driven yaw so
      // the laptop enters sideways and rotates to face the camera.
      const entry = smoothstep(LAPTOP_ENTRY_START, LAPTOP_ENTRY_END, raw);
      const yaw = THREE.MathUtils.lerp(LAPTOP_Y_FROM, LAPTOP_Y_TO, entry);
      scratchYawEuler.set(0, yaw, 0);
      scratchYaw.setFromEuler(scratchYawEuler);

      const parent = laptopRef.current.parent;
      if (parent) {
        scratchInv.copy(parent.quaternion).invert();
        // local = inv(parent) * tilt * yaw  →  world = tilt * yaw
        scratchTarget.copy(scratchInv).multiply(LAPTOP_TILT_QUAT).multiply(scratchYaw);
        laptopRef.current.quaternion.slerp(scratchTarget, k);
      }
    }
  });

  return (
    <>
      <group ref={phoneRef}>{phone}</group>
      <group ref={laptopRef} scale={0}>
        {laptop}
      </group>
    </>
  );
}
