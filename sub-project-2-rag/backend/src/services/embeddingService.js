// MOCK: Return fake embeddings for testing RAG flow
export async function embedText(text) {
    try {
        // MOCK: Return a random 768-dimensional vector
        // (matches typical embedding size)
        const embedding = Array(768)
            .fill(0)
            .map(() => Math.random() * 2 - 1);

        console.log(`Embedded text: "${text.substring(0, 50)}..."`);
        return embedding;
    } catch (err) {
        console.error("Embedding error:", err);
        throw err;
    }
}

// Helper: calculate cosine similarity between two vectors
export function cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        magnitudeA += vecA[i] * vecA[i];
        magnitudeB += vecB[i] * vecB[i];
    }

    magnitudeA = Math.sqrt(magnitudeA);
    magnitudeB = Math.sqrt(magnitudeB);

    if (magnitudeA === 0 || magnitudeB === 0) return 0;
    return dotProduct / (magnitudeA * magnitudeB);
}