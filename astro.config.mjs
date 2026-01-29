// @ts-check

import tailwindcss from "@tailwindcss/vite";
import {defineConfig} from "astro/config";

import react from "@astrojs/react";

import sitemap from "@astrojs/sitemap";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://www.manim.community/",
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [react(), sitemap(), mdx()]
});
