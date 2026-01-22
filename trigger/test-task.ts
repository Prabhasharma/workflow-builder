import { task } from "@trigger.dev/sdk/v3";

export const testTask = task({
  id: "test-task",
  run: async (payload: { message: string }) => {
    console.log("🚀 Test task started with message:", payload.message);
    
    // Simulate work with 1 second delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    console.log("✅ Test task completed");
    
    return {
      success: true,
      message: `Task completed successfully with input: ${payload.message}`,
      timestamp: new Date().toISOString(),
    };
  },
});
