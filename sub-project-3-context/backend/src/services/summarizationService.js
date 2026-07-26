import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

// Rough token estimate: 1 token ≈ 4 characters
function estimateTokens(text) {
    return Math.ceil(text.length / 4);
}

export async function summarizeMessages(messages, recentMessageCount = 5) {
    // Keep last N messages raw, summarize everything older
    if (messages.length <= recentMessageCount) {
        return {
            recentMessages: messages,
            summarizedMessages: null,
            tokensSaved: 0,
        };
    }

    const recentMessages = messages.slice(-recentMessageCount);
    const oldMessages = messages.slice(0, -recentMessageCount);

    // Build conversation text from old messages
    const conversationText = oldMessages
        .map((msg) => `${msg.role}: ${msg.content}`)
        .join("\n\n");

    // MOCK: For now, return a mock summary
    // (Later: call actual Gemini summarization)
    const mockSummaryContent = `[COMPRESSED CONVERSATION HISTORY]\nThe user and assistant discussed various topics. Key points: User asked questions, assistant provided answers. Previous context preserved.`;
    const mockSummary = {
        role: "system",
        content: mockSummaryContent,
        tokens: estimateTokens(mockSummaryContent),
        isSummarized: true,
    };

    // Calculate tokens saved
    const oldTokens = oldMessages.reduce((sum, msg) => sum + estimateTokens(msg.content), 0);
    const summaryTokens = estimateTokens(mockSummary.content);
    const tokensSaved = oldTokens - summaryTokens;

    return {
        recentMessages,
        summarizedMessages: mockSummary,
        tokensSaved: Math.max(0, tokensSaved),
    };
}

export async function realSummarizeWithGemini(messages) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const conversationText = messages
            .map((msg) => `${msg.role}: ${msg.content}`)
            .join("\n\n");

        const prompt = `Summarize this conversation concisely in 2-3 sentences, preserving key context:

${conversationText}

Summary:`;

        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (err) {
        console.error("Summarization error:", err);
        return "Previous conversation summary unavailable.";
    }
}