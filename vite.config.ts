import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/**
 * Vite Configuration
 * Enhanced for performance and clean path resolution
 */
export default defineConfig(({ mode }) => ({
  // Development server settings
  server: {
    host: true, // Listen on all local IP addresses
    port: 8080,
    strictPort: true, // Fail if port is already in use
    hmr: {
      overlay: true, // Re-enabled overlay for better error visibility in dev
    },
  },

  // Build optimization
  build: {
    outDir: "dist",
    sourcemap: mode === "development",
    minify: "esbuild",
    rollupOptions: {
      output: {
        // Manual chunking to improve caching
        manualChunks: {
          vendor: ["react", "react-dom"],
        },
      },
    },
  },

  // Plugin pipeline (AI tagger removed)
  plugins: [react()],

  // Path mapping
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));