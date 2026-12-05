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

// Sonnet 5.5 binds its signed thinking blocks to the exact conversation
// prefix. eve's compaction summarizes older turns but keeps recent ones
// verbatim (and compacts sessions that move across deployments), which
// rewrites the prefix and makes the API reject the kept thinking blocks with
// a 400. drop_block tells the API to drop those blocks instead of failing the
// turn; the provider adds the thinking-binding-controls beta header itself.
export const modelOptions = {
  providerOptions: {
    anthropic: {
      thinking: { type: "adaptive", blockBinding: { prefixMismatchBehavior: "drop_block" } },
    },
  },
} as const;

// Grades evals (evals/evals.config.ts); never runs the agent itself. eve's
// judge takes a decision model, not a language model.
export const judgeModel = anthropic.decisionModel(MODEL);
