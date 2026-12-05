import { createAnthropic } from "@ai-sdk/anthropic";

// Calls the Claude API directly, authenticated with ANTHROPIC_API_KEY.
const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = "claude-sonnet-5-5";

export const models = {
  orchestrator: anthropic(MODEL),
  researcher: anthropic(MODEL),
  planner: anthropic(MODEL),
  summarizer: anthropic(MODEL),
};

// Grades evals (evals/evals.config.ts); never runs the agent itself. eve's
// judge takes a decision model, not a language model.
export const judgeModel = anthropic.decisionModel(MODEL);
