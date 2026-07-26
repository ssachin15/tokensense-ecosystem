// MOCK: Return a fake answer based on context
export async function queryGemini(question, context) {
    try {
        // MOCK: Simulate a smart answer based on the question
        const mockAnswers = {
            "skills": "Based on the document, key skills include: JavaScript, React, Node.js, MongoDB, and cloud deployment.",
            "experience": "The document shows 3+ years of experience in full-stack development with focus on modern web technologies.",
            "default": `Based on the provided document chunks, here's the answer to your question: "${question}"\n\nThe document discusses various aspects relevant to this query. Key points include information from the retrieved chunks that directly address your question.`
        };

        // Pick a mock answer based on keywords in the question
        let answer = mockAnswers.default;
        if (question.toLowerCase().includes("skill")) answer = mockAnswers.skills;
        if (question.toLowerCase().includes("experience")) answer = mockAnswers.experience;

        console.log(`Answering question: "${question}"`);
        return answer;
    } catch (err) {
        console.error("Gemini query error:", err);
        throw err;
    }
}