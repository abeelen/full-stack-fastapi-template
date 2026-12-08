import { fileURLToPath, URL } from "node:url"

import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"
import vuetify from "vite-plugin-vuetify"

// https://vite.dev/config/
export default defineConfig({
  build: {
    // The backend serves the compiled frontend (see backend/app/main.py)
    outDir: "../backend/app/frontend",
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  // Auto-import only the Vuetify components that are actually used (tree-shaking)
  plugins: [vue(), vuetify({ autoImport: true })],
  server: {
    // Pre-transform the routes so that the first page load (and the e2e tests) are not slowed by cold start
    warmup: {
      clientFiles: ["./src/main.ts", "./src/views/*.vue", "./src/layouts/*.vue"],
    },
  },
})
