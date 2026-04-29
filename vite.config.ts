import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    sourcemap: true,
    lib: {
      entry: resolve(__dirname, "src/entry.ts"),
      name: "chromanaut",
      formats: ["es", "umd"],
      fileName: (format) => (format === "es" ? "chromanaut.js" : "chromanaut.umd.js")
    }
  },
  test: {
    environment: "jsdom",
    include: ["test/chromanaut/**/*.ts"],
    setupFiles: ["test/setup.ts"]
  }
});
