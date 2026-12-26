// Writes one static HTML file per public route so content and metadata are readable without JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { getPageMeta, render, ROUTES } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Empty shell for unknown routes (see vercel.json).
writeFileSync("dist/app.html", template.replace("</head>", '<meta name="robots" content="noindex" />\n</head>'));

const urls = [];
for (const locale of ["en", "es"]) {
  for (const route of ROUTES) {
    const meta = getPageMeta(route, locale);
    urls.push(meta);
    const head = [
      `<link rel="canonical" href="${meta.url}" />`,
      ...meta.alternates.map((a) => `<link rel="alternate" hreflang="${a.hrefLang}" href="${a.href}" />`),
      `<meta property="og:type" content="website" />`,
      `<meta property="og:title" content="${escape(meta.title)}" />`,
      `<meta property="og:description" content="${escape(meta.description)}" />`,
      `<meta property="og:url" content="${meta.url}" />`,
      `<meta property="og:image" content="${meta.image}" />`,
      `<meta property="og:locale" content="${locale === "es" ? "es_AR" : "en_US"}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")}</script>`,
    ].join("\n    ");

    const html = template
      .replace('<html lang="en">', `<html lang="${locale}">`)
      .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(meta.title)}</title>`)
      .replace(/<meta\s+name="description"[\s\S]*?\/>/, () => `<meta name="description" content="${escape(meta.description)}" />`)
      .replace("</head>", () => `    ${head}\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${render(route, locale)}</div>`);

    const file = path.join("dist", locale === "es" ? "es" : "", route, "index.html");
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, html);
  }
}

const entries = urls.map((m) => `  <url><loc>${m.url}</loc></url>`).join("\n");
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${urls.length} pages.`);
