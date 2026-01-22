import { task } from "@trigger.dev/sdk/v3";

export const executeTextNode = task({
  id: "execute-text-node",
  run: async (payload: { text: string }) => {
    console.log("🚀 execute-text-node received:", payload.text);

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 500));

    const output = `Processed text: ${payload.text}`;

    console.log("✅ execute-text-node result:", output);

    return {
      output,
    };
  },
});
