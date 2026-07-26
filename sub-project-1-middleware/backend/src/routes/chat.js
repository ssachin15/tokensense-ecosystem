import { Router } from "express";
import { callClaude } from "../services/llmProxy.js";
import { withTokenTracking } from "../middleware/tokenTracker.js";

const router = Router();

router.post("/", async (req, res) => {
    const { userId, sessionId, model, messages } = req.body;

    try {
        const response = await withTokenTracking(
            () => callClaude({ model, messages }),
            { userId, sessionId, model, endpoint: "chat" }
        );

        res.json(response);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

export default router;