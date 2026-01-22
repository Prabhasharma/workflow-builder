import { task } from "@trigger.dev/sdk/v3";
import { exec as _exec } from "child_process";
import { promisify } from "util";
import os from "os";
import path from "path";

const exec = promisify(_exec);

export const executeCropImageNode = task({
  id: "execute-crop-image-node",
  run: async (payload: { imageUrl: string; x: number; y: number; width: number; height: number }) => {
    console.log("🚀 execute-crop-image-node received:", payload);

    try {
      const tmpDir = os.tmpdir();
      const outName = `crop-${Date.now()}.jpg`;
      const outPath = path.join(tmpDir, outName);

      const cropFilter = `crop=${payload.width}:${payload.height}:${payload.x}:${payload.y}`;
      const cmd = `ffmpeg -y -i "${payload.imageUrl}" -vf "${cropFilter}" -frames:v 1 "${outPath}"`;

      console.log("Running ffmpeg:", cmd);
      await exec(cmd, { timeout: 120000 });

      // Simulate a public URL for the output image
      const outputImageUrl = `https://example.com/outputs/${outName}`;

      console.log("✅ execute-crop-image-node result (simulated URL):", outputImageUrl);

      return {
        outputImageUrl,
      };
    } catch (err) {
      console.error("Error in execute-crop-image-node:", err);
      throw err instanceof Error ? err : new Error(String(err));
    }
  },
});
