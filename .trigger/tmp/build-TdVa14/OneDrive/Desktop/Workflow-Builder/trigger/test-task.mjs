import {
  task
} from "../../../../chunk-WCGUU3RL.mjs";
import "../../../../chunk-W3IIWYRQ.mjs";
import {
  __name,
  init_esm
} from "../../../../chunk-CEGEFIIW.mjs";

// trigger/test-task.ts
init_esm();
var testTask = task({
  id: "test-task",
  run: /* @__PURE__ */ __name(async (payload) => {
    console.log("🚀 Test task started with message:", payload.message);
    await new Promise((resolve) => setTimeout(resolve, 1e3));
    console.log("✅ Test task completed");
    return {
      success: true,
      message: `Task completed successfully with input: ${payload.message}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
  }, "run")
});
export {
  testTask
};
//# sourceMappingURL=test-task.mjs.map
