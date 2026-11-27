// Builds the single-folder preview in dist-prototype/ (hash routing, relative asset paths).
import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

const relativeImages = (): Plugin => ({
  name: "relative-images",
  enforce: "pre",
  transform(code, id) {
    if (id.includes("node_modules")) return;
    if (id.endsWith("image-manifest.json")) {
      const m = JSON.parse(code);
      for (const k of Object.keys(m)) {
        const e = m[k];
        e.avif = false;
        if (e.widths.length) {
          const keep = e.widths.filter((w: number) => w >= 900 && w <= 1600);
          e.widths = keep.length ? keep : [e.widths[e.widths.length - 1]];
        }
      }
      return { code: JSON.stringify(m), map: null };
    }
    if (/\.(tsx?|css)$/.test(id)) return { code: code.replace(/(["'`(])\/img\//g, "$1./img/"), map: null };
  },
});

export default defineConfig({
  root: "prototype",
  base: "./",
  publicDir: false,
  plugins: [relativeImages(), tailwindcss(), react()],
  resolve: { alias: { "~": path.resolve(import.meta.dirname, "app") } },
  build: {
    outDir: "../dist-prototype",
    emptyOutDir: true,
    // Fonts are embedded so they load even where the preview host only allows its own font CDN.
    assetsInlineLimit: (file: string) => file.endsWith(".woff2"),
  },
});
