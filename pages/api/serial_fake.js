import { randomInt } from "crypto";

function vary(value, percentage = 8) {
  const variation = Math.floor((value * percentage) / 100);
  return value + randomInt(-variation, variation + 1);
}

const base = {
  in:              7,
  out:             5,
  totalInside:     2,
  mq2:             450,
  flame:           700,
  vibration:       50,
  temperature:     28,
  surroundingTemp: 30,
  humidity:        65,
  battery_fire:    3.9,
  battery_temp:    3.8,
  battery_counter: 3.7,
};

export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const inVal  = vary(base.in);
  const outVal = vary(base.out);

  res.status(200).json({
    in:              inVal,
    out:             outVal,
    totalInside:     Math.max(0, inVal - outVal),
    mq2:             vary(base.mq2),
    flame:           vary(base.flame),
    vibration:       vary(base.vibration),
    temperature:     parseFloat((base.temperature     + (Math.random() - 0.5) * 2).toFixed(2)),
    surroundingTemp: parseFloat((base.surroundingTemp + (Math.random() - 0.5) * 2).toFixed(2)),
    humidity:        parseFloat((base.humidity        + (Math.random() - 0.5) * 4).toFixed(2)),
    battery_fire:    parseFloat((base.battery_fire    + (Math.random() - 0.5) * 0.08).toFixed(2)),
    battery_temp:    parseFloat((base.battery_temp    + (Math.random() - 0.5) * 0.08).toFixed(2)),
    battery_counter: parseFloat((base.battery_counter + (Math.random() - 0.5) * 0.08).toFixed(2)),
  });
}