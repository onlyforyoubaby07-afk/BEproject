import mqtt from "mqtt";

let latestData = {
  out: 0,
  totalInside: 0,
  mq2: 0,
  flame: 0,
  vibration: 0,
  temperature: 0,
  in: 0,
};

const client = mqtt.connect("mqtt://localhost:1883");

client.on("connect", () => {
  console.log("Connected to MQTT broker");
  client.subscribe("sensor/counter"); // match ESP
});

client.on("message", (topic, message) => {
  try {
    const parsed = JSON.parse(message.toString());

    if (topic === "sensor/counter") {
      // ✅ SAFE updates (preserve 0 values)
      if ("out" in parsed) latestData.out = parsed.out;
      if ("totalInside" in parsed) latestData.totalInside = parsed.totalInside;
      if ("in" in parsed) latestData.in = parsed.in;

      // ✅ MAP ESP keys → API keys
      if ("MQ2" in parsed) latestData.mq2 = parsed.MQ2;
      if ("Flame" in parsed) latestData.flame = parsed.Flame;
      if ("Vibration" in parsed) latestData.vibration = parsed.Vibration;
      if ("Temp" in parsed) latestData.temperature = parsed.Temp;
    }

  } catch (error) {
    console.error("Invalid JSON:", error);
  }
});

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(latestData);
  } else {
    res.status(405).json({ error: "Method Not Allowed" });
  }
}