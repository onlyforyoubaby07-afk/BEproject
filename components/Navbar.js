"use client";

import { useState, useEffect, useContext } from "react";
import { Menu, Sun, Moon } from "lucide-react";
import { ThemeContext } from "@/app/layout";

export default function Navbar({ onToggleSidebar }) {
  const [currentTime, setCurrentTime] = useState("");
  const { dark, toggle } = useContext(ThemeContext);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <nav className="navbar m-2 p-3 pr-5 flex items-center justify-between z-base">
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-xl transition-all hover:bg-white/20 active:scale-95"
        style={{ color: "var(--text-secondary)" }}
      >
        <Menu size={20} />
      </button>

      <div className="flex items-center gap-3">
        <img src="/logo.png" alt="Logo" className="h-7 w-7 rounded-full" />
        <h1 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
          Industrial Fault Monitor
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Live indicator */}
        <div className="stat-pill">
          <div className="stat-pill-dot" />
          <span style={{ color: "var(--text-primary)" }}>Live</span>
        </div>

        {/* Time */}
        <span className="text-sm font-medium tabular-nums" style={{ color: "var(--text-secondary)" }}>
          {currentTime}
        </span>

        {/* Theme toggle */}
        <div className="theme-toggle">
          <button
            className={!dark ? "active" : ""}
            onClick={() => dark && toggle()}
            title="Light mode"
          >
            <Sun size={13} style={{ display: "inline", marginRight: 4 }} />
            Day
          </button>
          <button
            className={dark ? "active" : ""}
            onClick={() => !dark && toggle()}
            title="Dark mode"
          >
            <Moon size={13} style={{ display: "inline", marginRight: 4 }} />
            Night
          </button>
        </div>
      </div>
    </nav>
  );
}
