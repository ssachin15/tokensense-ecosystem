import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  role: { type: String, enum: ["user", "assistant", "system"], required: true },
  content: { type: String, required: true },
  tokens: { type: Number }, // approx token count
  timestamp: { type: Date, default: Date.now },
  isSummarized: { type: Boolean, default: false }, // marks if this was compressed
});

const conversationSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: String,
  messages: [messageSchema],
  totalTokens: { type: Number, default: 0 },
  totalTokensSaved: { type: Number, default: 0 }, // tokens saved by compression
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Conversation = mongoose.model("Conversation", conversationSchema);