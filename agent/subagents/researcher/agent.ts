import { defineAgent } from "eve";
import { modelOptions, models } from "#lib/model.ts";

export default defineAgent({
  description:
    "Gathers facts, options, comparisons, and references on a topic before the assistant answers or plans.",
  model: models.researcher,
  modelOptions,
  modelContextWindowTokens: 200_000,
});
