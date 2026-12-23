import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mangueirasanitaria.com.br",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      // URLs sem .html (o .htaccess serve /pagina a partir de pagina.html)
      serialize: (item) => ({ ...item, url: item.url.replace(/\.html$/, "").replace(/\/index$/, "/"), lastmod: new Date().toISOString().slice(0, 10) }),
    }),
  ],
});
