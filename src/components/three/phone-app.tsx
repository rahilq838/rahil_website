"use client";

import { useEffect, useState } from "react";

import { profile } from "@/data/profile";

const APP_W = 270;
const APP_H = 580;

type Variant = "ios" | "samsung";

type Tokens = {
  bg: string;
  text: string;
  iconColor: string;
  surface: string;
  surfaceBorder: string;
  activeBg: string;
  activeBorder: string;
  chipBg: string;
  chipText: string;
  navBg: string;
  navBorder: string;
  homeBar: string;
  accent: string;
  accent2: string;
  cornerRadius: number;
  innerShadow: string;
};

const IOS_TOKENS: Tokens = {
  bg: "linear-gradient(180deg, #0f1024 0%, #15163a 35%, #0b0c1f 100%)",
  text: "#e9ecff",
  iconColor: "#e9ecff",
  surface: "rgba(255,255,255,0.05)",
  surfaceBorder: "rgba(255,255,255,0.06)",
  activeBg: "linear-gradient(135deg, rgba(124,92,255,0.35), rgba(25,211,255,0.18))",
  activeBorder: "rgba(124,92,255,0.6)",
  chipBg: "rgba(255,255,255,0.07)",
  chipText: "#cfd2ff",
  navBg: "rgba(8, 9, 22, 0.72)",
  navBorder: "rgba(255,255,255,0.06)",
  homeBar: "rgba(255,255,255,0.45)",
  accent: "#7c5cff",
  accent2: "#19d3ff",
  cornerRadius: 28,
  innerShadow: "inset 0 0 60px rgba(124,92,255,0.25)",
};

const SAMSUNG_TOKENS: Tokens = {
  bg: "linear-gradient(180deg, #f5f7fb 0%, #eef0f6 60%, #e6e8ef 100%)",
  text: "#1a1d22",
  iconColor: "#1a1d22",
  surface: "rgba(255,255,255,0.85)",
  surfaceBorder: "rgba(20,30,60,0.08)",
  activeBg: "linear-gradient(135deg, rgba(91,124,255,0.18), rgba(25,180,230,0.08))",
  activeBorder: "rgba(91,124,255,0.55)",
  chipBg: "rgba(20,30,60,0.06)",
  chipText: "#2a3050",
  navBg: "rgba(255,255,255,0.85)",
  navBorder: "rgba(20,30,60,0.08)",
  homeBar: "rgba(20,30,60,0.45)",
  accent: "#5b7cff",
  accent2: "#19b4e6",
  cornerRadius: 24,
  innerShadow: "inset 0 0 40px rgba(91,124,255,0.10)",
};

