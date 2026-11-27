// Builds dist-prototype/ (the shareable preview) and copies only the image sizes it uses.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
execSync("npx vite build -c vite.prototype.config.ts", { stdio: "inherit" });
const m = JSON.parse(fs.readFileSync("app/data/image-manifest.json", "utf8"));
const out = "dist-prototype";
const copy = (rel) => {
  const src = path.join("public", rel);
  const dst = path.join(out, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
};
let n = 0;
for (const [k, e] of Object.entries(m)) {
  if (e.widths.length) {
    const keep = e.widths.filter((w) => w >= 900 && w <= 1600);
    for (const w of keep.length ? keep : [e.widths.at(-1)]) (copy(`img/${k}-${w}.webp`), n++);
  } else (copy(`img/${k}.webp`), n++);
}
copy("favicon.svg");
console.log(`copied ${n} images`);
