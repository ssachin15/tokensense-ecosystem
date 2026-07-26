// MOCK: For testing RAG flow without real PDF parsing
export async function extractAndChunkPdf(filePath, chunkTokenSize = 500) {
    try {
        // MOCK: Return sample chunks
        const mockChunks = [
            {
                text: "This is the first chunk of the document. It contains important information about the topic.",
                tokens: 120,
            },
            {
                text: "The second chunk discusses implementation details and best practices for the system.",
                tokens: 135,
            },
            {
                text: "This chunk covers the conclusion and key takeaways from the document.",
                tokens: 110,
            },
        ];

        console.log(`Extracted ${mockChunks.length} mock chunks from ${filePath}`);
        return mockChunks;
    } catch (err) {
        console.error("PDF extraction error:", err);
        throw err;
    }
}