// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  site: "https://9245-197-211-58-211.ngrok-free.app",
  // site: "https://femiblack.com",

  vite: {
    plugins: [tailwindcss()],server:{ allowedHosts: ['9245-197-211-58-211.ngrok-free.app']}
  },

  integrations: [mdx(), sitemap()],

  adapter: node({
    mode: "standalone",
  }),
});
