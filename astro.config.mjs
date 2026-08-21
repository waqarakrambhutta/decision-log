// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project site: https://waqarakrambhutta.github.io/decision-log
  site: "https://waqarakrambhutta.github.io",
  base: "/decision-log/",
  vite: {
    plugins: [tailwindcss()],
  },
});