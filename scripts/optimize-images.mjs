/**
 * Turns the originals in assets-src/ into small, web-ready images in public/img/
 * and writes app/data/image-manifest.json (sizes + tiny blur placeholders).
 *
 *   npm run images
 *
 * Add a new photo: drop it in assets-src/photos/<name>.jpg and run the command.
 * Then use <Img name="photos/<name>" /> in a page.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);
const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets-src");
const OUT = path.join(ROOT, "public", "img");
const MANIFEST = path.join(ROOT, "app", "data", "image-manifest.json");

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
const FORCE = process.argv.includes("--force");
fs.mkdirSync(OUT, { recursive: true });

async function writeVariants(key, pipelineFactory, widths, { avif = true, quality = 72 } = {}) {
  const dir = path.join(OUT, path.dirname(key));
  fs.mkdirSync(dir, { recursive: true });
  const base = path.join(OUT, key);
  const meta = await pipelineFactory().toBuffer({ resolveWithObject: true });
  const srcW = meta.info.width;
  const srcH = meta.info.height;
  const ws = [...new Set(widths.map((w) => Math.min(w, srcW)))];
  for (const w of ws) {
    const p = () => sharp(meta.data).resize({ width: w });
    await p().webp({ quality, effort: 5 }).toFile(`${base}-${w}.webp`);
    if (avif) await p().avif({ quality: quality - 22, effort: 4 }).toFile(`${base}-${w}.avif`);
  }
  const blur = await sharp(meta.data).resize({ width: 20 }).webp({ quality: 40 }).toBuffer();
  manifest[key] = {
    w: srcW,
    h: srcH,
    widths: ws,
    avif,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log("✓", key, ws.join(","));
}

// 1. Photos: auto-rotate, cap at 2400 px
for (const f of fs.readdirSync(path.join(SRC, "photos"))) {
  const name = path.parse(f).name;
  if (!FORCE && manifest[`photos/${name}`] && fs.existsSync(path.join(OUT, "photos", `${name}-480.webp`))) continue;
  await writeVariants(
    `photos/${name}`,
    () =>
      sharp(path.join(SRC, "photos", f), { limitInputPixels: false })
        .rotate()
        .resize({ width: 2400, withoutEnlargement: true }),
    [480, 960, 1600, 2400],
  );
}

// 2. Car cards: cut away the white frame and the printed name underneath
for (const f of fs.readdirSync(path.join(SRC, "cars"))) {
  const name = path.parse(f).name;
  const top = await sharp(path.join(SRC, "cars", f))
    .extract({ left: 0, top: 0, width: 1024, height: 668 })
    .toBuffer();
  const trimmed = await sharp(top)
    .trim({ background: "#ffffff", threshold: 40 })
    .toBuffer({ resolveWithObject: true });
  const { width, height } = trimmed.info;
  const inset = 4; // shave the anti-aliased border
  await writeVariants(
    `cars/${name}`,
    () =>
      sharp(trimmed.data).extract({
        left: inset,
        top: inset,
        width: width - inset * 2,
        height: height - inset * 2,
      }),
    [480, 960],
  );
}

// 3. Sponsor logos: make white-on-black logos transparent so they sit on any dark surface
const KEEP_COLOUR = new Set(["vigrade"]);
for (const f of fs.readdirSync(path.join(SRC, "sponsors"))) {
  const { name, ext } = path.parse(f);
  const src = path.join(SRC, "sponsors", f);
  const dest = path.join(OUT, "sponsors");
  fs.mkdirSync(dest, { recursive: true });
  let img = sharp(src, { density: 300 });
  if (ext === ".svg") {
    img = img.resize({ height: 240, withoutEnlargement: false });
  }
  let buf;
  if (KEEP_COLOUR.has(name)) {
    buf = await img.ensureAlpha().trim().toBuffer();
  } else {
    // luminance becomes alpha, colour becomes pure white
    const flat = await img.flatten({ background: "#000" }).greyscale().toBuffer();
    const { width, height } = await sharp(flat).metadata();
    const white = await sharp({
      create: { width, height, channels: 3, background: "#ffffff" },
    })
      .png()
      .toBuffer();
    buf = await sharp(white)
      .joinChannel(await sharp(flat).extractChannel(0).toBuffer())
      .png()
      .toBuffer();
    buf = await sharp(buf).trim({ threshold: 10 }).toBuffer();
  }
  const out = sharp(buf).resize({ height: 160, withoutEnlargement: true });
  const meta = await out.clone().toBuffer({ resolveWithObject: true });
  await sharp(meta.data).webp({ quality: 85, alphaQuality: 90 }).toFile(path.join(dest, `${name}.webp`));
  manifest[`sponsors/${name}`] = { w: meta.info.width, h: meta.info.height, widths: [], avif: false, blur: "" };
  console.log("✓ sponsor", name);
}

// 4. Brand marks
async function lineArt(src, key, height) {
  const flat = await sharp(src, { density: 200 })
    .flatten({ background: "#000" })
    .greyscale()
    .resize({ height })
    .toBuffer();
  const { width } = await sharp(flat).metadata();
  const white = await sharp({ create: { width, height, channels: 3, background: "#ffffff" } })
    .png()
    .toBuffer();
  const buf = await sharp(white)
    .joinChannel(await sharp(flat).extractChannel(0).toBuffer())
    .png()
    .toBuffer();
  const trimmed = await sharp(buf).trim({ threshold: 10 }).toBuffer({ resolveWithObject: true });
  fs.mkdirSync(path.join(OUT, "brand"), { recursive: true });
  await sharp(trimmed.data).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(OUT, `${key}.webp`));
  manifest[key] = { w: trimmed.info.width, h: trimmed.info.height, widths: [], avif: false, blur: "" };
  console.log("✓", key);
}
await lineArt(path.join(SRC, "logos", "car-outline.svg"), "brand/car-outline", 1100);

async function logo(src, key, height, flattenBg) {
  let img = sharp(src, { density: 72, limitInputPixels: false });
  if (flattenBg) img = img.flatten({ background: flattenBg });
  const trimmed = await img.trim({ threshold: 12 }).resize({ height }).toBuffer({ resolveWithObject: true });
  fs.mkdirSync(path.join(OUT, "brand"), { recursive: true });
  await sharp(trimmed.data).webp({ quality: 92, alphaQuality: 95 }).toFile(path.join(OUT, `${key}.webp`));
  await sharp(trimmed.data).png({ compressionLevel: 9 }).toFile(path.join(OUT, `${key}.png`));
  manifest[key] = { w: trimmed.info.width, h: trimmed.info.height, widths: [], avif: false, blur: "" };
  console.log("✓", key);
}
await logo(path.join(SRC, "logos", "logo-white.svg"), "brand/logo-white", 280);
await logo(path.join(SRC, "logos", "logo.svg"), "brand/logo-colour", 280);

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 0));
console.log(`\nWrote ${Object.keys(manifest).length} entries to app/data/image-manifest.json`);
