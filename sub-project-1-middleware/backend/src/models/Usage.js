import mongoose from "mongoose";

const usageSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  sessionId: { type: String, required: true },
  model: { type: String, required: true },
  inputTokens: { type: Number, required: true },
  outputTokens: { type: Number, required: true },
  cost: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
  endpoint: { type: String, required: true },
});

export const Usage = mongoose.model("Usage", usageSchema);