export function PhoneApp({ variant = "ios" }: { variant?: Variant } = {}) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1400);
    return () => clearInterval(id);
  }, []);

  const t = variant === "samsung" ? SAMSUNG_TOKENS : IOS_TOKENS;

  const items: Array<{ name: string; sub: string; color: string }> = [
    ...profile.projects.map((p) => ({
      name: p.name,
      sub: (p.tags ?? []).join(" · "),
      color: t.accent,
    })),
    { name: "Pulse Tracker", sub: "Flutter · Riverpod · Hive", color: t.accent2 },
    { name: "Mocha Notes", sub: "Flutter · Drift · Material 3", color: "#ffb84d" },
    { name: "GeoTrail", sub: "Android · Kotlin · Maps", color: "#5ee08a" },
    { name: "Inventory Lite", sub: "Flutter · Supabase", color: "#ff7ab6" },
  ];

  const active = tick % items.length;
  const time = "9:41";

  return (
    <div
      style={{
        width: APP_W,
        height: APP_H,
        background: t.bg,
        borderRadius: t.cornerRadius,
        overflow: "hidden",
        fontFamily:
          "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto",
        color: t.text,
        position: "relative",
        boxShadow: t.innerShadow,
      }}
    >
      {/* Status bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 22px 6px",
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 0.2,
        }}
      >
        <span>{time}</span>
        <span style={{ display: "flex", gap: 5, alignItems: "center" }}>
          <Bars color={t.iconColor} />
          <Wifi color={t.iconColor} />
          <Battery color={t.iconColor} />
        </span>
      </div>

      {/* App bar */}
      <div style={{ padding: "22px 18px 6px" }}>
        <div style={{ fontSize: 11, opacity: 0.6, fontWeight: 600 }}>
          PORTFOLIO
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>
          {profile.name.split(" ")[0]}&apos;s Work
        </div>
        <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>
          Flutter · Android · Mobile
        </div>
      </div>

      {/* Stats chips */}
      <div style={{ display: "flex", gap: 8, padding: "12px 18px 4px" }}>
        <Chip label="4+ yrs" tokens={t} />
        <Chip label="Flutter" highlight tokens={t} />
        <Chip label="Android" tokens={t} />
      </div>

      {/* List */}
      <div
        style={{
          marginTop: 10,
          padding: "0 12px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {items.slice(0, 5).map((it, i) => {
          const isActive = i === active % 5;
          return (
            <div
              key={it.name}
              style={{
                background: isActive ? t.activeBg : t.surface,
                border: `1px solid ${isActive ? t.activeBorder : t.surfaceBorder}`,
                borderRadius: 14,
                padding: "10px 12px",
                display: "flex",
                gap: 10,
                alignItems: "center",
                transition: "all 320ms ease",
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 9,
                  background: `linear-gradient(135deg, ${it.color}, rgba(0,0,0,0.4))`,
                  boxShadow: `0 4px 12px ${it.color}55`,
                  flexShrink: 0,
                }}
              />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {it.name}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    opacity: 0.7,
                    marginTop: 2,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {it.sub}
                </div>
              </div>
              <div
                style={{
                  fontSize: 16,
                  opacity: isActive ? 1 : 0.4,
                  color: isActive ? t.accent2 : t.text,
                }}
              >
                ›
              </div>
            </div>
          );
        })}
      </div>

      {/* FAB */}
      <div
        style={{
          position: "absolute",
          right: 16,
          bottom: 68,
          width: 48,
          height: 48,
          borderRadius: 14,
          background: `linear-gradient(135deg, ${t.accent} 0%, ${t.accent2} 100%)`,
          boxShadow: `0 10px 30px ${t.accent}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          fontWeight: 300,
          color: "#fff",
        }}
      >
        +
      </div>

      {/* Bottom nav */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 56,
          background: t.navBg,
          backdropFilter: "blur(10px)",
          borderTop: `1px solid ${t.navBorder}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          padding: "0 14px",
        }}
      >
        <NavDot label="Home" active tokens={t} />
        <NavDot label="Search" tokens={t} />
        <NavDot label="Inbox" tokens={t} />
        <NavDot label="Me" tokens={t} />
      </div>

      {/* Home indicator */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: 5,
          width: 90,
          height: 4,
          borderRadius: 99,
          background: t.homeBar,
        }}
      />
    </div>
  );
}

function Chip({
  label,
  highlight,
  tokens,
}: {
  label: string;
  highlight?: boolean;
  tokens: Tokens;
}) {
  return (
    <div
      style={{
        fontSize: 10,
        padding: "5px 9px",
        borderRadius: 99,
        background: highlight
          ? `linear-gradient(135deg, ${tokens.accent}, ${tokens.accent2})`
          : tokens.chipBg,
        color: highlight ? "#fff" : tokens.chipText,
        fontWeight: 600,
        letterSpacing: 0.3,
      }}
    >
      {label}
    </div>
  );
}

function NavDot({
  label,
  active,
  tokens,
}: {
  label: string;
  active?: boolean;
  tokens: Tokens;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        opacity: active ? 1 : 0.45,
        color: tokens.text,
      }}
    >
      <div
        style={{
          width: 5,
          height: 5,
          borderRadius: 99,
          background: active ? tokens.accent2 : "#888",
        }}
      />
      <div style={{ fontSize: 9, fontWeight: 600 }}>{label}</div>
    </div>
  );
}

function Bars({ color }: { color: string }) {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
      <rect x="0" y="6" width="2.5" height="4" rx="0.8" fill={color} />
      <rect x="3.8" y="4" width="2.5" height="6" rx="0.8" fill={color} />
      <rect x="7.6" y="2" width="2.5" height="8" rx="0.8" fill={color} />
      <rect x="11.4" y="0" width="2.5" height="10" rx="0.8" fill={color} />
    </svg>
  );
}

function Wifi({ color }: { color: string }) {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
      <path d="M7 9.5L9 7.5C7.9 6.4 6.1 6.4 5 7.5L7 9.5Z" fill={color} />
      <path
        d="M7 5.5C9.2 5.5 11.2 6.4 12.7 7.9L14 6.6C12.1 4.7 9.6 3.5 7 3.5C4.4 3.5 1.9 4.7 0 6.6L1.3 7.9C2.8 6.4 4.8 5.5 7 5.5Z"
        fill={color}
      />
    </svg>
  );
}

function Battery({ color }: { color: string }) {
  return (
    <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
      <rect x="0.5" y="0.5" width="16" height="9" rx="2" stroke={color} />
      <rect x="2" y="2" width="11" height="6" rx="1" fill="#5ee08a" />
      <rect x="17.5" y="3" width="2" height="4" rx="0.6" fill={color} />
    </svg>
  );
}
