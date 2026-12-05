import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Optional: allow a specific hostname when the site is served through a proxy
// (for example a cloud preview URL). Pass it in when starting the dev server:
//   PREVIEW_HOSTNAME=abc-3000.example.app npm run dev
const previewHost = process.env.PREVIEW_HOSTNAME;

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    ...(previewHost
      ? { allowedHosts: [previewHost, "localhost", "127.0.0.1"] }
      : {}),
  },
  build: {
    outDir: "dist",
  },
});
