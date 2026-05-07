let latestData = {
    mq2: 0,
    vibration: 0,
    flame: 0,
    temperature: 0,
    in: 0,
    out: 0,
    total: 0,
  };
  
  const ESP32_URL = "http://192.168.0.166/data"; // ✅ REPLACE with your ESP32 IP address
  
  export default async function handler(req, res) {
    if (req.method === "GET") {
      try {
        const response = await fetch(ESP32_URL);
        const data = await response.json();
  
        // Reformat to match old API output exactly
        latestData = {
          mq2: parseInt(data.mq2),
          vibration: parseInt(data.vibration),
          flame: parseInt(data.flame),
          temperature: parseFloat(data.temperature),
          in: parseInt(data.in),
          out: parseInt(data.out),
          total: parseInt(data.total),
        };
  
        res.status(200).json(latestData);
      } catch (error) {
        console.error("ESP32 Fetch Error:", error);
        res.status(500).json({ error: "Failed to fetch from ESP32" });
      }
    } else {
      res.status(405).json({ error: "Method Not Allowed" });
    }
  }
  