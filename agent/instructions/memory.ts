// Loads the owner's long-term memories into the system prompt once per turn,
// so a fact remembered in an earlier turn (or another channel) is visible in
// this one.

import { defineDynamic, defineInstructions } from "eve/instructions";
import { getMemoryStore, MAX_MEMORIES } from "#lib/memory-store.ts";
import { renderMemoryInstructions } from "#lib/memory-prompt.ts";

const UNREACHABLE =
  "# Long-term memory\n\nThe memory store is unreachable right now; answer without it and mention it only if the owner asks you to remember or recall something.";

export default defineDynamic(async (ctx) => {
  // eve runs this before every model call; the memo loads the store once per turn.
  const content = await ctx.memo(["memories", ctx.turn?.id ?? null], async () => {
    const store = getMemoryStore();
    try {
      // Load every entry; the renderer decides what fits the prompt budget.
      const memories = await store.list(MAX_MEMORIES);
      return renderMemoryInstructions(memories, { persistent: store.persistent });
    } catch (error) {
      console.error("[memory] failed to load memories", error);
      return UNREACHABLE;
    }
  });
  return defineInstructions({ content });
});
