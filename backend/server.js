/**
 * @module backend/server
 * @description Express server entry point configuring CORS, JSON parsing, static files, health checks, and conversation API routes.
 */

import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import conversationRoutes from "./routes/conversation.js";

const app = express();
const PORT = process.env.PORT || 3001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "historical-figure-backend" });
});

app.get("/", (_req, res) => {
  res.json({
    message: "Bob Marley backend is running. Try /api/health or /api/conversation/profile"
  });
});

app.use("/api/conversation", conversationRoutes);

// 404 fallback for unknown routes
app.use((_req, res) => {
  res.status(404).json({ error: "Endpoint not found." });
});

app.listen(PORT, () => {
  console.log(`Express backend running at http://localhost:${PORT}`);
});
