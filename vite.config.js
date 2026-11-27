import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build`        -> standard multi-file build in dist/ (deployable as-is)
// `npm run build:single` -> one self-contained dist/index.html (portable preview)
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    ...(mode === "single" ? [viteSingleFile()] : []),
  ],
  base: "./",
  server: { port: 5173 },
  build: { target: "es2019" },
}));
