"use client";

import { useState, useEffect, createContext, useContext, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const ThemeContext = createContext({ dark: false, toggle: () => {} });
export const ToastContext = createContext({ showToast: () => {} });

export function useTheme() { return useContext(ThemeContext); }
export function useToast() { return useContext(ToastContext); }

let toastId = 0;

export default function RootLayout({ children }) {
  const [dark, setDark] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [toasts, setToasts] = useState([]);

  // Persist theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDark(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // PWA service worker
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js")
        .then(() => console.log("SW registered"))
        .catch(console.error);
    }
  }, []);

  const showToast = useCallback(({ title, message, type = "info" }) => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => dismissToast(id), 4400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.map(t => t.id === id ? { ...t, dismissing: true } : t));
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 320);
  }, []);

  const icons = { danger: "🔴", warning: "🟡", info: "🔵" };

  return (
    <html lang="en" className={dark ? "dark" : ""}>
      <head>
        <meta name="viewport" content="width=1920, user-scalable=yes, initial-scale=0.25" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />
        <link rel="apple-touch-icon" sizes="192x192" href="/icons/icon-192x192.png" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeContext.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
          <ToastContext.Provider value={{ showToast }}>
            <div className="flex min-h-screen relative z-base">
              <Sidebar isOpen={isSidebarOpen} />
              <div className="flex-1 flex flex-col transition-all duration-300 min-w-0">
                <Navbar onToggleSidebar={() => setIsSidebarOpen(p => !p)} />
                <div className="px-2 flex-1">{children}</div>
              </div>
            </div>

            {/* Toast container */}
            <div id="toast-container">
              {toasts.map(t => (
                <div key={t.id} className={`toast ${t.dismissing ? "dismissing" : ""}`}>
                  <div className="toast-header">
                    <div className={`toast-icon ${t.type}`}>{icons[t.type]}</div>
                    <span className="toast-title">{t.title}</span>
                    <button className="toast-close" onClick={() => dismissToast(t.id)}>×</button>
                  </div>
                  <div className="toast-body">{t.message}</div>
                  <div className={`toast-progress ${t.type}`} />
                </div>
              ))}
            </div>
          </ToastContext.Provider>
        </ThemeContext.Provider>
      </body>
    </html>
  );
}
