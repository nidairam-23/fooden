import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Set only for the current temporary review tunnel. Vite blocks unknown hosts by default.
    allowedHosts: process.env.TUNNEL_ALLOWED_HOST ? [process.env.TUNNEL_ALLOWED_HOST] : [],
  },
});
