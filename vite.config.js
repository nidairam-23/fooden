import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { "/api": "http://127.0.0.1:5000" },
    // Set only for the current temporary review tunnel. Vite blocks unknown hosts by default.
    allowedHosts: process.env.TUNNEL_ALLOWED_HOST ? [process.env.TUNNEL_ALLOWED_HOST] : [],
  },
});
