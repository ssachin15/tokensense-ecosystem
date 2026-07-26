import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import conversationsRoute from "./routes/conversations.js";
console.log("Starting server...");
console.log("PORT:", process.env.PORT);
console.log("MONGODB_URI:", process.env.MONGODB_URI ? "Set" : "Not set");

// rest of the file...
const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/conversations", conversationsRoute);

// Health check
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/", (req, res) => {
    res.json({ message: "Context Manager API running" });
});

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

connectDB()
    .then(() => console.log("MongoDB connected"))
    .catch((err) => {
        console.error("MongoDB connection failed (server still running):", err.message);
    });