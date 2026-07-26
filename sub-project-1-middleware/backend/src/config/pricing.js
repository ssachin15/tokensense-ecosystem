export const PRICING = {
  "claude-sonnet-5": { input: 3.0, output: 15.0 },
  "claude-haiku-4-5-20251001": { input: 0.8, output: 4.0 },
  "claude-opus-4-8": { input: 15.0, output: 75.0 },
};

export function calculateCost(model, inputTokens, outputTokens) {
  const rates = PRICING[model];

  if (!rates) {
    throw new Error(`No pricing configured for model "${model}"`);
  }

  const inputCost = (inputTokens / 1_000_000) * rates.input;
  const outputCost = (outputTokens / 1_000_000) * rates.output;

  return inputCost + outputCost;
}