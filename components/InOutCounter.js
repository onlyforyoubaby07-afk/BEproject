"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function InOutCounter() {
  const [inCount, setInCount] = useState(0);
  const [outCount, setOutCount] = useState(0);
  const [total, setTotal] = useState(0);
  const [inFlash, setInFlash] = useState(false);
  const [outFlash, setOutFlash] = useState(false);

  useEffect(() => {
    const fetch_ = async () => {
      try {
        const res = await fetch("/api/serial");
        const d = await res.json();
        if (d.in > inCount) { setInFlash(true); setTimeout(() => setInFlash(false), 500); }
        if (d.out > outCount) { setOutFlash(true); setTimeout(() => setOutFlash(false), 500); }
        setInCount(d.in || 0);
        setOutCount(d.out || 0);
        setTotal(d.totalInside || 0);
      } catch {}
    };
    const interval = setInterval(fetch_, 1000);
    return () => clearInterval(interval);
  }, [inCount, outCount]);

  return (
    <div className="glass card-3d flex flex-col items-center justify-between h-[99%] p-5">
      <div className="text-center z-base">
        <p className="text-xs font-600 uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)", fontWeight: 600 }}>People Counter</p>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>Ultrasonic sensor</p>
      </div>

      {/* Total */}
      <div className="flex flex-col items-center z-base">
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)", fontWeight: 600 }}>Inside</p>
        <AnimatePresence mode="wait">
          <motion.div
            key={total}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            className="counter-number"
          >
            {total}
          </motion.div>
        </AnimatePresence>
        <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>occupants</p>
      </div>

      {/* IN / OUT tubes */}
      <div className="flex gap-6 z-base">
        {/* IN */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs font-700" style={{ color: "#22c55e", fontWeight: 700 }}>IN</p>
          <div
            className="relative w-14 h-40 rounded-3xl flex items-end justify-center overflow-hidden"
            style={{
              background: "rgba(34,197,94,0.06)",
              border: "1px solid rgba(34,197,94,0.2)",
              boxShadow: "inset 0 4px 12px rgba(0,0,0,0.06)",
            }}
          >
            {/* Fill bar */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 rounded-b-3xl"
              animate={{ height: `${Math.min((inCount / 20) * 100, 100)}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              style={{ background: "linear-gradient(180deg, rgba(34,197,94,0.4), rgba(34,197,94,0.15))" }}
            />
            {inFlash && (
              <motion.div
                initial={{ y: 160, scale: 1 }}
                animate={{ y: -10, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute w-8 h-8 rounded-full z-10"
                style={{ background: "#22c55e", boxShadow: "0 0 12px rgba(34,197,94,0.6)" }}
              />
            )}
          </div>
          <motion.p
            key={inCount}
            animate={{ scale: [1.3, 1] }}
            transition={{ duration: 0.3 }}
            className="text-lg font-700"
            style={{ color: "#22c55e", fontWeight: 700 }}
          >
            {inCount}
          </motion.p>
        </div>

        {/* OUT */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs font-700" style={{ color: "#ef4444", fontWeight: 700 }}>OUT</p>
          <div
            className="relative w-14 h-40 rounded-3xl flex items-start justify-center overflow-hidden"
            style={{
              background: "rgba(239,68,68,0.06)",
              border: "1px solid rgba(239,68,68,0.2)",
              boxShadow: "inset 0 4px 12px rgba(0,0,0,0.06)",
            }}
          >
            <motion.div
              className="absolute top-0 left-0 right-0 rounded-t-3xl"
              animate={{ height: `${Math.min((outCount / 20) * 100, 100)}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              style={{ background: "linear-gradient(180deg, rgba(239,68,68,0.15), rgba(239,68,68,0.4))" }}
            />
            {outFlash && (
              <motion.div
                initial={{ y: -10, scale: 1 }}
                animate={{ y: 160, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeIn" }}
                className="absolute w-8 h-8 rounded-full z-10"
                style={{ background: "#ef4444", boxShadow: "0 0 12px rgba(239,68,68,0.6)" }}
              />
            )}
          </div>
          <motion.p
            key={outCount}
            animate={{ scale: [1.3, 1] }}
            transition={{ duration: 0.3 }}
            className="text-lg font-700"
            style={{ color: "#ef4444", fontWeight: 700 }}
          >
            {outCount}
          </motion.p>
        </div>
      </div>

      {/* Footer hint */}
      <p className="text-xs z-base" style={{ color: "var(--text-muted)" }}>Updates every second</p>
    </div>
  );
}
