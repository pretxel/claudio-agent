// Stable guidance about time. The exact clock travels with each inbound message
// as `<current_time>` context (see renderTurnClock), not here: anything that
// changes per turn in the system prompt defeats the prompt cache.
import { defineDynamic, defineInstructions } from "eve/instructions";
import { renderTemporalGuidance } from "#lib/temporal-context.ts";

// Dynamic rather than static so the time zone is read from the runtime
// environment, not the build environment.
export default defineDynamic(() => defineInstructions({ content: renderTemporalGuidance() }));
