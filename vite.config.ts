import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

import { readFileSync } from "node:fs";
import path from "path";

import { contentSchemas } from "./src/content/schema";

const contentDir = path.resolve(__dirname, "./src/content");

/** Returns a readable error for a content file, or null when it is valid. */
function checkContent(fileName: keyof typeof contentSchemas, source: string): string | null {
  let data: unknown;
  try {
    data = JSON.parse(source);
  } catch (error) {
    return `src/content/${fileName} is not valid JSON: ${(error as Error).message}`;
  }
  const result = contentSchemas[fileName].safeParse(data);
  if (result.success) return null;
  const issues = result.error.issues
    .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
    .join("\n");
  return `src/content/${fileName} does not match src/content/schema.ts:\n${issues}`;
}

function isContentFile(name: string): name is keyof typeof contentSchemas {
  return Object.hasOwn(contentSchemas, name);
}

/**
 * Validates src/content/*.json with the zod schemas at dev and build time,
 * so zod never ships to the browser. In dev a bad edit shows Vite's overlay.
 */
function contentCheck(): Plugin {
  return {
    name: "content-check",
    enforce: "pre",
    buildStart() {
      const errors = Object.keys(contentSchemas)
        .filter(isContentFile)
        .map((name) => checkContent(name, readFileSync(path.join(contentDir, name), "utf8")))
        .filter((error): error is string => error !== null);
      if (errors.length > 0) this.error(errors.join("\n\n"));
    },
    transform(code, id) {
      const file = id.split("?")[0];
      if (path.dirname(file) !== contentDir) return;
      const name = path.basename(file);
      if (!isContentFile(name)) return;
      const error = checkContent(name, code);
      if (error) this.error(error);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [contentCheck(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
