// Writes build/client/sitemap.xml from the pre-rendered pages.
import fs from "node:fs";
import path from "node:path";
const root = "build/client";
const site = "https://www.iitbracing.org";
const urls = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f === "index.html") urls.push("/" + path.relative(root, dir).replaceAll("\\", "/"));
  }
})(root);
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .sort()
  .map((u) => `  <url><loc>${site}${u === "/" ? "" : u}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), xml);
console.log(`sitemap.xml: ${urls.length} pages`);
// Vercel serves 404.html for unknown URLs; the SPA shell then shows the branded not-found page.
if (fs.existsSync(path.join(root, "__spa-fallback.html"))) fs.copyFileSync(path.join(root, "__spa-fallback.html"), path.join(root, "404.html"));
