"use client";

import { useEffect, useState } from "react";

import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/theme-toggle";

const TABS = [
  { id: "top", file: "hero.dart" },
  { id: "about", file: "about.dart" },
  { id: "experience", file: "experience.dart" },
  { id: "projects", file: "projects.dart" },
  { id: "skills", file: "skills.dart" },
  { id: "education", file: "education.dart" },
  { id: "contact", file: "contact.dart" },
];

export function IdeChrome() {
  const [activeId, setActiveId] = useState("top");
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const sections = TABS.map((t) => ({
      id: t.id,
      el: document.getElementById(t.id),
    })).filter((s): s is { id: string; el: HTMLElement } => !!s.el);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0.1, 0.5, 0.9] },
    );

    sections.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const t0 = performance.now();
    const id = window.setInterval(
      () => setElapsed(Math.floor((performance.now() - t0) / 1000)),
      1000,
    );
    return () => window.clearInterval(id);
  }, []);

  // VS Code palette — Dark+ when dark, Light+ when light.
  const titleBar = "bg-[#dddddd]/90 dark:bg-[#3c3c3c]/90";
  const menuBar = "bg-[#f3f3f3]/90 dark:bg-[#3c3c3c]/90";
  const toolbar = "bg-[#f3f3f3]/85 dark:bg-[#252526]/90";
  const tabBar = "bg-[#ececec]/85 dark:bg-[#2d2d2d]/90";
  const editorBg = "bg-white/82 dark:bg-[#1e1e1e]/82";
  const barBorder = "border-[#bcbcbc]/40 dark:border-black/50";
  const textBase = "text-[#383a42] dark:text-[#cccccc]";
  const textMuted = "text-[#6b6f76] dark:text-[#858585]";

  return (
    <>
      {/* TOP — title bar + menu + toolbar + tabs */}
      <div className="fixed inset-x-0 top-0 z-40 select-none font-mono text-[12px]">
        {/* Title bar */}
        <div className={`flex h-7 items-center gap-3 px-3 backdrop-blur-md border-b ${titleBar} ${barBorder}`}>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className={`text-[11px] truncate ${textMuted}`}>
            rahil_portfolio &nbsp;[main]&nbsp;—&nbsp;~/projects/rahil_portfolio&nbsp;—&nbsp;Visual Studio Code
          </div>
        </div>

        {/* Menu strip — VS Code menu items */}
        <div className={`flex h-6 items-center gap-4 px-3 text-[11px] backdrop-blur-md border-b ${menuBar} ${textBase} ${barBorder}`}>
          {[
            "File",
            "Edit",
            "Selection",
            "View",
            "Go",
            "Run",
            "Terminal",
            "Help",
          ].map((m) => (
            <span key={m} className="hover:opacity-100 opacity-80 cursor-default">
              {m}
            </span>
          ))}
        </div>

        {/* Run toolbar (Flutter run + device picker, in VS Code-style) */}
        <div className={`flex h-9 items-center gap-2 px-3 backdrop-blur-md border-b ${toolbar} ${barBorder}`}>
          <IconBtn>≡</IconBtn>
          <Divider />
          <DeviceDropdown />
          <Divider />
          <RunBtn />
          <IconBtn title="Debug">🐞</IconBtn>
          <IconBtn title="Hot reload">⚡</IconBtn>
          <IconBtn title="Stop">■</IconBtn>
          <div className="ml-auto flex items-center gap-2">
            <IconBtn title="Source Control">⑂</IconBtn>
            <IconBtn title="Extensions">▦</IconBtn>
            <IconBtn title="Search">⌕</IconBtn>
            <ThemeToggle />
            <IconBtn title="Settings">⚙</IconBtn>
          </div>
        </div>

        {/* Editor tabs */}
        <div className={`flex h-9 items-end gap-px px-1 backdrop-blur-md border-b overflow-x-auto ${tabBar} ${barBorder}`}>
          {TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                className={`flex h-7 items-center gap-2 px-3 text-[11px] whitespace-nowrap border-r border-[#bcbcbc]/30 dark:border-black/30 transition-colors ${
                  isActive
                    ? "bg-white dark:bg-[#1e1e1e] text-[#1a1d22] dark:text-white border-t-2 border-t-[#007acc] dark:border-t-[#0a84ff]"
                    : "bg-transparent text-[#6b6f76] dark:text-[#858585] hover:text-[#1a1d22] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.04]"
                }`}
              >
                <FileIcon />
                <span>{tab.file}</span>
                <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-[#007acc] dark:bg-[#0a84ff]" : "bg-[#9a9ea7] dark:bg-[#5e6370]"}`} />
              </a>
            );
          })}
          <div className={`ml-auto flex items-center pr-2 text-[10px] ${textMuted}`}>
            ~/lib/{TABS.find((t) => t.id === activeId)?.file ?? "main.dart"}
          </div>
        </div>

        {/* Editor area editor padding background — match VS Code editor under tabs */}
        <div className={`h-0 ${editorBg}`} />
      </div>

      {/* BOTTOM — iconic VS Code blue status bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 select-none font-mono text-[11px]">
        <div className="flex h-6 items-center gap-3 px-3 bg-[#007acc]/95 text-white backdrop-blur-md border-t border-black/30">
          <span className="flex items-center gap-1.5">
            <BranchIcon />
            <span>main</span>
          </span>
          <Divider light />
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5ee08a] shadow-[0_0_6px_#5ee08a]" />
            <span>Flutter ready · {profile.skills.Mobile.length} mobile skills</span>
          </span>
          <Divider light />
          <span>{profile.location.split(",")[0]}</span>
          <div className="ml-auto flex items-center gap-3">
            <span>uptime {fmtElapsed(elapsed)}</span>
            <Divider light />
            <span>Ln 63, Col 11</span>
            <span>LF</span>
            <span>UTF-8</span>
            <span>4 spaces</span>
            <span>Dart</span>
            <BellIcon />
          </div>
        </div>
      </div>
    </>
  );
}

function fmtElapsed(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}m ${r.toString().padStart(2, "0")}s`;
}

function IconBtn({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <button
      title={title}
      className="flex h-7 min-w-7 items-center justify-center rounded px-1.5 text-[12px] text-[#383a42] dark:text-[#cccccc] hover:bg-black/[0.06] dark:hover:bg-white/[0.06]"
    >
      {children}
    </button>
  );
}

function Divider({ light }: { light?: boolean } = {}) {
  return (
    <span
      className={`h-3 w-px ${light ? "bg-white/30" : "bg-black/15 dark:bg-[#3c3c3c]"}`}
    />
  );
}

function DeviceDropdown() {
  return (
    <button className="flex h-7 items-center gap-2 rounded px-2 text-[11px] text-[#383a42] dark:text-[#cccccc] hover:bg-black/[0.05] dark:hover:bg-white/[0.05] border border-transparent hover:border-black/10 dark:hover:border-white/10">
      <span className="text-[10px]">📱</span>
      <span>Pixel 8 Pro · API 34</span>
      <span className="text-[#6b6f76] dark:text-[#858585]">▾</span>
    </button>
  );
}

function RunBtn() {
  return (
    <button className="flex h-7 items-center gap-1.5 rounded bg-[#007acc] dark:bg-[#0a84ff] hover:bg-[#0086e0] dark:hover:bg-[#1a8eff] px-2.5 text-[11px] font-medium text-white">
      <span>▶</span>
      <span>main.dart</span>
    </button>
  );
}

function FileIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" className="text-[#54c5f8]">
      <path d="M3 2h7l3 3v9a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" fill="currentColor" opacity="0.9" />
      <path d="M10 2v3h3" stroke="#0b1a25" strokeWidth="0.6" fill="none" />
    </svg>
  );
}

function BranchIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
      <circle cx="4" cy="3" r="1.6" fill="white" />
      <circle cx="4" cy="13" r="1.6" fill="white" />
      <circle cx="12" cy="6" r="1.6" fill="white" />
      <path d="M4 4.6v6.8M4 8c0-2 1-3 3-3h3" stroke="white" strokeWidth="0.9" fill="none" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 1.5a3 3 0 0 0-3 3v3.4l-1.2 2H12.2L11 8V4.5a3 3 0 0 0-3-3zM6.5 12.5a1.5 1.5 0 0 0 3 0"
        stroke="white"
        strokeWidth="1.1"
        fill="none"
      />
    </svg>
  );
}
