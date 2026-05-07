"use client";
import { useEffect, useRef, useState } from "react";

export default function DownloadPage() {
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const logRef = useRef(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("/api/logs");
        setLogs(await res.json());
      } catch {}
    };
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [logs]);

  const handleDelete = async () => {
    if (!window.confirm("Delete all logs and data? This cannot be undone.")) return;
    try {
      const res = await fetch("/api/deleteData", { method: "DELETE" });
      const r = await res.json();
      alert(r.message);
      setLogs([]);
    } catch { alert("Failed to delete."); }
  };

  const handleDownload = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/download");
      if (!res.ok) throw new Error();
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "data.xlsx";
      document.body.appendChild(a); a.click();
      document.body.removeChild(a); URL.revokeObjectURL(url);
    } catch { console.error("Download error"); }
    finally { setLoading(false); }
  };

  return (
    <div className="page-enter h-[87vh] glass overflow-y-auto no-scrollbar p-6 flex flex-col gap-5">
      <div className="z-base">
        <h1 className="text-2xl font-700 mb-1" style={{ fontWeight: 700, color: "var(--text-primary)" }}>Data Management</h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          View live logs, export sensor data as Excel, or clear stored records.
        </p>
      </div>

      {/* Log terminal */}
      <div className="z-base">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full" style={{ background: "#22c55e", boxShadow: "0 0 6px rgba(34,197,94,0.5)" }} />
          <p className="text-xs font-600 uppercase tracking-widest" style={{ color: "var(--text-muted)", fontWeight: 600 }}>System Log</p>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>({logs.length} entries)</span>
        </div>
        <div
          ref={logRef}
          className="log-terminal no-scrollbar overflow-y-auto p-4"
          style={{ height: "260px" }}
        >
          {logs.length > 0 ? (
            logs.map((log, i) => (
              <div key={i} className="mb-1.5 flex gap-3 items-start">
                <span className="text-xs flex-shrink-0" style={{ color: "#60a5fa", fontFamily: "monospace" }}>
                  {log.timestamp || "—"}
                </span>
                <span className="text-xs" style={{ color: "#94a3b8", fontFamily: "monospace" }}>{log.message}</span>
              </div>
            ))
          ) : (
            <p className="text-xs" style={{ color: "#475569", fontFamily: "monospace" }}>No logs available...</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 flex-wrap z-base">
        <div className="glass flex-1 p-4" style={{ minWidth: 200 }}>
          <p className="text-sm font-600 mb-1" style={{ color: "var(--text-primary)", fontWeight: 600 }}>Export Data</p>
          <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>Download all sensor readings as an Excel spreadsheet.</p>
          <button onClick={handleDownload} disabled={loading} className="btn-primary w-full">
            {loading ? "Exporting..." : "↓ Download Excel"}
          </button>
        </div>
        <div className="glass flex-1 p-4" style={{ minWidth: 200 }}>
          <p className="text-sm font-600 mb-1" style={{ color: "var(--text-primary)", fontWeight: 600 }}>Clear Records</p>
          <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>Permanently delete all stored logs and sensor data.</p>
          <button onClick={handleDelete} className="btn-danger w-full">
            ✕ Delete All Data
          </button>
        </div>
      </div>
    </div>
  );
}
