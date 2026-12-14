import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // only look at the real site, never the _old backup folder
  optimizeDeps: { entries: ["index.html"] },
  server: { watch: { ignored: ["**/_old/**"] } },
});
