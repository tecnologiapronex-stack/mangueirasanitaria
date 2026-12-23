// Mantém os nomes de sitemap já enviados ao Search Console em 17/11/2026:
// robots.txt -> sitemap-index-new.xml -> sitemap-new.xml
import { readFileSync, writeFileSync } from "node:fs";
const dist = new URL("../dist/", import.meta.url);
const urls = readFileSync(new URL("sitemap-0.xml", dist), "utf8");
writeFileSync(new URL("sitemap-new.xml", dist), urls);
const hoje = new Date().toISOString().slice(0, 10);
writeFileSync(
  new URL("sitemap-index-new.xml", dist),
  `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>https://mangueirasanitaria.com.br/sitemap-new.xml</loc><lastmod>${hoje}</lastmod></sitemap></sitemapindex>`,
);
console.log("sitemap-index-new.xml e sitemap-new.xml gerados");
