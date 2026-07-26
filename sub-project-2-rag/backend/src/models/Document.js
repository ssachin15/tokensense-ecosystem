import mongoose from "mongoose";

const chunkSchema = new mongoose.Schema({
    chunkIndex: Number,
    text: String,
    tokens: Number,
    embedding: [Number], // Vector of floats (embedding)
});

const documentSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    filename: { type: String, required: true },
    originalSize: Number, // bytes
    totalChunks: Number,
    chunks: [chunkSchema],
    uploadedAt: { type: Date, default: Date.now },
    metadata: {
        title: String,
        summary: String,
    },
});

export const Document = mongoose.model("Document", documentSchema);