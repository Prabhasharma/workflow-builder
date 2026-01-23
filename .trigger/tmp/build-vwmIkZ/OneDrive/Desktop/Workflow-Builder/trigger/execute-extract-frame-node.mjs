import {
  task
} from "../../../../chunk-IUW4XXPJ.mjs";
import "../../../../chunk-W3IIWYRQ.mjs";
import {
  __name,
  init_esm
} from "../../../../chunk-CEGEFIIW.mjs";

// trigger/execute-extract-frame-node.ts
init_esm();
import { exec as _exec } from "child_process";
import { promisify } from "util";
import os from "os";
import path from "path";
var exec = promisify(_exec);
var executeExtractFrameNode = task({
  id: "execute-extract-frame-node",
  run: /* @__PURE__ */ __name(async (payload) => {
    console.log("🚀 execute-extract-frame-node received:", payload);
    try {
      const tmpDir = os.tmpdir();
      const outName = `frame-${Date.now()}.jpg`;
      const outPath = path.join(tmpDir, outName);
      const cmd = `ffmpeg -y -ss ${payload.timestamp} -i "${payload.videoUrl}" -frames:v 1 -q:v 2 "${outPath}"`;
      console.log("Running ffmpeg:", cmd);
      await exec(cmd, { timeout: 12e4 });
      const frameImageUrl = `https://example.com/outputs/${outName}`;
      console.log("✅ execute-extract-frame-node result (simulated URL):", frameImageUrl);
      return {
        frameImageUrl
      };
    } catch (err) {
      console.error("Error in execute-extract-frame-node:", err);
      throw err instanceof Error ? err : new Error(String(err));
    }
  }, "run")
});
export {
  executeExtractFrameNode
};
//# sourceMappingURL=execute-extract-frame-node.mjs.map
