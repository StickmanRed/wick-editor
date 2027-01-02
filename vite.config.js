import { defineConfig, lazyPlugins } from "vite-plus";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  fmt: {
    ignorePatterns: [
      "*.md",
      "*.min.js",
      ".github/**",
      ".vscode/**",
      "public/**",
      "svg/**",
      "fastgif.js",
      "engine/lib/**",
      "engine/**/wickengine.js"
    ],

    trailingComma: "none"
  },
  lint: {
    plugins: ["eslint", "typescript", "unicorn", "oxc", "react"],
    ignorePatterns: [
      "*.md",
      "*.min.js",
      ".github/**",
      ".vscode/**",
      "public/**",
      "svg/**",
      "fastgif.js",
      "engine/lib/**",
      "engine/src/view/paper-ext/Offsets/**",
      "engine/**/wickengine.js"
    ],
    categories: {
      correctness: "error"
    },
    rules: {
      "no-unused-expressions": [
        "error",
        {
          allowTernary: true,
          allowShortCircuit: true
        }
      ],
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error"
    },
    env: {
      builtin: true
    },
    options: {
      typeAware: true,
      typeCheck: true
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin"
      }
    ]
  },
  base: process.env.PUBLIC_URL || "/wick-editor/",
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: "build",
    /* Vite Baseline seems to cover this browserslist config
    "browserslist": [">0.2%", "not dead", "not ie <= 11", "not op_mini all"], */
    target: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"]
  },
  plugins: lazyPlugins(() => [react()]),
  resolve: {
    alias: {
      Editor: path.resolve(import.meta.dirname, "src/Editor"),
      resources: path.resolve(import.meta.dirname, "src/resources"),
      files: path.resolve(import.meta.dirname, "src/files")
    }
  }
});
