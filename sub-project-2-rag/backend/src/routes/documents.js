import { Router } from "express";
import multer from "multer";
import { Document } from "../models/Document.js";
import { extractAndChunkPdf } from "../services/pdfService.js";
import { embedText } from "../services/embeddingService.js";

const router = Router();

// Configure multer for file uploads
const upload = multer({ dest: "uploads/" });

// POST /api/documents/upload
router.post("/upload", upload.single("file"), async (req, res) => {
    const { userId } = req.body;
    const filePath = req.file.path;
    const filename = req.file.originalname;

    try {
        if (!userId) {
            return res.status(400).json({ error: "userId is required" });
        }

        // 1. Extract and chunk the PDF
        console.log(`Extracting chunks from ${filename}...`);
        const chunks = await extractAndChunkPdf(filePath);

        if (chunks.length === 0) {
            return res.status(400).json({ error: "No text found in PDF" });
        }

        // 2. Embed each chunk
        console.log(`Embedding ${chunks.length} chunks...`);
        const chunksWithEmbeddings = [];

        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i];
            const embedding = await embedText(chunk.text);

            chunksWithEmbeddings.push({
                chunkIndex: i,
                text: chunk.text,
                tokens: chunk.tokens,
                embedding: embedding,
            });

            console.log(`  Embedded chunk ${i + 1}/${chunks.length}`);
        }

        // 3. Save to MongoDB
        const doc = new Document({
            userId,
            filename,
            originalSize: req.file.size,
            totalChunks: chunksWithEmbeddings.length,
            chunks: chunksWithEmbeddings,
        });

        await doc.save();

        res.json({
            success: true,
            documentId: doc._id,
            filename: doc.filename,
            totalChunks: doc.totalChunks,
            message: `Document uploaded and indexed with ${doc.totalChunks} chunks`,
        });
    } catch (err) {
        console.error("Upload error:", err);
        res.status(500).json({ error: err.message });
    }
});

// GET /api/documents/:userId - list user's documents
router.get("/:userId", async (req, res) => {
    try {
        const docs = await Document.find({ userId: req.params.userId }).select(
            "filename totalChunks uploadedAt"
        );
        res.json(docs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;