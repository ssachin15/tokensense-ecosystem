import { Usage } from "../models/Usage.js";
import { calculateCost } from "../config/pricing.js";

export async function withTokenTracking(llmCallFn, meta) {
    const response = await llmCallFn();

    const inputTokens = response.usage.input_tokens;
    const outputTokens = response.usage.output_tokens;
    const cost = calculateCost(meta.model, inputTokens, outputTokens);

    try {
        await Usage.create({
            userId: meta.userId,
            sessionId: meta.sessionId,
            model: meta.model,
            inputTokens,
            outputTokens,
            cost,
            endpoint: meta.endpoint,
        });
    } catch (dbErr) {
        console.error("TokenTracker DB Error: Failed to save usage log:", dbErr.message);
    }

    return response;
}