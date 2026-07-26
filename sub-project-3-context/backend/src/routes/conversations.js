import { Router } from "express";
import { Conversation } from "../models/Conversation.js";
import { summarizeMessages } from "../services/summarizationService.js";

const router = Router();

// POST /api/conversations - Create new conversation
router.post("/", async (req, res) => {
    const { userId, title } = req.body;

    try {
        const conversation = new Conversation({
            userId,
            title: title || `Chat ${new Date().toLocaleDateString()}`,
            messages: [],
        });

        await conversation.save();
        res.json(conversation);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/conversations/:id/messages - Add message and auto-compress
router.post("/:id/messages", async (req, res) => {
    const { role, content, userMessage } = req.body;
    const messageText = content || userMessage || "";

    try {
        const conversation = await Conversation.findById(req.params.id);
        if (!conversation) {
            return res.status(404).json({ error: "Conversation not found" });
        }

        // Add new message
        const newMessage = {
            role: role || "user",
            content: messageText,
            tokens: Math.ceil(messageText.length / 4),
        };

        conversation.messages.push(newMessage);

        // Auto-compress when conversation gets long
        if (conversation.messages.length > 10) {
            const { recentMessages, summarizedMessages, tokensSaved } =
                await summarizeMessages(conversation.messages, 5);

            conversation.messages = summarizedMessages
                ? [summarizedMessages, ...recentMessages]
                : recentMessages;

            conversation.totalTokensSaved += tokensSaved;
        }

        // Update totals
        conversation.totalTokens = conversation.messages.reduce(
            (sum, msg) => sum + (msg.tokens || 0),
            0
        );
        conversation.updatedAt = new Date();

        await conversation.save();

        res.json({
            conversation,
            tokensSaved: conversation.totalTokensSaved,
            message: `Message added. Total tokens saved: ${conversation.totalTokensSaved}`,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/conversations/:id - Get conversation
router.get("/:id", async (req, res) => {
    try {
        const conversation = await Conversation.findById(req.params.id);
        if (!conversation) {
            return res.status(404).json({ error: "Conversation not found" });
        }

        res.json(conversation);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/conversations/user/:userId - List all conversations
router.get("/user/:userId", async (req, res) => {
    try {
        const conversations = await Conversation.find({
            userId: req.params.userId,
        }).select("title totalTokens totalTokensSaved createdAt");

        res.json(conversations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;