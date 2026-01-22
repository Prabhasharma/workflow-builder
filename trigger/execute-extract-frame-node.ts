import { task } from "@trigger.dev/sdk/v3";
import { exec as _exec } from "child_process";
import { promisify } from "util";
import os from "os";
import path from "path";

const exec = promisify(_exec);

export const executeExtractFrameNode = task({
  id: "execute-extract-frame-node",
  run: async (payload: { videoUrl: string; timestamp: string }) => {
    console.log("🚀 execute-extract-frame-node received:", payload);

    try {
      const tmpDir = os.tmpdir();
      const outName = `frame-${Date.now()}.jpg`;
      const outPath = path.join(tmpDir, outName);

      // Seek to timestamp then extract single frame
      const cmd = `ffmpeg -y -ss ${payload.timestamp} -i "${payload.videoUrl}" -frames:v 1 -q:v 2 "${outPath}"`;

      console.log("Running ffmpeg:", cmd);
      await exec(cmd, { timeout: 120000 });

      // Simulate a public URL for the extracted frame
      const frameImageUrl = `https://example.com/outputs/${outName}`;

      console.log("✅ execute-extract-frame-node result (simulated URL):", frameImageUrl);

      return {
        frameImageUrl,
      };
    } catch (err) {
      console.error("Error in execute-extract-frame-node:", err);
      throw err instanceof Error ? err : new Error(String(err));
    }
  },
});
