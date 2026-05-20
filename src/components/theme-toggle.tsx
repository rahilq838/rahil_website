"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

// SSR-safe "have we mounted" — returns false on the server, true on the client,
// without setState-in-effect (which the React-19 lint flags).
const SSR_NOOP = () => () => {};
function useMounted() {
  return useSyncExternalStore(
    SSR_NOOP,
    () => true,
    () => false,
  );
}

export function ThemeToggle({
  className = "",
}: {
  className?: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <button
      type="button"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`flex h-7 min-w-7 items-center justify-center rounded px-1.5 text-[12px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] ${className}`}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" fill="#ffc66d" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="12"
          y1="3"
          x2="12"
          y2="6"
          stroke="#ffc66d"
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${deg} 12 12)`}
        />
      ))}
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
        fill="#56a8f5"
      />
    </svg>
  );
}
