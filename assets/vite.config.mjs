import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { phoenixVitePlugin } from "phoenix_vite";
import { defineConfig } from "vite";

const mixBuildPath =
  process.env.MIX_BUILD_PATH ||
  path.resolve(import.meta.dirname, `../_build/${process.env.MIX_ENV || "dev"}`);

export default defineConfig({
  server: {
    port: 5173,
    strictPort: true,
    cors: { origin: "http://localhost:4000" },
  },
  optimizeDeps: {
    include: ["phoenix", "phoenix_html", "phoenix_live_view"],
  },
  build: {
    manifest: true,
    rollupOptions: {
      input: ["js/index.tsx", "js/app.js", "css/app.css"],
    },
    outDir: "../priv/static",
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "js"),
      "phoenix-colocated": `${mixBuildPath}/phoenix-colocated`,
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    phoenixVitePlugin({
      pattern: /\.(ex|heex)$/,
    }),
  ],
});
