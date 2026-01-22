export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Trigger.dev SDK v4 auto-registers, no manual call needed
    await import("@trigger.dev/sdk/v3");
  }
}
