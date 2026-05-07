import React from "react";

const sensors = [
  { name: "Flame Sensor", image: "/Flame_Sensor.jpg", color: "#ff3b30", emoji: "🔥", info: [
    "Detects presence of fire or flame via infrared radiation",
    "Analog signal output with ~60° detection angle",
    "Short-range detection, ideal for safety systems",
    "Fast response time under 100ms",
  ]},
  { name: "MQ2 Gas Sensor", image: "/MQ2-GasSensor.jpg", color: "#2563eb", emoji: "💨", info: [
    "Detects LPG, smoke, methane, and flammable gases",
    "Analog output for real-time gas concentration",
    "Requires 24h warm-up for accurate calibration",
    "Wide sensitivity range, low power consumption",
  ]},
  { name: "Ultrasonic Sensor", image: "/ultasonic_sensor.jpg", color: "#8b5cf6", emoji: "📡", info: [
    "Non-contact distance measurement via ultrasound",
    "Effective range from 2cm to several meters",
    "Used for people counting and obstacle detection",
    "~15ms response, accurate in most environments",
  ]},
  { name: "Vibration Sensor", image: "/vibrationSensor.jpg", color: "#f59e0b", emoji: "〰", info: [
    "Detects mechanical vibration and movement",
    "Piezoelectric technology for high sensitivity",
    "Real-time data on disturbances and resonance",
    "Ideal for equipment fault detection",
  ]},
  { name: "Temperature Sensor", image: "/Temp Sensor.jpg", color: "#22c55e", emoji: "🌡", info: [
    "LM35 — 10mV/°C linear analog output",
    "Range: −55°C to +150°C with ±0.5°C accuracy",
    "No external calibration required",
    "Used in thermal monitoring and HVAC systems",
  ]},
];

function SensorCard({ sensor }) {
  return (
    <div className="sensor-card p-5 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4 z-base">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg flex-shrink-0"
          style={{ background: `${sensor.color}18`, border: `1px solid ${sensor.color}30` }}
        >
          {sensor.emoji}
        </div>
        <h3 className="text-base font-700" style={{ fontWeight: 700, color: "var(--text-primary)" }}>
          {sensor.name}
        </h3>
      </div>

      <div
        className="rounded-xl overflow-hidden mb-4 z-base"
        style={{ height: 140, background: "rgba(0,0,0,0.04)", border: "1px solid var(--glass-border)" }}
      >
        <img src={sensor.image} alt={sensor.name} className="w-full h-full object-contain p-2" />
      </div>

      <ul className="flex-1 flex flex-col gap-2 z-base">
        {sensor.info.map((point, i) => (
          <li key={i} className="flex gap-2 items-start">
            <span className="flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-xs mt-0.5"
              style={{ background: `${sensor.color}18`, color: sensor.color }}>›</span>
            <span className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 pt-3 z-base" style={{ borderTop: "1px solid var(--glass-border)" }}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: sensor.color, boxShadow: `0 0 6px ${sensor.color}60` }} />
          <span className="text-xs font-600" style={{ color: sensor.color, fontWeight: 600 }}>ESP32 Node Active</span>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className="page-enter h-[87vh] overflow-y-auto no-scrollbar pb-2">
      <div className="mb-3 pt-1 px-1">
        <h1 className="text-xl font-700" style={{ fontWeight: 700, color: "var(--text-primary)" }}>Sensor Reference</h1>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>All sensors connected via ESP32 nodes over MQTT</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {sensors.map((s, i) => <SensorCard key={i} sensor={s} />)}
      </div>
    </div>
  );
}
