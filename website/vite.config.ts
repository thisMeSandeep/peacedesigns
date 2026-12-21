import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// For a project site under a path such as /peacedesigns/, build with
// SITE_BASE=/peacedesigns/. The default is the domain root.
const base = (process.env.SITE_BASE || "/").replace(/\/?$/, "/");

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
});
