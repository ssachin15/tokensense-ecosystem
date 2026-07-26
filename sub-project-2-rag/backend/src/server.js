import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import documentsRoute from "./routes/documents.js";
import queryRoute from "./routes/query.js";

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/documents", documentsRoute);
app.use("/api/query", queryRoute);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
// Root health check (optional)
app.get("/", (req, res) => {
  res.json({ message: "Doc Processor RAG API running" });
});
const PORT = process.env.PORT || 4000;

// Start the HTTP server immediately so the port is always bound.
// DB connects asynchronously — a DB failure won't prevent the server starting.
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

connectDB()
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection failed (server still running):", err.message);
  });