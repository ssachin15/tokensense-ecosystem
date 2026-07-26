import { Router } from "express";
import { Usage } from "../models/Usage.js";

const router = Router();

// Total stats for the current session
router.get("/stats", async (req, res) => {
  const { sessionId } = req.query;

  try {
    const docs = await Usage.find(sessionId ? { sessionId } : {});

    const stats = {
      totalTokens: docs.reduce((sum, d) => sum + d.inputTokens + d.outputTokens, 0),
      totalInputTokens: docs.reduce((sum, d) => sum + d.inputTokens, 0),
      totalOutputTokens: docs.reduce((sum, d) => sum + d.outputTokens, 0),
      totalCost: docs.reduce((sum, d) => sum + d.cost, 0),
      callCount: docs.length,
      averageCostPerCall: docs.length > 0 ? docs.reduce((sum, d) => sum + d.cost, 0) / docs.length : 0,
    };

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Breakdown by model (which model was used most)
router.get("/by-model", async (req, res) => {
  const { sessionId } = req.query;

  try {
    const filter = sessionId ? { sessionId } : {};
    const breakdown = await Usage.aggregate([
      { $match: filter },
      {
        $group: {
          _id: "$model",
          calls: { $sum: 1 },
          totalCost: { $sum: "$cost" },
          totalTokens: { $sum: { $add: ["$inputTokens", "$outputTokens"] } },
        },
      },
      { $sort: { totalCost: -1 } },
    ]);

    res.json(breakdown);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Timeline: cost over time (for line chart)
router.get("/timeline", async (req, res) => {
  const { sessionId } = req.query;

  try {
    const filter = sessionId ? { sessionId } : {};
    const timeline = await Usage.aggregate([
      { $match: filter },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
          cost: { $sum: "$cost" },
          calls: { $sum: 1 },
          tokens: { $sum: { $add: ["$inputTokens", "$outputTokens"] } },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json(timeline);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Logs: get raw transaction records
router.get("/logs", async (req, res) => {
  const { sessionId } = req.query;
  try {
    const filter = sessionId ? { sessionId } : {};
    const logs = await Usage.find(filter).sort({ timestamp: -1 }).limit(50);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;
