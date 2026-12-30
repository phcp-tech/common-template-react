import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// build.manifest is intentionally omitted — it is only needed for SSR prerender
// pipelines that reference hashed asset filenames. This template is a pure SPA.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const requestedBase = env.VITE_PUBLIC_BASE_PATH || "/";
  const base = requestedBase.endsWith("/") ? requestedBase : `${requestedBase}/`;

  return {
    base,
    plugins: [react()],
  assetsInclude: ["**/*.md"],
  // A single React when common-library-react is linked from a local checkout (npm link).
  // A project that adds a prerender step also needs `ssr: { noExternal: ["common-library-react"] }`.
  resolve: { dedupe: ["react", "react-dom", "react-router-dom"] },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // The runtime and the client of React are named, or Rollup puts them into another chunk.
          // Markdown has no entry here: as a manual chunk it would be loaded by every page.
          "vendor-react": ["react", "react/jsx-runtime", "react-dom", "react-dom/client", "react-router-dom"],
        },
      },
    },
  },
  };
});
