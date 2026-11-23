import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  server: {
    port: 5174, // Change to your preferred port
    strictPort: true, // Optional: exit if port is already in use instead of auto-incrementing
    host: "localhost", // Optional: set to true or '0.0.0.0' to expose on your local network
    open: false, // Optional: automatically open the browser on server start
  },
});
