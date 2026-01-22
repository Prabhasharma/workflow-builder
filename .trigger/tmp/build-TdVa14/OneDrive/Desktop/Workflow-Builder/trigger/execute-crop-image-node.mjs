import {
  task
} from "../../../../chunk-WCGUU3RL.mjs";
import "../../../../chunk-W3IIWYRQ.mjs";
import {
  __name,
  init_esm
} from "../../../../chunk-CEGEFIIW.mjs";

// trigger/execute-crop-image-node.ts
init_esm();
import { exec as _exec } from "child_process";
import { promisify } from "util";
import os from "os";
import path from "path";
var exec = promisify(_exec);
var executeCropImageNode = task({
  id: "execute-crop-image-node",
  run: /* @__PURE__ */ __name(async (payload) => {
    console.log("🚀 execute-crop-image-node received:", payload);
    try {
      const tmpDir = os.tmpdir();
      const outName = `crop-${Date.now()}.jpg`;
      const outPath = path.join(tmpDir, outName);
      const cropFilter = `crop=${payload.width}:${payload.height}:${payload.x}:${payload.y}`;
      const cmd = `ffmpeg -y -i "${payload.imageUrl}" -vf "${cropFilter}" -frames:v 1 "${outPath}"`;
      console.log("Running ffmpeg:", cmd);
      await exec(cmd, { timeout: 12e4 });
      const outputImageUrl = `https://example.com/outputs/${outName}`;
      console.log("✅ execute-crop-image-node result (simulated URL):", outputImageUrl);
      return {
        outputImageUrl
      };
    } catch (err) {
      console.error("Error in execute-crop-image-node:", err);
      throw err instanceof Error ? err : new Error(String(err));
    }
  }, "run")
});
export {
  executeCropImageNode
};
//# sourceMappingURL=execute-crop-image-node.mjs.map
