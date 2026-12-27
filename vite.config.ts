import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // Relative paths let the build run from a GitHub Pages subfolder.
  base: "./",
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1500 },
  test: { environment: "jsdom", testTimeout: 30000 },
});
