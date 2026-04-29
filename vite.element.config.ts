import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    emptyOutDir: false,
    sourcemap: true,
    lib: {
      entry: resolve(__dirname, "src/element.ts"),
      name: "chromanautElement",
      formats: ["es", "iife"],
      fileName: (format) => (format === "es" ? "chromanaut-element.js" : "chromanaut-element.iife.js")
    }
  }
});
