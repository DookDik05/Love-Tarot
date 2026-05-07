import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Mock database for now since Firebase setup is having issues
  // Note: We'll still keep the Firebase client code ready
  let readings: any[] = [];

  app.get("/api/readings", (req, res) => {
    res.json(readings);
  });

  app.post("/api/readings", (req, res) => {
    const reading = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString(),
      ip_address: req.ip,
      device_info: req.headers["user-agent"],
    };
    readings.push(reading);
    res.status(201).json(reading);
  });

  app.get("/api/analytics", (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    const todaysReadings = readings.filter(r => r.createdAt.startsWith(today));
    
    // Count card frequencies
    const cardCounts: Record<string, number> = {};
    readings.forEach(r => {
      r.cards?.forEach((c: any) => {
        cardCounts[c.name] = (cardCounts[c.name] || 0) + 1;
      });
    });

    const frequentCards = Object.entries(cardCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    res.json({
      totalUsers: readings.length,
      usersToday: todaysReadings.length,
      frequentCards,
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
