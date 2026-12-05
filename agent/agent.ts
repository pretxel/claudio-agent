import { defineAgent } from "eve";
import { modelOptions, models } from "#lib/model.ts";

export default defineAgent({
  model: models.orchestrator,
  modelOptions,
  modelContextWindowTokens: 200_000,
});
