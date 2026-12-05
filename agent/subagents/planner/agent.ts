import { defineAgent } from "eve";
import { modelOptions, models } from "#lib/model.ts";

export default defineAgent({
  description:
    "Turns a goal plus constraints and research notes into a concrete ordered plan with steps, dates, and dependencies.",
  model: models.planner,
  modelOptions,
  modelContextWindowTokens: 200_000,
});
