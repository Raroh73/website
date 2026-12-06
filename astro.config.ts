import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://raroh73.com",
  adapter: node({
    mode: "standalone",
  }),
  fonts: [
    {
      name: "Inter Variable",
      cssVariable: "--font-inter",
      provider: fontProviders.npm(),
      styles: ["normal"],
      weights: ["100 900"],
    },
  ],
  integrations: [sitemap()],
});
