import { defineConfig } from "vite-plus";
import { preview } from "vite-plus/test/browser-preview";
import path from "node:path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      provider: preview(),
      instances: [{ browser: "chrome" }]
    }
  },
  resolve: {
    alias: {
      lib: path.resolve(__dirname, "./lib"),
      src: path.resolve(__dirname, "./src"),
      base: path.resolve(__dirname, "./src/base"),
      export: path.resolve(__dirname, "./src/export"),
      tools: path.resolve(__dirname, "./src/tools"),
      view: path.resolve(__dirname, "./src/view"),
      gui: path.resolve(__dirname, "./src/gui")
    }
  }
});
