// Checks every pre-rendered page in build/client for internal links and assets that don't exist.
import fs from "node:fs";
import path from "node:path";
const root = "build/client";
const pages = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f === "index.html") pages.push(p);
  }
})(root);
const exists = (u) => {
  const clean = decodeURI(u.split(/[?#]/)[0]);
  if (clean === "/") return true;
  const p = path.join(root, clean);
  return fs.existsSync(p) && fs.statSync(p).isFile() ? true : fs.existsSync(path.join(p, "index.html"));
};
const bad = new Map();
for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  const urls = new Set();
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) urls.add(m[1]);
  for (const m of html.matchAll(/srcSet="([^"]*)"|srcset="([^"]*)"/gi))
    for (const part of (m[1] || m[2]).split(",")) urls.add(part.trim().split(" ")[0]);
  for (const u of urls) if (u.startsWith("/") && !u.startsWith("//") && !exists(u)) bad.set(u, [...(bad.get(u) ?? []), path.relative(root, page)]);
}
console.log(`${pages.length} pages checked`);
for (const [u, ps] of bad) console.log("MISSING", u, "<-", ps.slice(0, 3).join(", "));
if (!bad.size) console.log("No broken internal links or assets");
