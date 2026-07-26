import { Router } from "express";
import mongoose from "mongoose";
import { Document } from "../models/Document.js";
import { embedText, cosineSimilarity } from "../services/embeddingService.js";
import { queryGemini } from "../services/llmService.js";

const router = Router();

// POST /api/query
router.post("/", async (req, res) => {
    const { userId, documentId, question, topK = 3 } = req.body;

    try {
        if (!userId || !documentId || !question) {
            return res
                .status(400)
                .json({ error: "userId, documentId, and question are required" });
        }

        // Validate documentId is a proper MongoDB ObjectId before querying
        if (!mongoose.isValidObjectId(documentId)) {
            return res.status(400).json({ error: "Invalid documentId format — must be a 24-character hex MongoDB ObjectId" });
        }

        // 1. Fetch the document
        const doc = await Document.findById(documentId);
        if (!doc || doc.userId !== userId) {
            return res.status(404).json({ error: "Document not found" });
        }

        // 2. Embed the question
        console.log(`Embedding question: "${question}"`);
        const questionEmbedding = await embedText(question);

        // 3. Find top-k most similar chunks (cosine similarity)
        const scoredChunks = doc.chunks.map((chunk) => ({
            ...chunk,
            similarity: cosineSimilarity(questionEmbedding, chunk.embedding),
        }));

        const topChunks = scoredChunks
            .sort((a, b) => b.similarity - a.similarity)
            .slice(0, topK);

        console.log(`Found ${topChunks.length} relevant chunks`);

        // 4. Build context from top chunks
        const context = topChunks
            .map((chunk) => `[Chunk ${chunk.chunkIndex}]\n${chunk.text}`)
            .join("\n\n");

        // 5. Send context + question to Gemini
        const answer = await queryGemini(question, context);

        // 6. Return answer + source chunks
        res.json({
            answer,
            sources: topChunks.map((chunk) => ({
                chunkIndex: chunk.chunkIndex,
                text: chunk.text,
                similarity: chunk.similarity.toFixed(4),
            })),
            documentTitle: doc.filename,
        });
    } catch (err) {
        console.error("Query error:", err);
        res.status(500).json({ error: err.message });
    }
});

export default router;