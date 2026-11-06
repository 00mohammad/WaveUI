import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  plugins: [tailwindcss()],
  build: {
    // Keep the tracked legacy dist/output.css; scripts/clean-dist.js cleans Vite outputs.
    emptyOutDir: false,
  },
});
