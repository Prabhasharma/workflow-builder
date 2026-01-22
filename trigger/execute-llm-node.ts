import { task } from "@trigger.dev/sdk/v3";
import { generateText } from "../lib/gemini";

export const executeLlmNode = task({
  id: "execute-llm-node",
  run: async (payload: { prompt: string }) => {
    console.log("🚀 execute-llm-node received prompt:", payload.prompt);

    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      console.error("Missing NEXT_PUBLIC_GEMINI_API_KEY - Gemini calls will fail");
      throw new Error("Gemini API key not configured");
    }

    try {
      const res = await generateText({ prompt: payload.prompt });
      const output = res?.text ?? "";

      console.log("✅ execute-llm-node result:", output);

      return {
        output,
      };
    } catch (err) {
      console.error("Error in execute-llm-node:", err);
      throw err instanceof Error ? err : new Error(String(err));
    }
  },
});
