"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Activity, Bell, Download } from "lucide-react";

const links = [
  { href: "/",         label: "Dashboard",     icon: Home },
  { href: "/Sensors",  label: "Sensors",       icon: Activity },
  { href: "/download", label: "Data Download", icon: Download },
  { href: "/alerts",   label: "Alerts",        icon: Bell },
];

export default function Sidebar({ isOpen }) {
  const pathname = usePathname();

  return (
    <aside
      className="sidebar h-[98vh] my-1.5 ml-2"
      style={{ width: isOpen ? 220 : 68, minWidth: isOpen ? 220 : 68 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 pt-5 pb-6">
        <img src="/logo.png" alt="Logo" className="h-9 w-9 rounded-xl flex-shrink-0" style={{ boxShadow: "0 4px 12px rgba(37,99,235,0.25)" }} />
        {isOpen && (
          <span className="text-xs font-600 leading-tight" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
            Industrial Fault<br />Monitoring System
          </span>
        )}
      </div>

      {isOpen && (
        <div className="px-4 mb-2 text-xs font-600 uppercase tracking-widest" style={{ color: "var(--text-muted)", fontWeight: 600 }}>
          Navigation
        </div>
      )}

      <nav className="px-3 flex flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`nav-link ${active ? "active" : ""}`}
              style={isOpen ? {} : { justifyContent: "center", padding: "10px" }}
              title={!isOpen ? label : undefined}
            >
              <Icon size={18} style={{ flexShrink: 0 }} />
              {isOpen && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom decoration */}
      {isOpen && (
        <div className="absolute bottom-6 left-4 right-4">
          <div className="rounded-xl p-3" style={{ background: "rgba(37,99,235,0.07)", border: "1px solid rgba(37,99,235,0.12)" }}>
            <p className="text-xs font-600" style={{ color: "var(--accent)", fontWeight: 600, marginBottom: 2 }}>ESP32 Nodes</p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>3 devices connected</p>
          </div>
        </div>
      )}
    </aside>
  );
}
