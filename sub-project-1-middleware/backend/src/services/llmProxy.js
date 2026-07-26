// MOCK MODE: returns fake response with token counts for testing
// No Anthropic SDK needed in mock mode

function mockResponse() {
    return {
        content: [
            {
                type: "text",
                text: "This is a mock response for testing the token tracking system. Replace me with real Claude when you get an API key.",
            },
        ],
        usage: {
            input_tokens: 150,
            output_tokens: 75,
        },
    };
}

export async function callClaude({ model, messages }) {
    // MOCK: return fake response
    return mockResponse();

    // REAL: swap this in when you have ANTHROPIC_API_KEY in .env
    // import Anthropic from "@anthropic-ai/sdk";
    // const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    // const response = await anthropic.messages.create({
    //   model,
    //   max_tokens: 1024,
    //   messages,
    // });
    // return response;
}