"use client";

import { Suspense, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload, Sparkles, Stars } from "@react-three/drei";
import { useTheme } from "next-themes";

import { Cosmos } from "./cosmos";
import { DeviceMorph } from "./device-morph";
import { Laptop } from "./laptop";
import { Phone } from "./phone";
import { PhoneSamsung } from "./phone-samsung";
import { ScrollChoreographer } from "./scroll-choreographer";

const SSR_NOOP = () => () => {};
function useMounted() {
  return useSyncExternalStore(
    SSR_NOOP,
    () => true,
    () => false,
  );
}

export function SceneBackdrop() {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  // Default to dark on the server to match SSR HTML.
  const isDark = mounted ? resolvedTheme !== "light" : true;

  const bg = isDark
    ? "radial-gradient(120% 80% at 70% 10%, oklch(0.22 0.08 280) 0%, oklch(0.13 0.04 270) 35%, oklch(0.08 0.02 260) 65%, oklch(0.05 0 0) 100%)"
    : "radial-gradient(120% 80% at 70% 10%, oklch(0.96 0.04 230) 0%, oklch(0.93 0.05 220) 35%, oklch(0.89 0.04 210) 65%, oklch(0.82 0.03 240) 100%)";

  return (
    <div
      aria-hidden
      suppressHydrationWarning
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ background: bg }}
    >
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 6.5], fov: 38 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={isDark ? 0.55 : 0.95} />
          <directionalLight
            position={[6, 8, 6]}
            intensity={isDark ? 1.4 : 1.8}
            color={isDark ? "#dbe7ff" : "#fff7e6"}
          />
          <pointLight
            position={[-6, -2, -4]}
            intensity={isDark ? 1.8 : 0.6}
            color={isDark ? "#7c5cff" : "#a8c8ff"}
          />
          <pointLight
            position={[5, -3, -2]}
            intensity={isDark ? 1.3 : 0.5}
            color={isDark ? "#19d3ff" : "#ffd6a8"}
          />
          {/* Rim light from behind to silhouette the phone better */}
          <spotLight
            position={[0, 4, -3]}
            angle={0.7}
            penumbra={0.5}
            intensity={isDark ? 1.2 : 0.6}
            color={isDark ? "#a0b8ff" : "#ffffff"}
          />

          <Stars
            radius={60}
            depth={40}
            count={isDark ? 1800 : 600}
            factor={3}
            saturation={0}
            fade
            speed={0.6}
          />

          <Sparkles
            count={isDark ? 60 : 35}
            scale={[10, 6, 6]}
            size={isDark ? 2.5 : 4}
            speed={0.4}
            opacity={isDark ? 0.7 : 0.5}
            color={isDark ? "#9bbcff" : "#ffc878"}
          />

          <Cosmos isDark={isDark} />

          <ScrollChoreographer>
            <DeviceMorph
              phone={isDark ? <Phone /> : <PhoneSamsung />}
              laptop={<Laptop variant={isDark ? "dark" : "light"} />}
            />
          </ScrollChoreographer>

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
