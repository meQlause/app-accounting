import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  // lib-mode builds don't auto-replace process.env.NODE_ENV like a normal
  // app build does, so we define it manually to avoid a runtime
  // "process is not defined" error in the browser.
  define: {
    "process.env.NODE_ENV": JSON.stringify("production")
  },
  server: {
    port: 5002,
    cors: true
  },
  build: {
    lib: {
      entry: resolve(__dirname, "src/main.tsx"),
      name: "accountingApp",
      fileName: () => "accounting-app.js",
      formats: ["es"]
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true
      }
    }
  }
});
