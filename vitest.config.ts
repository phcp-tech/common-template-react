import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // A single React also when common-library-react is linked from a local checkout (see vite.config.ts).
  resolve: { dedupe: ["react", "react-dom", "react-router-dom"] },
  test: {
    // happy-dom provides browser APIs (document, window, navigator) without
    // a real browser. We use it in place of jsdom because jsdom@29 ships
    // @exodus/bytes as a pure-ESM package that conflicts with CJS require()
    // in html-encoding-sniffer, causing worker startup failures.
    environment: "happy-dom",
    // Inject Vitest globals (describe, it, expect, vi) without explicit imports.
    globals: true,
    // Run the setup file before every test suite.
    setupFiles: ["./src/tests/setup.ts"],
    // jsdom 29 ships @exodus/bytes as a pure-ESM package, but
    // html-encoding-sniffer (a jsdom peer) loads it via CJS require().
    // Inlining it through Vite's ESM transform pipeline resolves the conflict.
    server: {
      deps: {
        // common-library-react ships TypeScript sources, which Node cannot import itself.
        inline: ["@exodus/bytes", "common-library-react"],
      },
    },
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      // Set below the measured baseline (not an aspirational target), so a new
      // project has room for its first features before the check fails.
      thresholds: {
        statements: 78,
        branches: 55,
        functions: 75,
        lines: 80,
      },
    },
  },
});
