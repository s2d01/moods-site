import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://moods.s2d01.org",
  output: "static",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "it"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
