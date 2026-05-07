"use client";

import { useEffect, useRef, useState } from "react";

const sensorColor = {
  temperature: { bg: "rgba(255,149,0,0.12)", border: "rgba(255,149,0,0.35)", dot: "#ff9500", text: "#ff9500" },
  vibration:   { bg: "rgba(234,179,8,0.12)",  border: "rgba(234,179,8,0.35)",  dot: "#ca8a04", text: "#ca8a04" },
  mq2:         { bg: "rgba(37,99,235,0.1)",   border: "rgba(37,99,235,0.25)",  dot: "#2563eb", text: "#2563eb" },
  flame:       { bg: "rgba(255,59,48,0.12)",  border: "rgba(255,59,48,0.35)",  dot: "#ff3b30", text: "#ff3b30" },
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = containerRef.current.scrollHeight;
  }, [alerts]);

  const fetchAlerts = async () => {
    try {
      const res = await fetch("/api/alerts");
      setAlerts(await res.json());
    } catch {}
  };

  const clearAlerts = async () => {
    try {
      await fetch("/api/alerts", { method: "DELETE" });
      setAlerts([]);
    } catch {}
  };

  return (
    <div className="page-enter h-[87vh] glass overflow-hidden flex flex-col p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4 z-base">
        <div>
          <h1 className="text-2xl font-700 mb-1" style={{ fontWeight: 700, color: "var(--text-primary)" }}>Threshold Alerts</h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Sensor threshold breach log — {alerts.length} event{alerts.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button onClick={clearAlerts} className="btn-danger flex items-center gap-2">
          <span>✕</span> Clear All
        </button>
      </div>

      {/* List */}
      <div ref={containerRef} className="flex-1 overflow-y-auto no-scrollbar space-y-2 pr-1">
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 gap-3">
            <div className="text-3xl">✅</div>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>No alerts — all sensors within range</p>
          </div>
        ) : (
          alerts.map((alert, i) => {
            const c = sensorColor[alert.sensor] || { bg: "rgba(100,116,139,0.1)", border: "rgba(100,116,139,0.2)", dot: "#64748b", text: "#64748b" };
            return (
              <div
                key={i}
                className="alert-card"
                style={{
                  background: `linear-gradient(135deg, var(--glass-bg), ${c.bg})`,
                  borderColor: c.border,
                  padding: "14px 16px",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c.dot, boxShadow: `0 0 8px ${c.dot}60` }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-700 uppercase tracking-wider" style={{ color: c.text, fontWeight: 700 }}>
                        {alert.sensor}
                      </span>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {new Date(alert.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{alert.message}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-700" style={{ color: "#ff3b30", fontWeight: 700 }}>
                      {alert.value}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      / {alert.threshold}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
