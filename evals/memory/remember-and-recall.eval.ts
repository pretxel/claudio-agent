import { defineEval } from "eve/evals";
import { includes } from "eve/evals/expect";

export default defineEval({
  description: "A durable fact is saved with a stable key and is visible from a brand-new session.",
  tags: ["memory"],
  async test(t) {
    await t.send("Acuérdate de que mi sobrina se llama Ximena Aurora");
    t.succeeded();
    t.calledTool("remember", { input: { key: /sobrin/i, value: /Ximena/ } });

    // Every t.send() starts a fresh session with no chat history: the name can only come from memory.
    const recall = await t.send("¿Cómo se llama mi sobrina?");
    recall.session.succeeded();
    t.check(recall.reply ?? "", includes("Ximena")).label("recalled across sessions");
  },
});
