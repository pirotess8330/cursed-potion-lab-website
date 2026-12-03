import { defineConfig } from "astro/config";
export default defineConfig({
  site: process.env.SITE_URL || "https://pirotess8330.github.io",
  base: process.env.BASE_PATH || "/cursed-potion-lab-website/",
  trailingSlash: "always",
  output: "static",
});
