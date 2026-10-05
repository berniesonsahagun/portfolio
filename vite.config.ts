import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      treeshake: {
        // @react95/icons >=2.5 sets `Icon.displayName` at module top level and
        // ships no `sideEffects: false`, so without this every icon is bundled.
        moduleSideEffects: (id) => !id.includes("/@react95/icons/"),
      },
    },
  },
});
