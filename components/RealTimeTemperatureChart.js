"use client";

import { useEffect, useState, useContext } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS, LineElement, CategoryScale, LinearScale,
  PointElement, Title, Tooltip, Legend,
} from "chart.js";
import annotationPlugin from "chartjs-plugin-annotation";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { ToastContext } from "@/app/layout";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend, annotationPlugin, ChartDataLabels);

const THRESHOLD = 60;

const thresholdPlugin = {
  id: "thresholdLine",
  beforeDraw(chart) {
    const { ctx, chartArea, scales } = chart;
    if (!chartArea) return;
    const y = scales.y.getPixelForValue(THRESHOLD);
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "rgba(255,59,48,0.7)";
    ctx.lineWidth = 1.5;
    ctx.moveTo(chartArea.left, y);
    ctx.lineTo(chartArea.right, y);
    ctx.stroke();
    ctx.restore();
  },
};

export default function RealTimeTemperatureChart() {
  const [data_, setData] = useState([]);
  const [timestamps, setTimestamps] = useState([]);
  const [current, setCurrent] = useState(0);
  const [dark, setDark] = useState(false);
  const { showToast } = useContext(ToastContext);
  const alerted = useState(false);

  useEffect(() => {
    const check = () => setDark(document.documentElement.classList.contains("dark"));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const fetch_ = async () => {
      try {
        const res = await fetch("/api/serial");
        const d = await res.json();
        const val = d.temperature;
        setData(p => [...p.slice(-29), val]);
        setTimestamps(p => [...p.slice(-29), new Date().toLocaleTimeString()]);
        setCurrent(val);
        if (val > THRESHOLD && !alerted[0]) {
          alerted[0] = true;
          showToast({ title: "Temp Warning", message: `Temperature ${val.toFixed(1)}°C exceeds ${THRESHOLD}°C`, type: "warning" });
          setTimeout(() => { alerted[0] = false; }, 8000);
        }
      } catch {}
    };
    const interval = setInterval(fetch_, 100);
    return () => clearInterval(interval);
  }, []);

  const warn = current > THRESHOLD;
  const gridColor = dark ? "rgba(96,165,250,0.07)" : "rgba(100,116,139,0.1)";
  const tickColor = dark ? "#64748b" : "#475569";
  const titleColor = dark ? "#f1f5f9" : "#0f172a";
  const labelColor = dark ? "#94a3b8" : "#475569";

  return (
    <div className={`${warn ? "glass_red" : "glass"} card-3d flex flex-col p-3 w-[99%] h-[99%]`}>
      <div className="flex items-center justify-between mb-1 z-base">
        <div>
          <p className="text-xs font-600 uppercase tracking-widest" style={{ color: "var(--text-muted)", fontWeight: 600 }}>Temperature (LM35)</p>
          <p className="text-2xl font-700" style={{ fontWeight: 700, color: warn ? "#ff9500" : "var(--text-primary)", lineHeight: 1.1 }}>
            {typeof current === "number" ? current.toFixed(1) : "0.0"}<span className="text-sm" style={{ color: "var(--text-muted)" }}>°C</span>
          </p>
        </div>
        <span className="text-xs px-2 py-1 rounded-lg font-600" style={{ background: warn ? "rgba(255,149,0,0.12)" : "rgba(37,99,235,0.1)", color: warn ? "#ff9500" : "var(--accent)", fontWeight: 600 }}>
          {warn ? "⚠ HOT" : "● Normal"}
        </span>
      </div>
      <div className="flex-1 z-base">
        <Line
          data={{
            labels: timestamps,
            datasets: [{
              label: "Temperature",
              data: data_,
              borderColor: warn ? "rgba(255,149,0,0.9)" : "rgba(234,179,8,0.9)",
              backgroundColor: warn ? "rgba(255,149,0,0.08)" : "rgba(234,179,8,0.07)",
              borderWidth: 2,
              pointRadius: 0,
              pointHoverRadius: 4,
              tension: 0.4,
              fill: true,
            }],
          }}
          options={{
            animation: false,
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              title: { display: false },
              datalabels: { display: false },
              tooltip: {
                backgroundColor: dark ? "rgba(15,23,42,0.9)" : "rgba(255,255,255,0.9)",
                titleColor, bodyColor: labelColor,
                borderColor: "var(--glass-border)", borderWidth: 1, cornerRadius: 10,
                callbacks: { label: ctx => ` ${typeof ctx.raw === "number" ? ctx.raw.toFixed(1) : ctx.raw}°C` },
              },
            },
            scales: {
              x: { ticks: { display: false }, grid: { color: gridColor }, border: { display: false } },
              y: { min: 0, max: 100, ticks: { color: tickColor, stepSize: 20, font: { size: 11 } }, grid: { color: gridColor }, border: { display: false } },
            },
          }}
          plugins={[thresholdPlugin]}
        />
      </div>
    </div>
  );
}
